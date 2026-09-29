import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from '@/lib/router'
import { Toaster } from 'react-hot-toast'

// Componentes
import Header from '@components/Header/Header'
import Loading from '@components/Common/Loading'
import DisclaimerModal from '@components/DisclaimerModal/DisclaimerModal'
import FloatingHomeButton from '@components/Common/FloatingHomeButton'
import GalaxyIntro from '@components/GalaxyIntro/GalaxyIntro'

// Hooks
import { useTools } from '@hooks/useTools'
import { useDisclaimer } from '@hooks/useDisclaimer'

// Estilos
import './App.css'
import './styles/maltego-theme.css'

const GalaxyView = lazy(() => import('@components/GalaxyView/GalaxyView'))
const ResearchCenter = lazy(() => import('@components/ResearchCenter/ResearchCenter'))
const AIModels = lazy(() => import('@components/AIModels/AIModels'))
const CaseLibrary = lazy(() => import('@components/Cases/CaseLibrary'))
const OSINTFlowcharts = lazy(() => import('@components/OSINTFlowcharts/OSINTFlowcharts'))
const InvestigationBoard = lazy(() => import('@components/InvestigationBoard/InvestigationBoard'))
const DorkGenerator = lazy(() => import('@components/DorkGenerator/DorkGenerator'))
const EmailOSINT = lazy(() => import('@components/EmailOSINT/EmailOSINT'))
const FileAnalysis = lazy(() => import('@components/FileAnalysis/FileAnalysis'))
const UsernameOSINT = lazy(() => import('@components/UsernameOSINT/UsernameOSINT'))
const InfrastructureScanner = lazy(() => import('@components/InfrastructureScanner/InfrastructureScanner'))
const About = lazy(() => import('@components/About/About'))
const AcademyDashboard = lazy(() => import('@components/OSINTAcademy/AcademyDashboard'))
const DetectiveGame = lazy(() => import('@components/OSINTAcademy/DetectiveGame/DetectiveGame'))
const OSINTMindMap = lazy(() => import('@components/OSINTAcademy/MindMap/OSINTMindMap'))
const DorkSimulator = lazy(() => import('@components/OSINTAcademy/Simulator/DorkSimulator'))
const InfrastructureLab = lazy(() => import('@components/OSINTAcademy/InfrastructureLab/InfrastructureLab'))
const CorporateLab = lazy(() => import('@components/OSINTAcademy/CorporateLab/CorporateLab'))
const LessonViewer = lazy(() => import('@components/OSINTAcademy/Lessons/LessonViewer'))
const CertificateCenter = lazy(() => import('@components/OSINTAcademy/Certificates/CertificateCenter'))
const CertificateVerify = lazy(() => import('@components/OSINTAcademy/Certificates/CertificateVerify'))
const AudioPlayer = lazy(() => import('@components/OSINTAcademy/Audio/AudioPlayer'))

const RouteLoading = () => (
  <div className="app-route-loading">
    <Loading />
  </div>
)

function AppContent({ entryReady }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const location = useLocation()

  const { tools, categories, isLoading: toolsLoading, error } = useTools()
  const { 
    isAccepted: disclaimerAccepted, 
    isLoading: disclaimerLoading, 
    acceptDisclaimer, 
    declineDisclaimer 
  } = useDisclaimer()

  // Determinar qué herramientas usan una experiencia de pantalla completa
  const isAcademyRoute = location.pathname.startsWith('/academy')
  const isFlowchartsRoute = location.pathname.startsWith('/osint-flowcharts')
  const isInvestigationRoute = location.pathname.startsWith('/investigation-board')
  const isCaseLibraryRoute = location.pathname.startsWith('/investigations')
  const isResearchCenterRoute = location.pathname === '/research'
  const shouldHideNavbar = (
    isAcademyRoute
    || isFlowchartsRoute
    || isInvestigationRoute
    || isCaseLibraryRoute
    || isResearchCenterRoute
    || location.pathname === '/ai-models'
  )

  // Manejar búsqueda
  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  // Manejar selección de categoría
  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
  }

  // La verificación pública no depende del catálogo ni de la aceptación de uso.
  if (location.pathname.startsWith('/certificates/')) {
    return <Suspense fallback={<RouteLoading />}><Routes><Route path="/certificates/:certificateId" element={<CertificateVerify />} /></Routes></Suspense>
  }

  // Mostrar loading si está cargando disclaimer o herramientas
  if (disclaimerLoading || toolsLoading) {
    return (
      <div className="app-loading">
        <Loading />
        <p>Cargando OSINTArgy...</p>
      </div>
    )
  }

  // Mostrar disclaimer si no ha sido aceptado
  if (!disclaimerAccepted) {
    return entryReady ? (
      <DisclaimerModal
        onAccept={acceptDisclaimer}
        onDecline={declineDisclaimer}
      />
    ) : null
  }

  // Mostrar error si hay algún problema
  if (error) {
    return (
      <div className="app-error">
        <h2>Error al cargar la aplicación</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Reintentar
        </button>
      </div>
    )
  }

  return (
    <div className={`app ${['/', '/explore'].includes(location.pathname) ? 'app--explorer' : ''}`}>
      {/* Header principal - Solo mostrar si no estamos en Academy o Flowcharts */}
      {!shouldHideNavbar && (
        <Header
          onSearch={handleSearch}
          searchQuery={searchQuery}
        />
      )}

      {/* Contenido principal */}
      <main className="app-main">
        <Suspense fallback={<RouteLoading />}>
          <Routes>
            <Route
              path="/"
              element={
                <div className="app-content">
                  <GalaxyView
                    tools={tools}
                    categories={categories}
                    onCategorySelect={handleCategorySelect}
                    selectedCategory={selectedCategory}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                  />
                </div>
              }
            />
            <Route
              path="/explore"
              element={
                <div className="app-content">
                  <GalaxyView
                    tools={tools}
                    categories={categories}
                    onCategorySelect={handleCategorySelect}
                    selectedCategory={selectedCategory}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                  />
                </div>
              }
            />
            <Route path="/research" element={<ResearchCenter tools={tools} />} />
            <Route path="/ai-models" element={<AIModels />} />
            <Route path="/investigations" element={<CaseLibrary />} />
            <Route path="/osint-flowcharts" element={<OSINTFlowcharts />} />
            <Route path="/investigation-board/:caseId" element={<InvestigationBoard />} />
            <Route path="/investigation-board" element={<CaseLibrary />} />
            <Route path="/dorks" element={<DorkGenerator />} />
            <Route path="/email-osint" element={<EmailOSINT />} />
            <Route path="/file-analysis" element={<FileAnalysis />} />
            <Route path="/username-osint" element={<UsernameOSINT />} />
            <Route path="/infrastructure-scanner" element={<InfrastructureScanner />} />
            <Route path="/about" element={<About />} />
            <Route path="/academy" element={<AcademyDashboard />} />
            <Route path="/academy/certificates" element={<CertificateCenter />} />
            <Route path="/academy/detective-game" element={<DetectiveGame />} />
            <Route path="/academy/mindmap" element={<OSINTMindMap />} />
            <Route path="/academy/dork-simulator" element={<DorkSimulator />} />
            <Route path="/academy/infrastructure-lab" element={<InfrastructureLab />} />
            <Route path="/academy/corporate-lab" element={<CorporateLab />} />
            <Route path="/academy/lesson/:lessonId" element={<LessonViewer />} />
            <Route path="/academy/audio" element={<AudioPlayer />} />
          </Routes>
        </Suspense>
      </main>

      {/* El tablero ya incorpora su propio control de regreso */}
      {isAcademyRoute && location.pathname !== '/academy' && <FloatingHomeButton />}

      {/* Notificaciones toast */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'var(--white)',
            color: 'var(--gray-900)',
            border: '1px solid var(--gray-200)',
            borderRadius: 'var(--border-radius-lg)',
            boxShadow: 'var(--shadow-lg)',
          },
          success: {
            iconTheme: {
              primary: 'var(--accent-green)',
              secondary: 'var(--white)',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--accent-red)',
              secondary: 'var(--white)',
            },
          },
        }}
      />
    </div>
  )
}

function App() {
  const location = useLocation()
  const isPublicCertificate = location.pathname.startsWith('/certificates/')
  const [introPending, setIntroPending] = useState(() => !isPublicCertificate)
  const handleIntroComplete = useCallback(() => setIntroPending(false), [])
  const introVisible = introPending && !isPublicCertificate

  useEffect(() => {
    if (isPublicCertificate) setIntroPending(false)
  }, [isPublicCertificate])

  return (
    <>
      <div
        className="app-entry-content"
        inert={introVisible ? '' : undefined}
        aria-hidden={introVisible || undefined}
        style={{ visibility: introVisible ? 'hidden' : undefined }}
      >
        <AppContent entryReady={!introVisible} />
      </div>
      {introVisible && <GalaxyIntro onComplete={handleIntroComplete} />}
    </>
  )
}

export default App
