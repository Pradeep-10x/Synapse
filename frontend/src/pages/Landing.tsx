import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import Header from '@/components/landing/Header';
import HeroSection from '@/components/landing/HeroSection';
import CapabilitiesStrip from '@/components/landing/CapabilitiesStrip';
import OverviewSection from '@/components/landing/OverviewSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import CtaSection from '@/components/landing/CtaSection';
import Footer from '@/components/landing/Footer';
import { useAuthStore } from '@/store/authStore';

export default function Landing() {
  const { isAuthenticated, isCheckingAuth, isAuthChecked, checkAuth } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated && !isCheckingAuth && !isAuthChecked) {
      checkAuth();
    }
  }, [isAuthenticated, isCheckingAuth, isAuthChecked, checkAuth]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f4ef] text-neutral-500">
        Checking your session...
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }

  return (
    <div className="landing-bg relative min-h-dvh flex flex-col">
      <Header />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <CapabilitiesStrip />
        <OverviewSection />
        <FeaturesSection />
        <CtaSection />
        <Footer />
      </main>
    </div>
  );
}
