import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { HomePage } from './pages/Home'
import { AboutPage } from './pages/About'
import { ServicesPage } from './pages/Services'
import { ServiceDetailPage } from './pages/ServiceDetail'
import { ProjectsPage } from './pages/Projects'
import { ProjectDetailPage } from './pages/ProjectDetail'
import { ClientsPage } from './pages/Clients'
import { GalleryPage } from './pages/Gallery'
import { DocumentsPage } from './pages/Documents'
import { ContactPage } from './pages/Contact'
import { PrivacyPage } from './pages/Privacy'
import { NotFoundPage } from './pages/NotFound'
import { LanguageProvider } from './config/i18n'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'services/:slug', element: <ServiceDetailPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:slug', element: <ProjectDetailPage /> },
      { path: 'clients', element: <ClientsPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'documents', element: <DocumentsPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <RouterProvider router={router} />
  </LanguageProvider>
)
