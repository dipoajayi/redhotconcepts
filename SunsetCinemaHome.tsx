import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star, Calendar, MapPin, Film, Award, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function SunsetCinemaHome() {
  return (
    <div className="min-h-screen bg-[#2d0a0f] text-[#f2e9e4] font-['Mulish'] overflow-x-hidden theme-sunset selection:bg-orange-500/30">
      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-gradient-to-b from-black/90 to-transparent pt-6 pb-12 backdrop-blur-sm">
        <div className="container flex items-center justify-between">
          <div className="flex items-center">
            <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-16 w-auto object-contain brightness-0 invert opacity-90" />
          </div>
          <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-widest uppercase text-white/80">
            <a href="#" className="hover:text-[#e0a458] transition-colors relative group">
              Films
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#e0a458] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-[#e0a458] transition-colors relative group">
              Legacy
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#e0a458] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-[#e0a458] transition-colors relative group">
              Brands
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-[#e0a458] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <Button variant="outline" className="border-[#e0a458] text-[#e0a458] hover:bg-[#e0a458] hover:text-black rounded-none px-8 transition-all duration-500">
              CONTACT
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/assets/mothers-love-poster.jpg')] bg-cover bg-top scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#2d0a0f] via-[#2d0a0f]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2d0a0f] via-transparent to-black/40"></div>
          
          {/* Light Leaks */}
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-orange-500/20 blur-[150px] rounded-full mix-blend-screen animate-pulse"></div>
        </div>

        <div className="container relative z-10 pt-20">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-[1px] w-12 bg-[#e0a458]"></div>
              <span className="text-[#e0a458] uppercase tracking-[0.3em] text-sm font-bold">Now Playing</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-['Playfair_Display'] text-7xl md:text-9xl leading-[0.85] mb-8 text-[#fdf0d5]"
            >
              A Mother's<br />
              <span className="italic text-[#e0a458]">Love</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/80 max-w-xl leading-relaxed font-light mb-10 border-l-2 border-[#e0a458]/50 pl-6"
            >
              "A masterpiece of emotion and resilience that redefines the boundaries of African cinema."
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-wrap gap-6"
            >
              <Button size="lg" className="h-16 px-10 bg-[#9d0208] hover:bg-[#6a040f] text-white rounded-none text-lg tracking-widest uppercase transition-all duration-500 shadow-[0_10px_30px_rgba(157,2,8,0.3)]">
                Get Tickets
              </Button>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#e0a458] group-hover:bg-[#e0a458]/10 transition-all duration-300">
                  <Play className="w-6 h-6 fill-white group-hover:fill-[#e0a458] text-transparent transition-colors" />
                </div>
                <span className="uppercase tracking-widest text-sm font-bold group-hover:text-[#e0a458] transition-colors">Watch Trailer</span>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        </motion.div>
      </section>

      {/* Cast Section - NEW */}
      <section className="py-32 bg-[#1a0508] relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-20">
            <div className="text-[#e0a458] uppercase tracking-[0.3em] text-xs font-bold mb-4">Starring</div>
            <h2 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[#fdf0d5]">The Ensemble</h2>
            <div className="w-24 h-1 bg-[#e0a458] mx-auto mt-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Omotola Jalade Ekeinde", role: "Director & Lead", img: "/assets/omotola-portrait.jpg" },
              { name: "Lilian Afegbai", role: "Ese", img: "/assets/lilian-afegbai.jpg" },
              { name: "Ifeanyi Kalu", role: "Labake", img: "/assets/ifeanyi-kalu.jpg" },
              { name: "Olumide Oworu", role: "Adebisi", img: "/assets/olumide-oworu.jpg" },
              { name: "Nosa Rex", role: "Supporting Lead", img: "/assets/nosa-rex.png" }
            ].map((actor, idx) => (
              <div key={idx} className="group relative overflow-hidden cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out">
                  <img src={actor.img} alt={actor.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2d0a0f] via-transparent to-transparent opacity-80"></div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="h-[1px] w-0 bg-[#e0a458] mb-4 group-hover:w-12 transition-all duration-500 delay-100"></div>
                  <h3 className="font-['Playfair_Display'] text-2xl text-[#fdf0d5] mb-1">{actor.name}</h3>
                  <p className="text-[#e0a458] text-sm uppercase tracking-widest font-bold">{actor.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30th Anniversary - Enhanced Tribute */}
      <section className="py-32 bg-[#2d0a0f] relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#3d0e14] -skew-x-12 translate-x-1/4 z-0"></div>
        
        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 p-4 border border-[#e0a458]/20 bg-[#2d0a0f]">
                <img src="/assets/omotola-portrait.jpg" alt="Omotola Portrait" className="w-full aspect-[3/4] object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 ease-in-out shadow-2xl" />
                
                {/* Golden Badge */}
                <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-[#e0a458] to-[#9d0208] p-1 flex items-center justify-center shadow-[0_0_50px_rgba(224,164,88,0.3)] animate-[spin_20s_linear_infinite]">
                  <div className="w-full h-full rounded-full border border-white/20 border-dashed"></div>
                </div>
                <div className="absolute -bottom-12 -right-12 w-48 h-48 flex flex-col items-center justify-center text-black z-20">
                  <span className="font-['Playfair_Display'] font-black text-6xl leading-none">30</span>
                  <span className="text-xs font-bold uppercase tracking-widest mt-1">Years</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 space-y-10">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-[1px] w-12 bg-[#e0a458]"></div>
                  <div className="text-[#e0a458] uppercase tracking-[0.3em] text-xs font-bold">The Icon</div>
                </div>
                <h2 className="font-['Playfair_Display'] text-5xl md:text-7xl text-[#fdf0d5] leading-none">
                  A Legacy of<br />
                  <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#e0a458] to-[#9d0208]">Excellence</span>
                </h2>
              </div>
              
              <div className="text-lg text-white/70 leading-loose font-light space-y-6 border-l border-white/10 pl-8">
                <p>
                  From her debut that captured hearts to becoming a global powerhouse, Omotola Jalade Ekeinde has defined what it means to be a star. Her journey is not just a career; it is a cinematic odyssey that has inspired millions across the continent and beyond.
                </p>
                <p>
                  Celebrating 30 years of breaking barriers, setting trends, and delivering performances that linger in the heart long after the credits roll.
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center p-6 border border-white/5 bg-white/5 hover:bg-[#e0a458]/10 transition-colors duration-300">
                  <Film className="w-8 h-8 text-[#e0a458] mx-auto mb-4" />
                  <div className="font-['Playfair_Display'] text-3xl text-white mb-1">300+</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">Movies</div>
                </div>
                <div className="text-center p-6 border border-white/5 bg-white/5 hover:bg-[#e0a458]/10 transition-colors duration-300">
                  <Award className="w-8 h-8 text-[#e0a458] mx-auto mb-4" />
                  <div className="font-['Playfair_Display'] text-3xl text-white mb-1">50+</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">Awards</div>
                </div>
                <div className="text-center p-6 border border-white/5 bg-white/5 hover:bg-[#e0a458]/10 transition-colors duration-300">
                  <Users className="w-8 h-8 text-[#e0a458] mx-auto mb-4" />
                  <div className="font-['Playfair_Display'] text-3xl text-white mb-1">30+</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40">Years</div>
                </div>
              </div>
              
              <Button variant="link" className="text-[#e0a458] hover:text-white p-0 text-lg font-['Playfair_Display'] italic group">
                Explore the Full Timeline <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Brands - Elegant List */}
      <section className="py-32 bg-[#2d0a0f]">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <div className="sticky top-32">
                <div className="text-[#e0a458] uppercase tracking-[0.3em] text-xs font-bold mb-4">The Ecosystem</div>
                <h2 className="font-['Playfair_Display'] text-5xl text-[#fdf0d5] mb-8">
                  Beyond the<br />Screen
                </h2>
                <p className="text-white/60 leading-relaxed mb-8">
                  Red Hot Concepts extends its vision through a family of brands, each dedicated to excellence in its field.
                </p>
                <Button variant="outline" className="border-[#e0a458] text-[#e0a458] hover:bg-[#e0a458] hover:text-black rounded-none px-8">
                  VIEW ALL BRANDS
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-8 space-y-px bg-white/10">
              {[
                { name: "OYEP", desc: "Empowering the next generation through opportunity.", logo: "/assets/oyep-logo.png" },
                { name: "TEFFEST", desc: "The premier entertainment fair and festival.", logo: "/assets/teffest-logo.png" },
                { name: "GALG", desc: "Give And Let Give - Philanthropy and support.", logo: "/assets/galg-logo.png" }
              ].map((brand, idx) => (
                <div key={idx} className="group bg-[#2d0a0f] p-10 flex items-center justify-between hover:bg-[#3d0e14] transition-colors cursor-pointer">
                  <div className="flex items-center gap-8">
                    <div className="w-16 h-16 flex items-center justify-center">
                      <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain brightness-0 invert opacity-50 group-hover:opacity-100 group-hover:brightness-100 transition-all duration-300" />
                    </div>
                    <div>
                      <h3 className="font-['Playfair_Display'] text-3xl text-[#fdf0d5] mb-2 group-hover:translate-x-2 transition-transform duration-300">{brand.name}</h3>
                      <p className="text-white/50 font-light max-w-md">{brand.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-white/20 group-hover:text-[#e0a458] -translate-x-4 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Minimalist */}
      <footer className="py-20 bg-[#1a0508] border-t border-white/5">
        <div className="container text-center">
          <div className="mb-12 inline-block">
            <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-16 w-auto object-contain brightness-0 invert opacity-80" />
          </div>
          
          <div className="flex justify-center gap-10 mb-12 text-sm uppercase tracking-widest text-white/60">
            <a href="#" className="hover:text-[#e0a458] transition-colors">Films</a>
            <a href="#" className="hover:text-[#e0a458] transition-colors">Legacy</a>
            <a href="#" className="hover:text-[#e0a458] transition-colors">Press</a>
            <a href="#" className="hover:text-[#e0a458] transition-colors">Contact</a>
          </div>
          
          <div className="flex justify-center gap-6 mb-12">
            {['Instagram', 'Twitter', 'YouTube', 'LinkedIn'].map((social) => (
              <a key={social} href="#" className="text-white/40 hover:text-[#e0a458] transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-2 h-2 bg-current rounded-full"></div>
              </a>
            ))}
          </div>
          
          <div className="text-xs text-white/20 font-mono">
            &copy; 2025 RED HOT CONCEPTS. DESIGNED WITH PASSION.
          </div>
        </div>
      </footer>
    </div>
  );
}
