import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star, Calendar, MapPin, Film, Award, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function PlatinumEditorialHome() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#1a1a1a] font-['Manrope'] overflow-x-hidden theme-platinum selection:bg-red-600 selection:text-white">
      {/* Subtle Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
           style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>
      </div>

      {/* Navigation - Minimalist Black on White */}
      <nav className="fixed top-0 w-full z-40 bg-white/90 border-b border-black/5 backdrop-blur-md">
        <div className="container flex items-center justify-between h-24">
          <div className="flex items-center">
            {/* Using the logo but inverting it to be dark or keeping original if it works on white. 
                Assuming the logo is white text, we might need a dark version or filter it. 
                Let's try a filter to make it dark. */}
            <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-14 w-auto object-contain filter invert brightness-0" />
          </div>
          <div className="hidden md:flex items-center gap-12 text-xs font-black tracking-[0.2em] uppercase text-black">
            <a href="#" className="hover:text-red-600 transition-colors relative group">
              Films
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-red-600 transition-colors relative group">
              Legacy
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="hover:text-red-600 transition-colors relative group">
              Brands
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <Button className="bg-black text-white hover:bg-red-600 rounded-none px-8 py-6 text-xs font-bold tracking-widest transition-all duration-300">
              GET IN TOUCH
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Magazine Cover Style */}
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="container relative z-10 grid lg:grid-cols-12 gap-8 items-center h-full">
          
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-8 relative z-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-block border-l-4 border-red-600 pl-4"
            >
              <span className="block text-xs font-black tracking-[0.3em] uppercase text-gray-400 mb-1">Premiering Worldwide</span>
              <span className="block text-sm font-bold text-black">IN THEATERS NOW</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-['Playfair_Display'] text-7xl md:text-9xl text-black leading-[0.85] tracking-tighter"
            >
              A<br/>
              Mother's<br/>
              <span className="text-red-600 italic pr-4">Love</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-600 max-w-md leading-relaxed font-medium"
            >
              The cinematic event of the year. A story of power, sacrifice, and the unyielding strength of family.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              <Button size="lg" className="h-16 px-10 bg-red-600 hover:bg-black text-white rounded-none text-sm font-bold tracking-widest uppercase shadow-xl transition-all duration-500">
                Buy Tickets
              </Button>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-16 h-16 border-2 border-black flex items-center justify-center group-hover:bg-black transition-all duration-300">
                  <Play className="w-6 h-6 fill-black group-hover:fill-white text-transparent transition-colors" />
                </div>
                <span className="uppercase tracking-widest text-xs font-black group-hover:text-red-600 transition-colors">Watch Trailer</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image - Floating & Overlapping */}
          <div className="lg:col-span-7 relative h-[80vh] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative z-10 w-full max-w-lg"
            >
              <img src="/assets/mothers-love-poster.jpg" alt="Movie Poster" className="w-full h-auto shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]" />
            </motion.div>
            
            {/* Background Typography Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-gray-100 -z-10 whitespace-nowrap select-none">
              RED HOT
            </div>
          </div>
        </div>
      </section>

      {/* Cast Section - Minimalist Grid */}
      <section className="py-32 bg-white relative">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b-2 border-black pb-8">
            <h2 className="font-['Playfair_Display'] text-5xl md:text-6xl text-black">The Cast</h2>
            <div className="text-right hidden md:block">
              <div className="text-xs font-black tracking-widest uppercase text-red-600 mb-1">Starring</div>
              <div className="text-sm font-medium text-gray-500">The faces behind the masterpiece</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-gray-200 border border-gray-200">
            {[
              { name: "Omotola Jalade", role: "Director & Lead", img: "/assets/omotola-portrait.jpg" },
              { name: "Lilian Afegbai", role: "Ese", img: "/assets/lilian-afegbai.jpg" },
              { name: "Ifeanyi Kalu", role: "Labake", img: "/assets/ifeanyi-kalu.jpg" },
              { name: "Olumide Oworu", role: "Adebisi", img: "/assets/olumide-oworu.jpg" },
              { name: "Nosa Rex", role: "Supporting Lead", img: "/assets/nosa-rex.png" }
            ].map((actor, idx) => (
              <div key={idx} className="group relative bg-white h-[500px] overflow-hidden cursor-pointer">
                <img src={actor.img} alt={actor.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center">
                  <h3 className="font-['Playfair_Display'] text-2xl text-black mb-2">{actor.name}</h3>
                  <div className="w-8 h-1 bg-red-600 mb-4"></div>
                  <p className="text-xs uppercase tracking-widest font-bold text-gray-500">{actor.role}</p>
                </div>
                {/* Name Label always visible at bottom until hover */}
                <div className="absolute bottom-0 left-0 w-full bg-white p-4 border-t border-gray-100 group-hover:translate-y-full transition-transform duration-300">
                  <p className="text-sm font-bold text-black uppercase tracking-wider text-center">{actor.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 30th Anniversary - High Fashion Editorial */}
      <section className="py-32 bg-[#f5f5f5] overflow-hidden">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="relative z-10">
                <img src="/assets/omotola-portrait.jpg" alt="Omotola Portrait" className="w-full max-w-md mx-auto grayscale contrast-125 shadow-2xl" />
              </div>
              {/* Red Box Decoration */}
              <div className="absolute top-10 left-10 w-full h-full border-[20px] border-red-600 -z-0 hidden lg:block transform -translate-x-12 translate-y-12"></div>
            </div>
            
            <div className="space-y-10">
              <div>
                <h2 className="font-['Playfair_Display'] text-6xl md:text-8xl text-black leading-none mb-6">
                  30 Years<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-500">Iconic.</span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed font-light border-l-4 border-black pl-6">
                  Omotola Jalade Ekeinde. A name that resonates with power, grace, and unparalleled talent. Three decades of shaping the narrative of African cinema.
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-12">
                <div>
                  <div className="text-5xl font-black text-black mb-2">300</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-red-600">Movies</div>
                </div>
                <div>
                  <div className="text-5xl font-black text-black mb-2">50</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-red-600">Awards</div>
                </div>
                <div>
                  <div className="text-5xl font-black text-black mb-2">100</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-red-600">Time Icon</div>
                </div>
              </div>
              
              <Button variant="link" className="text-black hover:text-red-600 p-0 text-lg font-bold uppercase tracking-widest group">
                Explore The Legacy <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Brands - Clean Corporate */}
      <section className="py-32 bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-['Playfair_Display'] text-5xl text-black mb-6">The Red Hot Ecosystem</h2>
            <p className="text-gray-500 text-lg">Expanding the vision beyond the screen. Empowering, entertaining, and giving back.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "OYEP", desc: "Empowering Youth", logo: "/assets/oyep-logo.png" },
              { name: "TEFFEST", desc: "Entertainment Fair", logo: "/assets/teffest-logo.png" },
              { name: "GALG", desc: "Philanthropy", logo: "/assets/galg-logo.png" }
            ].map((brand, idx) => (
              <div key={idx} className="group flex flex-col items-center text-center p-10 border border-gray-100 hover:border-black transition-colors duration-500 bg-gray-50 hover:bg-white hover:shadow-2xl">
                <div className="h-24 flex items-center justify-center mb-8">
                  <img src={brand.logo} alt={brand.name} className="max-h-full w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="font-black text-2xl text-black mb-2">{brand.name}</h3>
                <p className="text-gray-500 mb-8">{brand.desc}</p>
                <Button variant="outline" className="mt-auto border-black text-black hover:bg-black hover:text-white rounded-none uppercase tracking-widest text-xs font-bold">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer - Bold Typographic */}
      <footer className="bg-black text-white py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-20 mb-20">
            <div>
              <h2 className="font-['Playfair_Display'] text-6xl md:text-7xl mb-8">Let's Create<br/>Magic.</h2>
              <Button className="bg-white text-black hover:bg-red-600 hover:text-white rounded-none h-16 px-12 text-sm font-bold tracking-widest uppercase transition-colors">
                Start a Project
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-12 text-sm text-gray-400">
              <div className="space-y-4">
                <h4 className="text-white font-bold uppercase tracking-widest mb-6">Contact</h4>
                <p>info@redhotconcepts.com</p>
                <p>+234 800 RED HOT</p>
                <p>Lagos, Nigeria</p>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-bold uppercase tracking-widest mb-6">Social</h4>
                <a href="#" className="block hover:text-white">Instagram</a>
                <a href="#" className="block hover:text-white">Twitter</a>
                <a href="#" className="block hover:text-white">LinkedIn</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <img src="/assets/redhot-logo.png" alt="Red Hot Concepts" className="h-8 w-auto object-contain brightness-0 invert" />
            <div className="text-xs text-gray-600 uppercase tracking-widest">
              © 2025 Red Hot Concepts. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
