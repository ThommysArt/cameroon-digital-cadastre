import photo from './assets/opening-story.webp'
import smallPhoto from './assets/opening-story-small.webp'
import qr from './assets/site-qr.svg'
import { country, globe, icon, parcelDrawing, photoAlt } from './graphics.js'
import { adkar, canvas, cases, COHORT, flow, INS, layers, measurement, milestones, roles, safeguards, scenarios, SITE, slides, SOA, sources, TANZANIA, targets, team } from './data.ts'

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
const pill = (text) => `<span class="pill">${text}</span>`
const image = (opening = false) => `<picture class="photo-wrap"><source media="(max-width: 720px) and (orientation: portrait)" srcset="${smallPhoto}"/><img class="story-photo" src="${photo}" alt="${photoAlt}" width="1500" height="1000" ${opening ? 'fetchpriority="high"' : 'loading="lazy"'}/></picture>`

const heading = (slide) => `<header class="slide-heading"><p class="eyebrow">${slide.eyebrow}</p><h1>${slide.title}</h1></header>`
const foot = (slide, index) => `<footer class="slide-footer"><span>DIGITAL CADASTRE · SOA PILOT · CLASSROOM PROPOSAL</span><span class="source-line">${sourceLinks(slide.refs)}</span><span>${count(index)}</span></footer>`

export function noteContent(slide) {
  return `<p class="script">${slide.notes}</p>${slide.refs ? `<h3>References</h3><ul class="references">${slide.refs.map((key) => {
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
    return `<div class="target-row"><div class="metric"><strong>${label}</strong><details class="calculation"><summary>How we got there</summary><p>${details}</p></details><small class="print-scenarios">Conservative ${fmt(after[0])} · Stretch ${fmt(after[2])}</small></div>
      <div class="pair">${bar(before, 'baseline', 'Assumed baseline')}${bar(goal, 'goal', 'Pilot target')}</div><span class="delta">${delta}</span></div>`
  }).join('')
}

const body = {
  'the-story': (slide, index, mode) => `<div class="story-copy">
    <p class="eyebrow">${slide.eyebrow}</p>
    <h1>She paid for the land.<br/><em>So did he.</em></h1>
    <p>A stranger arrives at Nadia’s plot with a different plan for the same land.</p>
    <p class="story-pointer"><span aria-hidden="true">↳</span> At the registry, one file is missing.</p>
    <small>ECE École d’Ingénieurs · Digital Transformation and Business Models<br/>Stéphane Rosenwald · 2026–2027 · Option B</small>
    </div>${image(true)}${mode === 'live' ? globe() : ''}`,
  'two-folders': () => `<div class="split folders-layout">
    <div><p class="lead">Who can give them an answer they can trust?</p>
    <div class="folders">${['Nadia', 'The stranger'].map((name, i) => `<div class="folder ${i ? 'other' : ''}"><svg viewBox="0 0 220 145" aria-hidden="true"><path class="folder-shell" d="M5 137V22q0-9 10-9h56l17 15h116q11 0 11 11v98Z"/><path class="folder-sheet" d="M42 129V44h136v85Z"/><path class="folder-plan" d="m63 78 90-16 13 43-82 14Z M112 72l18 42"/><path class="folder-front" d="M5 137l15-36h180l15 36Z"/></svg><strong>${name}</strong></div>`).join('')}</div></div>
    <figure class="map-card">${parcelDrawing('claim')}<figcaption>Fictional parcels <span>Soa · near Yaoundé</span></figcaption></figure></div>`,
  'why-hard': () => `<div class="three evidence">
    <article class="card"><p class="eyebrow">Cameroon households</p><strong class="big">${INS.titled}%</strong><p>own their residence with a title. ${INS.ownedNoTitle}% own without one.</p><p class="minor">Urban ${INS.urbanTitled}% · Rural ${INS.ruralTitled}%<br/>2021 housing survey · ${fmt(INS.households)} households</p>${pill('Housing survey, not land-area coverage')}</article>
    <article class="card"><p class="eyebrow">Soa owner declarations</p><strong class="big">${fmt(SOA.title)} <small>of ${fmt(SOA.ownerDeclarations)}</small></strong><p>reported holding a title.</p><p class="minor">${fmt(SOA.applicationInProgress)} pending · ${fmt(SOA.noTitle)} without title · ${SOA.noAnswer} no answer<br/>${fmt(SOA.properties)} properties surveyed (${fmt(SOA.built)} built, ${SOA.unbuilt} unbuilt)</p>${pill('Declarations, not validated titles')}</article>
    <article class="card"><p class="eyebrow">Institutional reports</p><strong class="big words">Overlaps<br/>Falsification<br/>Contradictory decisions</strong><p>MINDCAF and the Supreme Court flagged these issues in 2026.</p>${pill('Failure types, not measured prevalence')}</article>
    </div><p class="strip">These figures describe the problem. They do not measure land disputes in Soa.</p>`,
  'the-idea': () => `<div class="loop"><ol>
    ${[['user-round','Citizens','Bring evidence they already hold.'],['landmark','Officials','Examine sources and handle conflicts.'],['layers','Specialist teams','Integrate reviewed data and investigate gaps.']].map(([symbol, title, copy]) => `<li class="card"><span class="symbol">${icon(symbol)}</span><strong>${title}</strong><p>${copy}</p></li>`).join('')}
    </ol><div class="loop-output"><span aria-hidden="true">↻</span><b>Accountable response + reusable evidence</b><span>Feeds the next case</span></div></div>
    <p class="lead accent">Each case leaves something behind.</p>
    <p class="strip">Initial scope: existing titled parcels in Soa. Public authorities keep official records and land-right decisions.</p>`,
  'case-flow': () => `<ol class="step-grid six">${flow.map(([symbol, title, copy]) => `<li class="card"><span class="symbol">${icon(symbol)}</span><strong>${title}</strong><p>${copy}</p></li>`).join('')}</ol>
    <div class="case-layout"><section aria-label="Fictional case outcomes">
    <div class="switch case-switch" role="tablist" aria-label="Fictional case outcome">${cases.map((item, index) => `<button id="outcome-${index}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="example-${index}" tabindex="${index === 0 ? 0 : -1}" data-case="${index}">${item.label}</button>`).join('')}</div>
    <div class="case-results">${cases.map((item, index) => `<article id="example-${index}" class="card case-result" role="tabpanel" aria-labelledby="outcome-${index}" ${index ? 'hidden' : ''}><p class="eyebrow">SOA-0042 · Fictional · ${item.label}</p><h2>${item.result}</h2><p>${item.detail}</p></article>`).join('')}</div>
    <p class="minor">A referral leaves the dispute open. Closing a service case leaves any legal question open.</p></section>
    <aside class="card layer-card"><h2>Four layers, kept separate</h2><ol>${layers.map((layer) => `<li>${layer}</li>`).join('')}</ol><p>Case progress, evidence quality and legal status have separate fields.</p></aside></div>`,
  'proven-elsewhere': () => `<div class="three precedents">${[
    ['Tanzania', `USAID reported $${TANZANIA.endOfProgram} per customary occupancy certificate by project end, versus about $${TANZANIA.traditional} with traditional methods.`, 'Reuse citizen-held evidence. Focus experts on gaps.'],
    ['Rwanda', 'Community participation supported land registration at national scale.', 'Help citizens contribute through an assisted process.'],
    ['India', 'Karnataka’s Bhoomi digitized existing records and made them available through kiosks.', 'Check existing records and give citizens access.'],
    ].map(([name, finding, borrow]) => `<article class="card"><div class="precedent-title"><h2>${name}</h2>${country(name)}</div><p>${finding}</p><p class="borrow"><strong>What we borrow</strong><br/>${borrow}</p></article>`).join('')}</div>
    <div class="strip"><strong>Our hypothesis for Soa</strong> · Reusing verified evidence and focusing specialists on gaps could save work. The pilot measures effort and quality. ${pill('Precedents, not proof for Soa')}</div>`,
  'business-model': () => `<p class="strip canvas-ribbon"><strong>Business to government</strong> · The institution commissions and governs. The provider configures and supports.</p>
    <div class="canvas">${canvas.map(([key, title, items]) => `<article class="card canvas-${key}"><h2>${title}</h2>${list(items)}</article>`).join('')}</div>
    <div class="position"><p><strong>Existing initiative</strong> · Ministry land-services digitalization and platform scoping. We propose a complementary workflow layer.</p>
    <p><strong>Market path</strong> · Soa first. Other offices and communes are potential buyers if the pilot supports expansion. Validate procurement eligibility and commercial feasibility.</p></div>`,
  'technology': () => `<div class="tech-layout"><ol class="architecture">
    ${[
      ['Channels','Assisted desk app · Low-bandwidth citizen web/mobile · Limited-content SMS status notices'],
      ['Cloud case platform','Workflow engine · Role-based access · Audit log'],
      ['Evidence and data',`${layers.join(' · ')}. Keep provenance, versions, coordinate reference and precision. Export documented formats.`],
      ['Integration','Connect to existing title and parcel systems. Reuse institution identifiers.'],
      ['AI assists, never decides','OCR and field extraction · Candidate parcel matches · Overlap and inconsistency flags · Missing-evidence checklist'],
    ].map(([title, copy], i) => `<li class="card ${i === 4 ? 'ai' : ''}"><strong>${title}</strong><p>${copy}</p></li>`).join('')}</ol>
    <aside class="tech-aside"><div class="card ai"><p class="eyebrow">Human in the loop</p><h2>A designated public authority approves every response.</h2><p>Examiners can review and override every logged AI suggestion. AI never approves a response.</p></div>
    <p><strong>Optional later</strong> · GNSS or drone survey data for geographic gaps (IoT input).</p></aside></div>
    <p class="strip">Classroom prototype uses fictional records and simulated roles. Production authentication and official integrations are outside the demo.</p>`,
  'governance': () => `<div class="gov-layout"><section><h2>Decision and delivery roles</h2><ol class="roles">${roles.map(([role, duty]) => `<li><strong>${role}</strong><span>${duty}</span></li>`).join('')}</ol>
    <p class="minor">Sensitive corrections require independent, authorized review. Technical administrators have no land-decision authority.</p></section>
    <section><h2>Proposed safeguards</h2><div class="security">${safeguards.map(([title, copy]) => `<article class="card"><h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>
    <p class="minor">Institutional review includes personal-data law No. 2024/017 and the FAO tenure guidelines. Compliance remains to be assessed.</p></section></div>
    <div class="gov-strips"><p class="strip"><strong>Leadership</strong> · Set a public-service purpose, remove obstacles and encourage staff to report defects.</p>
    <p class="strip"><strong>Citizen protection</strong> · Assisted access. Agree retention and hosting with the institution.</p></div>`,
  'pilot-plan': () => `<ol class="step-grid five">${milestones.map(([symbol, title, copy], i) => `<li class="card"><div class="step-top"><span class="symbol">${icon(symbol)}</span><span>0${i + 1}</span></div><strong>${title}</strong><p>${copy}</p></li>`).join('')}</ol>
    <section class="adkar"><h2>ADKAR</h2><ol>${adkar.map(([title, copy]) => `<li><strong>${title}</strong><span>${copy}</span></li>`).join('')}</ol></section>
    <p class="strip">Open access after staff can handle difficult cases. Consider expansion after reviewing pilot evidence.</p>`,
  'targets': () => `<div class="targets-toolbar"><div class="legend"><span><i class="baseline"></i>Assumed baseline</span><span><i class="goal"></i>Pilot target</span></div>
    <div class="switch scenario-switch" role="group" aria-label="Pilot target scenario">${scenarios.map((scenario, i) => `<button type="button" aria-pressed="${i === 1}" data-scenario="${i}">${scenario}</button>`).join('')}</div><span class="print-scenarios">Base scenario bars</span></div>
    <div class="target-chart" role="group" aria-label="Four indicators comparing assumed baselines with selected pilot targets. Each row has its own unit and scale." aria-live="polite">${targetRows(1)}</div>
    <p class="strip"><strong>Next step</strong> · Put a cost on avoided pages, visits and repeat submissions using the institution’s own figures.</p>
    <p class="minor">Baselines are assumptions. Targets are goals, not results.</p>`,
  'measurement': () => {
    const { before, after } = targets[0]
    const base = after[1]
    const beforePct = before / COHORT * 100
    const afterPct = base / COHORT * 100
    return `<div class="measurement-grid"><article class="card cohorts"><h2>Comparable cohorts</h2><p><strong>${COHORT}</strong> cases before</p><p><strong>${COHORT}</strong> cases after</p><p>Same eligibility and observation rules.</p></article>
    <article class="card"><h2>What we record</h2>${list(measurement.checks)}</article>
    <article class="card worked"><p class="eyebrow">Worked illustration</p><h2>${beforePct}% → ${afterPct}%</h2><p>If ${before}/${COHORT} become ${base}/${COHORT}, the improvement is <strong>${beforePct - afterPct} percentage points</strong>.</p>
    <p>Approximate ${measurement.confidence}% interval: ${measurement.interval.join('–')} points.</p><p class="minor">Illustration, not a forecast. Shows association, not causation.</p></article></div>
    <p class="strip">A concurrent comparison would strengthen attribution.</p>`
  },
  'team': () => `<div class="team-grid">${team.map((member, i) => `<article class="card team-card"><span class="initials" aria-hidden="true">${member.initials}</span><div><h2>${member.name}</h2><p>${member.role}</p><p class="minor">Slides ${slides.flatMap((slide, n) => slide.speaker === i ? [n + 1] : []).join(', ')}</p></div></article>`).join('')}</div>
    <p class="strip">Built together. Every member presents and introduces their contribution.</p>`,
  'close': (slide) => `<div class="story-copy"><p class="eyebrow">${slide.eyebrow}</p><h1>${slide.title}</h1>
    <ol class="asks"><li>Validate scope with a competent institution.</li><li>Measure the baseline in Soa.</li></ol>
    <p class="closing-line">Behind the next parcel, another family is waiting for an answer.</p>
    <small>Classroom proposal. Fictional demonstration records. No confirmed institutional partner or measured field outcome.</small>
    <div class="questions"><a href="${SITE}"><img width="96" height="96" src="${qr}" alt="QR code for the Digital Cadastre presentation"/></a><strong>Questions?</strong></div>
    </div><figure class="closing-image">${image()}<div class="closing-map">${parcelDrawing('closing', true)}<figcaption>Fictional parcel · ${sourceLinks(['osm'])}</figcaption></div></figure>`,
}

export function renderSlide(index, mode = 'live') {
  const slide = slides[index]
  const full = index === 0 || index === slides.length - 1
  return `<article class="slide ${slide.id} ${full ? 'full' : ''} mode-${mode}" aria-label="Slide ${index + 1} of ${slides.length}">
  ${full ? body[slide.id](slide, index, mode) : `${heading(slide)}<div class="slide-body">${body[slide.id]()}</div>${foot(slide, index)}`}</article>`
}
