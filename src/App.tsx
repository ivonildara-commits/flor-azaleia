/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Flower2, 
  Sun, 
  Droplets, 
  Wind, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

const SectionHeader = ({ title, subtitle, light = false }: { title: string; subtitle: string; light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`text-xs uppercase tracking-[0.3em] font-black mb-4 block italic ${light ? "text-brand-100/60" : "text-brand-600"}`}
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`text-5xl md:text-6xl font-serif italic leading-tight ${light ? "text-bg-main" : "text-text-main"}`}
    >
      {title}
    </motion.h2>
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`h-px w-24 mx-auto mt-8 ${light ? "bg-brand-100/30" : "bg-border-subtle"}`}
    />
  </div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Origem", href: "#sobre" },
    { name: "Cultivo", href: "#cuidados" },
    { name: "Cores", href: "#galeria" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-brand-100 selection:text-brand-600">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? "bg-bg-main/90 backdrop-blur-md py-4 border-b border-border-subtle" : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-12 flex justify-between items-center transition-all">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full transition-colors ${isScrolled ? "bg-brand-600" : "bg-white"}`} />
            <span className={`text-2xl font-serif font-bold italic tracking-tight transition-colors ${isScrolled ? "text-text-muted" : "text-white"}`}>
              Azalea Studio
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm uppercase tracking-widest font-medium transition-all hover:opacity-70 ${
                  isScrolled ? "text-text-muted" : "text-white/80"
                }`}
              >
                {link.name}
              </a>
            ))}
            <button className={`${isScrolled ? "btn-primary" : "bg-white text-text-muted px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-all shadow-lg active:scale-95"}`}>
              Explorar
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={isScrolled ? "text-slate-900" : "text-white"} />
            ) : (
              <Menu className={isScrolled ? "text-slate-900" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white overflow-hidden shadow-xl"
            >
              <div className="p-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-slate-800 hover:text-brand-600 border-b border-slate-100 pb-2"
                  >
                    {link.name}
                  </a>
                ))}
                <button className="w-full bg-brand-600 text-white py-3 rounded-xl mt-2 font-semibold">
                  Começar agora
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Overlay Pattern */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/azalea-nature/1920/1080?grayscale" 
            alt="Azaleia Hero" 
            className="w-full h-full object-cover opacity-10 grayscale scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-bg-main via-transparent to-bg-main" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-12 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-block px-4 py-1.5 bg-ui-muted text-text-muted text-xs font-bold uppercase tracking-widest rounded-full italic border border-border-subtle">
              Espécie Rhododendron
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif text-text-main leading-[0.9] mb-8">
              O Brilho da <br/><span className="italic text-brand-600">Primavera</span>
            </h1>
            <p className="text-xl leading-relaxed text-text-muted max-w-md mb-12 font-medium opacity-90">
              Simbolizando a elegância e a feminilidade, as azaleias são as joias dos jardins brasileiros. Conheça as variedades que florescem mesmo no frio.
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <button className="btn-primary px-12 py-5 text-base">
                Explorar Variedades
              </button>
              <button className="group flex items-center gap-3 text-text-muted font-bold uppercase tracking-widest text-xs hover:opacity-70 transition-all">
                <span>Galeria Digital</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative aspect-square"
          >
            <div className="absolute inset-0 bg-ui-muted rounded-[40px] rotate-3 z-0 shadow-sm transition-transform hover:rotate-2 duration-700" />
            <div className="absolute inset-0 bg-white rounded-[40px] z-1 overflow-hidden flex items-center justify-center border border-ui-muted shadow-2xl">
              <img 
                src="https://picsum.photos/seed/azalea-hero-detail/1000/1000" 
                alt="Azalea Focus" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-bg-main/90 backdrop-blur-md p-8 rounded-3xl border border-ui-muted shadow-xl">
                <p className="font-serif italic text-2xl text-text-main leading-tight">
                  "A azaleia floresce onde o amor é cultivado com paciência."
                </p>
                <div className="flex items-center justify-between mt-6">
                  <p className="text-[10px] uppercase tracking-widest opacity-60 font-black italic">
                    Sabedoria Popular
                  </p>
                  <div className="w-12 h-px bg-ui-muted" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid Stats Bar */}
      <section className="bg-ui-muted border-t border-b border-border-subtle px-12 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-12">
          <div className="flex-1 flex flex-col items-center md:items-start">
            <span className="text-[10px] uppercase font-black tracking-[0.2em] text-text-muted mb-4 opacity-70">Solo Ideal</span>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-serif text-text-main">4.5-6.0</span>
              <span className="text-sm italic font-medium opacity-60">pH Ácido</span>
            </div>
          </div>
          <div className="hidden md:block w-px h-16 bg-border-subtle"></div>
          <div className="flex-1 flex flex-col items-center md:items-start">
            <span className="text-[10px] uppercase font-black tracking-[0.2em] text-text-muted mb-4 opacity-70">Luz Solar</span>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-serif text-text-main">Meia-Luz</span>
              <span className="text-sm italic font-medium opacity-60">4h Diárias</span>
            </div>
          </div>
          <div className="hidden md:block w-px h-16 bg-border-subtle"></div>
          <div className="flex-1 flex flex-col items-center md:items-start px-8 py-6 bg-white rounded-2xl border border-border-subtle shadow-xs">
            <div className="flex -space-x-3 mb-4">
              {[1, 2, 3].map(i => (
                <div key={i} className={`w-10 h-10 rounded-full border-4 border-white ${i === 1 ? "bg-brand-600" : i === 2 ? "bg-brand-100" : "bg-ui-muted flex items-center justify-center text-[10px] font-bold text-text-muted transition-transform hover:scale-110 cursor-pointer"}`}>
                  {i === 3 && "+12"}
                </div>
              ))}
            </div>
            <p className="text-[11px] leading-tight opacity-80 font-medium">
              Junte-se a <span className="font-bold underline decoration-brand-600/30">2.400+</span> entusiastas de botânica ornamental.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-12">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-ui-muted">
                <img 
                  src="https://picsum.photos/seed/azalea-bush/1000/1200" 
                  alt="Cultivo de Azaleia" 
                  className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-1/2 aspect-square rounded-[2rem] bg-brand-600 p-1 hidden lg:block shadow-2xl">
                <div className="w-full h-full rounded-[1.8rem] overflow-hidden border-4 border-white">
                  <img 
                    src="https://picsum.photos/seed/flower-macro/500/500" 
                    alt="Pétala" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
            
            <div className="space-y-10">
              <div>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-600 mb-6 block italic">Herança e Botânica</span>
                <h2 className="text-6xl font-serif text-text-main leading-tight mb-8">
                  Uma elegância que atravessa <span className="italic text-text-muted">gerações</span>.
                </h2>
                <p className="text-xl text-text-muted leading-relaxed font-light opacity-80">
                  As Azaleias pertencem ao gênero Rhododendron e são famosas por sua resistência. Originárias do Oriente, elas conquistaram o mundo com suas flores em forma de trombeta que surgem mesmo nos meses mais frios.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-4">
                  <Flower2 className="w-8 h-8 text-brand-600" />
                  <h4 className="text-xl font-serif font-bold italic">Resistência</h4>
                  <p className="text-sm text-text-muted leading-relaxed opacity-70 italic">Capazes de florescer em temperaturas baixas, trazendo vida ao inverno.</p>
                </div>
                <div className="space-y-4">
                  <Sun className="w-8 h-8 text-text-muted" />
                  <h4 className="text-xl font-serif font-bold italic">Adaptabilidade</h4>
                  <p className="text-sm text-text-muted leading-relaxed opacity-70 italic">Ideais para varandas urbanas ou jardins amplos no campo.</p>
                </div>
              </div>

              <div className="pt-6 border-t border-ui-muted">
                <button className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-text-main hover:text-brand-600 transition-colors">
                  Descobrir mais sobre a espécie
                  <div className="w-12 h-px bg-brand-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Tips */}
      <section id="cuidados" className="py-32 bg-text-main text-bg-main overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
          <Flower2 className="w-full h-full text-white rotate-12 translate-x-1/2" />
        </div>
        
        <div className="max-w-7xl mx-auto px-12 relative z-10">
          <SectionHeader 
            subtitle="Guia de Cultivo" 
            title="Como cuidar da sua Azaleia" 
            light 
          />
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Sun />, title: "Luminosidade", text: "Preferem meia-sombra ou sol pleno da manhã para florescer." },
              { icon: <Droplets />, title: "Rega", text: "Mantenha o solo úmido, mas nunca encharcado. Use água filtrada." },
              { icon: <Flower2 />, title: "Solo Ácido", text: "Solo rico em matéria orgânica e com pH levemente ácido é essencial." },
              { icon: <Wind />, title: "Ventilação", text: "Locais arejados evitam fungos, mas cuidado com ventos muito fortes." }
            ].map((tip, idx) => (
              <motion.div 
                key={tip.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] border border-white/10 transition-all hover:bg-white/10"
              >
                <div className="w-14 h-14 bg-brand-600 rounded-2xl flex items-center justify-center mb-8 shadow-2xl">
                  <div className="w-6 h-6 text-white">{tip.icon}</div>
                </div>
                <h4 className="text-2xl font-serif font-bold italic mb-6">{tip.title}</h4>
                <p className="text-bg-main/70 leading-relaxed font-light">{tip.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-32 bg-ui-muted/30">
        <div className="max-w-7xl mx-auto px-12">
          <SectionHeader 
            subtitle="Curadoria Visual" 
            title="Um Espetáculo de Cores" 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[1000px]">
            <motion.div 
               whileHover={{ y: -8 }}
               className="md:col-span-8 md:row-span-2 card-natural relative group shadow-xl aspect-square md:aspect-auto"
            >
              <img src="https://picsum.photos/seed/a-gallery-1/1200/800" className="w-full h-full object-cover brightness-95 group-hover:scale-105 transition-transform duration-700" alt="Galeria" referrerPolicy="no-referrer" />
              <div className="absolute bottom-8 left-8 p-8 bg-bg-main/80 backdrop-blur rounded-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-all">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-600 mb-2">Variedade Master</p>
                <p className="text-2xl font-serif italic text-text-main leading-none">Indica Rosácea</p>
              </div>
            </motion.div>
            
            <motion.div 
               whileHover={{ y: -8 }}
               className="md:col-span-4 md:row-span-1 card-natural shadow-lg aspect-square md:aspect-auto"
            >
              <img src="https://picsum.photos/seed/a-gallery-2/600/600" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Galeria" referrerPolicy="no-referrer" />
            </motion.div>
            
            <motion.div 
               whileHover={{ y: -8 }}
               className="md:col-span-4 md:row-span-1 card-natural shadow-lg aspect-square md:aspect-auto"
            >
              <img src="https://picsum.photos/seed/a-gallery-3/600/600" className="w-full h-full object-cover" alt="Galeria" referrerPolicy="no-referrer" />
            </motion.div>
          </div>
          
          <div className="mt-16 text-center">
             <button className="px-12 py-5 border-2 border-text-muted text-text-muted rounded-full font-black uppercase tracking-widest text-xs hover:bg-text-muted hover:text-white transition-all shadow-xl">
               Ver Galeria Completa
             </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="contato" className="py-40 bg-bg-main relative">
        <div className="max-w-5xl mx-auto px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card-natural p-16 md:p-24 relative z-10 shadow-[0_40px_80px_-20px_rgba(61,61,41,0.1)]"
          >
            <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-10">
              <Flower2 className="w-8 h-8 text-brand-600" />
            </div>
            <h2 className="text-5xl md:text-6xl font-serif text-text-main mb-8 leading-tight italic">
              Cultive beleza na <br/>sua rotina
            </h2>
            <p className="text-xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Assine nossa carta botânica e receba mensalmente dicas essenciais de cultivo, curiosidades e novidades exclusivas da Azalea Studio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input 
                type="email" 
                placeholder="Endereço de e-mail" 
                className="flex-1 bg-ui-muted/50 border border-border-subtle rounded-3xl px-8 py-5 focus:bg-white transition-all outline-hidden text-lg italic font-serif"
              />
              <button className="btn-primary">
                Assinar
              </button>
            </div>
            <p className="text-[10px] uppercase font-black tracking-widest text-text-muted/40 mt-10">
              Inscrição gratuita • Cancele quando quiser
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-main text-bg-main py-24 border-t border-ui-muted">
        <div className="max-w-7xl mx-auto px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-b border-white/10 pb-16 mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-600" />
              <span className="text-3xl font-serif italic font-bold tracking-tight">Azalea Studio</span>
            </div>
            <div className="flex gap-12 text-sm uppercase tracking-widest font-black opacity-80 italic">
              <a href="#" className="hover:text-brand-100 transition-colors">Origem</a>
              <a href="#" className="hover:text-brand-100 transition-colors">Cultivo</a>
              <a href="#" className="hover:text-brand-100 transition-colors">Digital</a>
              <a href="#" className="hover:text-brand-100 transition-colors">Loja</a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-sm opacity-60 font-medium">
            <p>© 2026 Azalea Studio. Fine Botanical Specimens.</p>
            <div className="flex gap-8">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-brand-100 transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-brand-100 transition-colors" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-brand-100 transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
