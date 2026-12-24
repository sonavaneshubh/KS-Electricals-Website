export interface ServiceData {
  slug: string
  title: string
  shortDescription: string
  intro: string
  scope: string[]
  benefits: string[]
  process: { title: string; description: string }[]
  faqs: { question: string; answer: string }[]
  whatsappMessage: string
  icon: 'zap' | 'sun' | 'file'
  note?: string
}

export const servicesData: ServiceData[] = [
  {
    slug: 'electrical-services',
    title: 'Electrical Services',
    shortDescription:
      'HT/LT electrical works, installations, panel and transformer-related works, cable laying, termination and maintenance.',
    intro:
      'We provide dependable electrical engineering and execution services for industrial, commercial and infrastructure facilities. Our team handles projects from load assessment and installation through testing and maintenance, with an emphasis on safety and workmanship.',
    scope: [
      'HT/LT electrical works',
      'Electrical installations',
      'Industrial electrical solutions',
      'Commercial electrical solutions',
      'Electrical panel-related works',
      'Transformer-related works',
      'Cable laying and termination',
      'Electrical maintenance',
      'Load-related assistance',
    ],
    benefits: [
      'Safety-focused installation practices',
      'Technically sound planning and execution',
      'Coordinated project scheduling',
      'Attention to quality and workmanship',
      'Support for industrial and commercial requirements',
    ],
    process: [
      { title: 'Assessment', description: 'Review site conditions, load requirements and existing electrical infrastructure.' },
      { title: 'Engineering & Planning', description: 'Prepare the scope, layout, material list and execution schedule.' },
      { title: 'Execution', description: 'Carry out installation, cabling, panel and equipment works under safety controls.' },
      { title: 'Testing & Handover', description: 'Conduct testing, inspection and documentation before handover.' },
    ],
    faqs: [
      {
        question: 'What types of electrical works do you undertake?',
        answer:
          'We undertake HT/LT electrical works, electrical installations, industrial and commercial electrical solutions, panel and transformer-related works, cable laying and termination, electrical maintenance and load-related assistance.',
      },
      {
        question: 'Do you handle industrial as well as commercial projects?',
        answer:
          'Yes, we cater to industrial, commercial and infrastructure electrical requirements, tailoring the scope to each site.',
      },
      {
        question: 'How do I request a quotation?',
        answer:
          'Submit the enquiry form on our Contact page with your requirements, or reach out to us by phone or WhatsApp to discuss your project.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical Team, I would like to enquire about your Electrical Services for my project.',
    icon: 'zap',
  },
  {
    slug: 'solar-epc',
    title: 'Solar EPC Services',
    shortDescription:
      'End-to-end solar engineering, procurement, construction, grid connection, testing and operations support.',
    intro:
      'Our Solar EPC services cover the complete project lifecycle — from consultation and site feasibility to system design, procurement, installation, commissioning and operations support. Every system is engineered around the site conditions and the customer’s energy requirements.',
    scope: [
      'Solar consultation',
      'Site feasibility assessment',
      'Solar system design',
      'Engineering',
      'Procurement',
      'Solar installation',
      'Grid-connected systems',
      'Testing and commissioning',
      'Operations and maintenance',
    ],
    benefits: [
      'Site-specific system design',
      'Single-point coordination across EPC stages',
      'Quality-focused installation and commissioning',
      'Grid-connection coordination support',
      'Ongoing operations and maintenance assistance',
    ],
    process: [
      { title: 'Consultation & Feasibility', description: 'Understand energy needs and evaluate site suitability and shadow conditions.' },
      { title: 'Design & Engineering', description: 'Size the system and prepare technical designs and BOQ.' },
      { title: 'Procurement & Installation', description: 'Source equipment and execute mounting, cabling and inverter installation.' },
      { title: 'Commissioning & O&M', description: 'Test, commission, coordinate grid connection and provide maintenance support.' },
    ],
    faqs: [
      {
        question: 'What does Solar EPC include?',
        answer:
          'EPC stands for Engineering, Procurement and Construction. Our scope covers consultation, site feasibility, system design, engineering, procurement, installation, grid-connected systems, testing, commissioning and operations & maintenance.',
      },
      {
        question: 'Do you guarantee specific savings or subsidies?',
        answer:
          'We do not publish unverified subsidy, savings or performance guarantees. Actual generation and financial outcomes depend on site conditions, system configuration, tariff and applicable regulations.',
      },
      {
        question: 'How can I get a solar system quotation?',
        answer:
          'Share your location, approximate monthly consumption or required capacity through our enquiry form, or contact us directly for a discussion.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical Team, I would like to enquire about your Solar EPC Services for my project.',
    icon: 'sun',
    note: 'System performance, savings and any applicable incentives depend on site conditions and applicable authority policies. We do not guarantee specific savings or subsidies.',
  },
  {
    slug: 'ht-lt-liaisoning',
    title: 'HT/LT Liaisoning',
    shortDescription:
      'Coordination and documentation assistance for MSEDCL connections, load enhancements, CEI inspections and energisation.',
    intro:
      'We assist customers with coordination and documentation for HT/LT electrical connections and related processes with the electricity distribution utility. Our role is to support the applicant through preparation, submission and follow-up so requirements are clearly managed.',
    scope: [
      'MSEDCL coordination',
      'New connection assistance',
      'HT/LT connection processes',
      'Load enhancement assistance',
      'Electrical documentation',
      'CEI inspection coordination',
      'Metering and energisation coordination',
    ],
    benefits: [
      'Structured documentation preparation',
      'Clear communication of authority requirements',
      'Coordinated follow-up and status updates',
      'Assistance with inspection scheduling',
      'Support through metering and energisation steps',
    ],
    process: [
      { title: 'Requirement Review', description: 'Understand the load, connection category and site details.' },
      { title: 'Documentation', description: 'Assist in preparing the required forms and supporting documents.' },
      { title: 'Authority Coordination', description: 'Coordinate submissions, clarifications and inspection scheduling with the utility.' },
      { title: 'Status Communication', description: 'Keep the customer informed of progress and next steps.' },
    ],
    faqs: [
      {
        question: 'What is HT/LT liaisoning?',
        answer:
          'It is coordination and assistance with the processes for High Tension (HT) or Low Tension (LT) electricity connections, documentation, inspections and energisation with the electricity distribution authority.',
      },
      {
        question: 'Do you issue approvals or are you a government authority?',
        answer:
          'No. KS Electrical & Liaisoning Solution is a private service provider offering coordination and documentation assistance. Statutory approvals, timelines and decisions rest solely with the relevant authority.',
      },
      {
        question: 'Can you guarantee approval or timelines?',
        answer:
          'No. Approvals and timelines depend on the applicable authority’s requirements, inspections and decisions.',
      },
    ],
    whatsappMessage:
      'Hello KS Electrical Team, I would like to enquire about HT/LT Liaisoning assistance.',
    icon: 'file',
    note: 'Statutory approvals, timelines and decisions are subject to the relevant authority’s requirements. KS Electrical & Liaisoning Solution provides coordination and documentation assistance only and is not a government authority.',
  },
]

export const getServiceBySlug = (slug: string) => servicesData.find((s) => s.slug === slug)
