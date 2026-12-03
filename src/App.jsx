
import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from "react-router-dom";
import Header from './components/Header';
import HomePage from './components/Home/HomePage';
import Visualizer from './components/Home/Visualizer';
import Category from './components/Home/Category';
import Lenis from "lenis";
import CustomButton from './components/Custom/CustomButton';
import Applications from './components/Home/Applications';
import Collections from './components/Home/Collections';
import Calculator from './components/Home/Calculator';
import { Icon } from '@iconify/react';
import SurpriseMe from './components/Home/SurpriseMe';
import Testimonial from './components/Home/Testimonial';
import FindDealer from './components/Home/FindDealer';
import Footer from './components/Footer';
import ApplicationMain from './components/Applications/ApplicationMain';
import ApplicationCustomizer from './components/Applications/ApplicationCustomizer';


const App = () => {
  const [showHeader, setShowHeader] = useState(true);
  const location = useLocation();
  const [isFirstPage, setIsFirstPage] = useState(true);
  const [mobileDrawer, setMobileDrawer] = useState(false);

  useEffect(() => {
    const firstSection = document.getElementById('home-page-one');

    if (!firstSection) return;

    const firstObserver = new IntersectionObserver(
      ([entry]) => {
        setIsFirstPage(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    firstObserver.observe(firstSection);
    return () => {
      firstObserver.disconnect();
    };
  }, []);

  // Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: true,
    });

    window.lenis = lenis;

    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    window.lenis?.scrollTo(0, {
      immediate: true,
    });

    window.lenis?.start();
    window.lenis?.resize();
    setShowHeader(true);
  }, [location.pathname]);

  useEffect(() => {
    let scrollTimer;

    const isMobile = () => window.innerWidth < 768;

    const hideHeader = () => {
      if (isMobile()) {
        setShowHeader(true);
        return;
      }

      setShowHeader(false);
      clearTimeout(scrollTimer);
    };

    const showHeader = () => {
      clearTimeout(scrollTimer);

      if (isMobile()) {
        setShowHeader(true);
        return;
      }

      scrollTimer = setTimeout(() => {
        setShowHeader(true);
      }, 500);
    };

    const handleWheel = () => {
      if (isMobile()) {
        setShowHeader(true);
        return;
      }

      hideHeader();
      showHeader();
    };

    const handleTouchMove = () => {
      if (isMobile()) {
        setShowHeader(true);
        return;
      }

      hideHeader();
    };

    const handleTouchEnd = () => {
      showHeader();
    };

    const handleResize = () => {
      if (isMobile()) {
        setShowHeader(true);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(scrollTimer);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (mobileDrawer) {
      document.body.style.overflow = 'hidden';
      window.lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.lenis?.start();
    }

    return () => {
      document.body.style.overflow = '';
      window.lenis?.start();
    };
  }, [mobileDrawer]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F8F8]">

      <div
        className={`fixed top-0 left-0 w-full z-50 transition-transform duration-200 ease-out ${showHeader ? 'translate-y-0' : '-translate-y-full'
          }`}
      >
        <Header
          mobileDrawer={mobileDrawer}
          setMobileDrawer={setMobileDrawer}
        />
      </div>


      <Routes>
        <Route
          path="/"
          element={
            <>
              <HomePage />
              <Visualizer />
              <Category />
              <Applications />
              <Collections />
              <Calculator />
              <SurpriseMe />
              <Testimonial />
              <FindDealer />
            </>
          }
        />
        <Route path="/applications" element={<ApplicationMain />} />
             <Route path="/applications/customizer" element={<ApplicationCustomizer />} />
      </Routes>

      <Footer />


      <>
        <div className="fixed bottom-16 right-8 z-40 md:hidden">
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center bg-white shadow-lg transition-transform hover:scale-110"
            aria-label="WhatsApp"
          >
            <Icon icon="logos:whatsapp-icon" className="text-[28px]" />
          </button>
        </div>

        {isFirstPage ? (
          <div className="fixed -right-14 bottom-32 z-[9999] hidden -translate-y-1/2 rotate-[-90deg] items-center gap-2 tracking-wider md:flex">
            <CustomButton
              text="WhatsApp"
              icon="logos:whatsapp-icon"
              variant="buttonFive"
            />
          </div>
        ) : (
          <button
            type="button"
            className="fixed right-6 top-32 z-[9999] hidden h-12 w-12 cursor-pointer items-center justify-center bg-white text-black shadow-lg transition-transform hover:scale-110 md:flex"
            aria-label="WhatsApp"
          >
            <Icon icon="logos:whatsapp-icon" className="text-[24px]" />
          </button>
        )}
      </>


    </div>
  );
};

export default App;
