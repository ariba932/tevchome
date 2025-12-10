import React, { useEffect, useState } from 'react';
import { Background } from './components/Background';
import { Logo } from './components/Logo';
import { Mail, ArrowRight, Loader2, Sparkles, Hexagon } from 'lucide-react';

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center font-sans text-gray-800 selection:bg-gold-200 selection:text-gold-700">
      <Background />

      {/* Main Container */}
      <main className={`relative z-10 w-full max-w-6xl px-4 md:px-8 transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Navigation / Top Bar */}
        <nav className="absolute top-0 left-0 right-0 flex justify-between items-center py-6 px-4 md:px-0 -mt-20 md:-mt-32 pointer-events-none">
          <div className="pointer-events-auto text-xs tracking-[0.2em] font-bold text-gray-400 uppercase transition-colors duration-300 hover:text-gold-600 cursor-default">
            TEVC Concepts
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-gold-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
            </span>
            System Upgrade
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* Left Column: Content */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            
            {/* Tagline Badge */}
            <div className="group inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/40 border border-white/60 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white/60 hover:border-gold-300 hover:shadow-md cursor-default">
              <Sparkles className="w-3 h-3 text-gold-600 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
              <span className="text-xs font-semibold tracking-wide text-gray-600 uppercase transition-colors group-hover:text-gold-700">Redefining Excellence</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight text-charcoal-900 cursor-default">
              We Are <br />
              <span className="metallic-text font-bold italic inline-block hover:scale-[1.02] transition-transform duration-500 origin-left">Upgrading.</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-500 max-w-lg leading-relaxed font-light">
              TEVC Concepts is undergoing a digital metamorphosis. We are enhancing our platforms to deliver superior <span className="font-medium text-gray-700">Creativity</span>, <span className="font-medium text-gray-700">Consulting</span>, and <span className="font-medium text-gray-700">Technology</span> solutions.
            </p>

            {/* Action Area */}
            <div className="w-full max-w-md flex flex-col gap-4">
              
               {/* Contact Card - Interactive */}
               <a 
                 href="mailto:hello@tevcng.com" 
                 className="group relative glass-panel p-2 rounded-xl flex items-center gap-3 pr-3 shadow-lg transition-all duration-500 ease-out hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl hover:shadow-gold-900/10 hover:border-gold-400/40 hover:bg-white/60 cursor-pointer overflow-hidden"
               >
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[200%] group-hover:animate-[shine_1.5s_ease-in-out_infinite] z-0" />

                  {/* Icon Box */}
                  <div className="relative z-10 bg-charcoal-900 text-white p-3 rounded-lg shadow-md transition-all duration-500 group-hover:bg-gold-500 group-hover:shadow-gold-500/40 group-hover:rotate-3">
                    <Mail className="w-5 h-5" />
                  </div>
                  
                  {/* Text Content */}
                  <div className="relative z-10 flex-1 flex flex-col px-1">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold transition-colors duration-300 group-hover:text-gold-700">Contact Support</span>
                    <span className="text-sm font-semibold text-charcoal-800 transition-colors duration-300 group-hover:text-black">
                      hello@tevcng.com
                    </span>
                  </div>
                  
                  {/* Arrow Button */}
                  <div className="relative z-10 p-2 rounded-full transition-all duration-500 group-hover:bg-gold-100 group-hover:translate-x-1 group-hover:shadow-sm">
                    <ArrowRight className="w-4 h-4 text-gray-400 transition-colors duration-300 group-hover:text-gold-600" />
                  </div>
               </a>

               <div className="flex items-center gap-4 text-sm text-gray-400 justify-center lg:justify-start pl-2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gold-400/30 blur-sm rounded-full animate-pulse"></div>
                    <Loader2 className="relative w-4 h-4 animate-spin text-gold-500" />
                  </div>
                  <span className="tracking-wide">Estimated Relaunch: Q1 2026</span>
               </div>
            </div>

          </div>

          {/* Right Column: Visual/Logo */}
          <div className="order-1 lg:order-2 flex justify-center items-center relative">
            
            {/* Decor Elements behind Logo */}
            <div className="absolute w-[120%] h-[120%] bg-gradient-to-tr from-gray-200/50 to-transparent rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
            
            <div className="relative z-10 animate-float">
               <div className="glass-panel p-8 md:p-12 rounded-[2rem] border-t border-l border-white/80 shadow-2xl relative overflow-hidden group transition-all duration-700 hover:shadow-gold-500/20 hover:border-gold-200/60">
                  
                  {/* Sheen effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[200%] group-hover:animate-shine transition-all"></div>
                  
                  {/* Logo Component - Image is handled internally */}
                  <Logo className="w-64 h-64 md:w-80 md:h-80 transition-transform duration-700 group-hover:scale-105" />

                  <div className="absolute bottom-6 left-0 right-0 text-center opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="inline-flex gap-3 text-[10px] uppercase tracking-widest text-gray-400 font-semibold">
                       <span className="flex items-center gap-1 transition-colors group-hover:text-gold-600"><Hexagon className="w-3 h-3 text-gold-500 fill-gold-500/20" /> Strategy</span>
                       <span className="flex items-center gap-1 transition-colors group-hover:text-gray-600"><Hexagon className="w-3 h-3 text-gray-500 fill-gray-500/20" /> Insight</span>
                       <span className="flex items-center gap-1 transition-colors group-hover:text-charcoal-900"><Hexagon className="w-3 h-3 text-charcoal-800 fill-charcoal-800/20" /> Code</span>
                    </div>
                  </div>
               </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <footer className="absolute bottom-4 left-0 right-0 text-center text-xs text-gray-400 py-4 border-t border-gray-200/50 mx-4 md:mx-0">
          <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto opacity-70 transition-opacity duration-300 hover:opacity-100">
             <p className="hover:text-gray-600 transition-colors cursor-default">&copy; {new Date().getFullYear()} TEVC Concepts. All rights reserved.</p>
             <p className="hover:text-gold-600 transition-colors cursor-default">Lagos &bull; Abuja &bull; Global</p>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;
