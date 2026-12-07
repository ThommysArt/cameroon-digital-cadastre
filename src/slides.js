import photo from './assets/opening-story.webp'
import smallPhoto from './assets/opening-story-small.webp'
import qr from './assets/site-qr.svg'
import { country, globe, icon, parcelDrawing, photoAlt } from './graphics.js'
import { adkar, canvas, cases, COHORT, detailBySlide, flow, INS, layers, measurement, milestones, roles, safeguards, scenarios, SITE, slides, SOA, sources, TANZANIA, targets, team } from './data.ts'

const number = new Intl.NumberFormat('en-US')
const fmt = (value) => number.format(value)
export const count = (index) => `${String(index + 1).padStart(2, '0')} / ${slides.length}`
export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
export const speaker = (slide) => slide.speaker === null ? 'All team members' : team[slide.speaker].name
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
const sourceLinks = (keys = []) => keys.map((key) => {
  const { title, url } = sources[key]
  return url ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>` : `<span>${title}</span>`
}).join('<span aria-hidden="true"> · </span>')
const image = (opening = false) => `<picture class="photo-wrap"><source media="(max-width: 770px) and (orientation: portrait)" srcset="${smallPhoto}"/><img class="story-photo" src="${photo}" alt="${photoAlt}" width="1500" height="1000" ${opening ? 'fetchpriority="high"' : 'loading="lazy"'}/></picture>`

const heading = (slide, title = slide.title) => `<header class="slide-heading"><p class="eyebrow">${slide.eyebrow}</p><h1>${title}</h1></header>`
const foot = (slide, index) => `<footer class="slide-footer"><span>DIGITAL CADASTRE · SOA PILOT · CLASSROOM PROPOSAL</span><span class="source-line">${sourceLinks(slide.refs)}</span><span>${count(index)}</span></footer>`

export function noteContent(slide) {
  return `<p class="script">${slide.notes}</p>${detailBySlide[slide.id] ? `<h3>Supporting detail</h3>${list(detailBySlide[slide.id])}` : ''}${slide.refs ? `<h3>References</h3><ul class="references">${slide.refs.map((key) => {
    const { title, detail, url } = sources[key]
    return `<li>${url ? `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>` : title}. ${detail}</li>`
  }).join('')}</ul>` : ''}`
}

export function targetRows(scenario) {
  return targets.map((metric, i) => {
    const { label, before, after, max, unit } = metric
    const goal = after[scenario]
    const change = Math.round((goal / before - 1) * 100)
    const delta = `${change < 0 ? '−' : '+'}${Math.abs(change)}%`
    const details = [
      `Assumed resubmission rate × proportion remaining: ${before / COHORT * 100}% × (1 − ${Math.abs(change)}%) = ${goal / COHORT * 100}% of requests.`,
      `Planning assumption: ${fmt(before)} pages × the retained share (approximately ${Math.round(goal / before * 100)}%) gives a target of ${fmt(goal)} pages.`,
      scenario === 1 ? 'Assumed visits/request: 1.5 × (1 − 80% reachable × 75% of their visits avoided) = 0.6.'
        : `Assumed visits/request: ${before / COHORT} × (1 − ${Math.abs(change)}%) = ${goal / COHORT}.`,
      `Assumed completion: ${before / COHORT * 100}%. Pilot target: ${goal / COHORT * 100}% of comparable requests.`,
    ][i]
    const bar = (value, css, name) => `<div class="bar-line"><span class="bar-track" aria-hidden="true"><span class="bar-fill ${css}" style="--bar-width:${value / max * 100}%"></span></span><b><span class="sr-only">${name}: </span>${fmt(value)} ${unit}</b></div>`
    return `<div class="target-row"><div class="metric"><strong>${label}</strong><details class="calculation"><summary>Calculation</summary><p>${details}</p></details><small class="print-scenarios">Conservative ${fmt(after[0])} · Stretch ${fmt(after[2])}</small></div>
      <div class="pair">${bar(before, 'baseline', 'Assumed baseline')}${bar(goal, 'goal', 'Pilot target')}</div><span class="delta">${delta}</span></div>`
  }).join('')
}

const symbol = (name) => `<span class="symbol">${icon(name)}</span>`
const label = (copy) => `<p class="eyebrow">${copy}</p>`
const caption = (copy) => `<p class="caption">${copy}</p>`
const arrow = () => `<span class="diagram-arrow" aria-hidden="true">${icon('arrow-right')}</span>`
const feature = (name, title, copy) => `<div class="feature">${symbol(name)}<div><strong>${title}</strong>${copy ? `<span>${copy}</span>` : ''}</div></div>`

function folder(name, alternate) {
  return `<div class="folder ${alternate ? 'other' : ''}"><svg viewBox="0 0 220 145" aria-hidden="true">
    <path class="folder-shell" d="M5 137V22q0-9 10-9h56l17 15h116q11 0 11 11v98Z"/><path class="folder-sheet" d="M42 129V44h136v85Z"/>
    <path class="folder-plan" d="m63 78 90-16 13 43-82 14Z M112 72l18 42"/><path class="folder-front" d="M5 137l15-36h180l15 36Z"/>
    </svg><strong>${name}</strong></div>`
}

const body = {
  'the-story': (slide, mode) => `<div class="story-copy">
    ${heading(slide, 'She paid for<br/>the land.<br/><em>So did he.</em>')}
    <p class="lead">At Nadia’s home near Yaoundé, pencil marks on the doorframe show how her child has grown. She keeps the land papers in a folder.</p>
    <p class="story-pointer">${icon('corner-down-right')} One file is missing at the registry.</p>
    ${caption('ECE École d’Ingénieurs · Digital Transformation and Business Models<br>Stéphane Rosenwald · 2026–2027 · Option B')}
    </div>${image(true)}${mode === 'live' ? globe() : ''}`,

  'two-folders': (slide, mode) => `<div class="map-copy">
    ${heading(slide, 'Two people.<br/> Two folders.')}
    <div class="folders">${folder('Nadia', false)}${folder('The stranger', true)}</div>
    <p class="lead">A stranger arrives with papers and a different plan for the same plot. Who can give them an answer they can trust?</p>
    ${mode === 'interactive' ? '<button class="map-replay" type="button" data-map-replay>Replay map zoom</button>' : ''}
    </div>
    <figure class="conflict-map">
      ${parcelDrawing('claim-' + mode)}
      <figcaption class="caption"><span>Fictional parcels · near Yaoundé</span><strong>Hatched area: both claims</strong></figcaption>
    </figure>`,

  'why-hard': (slide) => {
    const occupancy = [
      ['With title', INS.titled], ['Without title', INS.ownedNoTitle], ['Other occupancy', Number((100 - INS.titled - INS.ownedNoTitle).toFixed(1))],
    ]
    const declarations = [
      ['Title reported', SOA.title], ['Pending', SOA.applicationInProgress], ['No title', SOA.noTitle], ['No answer', SOA.noAnswer],
    ]
    const segments = declarations.map(([, value]) => value / SOA.ownerDeclarations * 100)
    const stops = segments.map((segment, i) => {
      const start = segments.slice(0, i).reduce((sum, item) => sum + item, 0)
      return `var(--series-${i}) ${start}% ${start + segment}%`
    }).join(', ')
    return `${heading(slide, 'The evidence is scattered.<br class="mobile-break"/> Records disagree.')}
      <div class="survey-grid">
        <figure class="survey national">
          ${label('Cameroon · 2021 housing survey')}
          <strong class="big-number">${INS.titled}<small>%</small></strong>
          <figcaption>Of Cameroonian households own their home with a title. The survey measures housing tenure.<br>Urban ${INS.urbanTitled}% · Rural ${INS.ruralTitled}% · ${fmt(INS.households)} households surveyed</figcaption>
          <div class="occupancy-bar" aria-hidden="true">${occupancy.map(([, value], i) => `<span style="width:${value}%;background:var(--series-${i})"></span>`).join('')}</div>
          <ul class="chart-labels">${occupancy.map(([name, value], i) => `<li style="--series:var(--series-${i})"><i></i><strong>${value}%</strong> ${name}</li>`).join('')}</ul>
        </figure>
        <figure class="survey soa">
          ${label(`Soa · ${fmt(SOA.ownerDeclarations)} owner declarations`)}
          <div class="donut-layout"><div class="donut" style="--segments:${stops}"><div><strong>${fmt(SOA.title)}</strong><small>Reported a title</small></div></div>
          <ul class="chart-labels">${declarations.map(([name, value], i) => `<li style="--series:var(--series-${i})"><i></i><span>${name}</span><strong>${fmt(value)}</strong></li>`).join('')}</ul></div>
          <figcaption>Owners reported their title status. The survey did not validate titles.<br>${fmt(SOA.properties)} properties surveyed · ${fmt(SOA.built)} built · ${fmt(SOA.unbuilt)} unbuilt</figcaption>
        </figure>
      </div>
      <div class="issue-line">${icon('git-compare')} <strong>Overlaps · Falsification · Conflicting decisions</strong><span>Official sources identify these problems. Their frequency in Soa remains unknown.</span></div>`
  },

  'the-idea': (slide) => `<div class="split-layout idea-layout">
    <div class="split-copy">${heading(slide, 'Help one family.<br/>Improve the system<br/>for the next.')}
    <p class="lead">A traceable verification response for the family. Reviewed evidence for the next case.</p>
    ${caption('Soa pilot · Existing titled parcels only')}</div>
    <figure class="loop-figure" aria-label="Citizens submit evidence, public officials verify and approve, and specialists integrate reviewed records for reuse.">
      <ol class="loop-steps">${[
        ['user-round', 'Citizens', 'Bring documents'],
        ['landmark', 'Public officials', 'Examine sources and handle conflicts'],
        ['layers', 'Specialists', 'Integrate reviewed evidence and investigate gaps'],
      ].map(([glyph, title, action]) => `<li>${feature(glyph, title, action)}</li>`).join('')}</ol>
      <div class="loop-back">${icon('corner-down-left')} <span>Evidence feeds the next case</span></div>
      <figcaption class="caption">Official records and decisions stay with public authorities.</figcaption>
    </figure></div>`,

  'case-flow': (slide, mode) => {
    const interactive = mode === 'interactive'
    return `${heading(slide)}
      <ol class="flow-rail">${flow.map(([glyph, title, copy]) => `<li>${symbol(glyph)}<strong>${title}</strong><span>${copy}</span></li>`).join('')}</ol>
      <div class="case-layout"><section class="case-demo" aria-label="Fictional case outcomes">
      <div class="case-toolbar">${label('SOA-0042 · Fictional case')}
      ${interactive ? `<div class="switch case-switch" role="tablist" aria-label="Fictional case outcome">${cases.map((item, index) => `<button id="outcome-${index}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="example-${index}" tabindex="${index === 0 ? 0 : -1}" data-case="${index}">${item.label}</button>`).join('')}</div>` : ''}</div>
      <div class="case-results">${cases.map((item, index) => `<article class="case-result ${item.tone}" ${interactive ? `id="example-${index}" role="tabpanel" aria-labelledby="outcome-${index}" ${index ? 'hidden' : ''}` : ''}>
        ${symbol(item.icon)}<div><h2>${item.label}</h2><p><strong>${item.result}</strong></p><p>${item.detail}</p></div></article>`).join('')}</div>
      ${caption('A referral or closed service case leaves any legal question open.')}</section>
      <aside class="layer-stack">${label('Four data layers')}<ol>${layers.map((layer) => `<li>${layer}</li>`).join('')}</ol>${caption('Track case progress, evidence quality and legal status separately.')}</aside></div>`
  },

  'proven-elsewhere': (slide) => `${heading(slide)}
    <div class="precedents">${[
      ['Tanzania', `<div class="precedent-comparison"><strong>≈$${TANZANIA.traditional}</strong><span aria-hidden="true">→</span><strong>$${TANZANIA.endOfProgram}</strong></div><p>Per customary occupancy certificate (USAID)</p>`, 'Reuse citizen evidence and focus specialists on gaps'],
      ['Rwanda', '<strong>Community-led</strong><p>Registration at national scale</p>', 'Help citizens contribute in person'],
      ['India', '<strong>Bhoomi</strong><p>Checked digitized records and provided access through kiosks</p>', 'Check existing records and improve access'],
    ].map(([name, finding, borrow]) => `<article><div class="country-top">${country(name)}<h2>${name}</h2></div><div class="finding">${finding}</div><p class="borrow">${icon('arrow-right')}${borrow}</p></article>`).join('')}</div>
    ${caption('Soa pilot hypothesis: reuse reliable evidence, preserve each verification and send gaps to specialists. The pilot will measure cost and quality.')}`,

  'business-model': (slide) => `${heading(slide)}
    <div class="market-line">${feature('landmark', 'Land institution', 'Commissions and governs')}<div class="market-arrow">${arrow()}<span>Business to government</span></div>${feature('settings-2', 'Provider', 'Configures and supports')}</div>
    <div class="canvas" aria-label="Business Model Canvas">${canvas.map(([key, title, glyph, items]) => `<article class="canvas-${key}"><h2>${icon(glyph)}${title}</h2>${list(items)}</article>`).join('')}</div>
    ${caption('Complements MINDCAF’s land-services platform plans. Pricing, procurement eligibility and commercial feasibility require institutional validation.')}`,

  'technology': (slide) => `${heading(slide)}
    <div class="architecture">
      <section class="access-lane">${label('Access')}${feature('monitor', 'Assisted desk app')}${feature('smartphone', 'Low-bandwidth web and mobile')}${feature('messages-square', 'SMS status', 'Limited content')}</section>
      ${arrow()}
      <section class="cloud-lane">${label('Cloud case platform')}
        ${feature('workflow', 'Workflow', 'Roles · Audit log')}
        ${feature('layers', 'Four evidence layers', 'Provenance · Versions · Coordinate system and precision · Documented exports')}
      </section>
      ${arrow()}
      <section class="registry-lane">${label('Public institution')}
        ${feature('landmark', 'Title and parcel systems', 'Connectors reuse official IDs')}
        ${feature('stamp', 'Public authority', 'Approves responses')}
      </section>
    </div>
    <div class="assist-line">${feature('scan-search', 'AI assistance', 'OCR and field extraction · Candidate matches · Conflict flags · Missing-evidence checklist')}
      ${arrow()}${feature('user-round', 'Examiner reviews', 'Every suggestion is logged, reviewable and overridable')}</div>
    ${caption('Classroom prototype uses fictional records and simulated roles. Authentication and registry connectors are proposed. Optional later: GNSS or drone survey inputs for geographic gaps.')}`,

  'governance': (slide) => `<div class="split-layout governance-layout">
    <div class="split-copy">${heading(slide, 'Trust is<br/>the product.')}
      <p class="lead">The designated public authority approves responses.</p>
      ${caption('Sponsor coordinates institutions. Service owner maintains quality. Leaders remove obstacles and encourage staff to report defects.')}</div>
    <div class="trust-visual">
      <div class="authority-lane">${feature('scan-search', 'Examiners')}${arrow()}${feature('stamp', 'Public authority')}${arrow()}${feature('layers', 'Integration staff')}</div>
      <div class="security-lane">${safeguards.map(([title, detail], i) => feature(['lock-keyhole', 'shield-check', 'archive'][i], title, detail)).join('')}</div>
      ${caption('Independent review for sensitive corrections. Technical administrators have no land-decision authority.')}
      ${caption('Provide assisted access. Agree hosting and retention with the institution. Review Law No. 2024/017 and the FAO tenure guidelines.')}
    </div></div>`,

  'pilot-plan': (slide) => `<div class="split-layout pilot-layout">
    <div class="split-copy">${heading(slide, 'Roll out only<br/>when ready.')}<p class="lead">Staff rehearse before citizen access opens.</p></div>
    <ol class="pilot-rail">${milestones.map(([glyph, title, copy]) => `<li>${symbol(glyph)}<div><strong>${title}</strong><span>${copy}</span></div></li>`).join('')}</ol>
    <section class="adkar"><h2>ADKAR</h2><ol>${adkar.map(([title, copy]) => `<li><strong>${title}</strong><span>${copy}</span></li>`).join('')}</ol></section>
    </div>`,

  'targets': (slide) => `${heading(slide)}
    <div class="targets-toolbar"><div class="legend"><span><i class="baseline"></i>Assumed baseline</span><span><i class="goal"></i>Pilot target</span></div>
    <div class="switch scenario-switch" role="group" aria-label="Pilot target scenario">${scenarios.map((scenario, i) => `<button type="button" aria-pressed="${i === 1}" data-scenario="${i}">${scenario}</button>`).join('')}</div><span class="print-scenarios">Base scenario bars</span></div>
    <div class="target-chart" role="group" aria-label="Four indicators comparing assumed baselines with selected pilot targets. Each row has its own unit and scale." aria-live="polite">${targetRows(1)}</div>
    ${caption('Assumed baselines and pilot goals. The pilot has yet to measure results. Use the institution’s own costs to value avoided pages, visits and repeat submissions.')}`,

  'measurement': (slide) => {
    const { before, after: [, base] } = targets[0]
    const beforePct = before / COHORT * 100
    const afterPct = base / COHORT * 100
    const dots = (value) => `<svg class="dot-field" viewBox="0 0 240 120" aria-hidden="true">${Array.from({ length: COHORT }, (_, i) =>
      `<circle class="${i < value ? 'observed' : ''}" cx="${i % 20 * 12 + 6}" cy="${Math.floor(i / 20) * 12 + 6}" r="3.8"/>`).join('')}</svg>`
    return `<div class="split-layout measurement-layout">
      <div class="split-copy">${heading(slide, 'How we<br/>will know.')}<p class="lead">Two cohorts. Same rules.</p>
        <ul class="check-list">${measurement.checks.map((check) => `<li>${check}</li>`).join('')}</ul>
        ${caption('A concurrent comparison would strengthen attribution.')}</div>
      <figure class="evaluation">
        ${label('Worked illustration · Avoidable resubmissions')}
        <div class="cohort-row">${[
          ['Before', before, beforePct], ['After', base, afterPct],
        ].map(([name, value, pct]) => `<div><span>${name} · ${value} of ${COHORT}</span><strong>${pct}%</strong>${dots(value)}</div>`).join(arrow())}</div>
        <figcaption><strong>${beforePct - afterPct} points fewer</strong><span>${measurement.confidence}% interval · ${measurement.interval.join('–')} points</span></figcaption>
        ${caption('Illustration only · Association, not causation')}
      </figure></div>`
  },

  'team': (slide) => `${heading(slide)}
    <div class="team-grid">${team.map((member, i) => `<article><span class="initials" aria-hidden="true">${member.initials}</span>
    <h2>${member.name}</h2><p>${member.role}</p><small>Slides ${slides.flatMap((item, index) => item.speaker === i ? [index + 1] : []).join(', ')}</small></article>`).join('')}</div>
    ${caption('Built together. Everyone presents.')}`,

  'close': (slide, mode) => `<div class="closing-copy">${heading(slide, 'We ask for<br/>two things.')}
    <ol class="asks"><li>Validate the scope with a competent institution.</li><li>Measure the baseline in Soa.</li></ol>
    <p class="closing-line">Behind the next parcel, another family is waiting for an answer.</p>
    ${caption('Classroom proposal · Fictional records · No confirmed partner or field results')}
    </div><figure class="closing-image">${image()}<div class="closing-map">${parcelDrawing('closing-' + mode, true)}</div></figure>
    <div class="questions"><a href="${SITE}"><img width="86" height="86" src="${qr}" alt="QR code for the Digital Cadastre presentation"/></a><strong>Questions?</strong></div>`,
}

export function renderSlide(index, mode = 'live') {
  const slide = slides[index]
  const full = index === 0 || index === slides.length - 1
  const dark = slide.id === 'two-folders' || slide.id === 'close'
  return `<article class="slide ${slide.id} ${full ? 'full' : ''} ${dark ? 'dark' : ''} mode-${mode}" aria-label="Slide ${index + 1} of ${slides.length}">
  ${full ? body[slide.id](slide, mode) : `<div class="slide-body">${body[slide.id](slide, mode)}</div>${foot(slide, index)}`}</article>`
}
