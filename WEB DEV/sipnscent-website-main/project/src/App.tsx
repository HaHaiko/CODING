import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ScrollingBanner } from './components/ScrollingBanner';
import { PopularScents } from './components/PopularScents';
import { ScentCategories } from './components/ScentCategories';
import { DailyScents } from './components/DailyScents';
import { Promotion } from './components/Promotion';
import { SocialGallery } from './components/SocialGallery';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Header />
      <main>
        <Hero />
        <ScrollingBanner />
        <PopularScents />
        <ScentCategories />
        <DailyScents />
        <Promotion />
        <SocialGallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;