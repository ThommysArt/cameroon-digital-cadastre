import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { PDFDocument } from 'pdf-lib'
import { chromium } from 'playwright'
import pptxgen from 'pptxgenjs'
import { createServer } from 'vite'
import { detailBySlide, slides, sources } from '../src/data.ts'

const output = new URL('../public/exports/', import.meta.url)
const title = 'Digital Cadastre · Cameroon'
const filename = 'cameroon-digital-cadastre'
const viewport = { width: 1920, height: 1080 }
const wide = { x: 0, y: 0, w: 40 / 3, h: 7.5 }
const [format = 'all'] = process.argv.slice(2)
if (!['all', 'pdf', 'pptx'].includes(format)) throw new Error('Choose pdf, pptx or all.')

const server = await createServer({ server: { host: '127.0.0.1' } })
let browser
try {
  await mkdir(output, { recursive: true })
  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.CADASTRE_CHROMIUM_PATH })
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' })
  page.setDefaultNavigationTimeout(90_000)
  const root = server.resolvedUrls.local[0]

  async function ready() {
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].filter((image) => image.loading !== 'lazy' || image.getClientRects().length)
        .map((image) => image.decode()))
    })
  }

  if (format !== 'pptx') {
    for (const [mode, multiplier] of [['slides', 1], ['notes', 2]]) {
      await page.goto(`${root}?print=${mode}`)
      await page.locator('#print-deck').waitFor({ state: 'attached' })
      await page.emulateMedia({ media: 'print' })
      await ready()
      const bytes = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true })
      const pdf = await PDFDocument.load(bytes)
      const actual = pdf.getPageCount()
      if (actual !== slides.length * multiplier) throw new Error(`${mode}: found ${actual} pages; expected ${slides.length * multiplier}.`)
      const suffix = mode === 'notes' ? '-notes' : ''
      await writeFile(new URL(`${filename}${suffix}.pdf`, output), bytes)
      console.log(`Rendered ${actual} PDF pages (${mode}).`)
    }
  }

  if (format !== 'pdf') {
    await page.emulateMedia({ media: 'screen' })
    const deck = new pptxgen()
    deck.layout = 'LAYOUT_WIDE'
    deck.title = title
    deck.subject = 'ECE · Option B classroom proposal'
    for (const definition of slides) {
      await page.goto(`${root}?export#${definition.id}`)
      await page.locator(`#stage > .${definition.id}`).waitFor()
      await ready()
      const screenshot = await page.locator('#stage').screenshot({ type: 'jpeg', quality: 94 })
      const slide = deck.addSlide()
      slide.addImage({ data: `image/jpeg;base64,${screenshot.toString('base64')}`, ...wide, altText: definition.title })
      const references = (definition.refs ?? []).map((key) => {
        const { title, detail, url } = sources[key]
        return [title + '. ' + detail, url].filter(Boolean).join(' ')
      })
      const notes = [definition.notes, ...(detailBySlide[definition.id] ?? []), ...references].join('\n\n')
      slide.addNotes(notes)
    }
    await deck.writeFile({ fileName: fileURLToPath(new URL(`${filename}.pptx`, output)), compression: true })
    console.log(`Rendered ${slides.length} PowerPoint slides with notes.`)
  }
} finally {
  await browser?.close()
  await server.close()
}
