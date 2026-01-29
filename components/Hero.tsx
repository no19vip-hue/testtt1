import React from 'react';
import { ArrowLeft, Smartphone, Globe, Code2 } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/30 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/30 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-accent/30 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0"></div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="text-center max-w-5xl mx-auto">
          
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8 hover:bg-white/5 transition-colors">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-gray-300">متاحون لاستلام مشاريع جديدة</span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={100}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight">
             Flex DEv <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-shimmer bg-[length:200%_auto]">
                تطوير مواقع ويب
              </span>
            </h1>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              في <span className="font-bold text-white">Flex DEVelopment</span>، نحول الأفكار المعقدة إلى تطبيقات موبايل (Flutter) ومواقع ويب استثنائية تجمع بين الأداء القوي والتصميم الساحر.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={300}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href="#contact" className="relative group overflow-hidden bg-white text-darker px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                <span className="flex items-center gap-3">
                  ابدأ مشروعك
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </span>
              </a>
              <a href="#services" className="px-10 py-4 rounded-full glass hover:bg-white/10 text-white font-medium transition-all backdrop-blur-md border border-white/10 hover:border-white/20">
                خدماتنا
              </a>
            </div>
          </RevealOnScroll>

          {/* Floating Cards Mini */}
          <RevealOnScroll delay={500}>
            <div className="flex flex-wrap justify-center gap-6 mt-24">
              <div className="glass-card px-6 py-4 rounded-2xl flex items-center gap-3 animate-float" style={{ animationDelay: '0s' }}>
                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">تطبيقات موبايل</div>
                  <div className="font-bold">Flutter Apps</div>
                </div>
              </div>

              <div className="glass-card px-6 py-4 rounded-2xl flex items-center gap-3 animate-float" style={{ animationDelay: '1s' }}>
                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">مواقع عصرية</div>
                  <div className="font-bold">Modern Web</div>
                </div>
              </div>

              <div className="glass-card px-6 py-4 rounded-2xl flex items-center gap-3 animate-float" style={{ animationDelay: '2s' }}>
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                  <Code2 className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">كود نظيف</div>
                  <div className="font-bold">Clean Code</div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Hero;