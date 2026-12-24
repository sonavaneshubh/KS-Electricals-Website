import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Language = 'en' | 'mr'

const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Our Services',
    'nav.projects': 'Our Projects',
    'nav.clients': 'Our Clients',
    'nav.gallery': 'Gallery',
    'nav.documents': 'Company Documents',
    'nav.contact': 'Contact Us',
    'nav.viewAllServices': 'View All Services',
    'nav.whatWeDo': 'What We Do',
    'nav.navigation': 'Navigation',
    'common.getAQuote': 'Get a Quote',
    'common.requestQuotation': 'Request a Quotation',
    'common.callNow': 'Call Now',
    'common.whatsapp': 'WhatsApp',
    'common.contactUs': 'Contact Us',
    'common.exploreServices': 'Explore Our Services',
    'common.viewAllProjects': 'View All Projects',
    'common.learnMore': 'Learn More',
    'hero.tagline': 'POWERING YOUR FUTURE',
    'hero.subtitle': 'Professional Electrical, Solar EPC & Liaisoning Solutions',
    'hero.heading': 'Powering Your Future – Electrical & Solar Engineering Solutions',
    'hero.badge': 'Electrical Engineering · Solar EPC · MSEDCL Liaisoning',
    'home.aboutCompany': 'About the Company',
    'home.services': 'Our Services',
    'home.projects': 'Our Projects',
    'home.whyChooseUs': 'Why Choose Us',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy Policy',
    'footer.disclaimer': 'Liaisoning is a coordination & documentation service. Statutory approvals rest with the relevant authority.',
  },
  mr: {
    'nav.home': 'मुख्य पेज',
    'nav.about': 'आमच्याबद्दल',
    'nav.services': 'आमच्या सेवा',
    'nav.projects': 'आमचे प्रोजेक्ट्स',
    'nav.clients': 'आमचे ग्राहक',
    'nav.gallery': 'फोटो गॅलरी',
    'nav.documents': 'कंपनी कागदपत्रे',
    'nav.contact': 'संपर्क करा',
    'nav.viewAllServices': 'सर्व सेवा पाहा',
    'nav.whatWeDo': 'आम्ही काय करतो',
    'nav.navigation': 'नेव्हिगेशन',
    'common.getAQuote': 'कोटेशन मागवा',
    'common.requestQuotation': 'कोटेशन विनंती',
    'common.callNow': 'आता कॉल करा',
    'common.whatsapp': 'व्हॉट्सअॅप',
    'common.contactUs': 'संपर्क करा',
    'common.exploreServices': 'आमच्या सेवा पाहा',
    'common.viewAllProjects': 'सर्व प्रोजेक्ट्स पाहा',
    'common.learnMore': 'अधिक जाणून घ्या',
    'hero.tagline': 'तुमचे भविष्य उजळवत आहोत',
    'hero.subtitle': 'व्यावसायिक इलेक्ट्रिकल, सोलार EPC व लायझनिंग सेवा',
    'hero.heading': 'तुमचे भविष्य उजळवत आहोत – इलेक्ट्रिकल व सोलार अभियांत्रिकी उपाय',
    'hero.badge': 'इलेक्ट्रिकल अभियांत्रिकी · सोलार EPC · MSEDCL लायझनिंग',
    'home.aboutCompany': 'कंपनीची ओळख',
    'home.services': 'आमच्या सेवा',
    'home.projects': 'आमचे प्रोजेक्ट्स',
    'home.whyChooseUs': 'आम्ही का निवडावे',
    'footer.quickLinks': 'झटपट दुवे',
    'footer.services': 'सेवा',
    'footer.contact': 'संपर्क',
    'footer.privacy': 'गोपनीयता धोरण',
    'footer.disclaimer': 'लायझनिंग म्हणजे प्रक्रिया समन्वय व दस्तऐवजीकरण सेवा. कायदेशीर मंजुरी संबंधित प्राधिकरणाकडे असते.',
  },
} as const

export type TranslationKey = keyof (typeof translations)['en']

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('ks-language')
    return saved === 'mr' ? 'mr' : 'en'
  })

  useEffect(() => {
    localStorage.setItem('ks-language', language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key) => translations[language][key],
    }),
    [language]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
