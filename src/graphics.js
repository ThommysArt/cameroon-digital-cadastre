import maps from './assets/maps.json'

export const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`

export const photoAlt = 'Fictional Nadia holds a folder on a red-earth plot with a house behind her.'

export function globe() {
  return `<div class="globe-intro" aria-hidden="true">
    <div class="globe-text"><span class="eyebrow">A fictional story · Cameroon</span><strong>Somewhere on this planet,<br/>a family is building its future.</strong><span>ECE École d’Ingénieurs · Option B</span></div>
    <svg class="globe" viewBox="0 0 640 640">
      <defs><clipPath id="globe-edge"><circle cx="320" cy="320" r="290"/></clipPath><radialGradient id="ocean"><stop stop-color="#375749"/><stop offset="1" stop-color="#182e25"/></radialGradient></defs>
      <circle cx="320" cy="320" r="290" fill="url(#ocean)" stroke="#77a287" stroke-width="2"/>
      <g clip-path="url(#globe-edge)"><g fill="none" stroke="#799e85" opacity=".42">
        <ellipse cx="320" cy="320" rx="213" ry="290"/><ellipse cx="320" cy="320" rx="111" ry="290"/>
        <path d="M25 320h590M25 210q295 65 590 0M25 430q295-65 590 0M320 30v580"/>
      </g><g class="globe-land"><path d="${maps.africa}" fill="#9db99b" stroke="#2d4d3c" stroke-width="1"/><path d="${maps.cameroon}" fill="#db916e" stroke="#fff1df" stroke-width="2"/></g></g>
    </svg>
  </div>`
}

const planA = 'M228 184 483 134 567 368 271 406Z'
const planB = 'M386 219 655 154 767 375 468 445Z'

export function parcelDrawing(id, close = false) {
  return `<svg class="parcel-map" viewBox="0 0 900 540" role="img" aria-label="${close ? 'One fictional parcel outlined over a simplified street map.' : 'Two fictional parcel plans overlap in the hatched area of a simplified street map.'}">
  <defs>
    <linearGradient id="land-${id}" x2="1" y2="1"><stop stop-color="#203d32"/><stop offset="1" stop-color="#446049"/></linearGradient>
    <pattern id="grid-${id}" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" fill="none" stroke="#afcab0" stroke-opacity=".25" stroke-width=".8"/></pattern>
    <pattern id="hatch-${id}" width="13" height="13" patternTransform="rotate(35)" patternUnits="userSpaceOnUse"><path d="M0 0V13" stroke="#f3bd91" stroke-width="4"/></pattern>
    <clipPath id="clip-${id}"><path d="${planB}"/></clipPath>
  </defs>
  <rect width="900" height="540" fill="url(#land-${id})"/>
  <rect width="900" height="540" fill="url(#grid-${id})"/>
  <path d="${maps.roads}" fill="none" stroke="#9bb192" stroke-opacity=".42" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
  <path class="plan plan-a" pathLength="1" d="${planA}" fill="#9ebc82" fill-opacity=".29" stroke="#d4e7a7" stroke-width="4"/>
  ${close ? '' : `<path class="plan plan-b" pathLength="1" d="${planB}" fill="#bf805d" fill-opacity=".23" stroke="#e9a47e" stroke-width="4"/>
  <path class="overlap" d="${planA}" fill="url(#hatch-${id})" clip-path="url(#clip-${id})"/>
  <g fill="#fffae9" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="500" paint-order="stroke" stroke="#244137" stroke-width="5"><text x="284" y="249">NADIA</text><text x="586" y="302">STRANGER</text></g>`}
</svg>`
}

export function country(name) {
  return `<svg class="country" viewBox="0 0 130 130" role="img" aria-label="Outline of ${name}"><path d="${maps[name]}" fill="currentColor"/></svg>`
}
