export type ServiceIcon = 'zap' | 'sun' | 'file' | 'clipboard' | 'factory'

export interface ServiceData {
  slug: string
  code: string
  title: string
  shortDescription: string
  intro: string
  scope: string[]
  benefits: string[]
  process: { title: string; description: string }[]
  faqs: { question: string; answer: string }[]
  whatsappMessage: string
  icon: ServiceIcon
  note?: string
}

export const servicesData: ServiceData[] = [
  {
    slug: 'electrical-engineering',
    code: 'A',
    title: 'Electrical Engineering',
    shortDescription:
      'HT/LT electrical work, installations, panel work, maintenance and testing & commissioning.',
    intro:
      'We provide electrical engineering and execution services for residential, commercial and industrial requirements in Nashik, covering installation, panel work, maintenance and testing & commissioning with emphasis on safety and workmanship.',
    scope: [
      'HT / LT Electrical Work',
      'Electrical Installation',
      'Electrical Maintenance',
      'Electrical Panel Work',
      'Electrical Testing & Commissioning',
    ],
    benefits: [
      'Safety-focused installation and maintenance practices',
      'Technically planned execution suited to the site load',
      'Coordinated testing and commissioning before handover',
      'Clear communication at every stage of work',
    ],
    process: [
      { title: 'Assessment', description: 'Review site conditions, load requirements and existing electrical infrastructure.' },
      { title: 'Planning', description: 'Finalise scope, layout, material list and execution schedule.' },
      { title: 'Execution', description: 'Carry out installation, panel and cabling work under safety controls.' },
      { title: 'Testing & Handover', description: 'Test, inspect and document the completed work before handover.' },
    ],
    faqs: [
      {
        question: 'What electrical engineering services do you provide?',
        answer:
          'HT / LT electrical work, electrical installation, electrical maintenance, electrical panel work and electrical testing & commissioning.',
      },
      {
        question: 'How can I request a quotation?',
        answer:
          'Use the Request a Quotation form on our Contact page, or call / WhatsApp 8007089908 with your site details and requirement.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about your Electrical Engineering services.',
    icon: 'zap',
  },
  {
    slug: 'solar-epc',
    code: 'B',
    title: 'Solar EPC Solutions',
    shortDescription:
      'Residential, commercial, industrial and rooftop on-grid solar systems with net metering coordination.',
    intro:
      'Our Solar EPC solutions cover system design, procurement, installation, grid connection coordination and net metering assistance for residential, commercial and industrial sites, engineered around the site conditions and energy requirement.',
    scope: [
      'Residential Solar',
      'Commercial Solar',
      'Industrial Solar',
      'Rooftop Solar Projects',
      'On-Grid Solar Systems',
      'Net Metering',
    ],
    benefits: [
      'Site-specific system sizing and layout',
      'Single-point coordination across EPC stages',
      'Grid connection and net metering coordination support',
      'Quality-focused installation and commissioning',
    ],
    process: [
      { title: 'Consultation & Feasibility', description: 'Understand energy needs and evaluate roof/site suitability.' },
      { title: 'Design & Engineering', description: 'Size the system and prepare the technical design and BOQ.' },
      { title: 'Procurement & Installation', description: 'Source equipment and execute mounting, cabling and inverter installation.' },
      { title: 'Commissioning & Net Metering', description: 'Test, commission and coordinate grid connection and net metering processes.' },
    ],
    faqs: [
      {
        question: 'What does Solar EPC include?',
        answer:
          'Engineering, procurement and construction of residential, commercial, industrial and rooftop on-grid solar systems, along with net metering coordination.',
      },
      {
        question: 'Do you guarantee specific savings or subsidies?',
        answer:
          'We do not publish unverified subsidy, savings or performance guarantees. Actual generation and outcomes depend on site conditions, system configuration, tariff and applicable regulations.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about your Solar EPC solutions.',
    icon: 'sun',
    note: 'System performance, savings and any applicable incentives depend on site conditions and applicable authority policies. We do not guarantee specific savings or subsidies.',
  },
  {
    slug: 'electrical-drawing-approval',
    code: 'C',
    title: 'Electrical Drawing & Approval',
    shortDescription:
      'SLD preparation, electrical layouts and drawing/plan approval coordination for CEI, DG sets and electrical plans.',
    intro:
      'We assist with preparation and coordination of electrical drawings and approval documentation — including single-line diagrams, layouts, CEI drawings, generating set plans and electrical plan submissions.',
    scope: [
      'SLD Preparation',
      'Electrical Layout',
      'CEI Drawing Approval',
      'Generating Set Plan Approval',
      'Electrical Plan Approval',
    ],
    benefits: [
      'Clear and structured technical drawings',
      'Assistance with documentation and submission preparation',
      'Coordination of clarifications and follow-up',
      'Support aligned with applicable authority requirements',
    ],
    process: [
      { title: 'Requirement Review', description: 'Review load details, site plan and applicable drawing requirements.' },
      { title: 'Drawing Preparation', description: 'Prepare SLD, electrical layout and supporting plan documents.' },
      { title: 'Submission Coordination', description: 'Assist with submission, clarifications and follow-up documentation.' },
      { title: 'Status Communication', description: 'Keep the applicant informed of progress and next steps.' },
    ],
    faqs: [
      {
        question: 'Do you issue drawing approvals?',
        answer:
          'No. We assist with preparing and coordinating drawings and documentation. Statutory approvals are issued only by the concerned authority, and timelines or decisions rest solely with that authority.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about Electrical Drawing & Approval assistance.',
    icon: 'clipboard',
    note: 'Drawing preparation and submission coordination only. Statutory approvals are issued by the concerned authority; we do not issue approvals or guarantee timelines.',
  },
  {
    slug: 'msedcl-liaisoning',
    code: 'D',
    title: 'MSEDCL Liaisoning Services',
    shortDescription:
      'Process coordination and documentation assistance for connections, net metering, testing, load extension and reports.',
    intro:
      'Liaisoning is a process coordination and documentation service. We assist applicants with preparing and following up on MSEDCL connection, metering, testing, load extension and work completion documentation so requirements are clearly managed.',
    scope: [
      'New Connection Liaisoning',
      'Solar Net Metering',
      'Meter Testing',
      'CT / PT Testing',
      'Load Extension',
      'Meter Installation Coordination',
      'Work Completion Report',
    ],
    benefits: [
      'Structured documentation preparation',
      'Clear communication of authority requirements',
      'Coordinated follow-up and status updates',
      'Assistance with testing and inspection scheduling',
      'Support through metering and completion report steps',
    ],
    process: [
      { title: 'Requirement Review', description: 'Understand the load, connection category and site details.' },
      { title: 'Documentation', description: 'Assist in preparing forms and supporting documents.' },
      { title: 'Authority Coordination', description: 'Coordinate submissions, clarifications and testing / inspection scheduling.' },
      { title: 'Status Communication', description: 'Keep the applicant informed of progress and next steps.' },
    ],
    faqs: [
      {
        question: 'What is MSEDCL liaisoning?',
        answer:
          'It is coordination and documentation assistance for electricity connection and related processes with the distribution utility, such as new connections, net metering, meter / CT / PT testing, load extension and work completion reports.',
      },
      {
        question: 'Are you a government authority or an official MSEDCL partner?',
        answer:
          'No. KS Electrical & Liaisoning Solution Nashik is a private service provider offering process coordination and documentation assistance. We do not claim any official partnership or authorisation without documentary proof.',
      },
      {
        question: 'Can you guarantee approval or timelines?',
        answer:
          'No. Approvals, requirements and timelines depend solely on the relevant authority’s rules, inspections and decisions.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about MSEDCL Liaisoning services.',
    icon: 'file',
    note: 'Liaisoning is process coordination and documentation assistance only. We are not a government authority and do not claim official partnership or authorisation with MSEDCL, CEI or other bodies without proof. Approvals and timelines rest solely with the concerned authority.',
  },
  {
    slug: 'industrial-electrical',
    code: 'E',
    title: 'Industrial Electrical Services',
    shortDescription:
      'HT consumer work, transformer and substation works, industrial electrical projects and documentation.',
    intro:
      'We support industrial facilities with HT consumer work, transformer and substation-related works, industrial electrical project execution and the documentation required for industrial electrical systems.',
    scope: [
      'HT Consumer Work',
      'Transformer Related Work',
      'Substation Work',
      'Industrial Electrical Projects',
      'Electrical Documentation',
    ],
    benefits: [
      'Industrial-focused electrical planning and execution',
      'Coordinated transformer and substation-related work',
      'Documentation support for industrial electrical systems',
      'Attention to safety and operational requirements',
    ],
    process: [
      { title: 'Site & Load Study', description: 'Review industrial load, infrastructure and operational constraints.' },
      { title: 'Engineering & Documentation', description: 'Prepare scope, drawings and required technical documentation.' },
      { title: 'Execution', description: 'Carry out HT consumer, transformer and substation-related works safely.' },
      { title: 'Testing & Handover', description: 'Verify installations, complete documentation and hand over.' },
    ],
    faqs: [
      {
        question: 'Do you undertake substation and transformer-related work?',
        answer:
          'Yes, within our available capability and applicable licences. Share your requirement so we can review the scope and confirm feasibility.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical & Liaisoning Solution Nashik, I would like to enquire about Industrial Electrical services.',
    icon: 'factory',
  },
]

export const getServiceBySlug = (slug: string) => servicesData.find((s) => s.slug === slug)
