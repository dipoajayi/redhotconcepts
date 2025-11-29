import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star, Award, Film } from "lucide-react";
import { motion } from "framer-motion";

export default function AfroLuxeHome() {
  return (
    <div className="min-h-screen bg-background text-foreground font-['Outfit'] overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-background/10 backdrop-blur-lg border-b border-white/5">
        <div className="container flex items-center justify-between h-24">
          <div className="flex items-center">
            <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-16 w-auto object-contain" />
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#" className="hover:text-primary transition-colors">FILMS</a>
            <a href="#" className="hover:text-primary transition-colors">LEGACY</a>
            <a href="#" className="hover:text-primary transition-colors">BRANDS</a>
            <a href="#" className="hover:text-primary transition-colors">NEWS</a>
            <Button variant="default" className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
              CONTACT
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('/assets/afro-luxe-hero.jpg')] bg-cover bg-center opacity-20 mix-blend-luminosity"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background"></div>
          
          {/* Animated Prisms */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[100px]"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 -left-20 w-[600px] h-[600px] rounded-full bg-secondary/20 blur-[100px]"
          />
        </div>

        <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-white/80">Now In Theaters</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-['Syne'] font-extrabold text-6xl md:text-8xl leading-[0.9] tracking-tighter"
            >
              A MOTHER'S <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">LOVE</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-white/70 max-w-md leading-relaxed"
            >
              A powerful story of resilience, sacrifice, and the unbreakable bond of family. Experience the cinematic masterpiece from Red Hot Concepts.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="h-14 px-8 rounded-full bg-accent hover:bg-accent/90 text-white font-bold tracking-wide shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)] transition-all duration-300">
                GET TICKETS
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm gap-2">
                <Play className="w-4 h-4 fill-current" /> WATCH TRAILER
              </Button>
            </motion.div>
          </div>

          {/* Hero Visual Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative hidden lg:block h-[700px]"
          >
            {/* Abstract geometric frame */}
            <div className="absolute inset-0 border border-white/10 rounded-[2rem] rotate-3 scale-95 z-0"></div>
            <div className="absolute inset-0 border border-primary/30 rounded-[2rem] -rotate-2 scale-95 z-0"></div>
            
            {/* Main Image Container */}
            <div className="absolute inset-4 rounded-2xl overflow-hidden shadow-2xl z-10 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-20"></div>
              <img 
                src="/assets/mothers-love-poster.jpg" 
                alt="A Mother's Love Poster" 
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Floating UI Elements */}
              <div className="absolute bottom-8 left-8 right-8 z-30 flex justify-between items-end">
                <div>
                  <div className="text-xs font-bold text-accent mb-1">DIRECTED BY</div>
                  <div className="text-xl font-['Syne'] font-bold">OMOTOLA JALADE EKEINDE</div>
                </div>
                <div className="flex gap-2">
                  <img src="/assets/rh-logo.png" alt="RH" className="h-12 w-auto opacity-80" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 30th Anniversary Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background"></div>
        
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative border border-white/10">
                <img src="/assets/omotola-portrait.jpg" alt="Omotola 30 Years" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay"></div>
                
                {/* Large 30 Text Overlay */}
                <div className="absolute -bottom-10 -right-10 font-['Syne'] text-[200px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent leading-none select-none pointer-events-none">
                  30
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 space-y-8">
              <div className="inline-block px-4 py-1 rounded-full border border-primary/30 text-primary text-sm font-bold tracking-widest uppercase">
                The Legacy
              </div>
              
              <h2 className="font-['Syne'] text-5xl md:text-6xl font-bold leading-tight">
                30 YEARS OF <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">EXCELLENCE</span>
              </h2>
              
              <p className="text-lg text-white/70 leading-relaxed">
                From powerful performances to inspiring millions across the globe, this milestone honors an extraordinary journey of African excellence. Omotola Jalade Ekeinde celebrates three decades of groundbreaking contribution to the entertainment industry.
              </p>
              
              <div className="grid grid-cols-3 gap-8 py-8 border-y border-white/10">
                <div className="text-center">
                  <div className="text-4xl font-['Syne'] font-bold text-white mb-1">300+</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Films</div>
                </div>
                <div className="text-center border-x border-white/10">
                  <div className="text-4xl font-['Syne'] font-bold text-white mb-1">50+</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Awards</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-['Syne'] font-bold text-white mb-1">30+</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest">Years</div>
                </div>
              </div>
              
              <Button variant="link" className="text-white hover:text-primary p-0 h-auto text-lg font-bold group">
                EXPLORE THE TIMELINE <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Films - Mosaic Grid */}
      <section className="py-32 bg-black/20">
        <div className="container">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold mb-4">FEATURED <span className="text-white/30">FILMS</span></h2>
              <p className="text-white/60 max-w-md">Discover the latest productions and upcoming releases from Red Hot Concepts.</p>
            </div>
            <Button variant="outline" className="hidden md:flex border-white/20 hover:bg-white/10 text-white rounded-full">
              VIEW ALL MOVIES
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[400px]">
            {/* Main Feature - Large Card */}
            <div className="md:col-span-8 row-span-1 md:row-span-2 relative group rounded-3xl overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80 group-hover:opacity-60 transition-opacity"></div>
              <img src="/assets/mothers-love-poster.jpg" alt="A Mother's Love" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-accent font-bold tracking-widest text-sm mb-2">NOW SHOWING</div>
                <h3 className="font-['Syne'] text-4xl md:text-6xl font-bold mb-4">A MOTHER'S LOVE</h3>
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <Button size="sm" className="bg-white text-black hover:bg-white/90 rounded-full">Get Tickets</Button>
                  <Button size="sm" variant="outline" className="border-white text-white hover:bg-white/20 rounded-full">Details</Button>
                </div>
              </div>
            </div>
            
            {/* Secondary Feature */}
            <div className="md:col-span-4 relative group rounded-3xl overflow-hidden cursor-pointer bg-white/5 border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Film className="w-16 h-16 text-white/20" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <div className="text-secondary font-bold tracking-widest text-xs mb-1">COMING SOON</div>
                <h3 className="font-['Syne'] text-2xl font-bold">RR THE MOVIE</h3>
              </div>
            </div>
            
            {/* Third Feature */}
            <div className="md:col-span-4 relative group rounded-3xl overflow-hidden cursor-pointer bg-gradient-to-br from-primary/20 to-purple-900/20 border border-white/10">
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <Award className="w-12 h-12 text-primary" />
                <div>
                  <h3 className="font-['Syne'] text-2xl font-bold mb-2">ALTER EGO</h3>
                  <p className="text-sm text-white/60 line-clamp-3">A story of redemption and the fight for justice in a corrupt system.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Ecosystem */}
      <section className="py-32 relative">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="font-['Syne'] text-4xl md:text-6xl font-bold mb-6">THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ECOSYSTEM</span></h2>
            <p className="text-white/60 max-w-2xl mx-auto">Red Hot Concepts is more than a studio. It's a constellation of brands dedicated to entertainment, empowerment, and excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "OYEP", logo: "/assets/oyep-logo.png", desc: "Empowering Youth" },
              { name: "TEFFEST", logo: "/assets/teffest-logo.png", desc: "Entertainment Fair" },
              { name: "GALG", logo: "/assets/galg-logo.png", desc: "Give And Let Give" }
            ].map((brand, idx) => (
              <div key={idx} className="group relative h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:border-white/30 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-transform duration-500 group-hover:-translate-y-4">
                  <div className="h-32 w-full mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <img src={brand.logo} alt={brand.name} className="h-full w-auto object-contain" />
                  </div>
                  <p className="text-sm text-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    {brand.desc}
                  </p>
                </div>
                
                <div className="absolute bottom-6 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0 delay-100">
                  <ArrowRight className="w-6 h-6 text-white/70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 bg-black">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-12 w-auto mb-6" />
              <p className="text-white/50 max-w-md mb-8">
                A premium film production and entertainment studio delivering cinematic excellence and African storytelling to the world.
              </p>
              <div className="flex gap-4">
                {['Instagram', 'Twitter', 'YouTube', 'LinkedIn'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-white/10">
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 bg-current rounded-sm"></div>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-white">Studio</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Our Team</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Press & News</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-white">Projects</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-primary transition-colors">Feature Films</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">TV Series</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Documentaries</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">In Development</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <div>&copy; 2025 Red Hot Concepts. All rights reserved.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
