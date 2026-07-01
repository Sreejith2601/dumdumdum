import React from 'react';
import { useReveal } from './hooks/useReveal';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Trust from './components/sections/Trust';
import Features from './components/sections/Features';
import Steps from './components/sections/Steps';
import Membership from './components/sections/Membership';
import Stories from './components/sections/Stories';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';
import ThreadDivider from './components/ui/ThreadDivider';

function App() {
  useReveal();

  return (
    <>
      <Header />
      <Hero />
      <ThreadDivider />
      <Trust />
      <Features />
      <ThreadDivider />
      <Steps />
      <Membership />
      <Stories />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
