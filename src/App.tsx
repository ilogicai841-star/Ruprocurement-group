import { useCallback, useEffect, useState } from 'react';
import { BriefDrawer } from './components/BriefDrawer';
import { CapabilityModal } from './components/CapabilityModal';
import { FooterSection } from './components/FooterSection';
import { GovernanceStrip } from './components/GovernanceStrip';
import { Navbar } from './components/Navbar';
import { ProofDocumentModal } from './components/ProofDocumentModal';
import { SamplePdfModal } from './components/SamplePdfModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { StickyWhatsAppBar } from './components/StickyWhatsAppBar';
import { RegionProvider } from './context/RegionContext';
import {
  CLIENT_SAMPLES,
  OFFICIAL_PROOFS,
  type NavRoute,
  type OfficialProofDoc,
  type ServiceOption,
} from './data/content';
import { UK_CLIENT_SAMPLES } from './data/ukContent';
import { AdvisoryPage } from './pages/AdvisoryPage';
import { BrandsPage } from './pages/BrandsPage';
import { FirmPage } from './pages/FirmPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ResultsPage } from './pages/ResultsPage';
import {
  parseLocationState,
  routeToHash,
  type ParsedRouteState,
  type SiteRegion,
} from './utils/advisory';
import { applySeoMetadata } from './utils/seo';

export default function App() {
  const [locationState, setLocationState] = useState<ParsedRouteState>(() =>
    typeof window === 'undefined'
      ? { region: 'au', route: '/', params: {} }
      : parseLocationState(window.location.hash)
  );
  const [briefOpen, setBriefOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<ServiceOption>('Tender Advisory');
  const [capabilityOpen, setCapabilityOpen] = useState(false);
  const [activeProofId, setActiveProofId] = useState<
    OfficialProofDoc['id'] | null
  >(null);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);

  const { region, route, params } = locationState;
  const isUK = region === 'uk';

  const activeProof =
    OFFICIAL_PROOFS.find((doc) => doc.id === activeProofId) ?? null;
  const samplePool = isUK ? UK_CLIENT_SAMPLES : CLIENT_SAMPLES;
  const activeSample =
    samplePool.find((doc) => doc.id === activeSampleId) ?? null;

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseLocationState(window.location.hash);
      setLocationState(next);
      if (!next.params.focus) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    applySeoMetadata(route, region, params);
  }, [route, region, params]);

  const navigate = useCallback(
    (nextRoute: NavRoute, nextParams?: Record<string, string>) => {
      const nextHash = routeToHash(nextRoute, nextParams, region);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setLocationState({ region, route: nextRoute, params: nextParams ?? {} });
      if (!nextParams?.focus) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    },
    [region]
  );

  const setRegion = useCallback(
    (nextRegion: SiteRegion) => {
      if (nextRegion === region) return;
      const nextHash = routeToHash(route, undefined, nextRegion);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setActiveSampleId(null);
      setLocationState({ region: nextRegion, route, params: {} });
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [region, route]
  );

  const openBriefWithService = useCallback(
    (service: ServiceOption = 'Tender Advisory') => {
      setSelectedService(service);
      setBriefOpen(true);
    },
    []
  );

  return (
    <RegionProvider value={{ region, isUK, setRegion }}>
      <div className="flex min-h-screen flex-col bg-[#F9F9FB] text-[#111317] overflow-x-clip">
        <Navbar
          activeRoute={route}
          activeParams={params}
          onNavigate={navigate}
          onOpenBrief={() => openBriefWithService('Tender Advisory')}
          onOpenCapabilities={() => setCapabilityOpen(true)}
        />

        <main className="flex-1">
          {route === '/' && (
            <HomePage
              onNavigate={navigate}
              onOpenBrief={openBriefWithService}
              onOpenProof={setActiveProofId}
            />
          )}
          {route === '/advisory' && (
            <AdvisoryPage
              initialPractice={params.practice}
              focus={params.focus}
              onOpenBrief={openBriefWithService}
              onOpenProof={setActiveProofId}
              onOpenSample={setActiveSampleId}
              onNavigate={navigate}
            />
          )}
          {route === '/brands' && (
            <BrandsPage
              initialSector={params.sector}
              onOpenBrief={openBriefWithService}
              onOpenProof={setActiveProofId}
              onOpenSample={setActiveSampleId}
              onNavigate={navigate}
            />
          )}
          {route === '/results' && (
            <ResultsPage
              focus={params.focus}
              onOpenCapabilities={() => setCapabilityOpen(true)}
              onOpenProof={setActiveProofId}
              onOpenSample={setActiveSampleId}
              onOpenBrief={openBriefWithService}
              onNavigate={navigate}
            />
          )}
          {route === '/firm' && (
            <FirmPage
              focus={params.focus}
              onOpenBrief={openBriefWithService}
              onOpenCapabilities={() => setCapabilityOpen(true)}
              onNavigate={navigate}
            />
          )}
          {route === '/privacy' && (
            <LegalPage kind="privacy" onNavigate={navigate} />
          )}
          {route === '/terms' && (
            <LegalPage kind="terms" onNavigate={navigate} />
          )}
        </main>

        <GovernanceStrip />

        <FooterSection
          onNavigate={navigate}
          onOpenBrief={openBriefWithService}
          onOpenCapabilities={() => setCapabilityOpen(true)}
        />

        <StickyWhatsAppBar
          onBookCall={() => openBriefWithService('Tender Advisory')}
        />

        <ScrollToTopButton />

        <BriefDrawer
          open={briefOpen}
          initialService={selectedService}
          onClose={() => setBriefOpen(false)}
        />

        <CapabilityModal
          open={capabilityOpen}
          onClose={() => setCapabilityOpen(false)}
          onStartBrief={openBriefWithService}
        />

        <ProofDocumentModal
          proof={activeProof}
          onClose={() => setActiveProofId(null)}
        />

        <SamplePdfModal
          sample={activeSample}
          onClose={() => setActiveSampleId(null)}
        />
      </div>
    </RegionProvider>
  );
}
