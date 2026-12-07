import './style.css'
import {
  createIcons, Archive, ArrowLeft, ArrowRight, ChartNoAxesCombined, CircleCheck, CornerDownLeft, CornerDownRight,
  Download, FileCheck, Files, GitCompare, Grid2x2, Handshake, Inbox, Landmark, Layers, ListChecks, LockKeyhole, Maximize, Minimize,
  MessagesSquare, Monitor, NotebookPen, PanelsTopLeft, ReceiptText, ScanLine, ScanSearch, Settings2, ShieldCheck,
  Smartphone, Stamp, UserRound, UsersRound, Workflow, X,
} from 'lucide'
import { slides, scenarios } from './data.ts'
import { icon } from './graphics.js'
import { clock, count, noteContent, renderSlide, speaker, targetRows } from './slides.js'

const icons = {
  Archive, ArrowLeft, ArrowRight, ChartNoAxesCombined, CircleCheck, CornerDownLeft, CornerDownRight, Download,
  FileCheck, Files, GitCompare, Grid2x2, Handshake, Inbox, Landmark, Layers, ListChecks, LockKeyhole, Maximize, Minimize, MessagesSquare,
  Monitor, NotebookPen, PanelsTopLeft, ReceiptText, ScanLine, ScanSearch, Settings2, ShieldCheck, Smartphone,
  Stamp, UserRound, UsersRound, Workflow, X,
}
const paint = (root) => createIcons({ icons, root })
const params = new URLSearchParams(location.search)
const presenter = params.has('presenter')
const capture = params.has('export')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const stacked = matchMedia('(max-width: 770px) and (orientation: portrait)')
const base = import.meta.env.BASE_URL
const downloads = `${base}exports/cameroon-digital-cadastre`
const totalTime = slides.reduce((sum, slide) => sum + slide.time, 0)
const app = document.querySelector('#app')
const byId = (id) => document.getElementById(id)
const indexFromHash = () => Math.max(0, slides.findIndex(({ id }) => '#' + id === location.hash))
const channel = !capture && !params.has('print') && typeof BroadcastChannel !== 'undefined'
  ? new BroadcastChannel('digital-cadastre-presentation') : null
let active = indexFromHash()
let introTimer
let caseTimer
let presenterWindow
let timerStartedAt = 0
let timerBank = 0
let slideStartedAt = 0
let initialIntro = !presenter && !capture && active === 0 && !reducedMotion.matches
let awaitingAudience = presenter
let currentCase = 0
let printReady = false
let stopFlyover

const button = (id, label, symbol, shortcut = '') => `<button id="${id}" type="button" aria-label="${label}" title="${label}${shortcut ? ` (${shortcut})` : ''}">${icon(symbol)}<span class="control-label">${label}</span></button>`
const nav = () => `<nav class="controls" aria-label="Presentation controls">
  <div class="tools">${button('overview-button', 'Overview', 'grid-2x2', 'O or G')}
  ${presenter ? '' : button('presenter-button', 'Presenter', 'panels-top-left', 'P') + button('notes-button', 'Notes', 'notebook-pen', 'N')}
  <details class="download-menu"><summary title="Downloads">${icon('download')}<span class="control-label">Downloads</span></summary>
  <div><a href="${downloads}.pdf" download>Slide PDF</a><a href="${downloads}-notes.pdf" download>PDF with speaker notes</a>
  <a href="${downloads}.pptx" download>PowerPoint with speaker notes</a></div></details>
  ${!presenter && document.fullscreenEnabled ? button('fullscreen', 'Enter fullscreen', 'maximize') : ''}</div>
  <div class="paging">${button('prev', 'Previous slide', 'arrow-left', '←')}<output id="slide-count" aria-live="polite"></output>${button('next', 'Next slide', 'arrow-right', '→')}</div>
</nav>`
const dialogs = () => `<dialog id="overview" aria-labelledby="overview-title"><div class="dialog-heading"><h2 id="overview-title">Slide overview</h2>${button('close-overview', 'Close overview', 'x')}</div>
  <div class="overview-grid">${slides.map(({ id, title, time }, index) => `<a href="#${id}" data-slide="${index}"><span>${count(index)}</span><strong>${title}</strong><small>${clock(time)}</small></a>`).join('')}</div></dialog>
  <dialog id="notes" aria-labelledby="notes-title"><div class="dialog-heading"><h2 id="notes-title">Speaker notes</h2>${button('close-notes', 'Close notes', 'x')}</div><div id="notes-copy"></div></dialog>`

if (capture) document.body.classList.add('capture')
if (presenter) {
  document.body.classList.add('presenter-view')
  app.innerHTML = `<main class="presenter" aria-label="Presenter view">
    <header class="presenter-header"><h1>Presenter view</h1><div class="timing"><span>Elapsed <strong id="elapsed">0:00</strong> / ${clock(totalTime)}</span>
    <span>On slide <strong id="slide-elapsed">0:00</strong> / <strong id="slide-target"></strong></span>
    <button id="pause-timer" type="button">Pause timer</button><button id="reset-timer" type="button">Reset timer</button></div></header>
    <div class="presenter-grid"><section aria-label="Current slide preview"><h2>Current slide</h2><div class="mini" id="current-preview"></div></section>
    <section aria-label="Next slide preview"><h2>Next slide</h2><div class="mini" id="next-preview"></div></section></div>
    <section class="presenter-notes" aria-labelledby="speaker-title"><h2 id="speaker-title"></h2><div id="presenter-notes"></div></section>
    </main>${nav()}${dialogs()}`
} else {
  app.innerHTML = `<main id="deck" aria-label="Digital Cadastre presentation"><div id="stage" class="stage"></div></main>${nav()}${dialogs()}`
}
paint(app)

const stage = byId('stage')
function fit() {
  if (!presenter && stacked.matches && !capture) return
  document.documentElement.style.setProperty('--stage-scale', Math.min(innerWidth / 1920, (innerHeight - (capture ? 0 : 56)) / 1080))
  document.querySelectorAll('.mini').forEach((preview) => preview.style.setProperty('--mini-scale', preview.clientWidth / 1920))
}

function stopIntro() {
  const globe = stage?.querySelector('.globe-intro')
  initialIntro = false
  clearTimeout(introTimer)
  if (globe) {
    globe.classList.add('intro-out')
    setTimeout(() => globe.remove(), 850)
  }
}

function showCase(index) {
  currentCase = index
  stage.querySelectorAll('[data-case]').forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index))
    tab.tabIndex = i === index ? 0 : -1
    byId(tab.getAttribute('aria-controls')).hidden = i !== index
  })
}

async function playFlyover(button) {
  if (reducedMotion.matches || stacked.matches || button.disabled) return
  const figure = stage.querySelector('.conflict-map')
  button.disabled = true
  const overlay = document.createElement('div')
  overlay.className = 'map-flyover'
  overlay.setAttribute('aria-hidden', 'true')
  overlay.innerHTML = '<div class="geo-viewport"><div class="geo-surface"></div><p class="geo-loading" hidden></p><div class="geo-labels"></div></div><small class="flyover-credit">Natural Earth · geoBoundaries · © OpenMapTiles · © OpenStreetMap</small>'
  figure.append(overlay)
  let map
  let finish
  let remove
  const stop = () => {
    clearTimeout(finish)
    clearTimeout(remove)
    map?.destroy()
    overlay.remove()
    button.disabled = false
  }
  stopFlyover = stop
  try {
    const { mountMap } = await import('./map/tour.js')
    if (!overlay.isConnected) return
    map = mountMap(overlay, reducedMotion, 0)
    if (!map) return stop()
    requestAnimationFrame(() => {
      if (!overlay.isConnected) return
      overlay.classList.add('playing')
      map.goTo(2)
      finish = setTimeout(() => {
        overlay.classList.remove('playing')
        remove = setTimeout(stop, 450)
      }, 3950)
    })
  } catch {
    stop()
  }
}

function setupSlide() {
  const replay = stage.querySelector('[data-map-replay]')
  replay?.addEventListener('click', () => playFlyover(replay))
  const tabs = stage.querySelector('.case-switch')
  if (tabs) {
    currentCase = 0
    const pause = document.createElement('button')
    pause.type = 'button'
    pause.className = 'cycle-button'
    pause.hidden = reducedMotion.matches || capture
    pause.textContent = 'Pause cycling'
    const stop = () => {
      clearInterval(caseTimer)
      caseTimer = undefined
      pause.textContent = 'Resume cycling'
    }
    const start = () => {
      caseTimer = setInterval(() => {
        if (!stage.querySelector('.case-layout').contains(document.activeElement) && !document.hidden) showCase((currentCase + 1) % 3)
      }, 5200)
      pause.textContent = 'Pause cycling'
    }
    pause.addEventListener('click', () => caseTimer ? stop() : start())
    tabs.parentElement.append(pause)
    if (!pause.hidden) start()
    tabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-case]')
      if (tab) {
        stop()
        showCase(Number(tab.dataset.case))
      }
    })
    tabs.addEventListener('keydown', (event) => {
      const move = { ArrowRight: (currentCase + 1) % 3, ArrowLeft: (currentCase + 2) % 3, Home: 0, End: 2 }[event.key]
      if (move === undefined) return
      event.preventDefault()
      event.stopPropagation()
      stop()
      showCase(move)
      byId(`outcome-${move}`).focus()
    })
  }
  stage.querySelector('.scenario-switch')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-scenario]')
    if (!button) return
    const index = Number(button.dataset.scenario)
    stage.querySelectorAll('[data-scenario]').forEach((choice) => choice.setAttribute('aria-pressed', String(choice === button)))
    const chart = stage.querySelector('.target-chart')
    chart.setAttribute('aria-label', `Four indicators, assumed baseline and ${scenarios[index]} pilot target. Each row has its own unit and scale.`)
    chart.innerHTML = targetRows(index)
  })
}

function render() {
  clearInterval(caseTimer)
  stopFlyover?.()
  stopFlyover = undefined
  const slide = slides[active]
  byId('slide-count').value = count(active)
  byId('prev').disabled = active === 0
  byId('next').disabled = active === slides.length - 1
  document.title = params.has('print') ? 'Digital Cadastre · Cameroon' : `${slide.title} | Digital Cadastre · Cameroon`
  byId('overview').querySelectorAll('[data-slide]').forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
  if (presenter) {
    byId('current-preview').innerHTML = renderSlide(active, 'preview')
    byId('next-preview').innerHTML = slides[active + 1] ? renderSlide(active + 1, 'preview') : '<p class="end-preview">Last slide</p>'
    document.querySelectorAll('.mini .slide').forEach((preview) => {
      preview.inert = true
      preview.setAttribute('aria-hidden', 'true')
    })
    byId('speaker-title').textContent = speaker(slide)
    byId('presenter-notes').innerHTML = noteContent(slide)
    byId('slide-target').textContent = clock(slide.time)
    paint(byId('current-preview'))
    paint(byId('next-preview'))
    updateTime()
  } else {
    stage.innerHTML = renderSlide(active, capture ? 'export' : initialIntro ? 'live' : 'interactive')
    paint(stage)
    setupSlide()
    if (initialIntro) introTimer = setTimeout(stopIntro, 3000)
    byId('notes-copy').innerHTML = noteContent(slide)
  }
  if (presenter) requestAnimationFrame(fit)
}

function updateHash(index, replace) {
  const hash = '#' + slides[index].id
  if (location.hash === hash) return
  history[replace ? 'replaceState' : 'pushState'](null, '', hash)
}

function navigate(index, { replace = false, notify = true } = {}) {
  const next = Math.max(0, Math.min(slides.length - 1, index))
  if (next === active) return
  const fromOpening = active === 0
  stopIntro()
  active = next
  slideStartedAt = Date.now()
  updateHash(next, replace)
  render()
  if (!presenter) {
    window.scrollTo(0, 0)
    if (fromOpening && next === 1 && !capture && !params.has('print')) {
      const replay = stage.querySelector('[data-map-replay]')
      if (replay) playFlyover(replay)
    }
  }
  if (notify) channel?.postMessage({ type: 'slide', index: next, at: slideStartedAt })
}

function move(step) {
  if (initialIntro && step > 0) stopIntro()
  else navigate(active + step)
}

function openPresenter() {
  if (presenter) return
  stopIntro()
  if (presenterWindow && !presenterWindow.closed) {
    presenterWindow.focus()
    return
  }
  const url = new URL(location.href)
  url.search = '?presenter'
  presenterWindow = window.open(url, 'cadastre-presenter', 'popup,width=1200,height=850')
}

if (channel) {
  channel.onmessage = ({ data }) => {
    if (data.type === 'hello' && !presenter) channel.postMessage({ type: 'welcome', index: active, at: slideStartedAt })
    if (data.type === 'slide' || (data.type === 'welcome' && awaitingAudience)) {
      if (!Number.isInteger(data.index) || !slides[data.index]) return
      awaitingAudience = false
      navigate(data.index, { replace: true, notify: false })
      slideStartedAt = data.at || Date.now()
      if (presenter) updateTime()
    }
  }
  if (presenter) channel.postMessage({ type: 'hello' })
}

function updateTime() {
  if (!presenter) return
  const now = Date.now()
  const elapsed = Math.floor((timerBank + (timerStartedAt ? now - timerStartedAt : 0)) / 1000)
  byId('elapsed').textContent = clock(elapsed)
  byId('slide-elapsed').textContent = clock(Math.max(0, Math.floor((now - slideStartedAt) / 1000)))
  byId('elapsed').classList.toggle('over-time', elapsed > totalTime)
}

function openOverview() {
  stopIntro()
  const overview = byId('overview')
  if (overview.open) overview.close()
  else {
    if (byId('notes').open) byId('notes').close()
    overview.showModal()
    overview.querySelector('[aria-current]').focus()
  }
}

function openNotes() {
  if (presenter) return
  stopIntro()
  const notes = byId('notes')
  if (notes.open) notes.close()
  else {
    if (byId('overview').open) byId('overview').close()
    notes.showModal()
  }
}

function preparePrint() {
  if (printReady) return
  const notes = params.get('print') === 'notes'
  const pages = slides.map((slide, index) => `<div class="print-page">${renderSlide(index, 'print')}</div>${notes ? `<article class="print-page print-note"><p class="eyebrow">Slide ${count(index)} · ${clock(slide.time)} · ${speaker(slide)}</p><h1>${slide.title}</h1>${noteContent(slide)}</article>` : ''}`)
  app.insertAdjacentHTML('beforeend', `<div id="print-deck" class="print-deck">${pages.join('')}</div>`)
  byId('print-deck').querySelectorAll('img').forEach((image) => { image.loading = 'eager' })
  paint(byId('print-deck'))
  printReady = true
}

const fullscreen = byId('fullscreen')
if (fullscreen) {
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch (error) {
      console.warn('Fullscreen is unavailable.', error)
    }
  })
  document.addEventListener('fullscreenchange', () => {
    const entered = Boolean(document.fullscreenElement)
    fullscreen.title = entered ? 'Exit fullscreen' : 'Enter fullscreen'
    fullscreen.setAttribute('aria-label', fullscreen.title)
    fullscreen.innerHTML = icon(entered ? 'minimize' : 'maximize')
    paint(fullscreen)
    fit()
  })
}

byId('prev').onclick = () => move(-1)
byId('next').onclick = () => move(1)
byId('overview-button').onclick = openOverview
byId('close-overview').onclick = () => byId('overview').close()
byId('close-notes').onclick = () => byId('notes').close()
byId('overview').addEventListener('click', (event) => {
  const link = event.target.closest('[data-slide]')
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  byId('overview').close()
  navigate(Number(link.dataset.slide))
})
if (presenter) {
  timerStartedAt = Date.now()
  byId('pause-timer').onclick = (event) => {
    if (timerStartedAt) {
      timerBank += Date.now() - timerStartedAt
      timerStartedAt = 0
      event.target.textContent = 'Resume timer'
    } else {
      timerStartedAt = Date.now()
      event.target.textContent = 'Pause timer'
    }
    updateTime()
  }
  byId('reset-timer').onclick = () => {
    timerBank = 0
    timerStartedAt = Date.now()
    slideStartedAt = timerStartedAt
    byId('pause-timer').textContent = 'Pause timer'
    updateTime()
  }
  setInterval(updateTime, 250)
} else {
  byId('presenter-button').onclick = openPresenter
  byId('notes-button').onclick = openNotes
}

window.addEventListener('hashchange', () => navigate(indexFromHash()))
window.addEventListener('resize', fit)
window.addEventListener('beforeprint', preparePrint)
if (params.has('print')) preparePrint()
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) stopIntro()
  render()
})

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
  const key = event.key.toLowerCase()
  if (key === 'o' || key === 'g') return openOverview()
  if (key === 'n') return openNotes()
  if (key === 'p') return openPresenter()
  if (document.querySelector('dialog[open]')) return
  if (key === ' ' && event.target instanceof Element && event.target.closest('button,a,summary')) return
  const actions = {
    arrowright: () => move(1), pagedown: () => move(1), ' ': () => move(event.shiftKey ? -1 : 1),
    arrowleft: () => move(-1), pageup: () => move(-1),
    home: () => navigate(0), end: () => navigate(slides.length - 1),
  }
  if (!actions[key]) return
  event.preventDefault()
  actions[key]()
})

let touch
stage?.addEventListener('touchstart', (event) => {
  const point = event.touches[0]
  touch = event.touches.length === 1 ? [point.clientX, point.clientY] : undefined
}, { passive: true })
stage?.addEventListener('touchend', (event) => {
  if (!touch) return
  const point = event.changedTouches[0]
  const horizontal = point.clientX - touch[0]
  const vertical = point.clientY - touch[1]
  touch = undefined
  if (Math.abs(horizontal) > 65 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) move(horizontal < 0 ? 1 : -1)
}, { passive: true })

slideStartedAt = Date.now()
if (!presenter) fit()
updateHash(active, true)
render()
