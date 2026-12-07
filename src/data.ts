export const sources = {
  ins: {
    title: 'INS · EESI3 housing data',
    detail: '2021 survey, table 2.10, PDF page 46. Weighted national household estimates.',
    url: 'https://ins-cameroun.cm/wp-content/uploads/2023/11/EESI3_Rapport-principal_Emploi_VF_28_09_2023_1.pdf#page=46',
  },
  soa: {
    title: 'Plateforme Urbaine · Soa phase III report',
    detail: '2025, figures 2–3 on page 11. Operational observations on pages 17–19.',
    url: 'https://plateforme-urbaine.cm/files/rapport-phase-iii-light-67b5bef70d17f046643093.pdf#page=11',
  },
  ministry: {
    title: 'MINDCAF · Overlaps and double allocations',
    detail: 'Ministry acknowledgment of parcel overlaps, double allocations and double demarcations.',
    url: 'https://mindcaf.gov.cm/fr/publications/371/',
  },
  court: {
    title: 'Supreme Court · Opening address',
    detail: '25 February 2026. Judicial observations on conflicting records and decisions.',
    url: 'https://coursupreme.cm/publication/detail/ND/ALLOCUTION%20DU%20PREMIER%20PRESIDENT%20DE%20LA%20COUR%20SUPREME%20-%20AUDIENCE%20SOLENNELLE%20DE%20RENTREE%20DE%20LA%20COUR%20SUPREME%20DU%2025%20FEVRIER%202026',
  },
  guide: {
    title: 'MINDCAF · Guide de l’usager',
    detail: '2022 edition, pages 111–112 on the existing-title information certificate.',
    url: 'https://www.mindcaf.gov.cm/media/filer_public/1f/30/1f3022e0-2d40-44bd-9e7d-c8d576217e63/guide_de_lusager.pdf#page=111',
  },
  fit: {
    title: 'FIG and World Bank · Fit-for-Purpose Land Administration',
    detail: '2014, section 3. Incremental implementation adapted to institutional needs.',
    url: 'https://www.fig.net/resources/publications/figpub/pub60/figpub60.pdf#page=10',
  },
  adkar: {
    title: 'Prosci · The ADKAR model',
    detail: 'Awareness, Desire, Knowledge, Ability and Reinforcement.',
    url: 'https://www.prosci.com/methodology/adkar',
  },
  wilson: {
    title: 'NIST · Confidence intervals for binomial proportions',
    detail: 'Wilson method used in the report’s conditional worked example.',
    url: 'https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm',
  },
}

export const cases = [
  {
    label: 'Consistent', icon: 'circle-check', tone: 'good',
    result: 'Authorized response', detail: 'The reviewer signs off and cites the register extract and survey plan.',
  },
  {
    label: 'Missing source', icon: 'archive', tone: 'warn',
    result: 'Verification limited', detail: 'The response explains which file could not be found and assigns a search.',
  },
  {
    label: 'Conflict', icon: 'git-compare', tone: 'conflict',
    result: 'Referred for review', detail: 'Both records stay linked for competent review. The legal question stays open.',
  },
]

export const targets = [
  { label: 'Avoidable resubmissions', before: 80, after: [60, 40, 20], max: 200, unit: 'cases' },
  { label: 'New paper', before: 2400, after: [2000, 1600, 1400], max: 2400, unit: 'pages' },
  { label: 'Status-only visits', before: 300, after: [225, 120, 84], max: 300, unit: 'visits' },
  { label: 'Complete evidence inventories', before: 100, after: [160, 190, 196], max: 200, unit: 'cases' },
]


export const milestones = [
  ['handshake', 'Agree the scope', 'Name the responsible office'],
  ['scan-line', 'Digitize active files', 'Link copies to originals'],
  ['shield-check', 'Test internal review', 'Rehearse difficult cases'],
  ['messages-square', 'Open citizen access', 'Open the assisted desk'],
  ['chart-no-axes-combined', 'Evaluate the pilot', 'Review before expanding'],
]

Object.assign(sources, {
  procurement: {
    title: 'MINHDU · Initial selection notice',
    detail: '2 June 2026. Notice 0084/E/2/ASI/MINHDU/PVGFD/CSPM/CCCM-AG/2026, equipment for digital land services.',
    url: "https://new.armp.cm/details?id_publication=6404&type_publication=AMI",
  },
  digital: {
    title: 'MINDCAF · Land digitalization workshop',
    detail: '16 October 2026. Platform scoping workshop with Orange Cameroon.',
    url: 'https://www.mindcaf.gov.cm/fr/publications/395/',
  },
  course: {
    title: 'Rosenwald · ECE course frameworks',
    detail: 'Digital Transformation and Business Models (2026), GRC solutions. Data model, pp. 146–156. Assessment, pp. 237–239.',
  },
  law: {
    title: 'Cameroon · Law No. 2024/017',
    detail: 'Personal data protection, 23 December 2024.',
    url: 'https://www.prc.cm/en/news/the-acts/laws/7602-law-no-2024-017-of-23-december-2024-to-authorize-the-president-of-the-republic-to-ratify-the-beijing-treaty-on-audio-visual-performances-adopted-in-beijing-china-on-24-june-2019',
  },
  fao: {
    title: 'FAO · Voluntary tenure guidelines',
    detail: 'Voluntary Guidelines on the Responsible Governance of Tenure, first revision (2022).',
    url: 'https://doi.org/10.4060/i2801e',
  },
  newcombe: {
    title: 'Newcombe · Difference of independent proportions',
    detail: 'Statistics in Medicine 17(8), 873–890 (1998), method 10.',
    url: 'https://doi.org/10.1002/%28SICI%291097-0258%2819980430%2917%3A8%3C873%3A%3AAID-SIM779%3E3.0.CO%3B2-I',
  },
  tanzania: {
    title: 'USAID · The Evolution of MAST',
    detail: 'July 2022 case study, p. 7. Cost to produce a Certificate of Customary Right of Occupancy (CCRO) by the end of Land Tenure Assistance, versus traditional methods.',
    url: 'https://www.land-links.org/wp-content/uploads/2022/07/Case-Study-Evolution-of-MAST-July-2022.pdf#page=9',
  },
  rwanda: {
    title: 'Rwanda · Programme closure remarks',
    detail: 'Ministry of Environment. National Land Tenure Regularisation Programme and citizen participation.',
    url: 'https://www.environment.gov.rw/news-detail/remarks-by-minister-biruta-at-land-tenure-regularisation-programme-closure-workshop-1',
  },
  india: {
    title: 'Karnataka · Bhoomi',
    detail: 'Government of Karnataka, Bagalkote district. Digitization of existing records and delivery through citizen kiosks.',
    url: 'https://bagalkot.nic.in/en/bhoomi/',
  },
  osm: {
    title: 'Map data © OpenStreetMap contributors',
    detail: 'Simplified streets with fictional parcel outlines.',
    url: 'https://www.openstreetmap.org/copyright',
  },
})

export const INS = { titled: 18.1, ownedNoTitle: 47.7, urbanTitled: 22.3, ruralTitled: 12.4, households: 8738 }
export const SOA = { properties: 6050, built: 5495, unbuilt: 555, ownerDeclarations: 3473,
  title: 1097, applicationInProgress: 1248, noTitle: 864, noAnswer: 264 }
export const COHORT = 200
export const SITE = 'https://cameroon-digital-cadastre.vercel.app'
export const TANZANIA = { traditional: 40, endOfProgram: 7.85 }
export const scenarios = ['Conservative', 'Base', 'Stretch']

// Names transcribed from the group 5 photo. Speaker assignments are proposed.
export const team = [
  { name: 'Keabou Nguematio Thomson', initials: 'KNT', role: 'Research and evidence' },
  { name: 'Takem II Emmanuel Tobie', initials: 'TET', role: 'Workflow and data model' },
  { name: 'Umar Muhammad Sani', initials: 'UMS', role: 'Business model' },
  { name: 'Abdullahi Bello', initials: 'AB', role: 'Technology design' },
  { name: 'Kamelieu Nguemeni Warel Joris', initials: 'KNWJ', role: 'Governance, security, measurement and change management' },
]

export const canvas = [
  ['partners', 'Partners', 'handshake', ['Ministry · Communes', 'Surveyors · Referral bodies']],
  ['activities', 'Activities', 'list-checks', ['Configure workflow', 'Train and support staff']],
  ['resources', 'Resources', 'layers', ['Review tools', 'Staff and data model']],
  ['value', 'Value', 'file-check', ['Traceable answers', 'Reusable evidence']],
  ['relationships', 'Relationships', 'users-round', ['Named service owner', 'Quarterly reviews']],
  ['channels', 'Channels', 'monitor', ['Desk · Web', 'Staff training']],
  ['customers', 'Customers', 'landmark', ['Land institution pays', 'Commune expansion', 'Citizens and staff use']],
  ['costs', 'Costs', 'settings-2', ['Setup · Training · Hosting · Support · Field checks']],
  ['revenue', 'Revenue', 'receipt-text', ['Setup fee · Annual support · Optional integration']],
]

export const slides = [
  { id: 'the-story', title: 'She paid for the land. So did he.', eyebrow: 'A fictional story near Yaoundé', time: 75, speaker: 0,
    notes: '[Earth appears.] Somewhere on this planet, a family is building its future. From here, we cannot see them. [Zoom through Africa into Cameroon.] Come closer. Imagine their home. On a doorway, pencil marks show how much a child has grown. In a safe place, a folder holds the documents they believe protect that home.' },
  { id: 'two-folders', title: 'Two people. Two folders.', eyebrow: 'A fictional story', time: 50, speaker: 0, refs: ['osm'],
    notes: '[Parcel outlines appear.] Then another person arrives. They have documents too. For the same land. Perhaps they also have a family waiting to build a future there. [Pause.] Two people. Two folders. Who can give them an answer they can trust?' },
  { id: 'why-hard', title: 'The evidence is scattered. Records disagree.', eyebrow: 'The evidence', time: 60, speaker: 0, refs: ['ins', 'soa', 'ministry', 'court'],
    notes: 'An official wants to help. But the evidence may be scattered across files and offices, with records that disagree. [NEW] The numbers show why. Fewer than one household in five owns with a title. In Soa’s own survey, about a third of declared owners reported holding one. And the Ministry and the Supreme Court both acknowledge overlapping parcels and contradictory decisions. These figures describe the problem; they do not measure disputes in Soa, and we will not pretend they do.' },
  { id: 'the-idea', title: 'Help one family. Improve the system for the next.', eyebrow: 'The value proposition', time: 60, speaker: 1,
    notes: 'Our idea begins here. What if helping one family verify its records could also improve the system for the next family? Citizens bring information they already hold. Officials examine the sources and follow a clear process when evidence conflicts. Specialist teams integrate reviewed information and investigate the remaining gaps. Each case can leave behind an accountable response, and evidence someone else can reuse. We propose to test this approach in Soa before expanding it.' },
  { id: 'case-flow', title: 'One case, start to finish.', eyebrow: 'Case workflow and data', time: 75, speaker: 1, refs: ['course'],
    notes: '[NEW] Here is one case from start to finish. Nadia brings her papers. We link them to official references; a name match is never enough. An examiner checks the sources and records what is consistent, what is missing and what conflicts. If two plans overlap, both versions are preserved and sent to competent review. An authorized official signs the response. Only then does a specialist team update the record. Three outcomes: consistent, missing, conflicting. In every one, she gets an answer she can follow.' },
  { id: 'proven-elsewhere', title: 'Methods that have already worked.', eyebrow: 'Precedents abroad', time: 60, speaker: 0, refs: ['tanzania', 'rwanda', 'india'],
    notes: `Our approach builds on methods that have already worked elsewhere. In Tanzania, USAID reported a cost of ${TANZANIA.endOfProgram} dollars per customary occupancy certificate by the end of its Land Tenure Assistance project, versus about ${TANZANIA.traditional} dollars using traditional methods. The project used participatory mapping and mobile tools. Rwanda demonstrated that community participation could support registration at national scale. India’s Bhoomi digitized existing records and gave citizens access through kiosks. For Soa, our hypothesis is straightforward: reuse reliable evidence, preserve each verification, and direct specialist work toward the gaps. The pilot will measure how much this saves while maintaining the quality required for public land administration.` },
  { id: 'business-model', title: 'Who pays, and for what?', eyebrow: 'Business Model Canvas', time: 90, speaker: 2, refs: ['procurement', 'digital'],
    notes: '[NEW] Who pays? The institution. We are a service provider: we configure workflows, organize evidence, train staff and support operations, under an institutional agreement. The citizen is the user, not the customer. Our value to the institution is fewer repeated submissions, less paper, auditable decisions and evidence it can reuse. Our costs are setup, training, hosting and support. We position ourselves next to the Ministry’s digitalization program, as a workflow layer, not a rival. Pricing will be set only after we validate the scope with a competent institution.' },
  { id: 'technology', title: 'AI assists. Officials decide.', eyebrow: 'Proposed technology', time: 75, speaker: 3,
    notes: '[NEW] The platform is simple: a cloud case system with individual accounts, role permissions and a full audit log, connected to the institution’s existing title and parcel systems. AI has one job: help examiners work faster. It reads documents, proposes parcel matches, and flags overlaps and inconsistencies. It never decides. A designated public authority approves every response, and every AI suggestion can be reviewed and overridden.' },
  { id: 'governance', title: 'Trust is the product.', eyebrow: 'Governance, security and leadership', time: 75, speaker: 4, refs: ['course', 'law', 'fao'],
    notes: '[NEW] Trust is the product. Examiners prepare findings, public authorities decide, and integration staff apply reviewed updates. Sensitive corrections get independent review. Every action is logged, earlier versions are protected, and disclosure is limited; a case number alone never reveals a record. Cameroon’s 2024 personal-data law is part of the institutional review. Technical administrators have no authority over land decisions. Leadership means a clear public-service purpose, and making it safe for staff to report defects.' },
  { id: 'pilot-plan', title: 'Roll out only when ready.', eyebrow: 'Soa pilot and change management', time: 60, speaker: 4, refs: ['fit', 'adkar'],
    notes: '[NEW] We roll out only when ready. First we agree the scope with the responsible office. Then we digitize active files. Staff practice difficult cases before any citizen touches the system. We apply ADKAR: explain the need, involve staff in the design, teach their tasks, practice, and reinforce with feedback and quality reviews. We expand only when staff can run it and the data support it.' },
  { id: 'targets', title: 'What should improve?', eyebrow: `Soa pilot · Per ${COHORT} comparable requests`, time: 75, speaker: 4,
    notes: '[NEW] Per two hundred comparable requests: repeated paperwork from eighty cases to forty. Paper from twenty-four hundred pages to sixteen hundred. Status-only visits from three hundred to one hundred twenty. Complete evidence inventories from one hundred to one hundred ninety. These baselines are assumptions and these targets are goals, not results. The pilot exists to measure them, and to put a cost on each avoided page and visit with the institution’s own figures.' },
  { id: 'measurement', title: 'How we will know.', eyebrow: 'Evaluation design', time: 50, speaker: 4, refs: ['wilson', 'newcombe'],
    notes: '[NEW] We compare two cohorts of two hundred cases with the same rules. If we observe eighty repeat cases before and forty after, the improvement is twenty percentage points, with an interval of about eleven to twenty-eight. That shows an association, not proof of cause, and we will say so. Unknown outcomes are never counted as successes.' },
  { id: 'team', title: 'Five people, six responsibilities.', eyebrow: 'Group 5 · The team', time: 30, speaker: null,
    notes: '[NEW] Each of us owned one part of this proposal, and we built it together. [Each member names their own area in one sentence.]' },
  { id: 'close', title: 'We ask for two things.', eyebrow: 'Digital cadastre · Cameroon', time: 40, speaker: 2,
    notes: '[NEW] We ask for two things: validate the scope with a competent institution, and measure the baseline in Soa. [Pause.] Because behind the next parcel on the screen, there is another family waiting for an answer.' },
]

export const flow = [
  ['inbox', 'Contribute', 'Documents and claims'],
  ['files', 'Associate', 'Title and parcel IDs'],
  ['scan-search', 'Verify', 'Official sources'],
  ['git-compare', 'Handle conflicts', 'Preserve both versions'],
  ['stamp', 'Respond', 'Authorized decision'],
  ['layers', 'Integrate', 'Versioned update'],
]
export const layers = ['Submission', 'Verified evidence', 'Authorized outcome', 'Integration record']

export const adkar = [
  ['Awareness', 'Explain the need'], ['Desire', 'Co-design with staff'], ['Knowledge', 'Teach each role'],
  ['Ability', 'Practice difficult cases'], ['Reinforcement', 'Feedback and quality reviews'],
]

export const roles = [
  ['Sponsor', 'Coordinates institutions'], ['Service owner', 'Maintains quality'],
  ['Examiners', 'Prepare findings'], ['Designated public authority', 'Approves decisions'],
  ['Integration staff', 'Apply reviewed updates'],
]
export const safeguards = [
  ['Confidentiality', 'Individual accounts, role permissions and limited disclosure. A case reference alone never exposes records.'],
  ['Integrity', 'Protect sources and earlier versions. Attribute actions and version updates.'],
  ['Availability', 'Test recovery and reconcile outage records.'],
]

export const measurement = {
  checks: ['Log every eligible arrival.', 'Report enrolled, observed, open and unknown cases. Unknown is never success.',
    'Review avoidability independently.', 'Record complexity, channel and examiner.'],
  interval: [11.1, 28.5],
  confidence: 95,
}

// Additional detail for rehearsals and the notes export.
export const detailBySlide = {
  'two-folders': ['Fictional claims. The optional flyover uses Natural Earth country outlines, geoBoundaries region polygons and OpenStreetMap street data via OpenMapTiles.'],
  'why-hard': [
    `INS interviewed ${INS.households.toLocaleString('en-US')} households. With-title rates were ${INS.urbanTitled}% urban and ${INS.ruralTitled}% rural. Occupancy is measured by household, not by land area.`,
    `Soa surveyed ${SOA.properties.toLocaleString('en-US')} properties (${SOA.built.toLocaleString('en-US')} built and ${SOA.unbuilt} unbuilt). The donut uses only built-property records with a self-declared owner.`,
  ],
  'case-flow': cases.map(({ label, detail }) => `${label}: ${detail}`).concat('Case progress, evidence quality and legal status are separate fields. Closing service work or referring an issue leaves the legal question open.'),
  'business-model': ['Optional integration and annual support are revenue streams. Cost drivers include the implementation team, hosting, security, training, a support desk and targeted field verification. Potential partners include qualified surveyors, hosting providers and competent referral authorities.', 'Price ranges, procurement eligibility and commercial feasibility require validation with an institution. Expansion would depend on the pilot evidence.'],
  technology: ['Keep source provenance, versions, coordinate reference systems and precision. Export documented formats. Connect to the institution’s title and parcel systems and reuse identifiers. Limit SMS content to status notices.', 'Each AI suggestion is logged, reviewable and overridable. AI assists examiners and never decides. Optional future inputs include GNSS or drone survey data for geographic gaps. The classroom prototype simulates roles and records.'],
  governance: safeguards.map(([title, detail]) => `${title}: ${detail}`).concat('Sensitive corrections need independent authorized review. Technical administrators have no land-decision authority. Agree hosting and retention with the institution. Cameroon’s personal-data law and the FAO tenure guidelines inform institutional review.'),
  measurement: measurement.checks.concat('A concurrent comparison would strengthen attribution. The worked interval assumes independent cohorts.'),
}
