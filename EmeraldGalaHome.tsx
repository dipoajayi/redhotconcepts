import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star, Calendar, MapPin, Film, Award, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function EmeraldGalaHome() {
  return (
    <div className="min-h-screen bg-[#012a2a] text-[#f0fdf4] font-['Montserrat'] overflow-x-hidden theme-emerald selection:bg-[#10b981]/30">
      {/* Marble Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.05] z-50 mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-[#012a2a]/90 border-b border-[#d4af37]/20 backdrop-blur-md">
        <div className="container flex items-center justify-between h-20">
          <div className="flex items-center">
            <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-12 w-auto object-contain brightness-0 invert" />
          </div>
          <div className="hidden md:flex items-center gap-12 text-xs font-bold tracking-[0.2em] uppercase text-[#d4af37]">
            <a href="#" className="hover:text-white transition-colors">Films</a>
            <a href="#" className="hover:text-white transition-colors">Legacy</a>
            <a href="#" className="hover:text-white transition-colors">Brands</a>
            <Button variant="outline" className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#012a2a] rounded-full px-8 transition-all duration-300">
              Contact
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/assets/mothers-love-poster.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#012a2a] via-[#012a2a]/90 to-[#012a2a]/40"></div>
          
          {/* Animated Orbs */}
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#10b981]/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-[80px] animate-pulse delay-1000"></div>
        </div>

        <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold tracking-widest uppercase"
            >
              <Sparkles className="w-3 h-3" /> Now Premiering
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-['Playfair_Display'] text-6xl md:text-8xl text-white leading-tight"
            >
              A Mother's <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#fcd34d] italic">Love</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg text-[#a7f3d0] max-w-lg leading-relaxed font-light"
            >
              Experience the cinematic masterpiece that redefines resilience. A story of sacrifice, strength, and the unbreakable bond of family.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="h-14 px-8 bg-[#d4af37] hover:bg-[#b08d26] text-[#012a2a] rounded-full text-sm font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                Get Tickets
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 border-white/20 text-white hover:bg-white/10 rounded-full text-sm font-bold tracking-widest uppercase backdrop-blur-sm">
                <Play className="w-4 h-4 mr-2 fill-current" /> Watch Trailer
              </Button>
            </motion.div>
          </div>

          <div className="relative hidden lg:block">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative z-10 rounded-t-[10rem] overflow-hidden border-4 border-[#d4af37]/20 shadow-2xl"
            >
              <img src="/assets/mothers-love-poster.jpg" alt="Movie Poster" className="w-full h-auto object-cover" />
            </motion.div>
            
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-[#d4af37]/30 rounded-t-[11rem] -z-10"></div>
            <div className="absolute -inset-8 border border-[#d4af37]/10 rounded-t-[12rem] -z-20"></div>
          </div>
        </div>
      </section>

      {/* Cast Section - Elegant Cards */}
      <section className="py-32 bg-[#023434] relative">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-white mb-4">The Ensemble</h2>
              <div className="h-1 w-20 bg-[#d4af37]"></div>
            </div>
            <p className="text-[#a7f3d0] max-w-md text-sm leading-relaxed">
              Bringing together the finest talents in African cinema to tell a story that resonates across generations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: "Omotola Jalade", role: "Director & Lead", img: "/assets/omotola-portrait.jpg" },
              { name: "Lilian Afegbai", role: "Ese", img: "/assets/lilian-afegbai.jpg" },
              { name: "Ifeanyi Kalu", role: "Labake", img: "/assets/ifeanyi-kalu.jpg" },
              { name: "Olumide Oworu", role: "Adebisi", img: "/assets/olumide-oworu.jpg" },
              { name: "Nosa Rex", role: "Supporting Lead", img: "/assets/nosa-rex.png" }
            ].map((actor, idx) => (
              <div key={idx} className="group relative bg-[#012a2a] border border-[#d4af37]/10 hover:border-[#d4af37]/50 transition-all duration-500 overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={actor.img} alt={actor.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                </div>
                <div className="p-6 bg-gradient-to-t from-[#012a2a] to-transparent absolute bottom-0 w-full">
                  <h3 className="font-['Playfair_Display'] text-lg text-white mb-1">{actor.name}</h3>
                  <p className="text-[#d4af37] text-xs uppercase tracking-widest font-bold">{actor.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30th Anniversary - Editorial Style */}
      <section className="py-32 bg-[#012a2a] overflow-hidden">
        <div className="container">
          <div className="relative bg-[#023434] rounded-3xl p-8 md:p-20 border border-[#d4af37]/10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 space-y-8">
                <div className="inline-block px-4 py-1 rounded-full bg-[#d4af37] text-[#012a2a] text-xs font-bold uppercase tracking-widest">
                  The Icon
                </div>
                <h2 className="font-['Playfair_Display'] text-5xl md:text-7xl text-white leading-none">
                  30 Years of <br/>
                  <span className="italic text-[#d4af37]">Excellence</span>
                </h2>
                <p className="text-[#a7f3d0] text-lg leading-relaxed font-light">
                  From a young starlet to a global icon, Omotola Jalade Ekeinde has shaped the landscape of African entertainment. Celebrating three decades of passion, power, and purpose.
                </p>
                
                <div className="grid grid-cols-3 gap-8 border-t border-[#d4af37]/20 pt-8">
                  <div>
                    <div className="text-3xl font-['Playfair_Display'] text-white">300+</div>
                    <div className="text-xs text-[#d4af37] uppercase tracking-widest mt-1">Movies</div>
                  </div>
                  <div>
                    <div className="text-3xl font-['Playfair_Display'] text-white">50+</div>
                    <div className="text-xs text-[#d4af37] uppercase tracking-widest mt-1">Awards</div>
                  </div>
                  <div>
                    <div className="text-3xl font-['Playfair_Display'] text-white">TIME</div>
                    <div className="text-xs text-[#d4af37] uppercase tracking-widest mt-1">100 Icon</div>
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2 relative">
                <div className="relative aspect-square rounded-full overflow-hidden border-8 border-[#012a2a] shadow-[0_0_0_1px_#d4af37]">
                  <img src="/assets/omotola-portrait.jpg" alt="Omotola Portrait" className="w-full h-full object-cover" />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-[#d4af37] text-[#012a2a] w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-xl animate-bounce-slow">
                  <span className="font-['Playfair_Display'] text-4xl font-bold">30</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Years</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands - Grid Layout */}
      <section className="py-32 bg-[#023434]">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="font-['Playfair_Display'] text-4xl text-white mb-4">The Red Hot Ecosystem</h2>
            <div className="h-1 w-20 bg-[#d4af37] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "OYEP", desc: "Empowering Youth", logo: "/assets/oyep-logo.png", color: "bg-blue-900" },
              { name: "TEFFEST", desc: "Entertainment Fair", logo: "/assets/teffest-logo.png", color: "bg-orange-900" },
              { name: "GALG", desc: "Philanthropy", logo: "/assets/galg-logo.png", color: "bg-indigo-900" }
            ].map((brand, idx) => (
              <div key={idx} className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer">
                <div className={`absolute inset-0 ${brand.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 border border-[#d4af37]/10 group-hover:border-[#d4af37]/50 transition-all duration-500">
                  <img src={brand.logo} alt={brand.name} className="h-20 w-auto object-contain brightness-0 invert mb-6 group-hover:scale-110 transition-transform duration-500" />
                  <h3 className="font-['Playfair_Display'] text-2xl text-white mb-2">{brand.name}</h3>
                  <p className="text-[#a7f3d0] text-sm text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                    {brand.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#012a2a] border-t border-[#d4af37]/10">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-8">
          <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-10 w-auto object-contain brightness-0 invert opacity-60" />
          
          <div className="flex gap-8 text-xs font-bold tracking-widest uppercase text-[#a7f3d0]/60">
            <a href="#" className="hover:text-[#d4af37] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#d4af37] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#d4af37] transition-colors">Sitemap</a>
          </div>
          
          <div className="text-xs text-[#a7f3d0]/40">
            © 2025 Red Hot Concepts. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
