import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavBar from './NavBar';
import Home from '../pages/Home';
import PictureGallery from '../pages/PictureGallery';
import Error404 from '../pages/Error404';
import { HelmetProvider } from 'react-helmet-async';
import { motion, useScroll, useSpring } from 'framer-motion';
import Domotics from '../pages/Domotics';
import Digicods from '../pages/Digicods';
import Alarms from '../pages/Alarms';
import SolarShutters from '../pages/SolarShutters';
import GarageDoors from '../pages/GarageDoors';
import Shutters from '../pages/Shutters';
import Pergolas from '../pages/Pergolas';
import Blinds from '../pages/Blinds';
import EntranceDoors from '../pages/EntranceDoors';
import Windows from '../pages/Windows';
import Showcases from '../pages/Showcases';
import ContactPage from '../pages/ContactPage';

export const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <HelmetProvider>
      <main className='text-slate-100 bg-slate-800'>
        <BrowserRouter>
          <NavBar />
          <div className='min-h-screen'>
            <div className='container overflow-x-hidden mx-auto'>
              <div className="fixed right-0 top-px w-1 h-screen bg-slate-700 origin-top" />
              <motion.div className="fixed right-0 top-px w-1 h-screen bg-slate-200 origin-top" style={{ scaleY }} />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/domotique" element={<Domotics />} />
                <Route path="/digicode" element={<Digicods />} />
                <Route path="/alarme" element={<Alarms />} />
                <Route path="/volet-solaire" element={<SolarShutters />} />
                <Route path="/porte-garage" element={<GarageDoors />} />
                <Route path="/volet" element={<Shutters />} />
                <Route path="/pergolas" element={<Pergolas />} />
                <Route path="/store" element={<Blinds />} />
                <Route path="/porte-entree" element={<EntranceDoors />} />
                <Route path="/fenetre" element={<Windows />} />
                <Route path="/vitrine" element={<Showcases />} />
                <Route path="/realisations" element={<PictureGallery />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Error404 />} />
              </Routes>
            </div>
          </div>
        </BrowserRouter>
        </main>
    </HelmetProvider>
  );
};

export default App;
