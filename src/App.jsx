import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Heart,
  Mail,
  Inbox,
  ExternalLink,
  Camera,
  MessageCircle,
  Star,
  ChevronRight,
  Wind,
  Sparkles,
  Menu,
  X,
  Palette,
  Code,
  Briefcase,
  Download,
  ArrowRight
} from 'lucide-react';

// Animações reutilizáveis
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

// Componente de Navegação
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Início', 'Sobre', 'Portfólio', 'Habilidades', 'Contato'];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-serif font-bold text-stone-800 z-50 cursor-pointer"
          >
            Priscila<span className="text-rose-400">.</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-stone-600 uppercase tracking-widest">
            {navLinks.map((item, i) => (
              <motion.a
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-rose-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-rose-400 transition-all group-hover:w-full"></span>
              </motion.a>
            ))}
          </div>

          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contato"
            className="hidden md:flex bg-stone-800 text-white px-6 py-2 rounded-full text-sm font-medium items-center gap-2 shadow-lg hover:shadow-xl transition-all"
          >
            <Mail size={16} /> Contato
          </motion.a>

          {/* Mobile Toggle */}
          <button
            className="md:hidden z-50 text-stone-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 100% 0)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 100% 0)' }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-stone-900 z-40 flex flex-col items-center justify-center"
          >
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col gap-8 text-center text-white">
              {navLinks.map((item) => (
                <motion.a
                  variants={fadeInUp}
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl font-serif hover:text-rose-400 transition-colors"
                >
                  {item}
                </motion.a>
              ))}
              <motion.a
                variants={fadeInUp}
                href="#contato"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 bg-rose-400 text-white px-10 py-4 rounded-full text-lg font-medium flex items-center justify-center gap-2"
              >
                <Mail size={20} /> Contato
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Marquee de Habilidades
const SkillsMarquee = () => (
  <div className="bg-rose-400 py-4 overflow-hidden flex whitespace-nowrap text-white relative z-20 shadow-inner">
    <motion.div
      animate={{ x: ["0%", "-50%"] }}
      transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      className="flex gap-8 text-sm uppercase tracking-widest font-bold items-center"
    >
      {[...Array(12)].map((_, i) => (
        <span key={i} className="flex items-center gap-8">
          <span>Design & Criatividade</span> <Palette size={14} />
          <span>Inovação Constante</span> <Sparkles size={14} />
          <span>Paixão por Qualidade</span> <Heart size={14} className="fill-white" />
        </span>
      ))}
    </motion.div>
  </div>
);

// Botão Flutuante de Contato
const FloatingContact = () => (
  <motion.a
    href="#contato"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    transition={{ delay: 1, type: "spring" }}
    className="fixed bottom-6 right-6 bg-rose-400 text-white p-4 rounded-full shadow-2xl z-50 flex items-center justify-center group"
  >
    <motion.div
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      className="absolute inset-0 bg-rose-400 rounded-full opacity-40 -z-10"
    ></motion.div>
    <Mail size={32} />
    <span className="absolute right-full mr-4 bg-white text-stone-800 px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
      Vamos conversar!
    </span>
  </motion.a>
);

export default function App() {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yImage = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacityHeroText = useTransform(scrollY, [0, 400], [1, 0]);

  const portfolioItems = [
    {
      id: 1,
      title: "Projeto 1",
      category: "Design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80",
      description: "Uma descrição criativa do seu trabalho"
    },
    {
      id: 2,
      title: "Projeto 2",
      category: "Desenvolvimento",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80",
      description: "Descrição do seu trabalho incrível"
    },
    {
      id: 3,
      title: "Projeto 3",
      category: "Criatividade",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80",
      description: "Um trabalho que te representa"
    },
  ];

  const skills = [
    { name: "Design Criativo", level: 90 },
    { name: "Inovação", level: 85 },
    { name: "Comunicação", level: 88 },
    { name: "Qualidade", level: 92 },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen text-stone-800 selection:bg-rose-200 selection:text-rose-900 font-sans overflow-x-hidden">
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-rose-400 origin-left z-[60]" style={{ scaleX }} />

      <Navbar />
      <FloatingContact />

      {/* Hero Section com Foto de Perfil */}
      <section id="início" className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
        {/* SVG Decorativo com Parallax */}
        <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
          <svg className="w-[800px] h-[800px] text-rose-300 animate-[spin_60s_linear_infinite]" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C86.9,14.5,81.2,29,72.3,41.4C63.4,53.8,51.3,64.1,37.5,71.5C23.7,78.9,8.2,83.4,-7.8,81.9C-23.8,80.4,-40.3,72.9,-54.2,62.1C-68.1,51.3,-79.4,37.2,-83.8,21.5C-88.3,5.8,-85.9,-11.5,-79,-27C-72.1,-42.5,-60.7,-56.2,-46.8,-63.5C-32.9,-70.8,-16.4,-71.7,0.2,-72C16.8,-72.3,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </motion.div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Texto Hero */}
          <motion.div style={{ opacity: opacityHeroText }} variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span
              variants={fadeInUp}
              className="inline-block px-5 py-2 rounded-full bg-rose-100 text-rose-600 text-xs font-bold uppercase tracking-widest mb-6 border border-rose-200 shadow-sm"
            >
              ✨ Bem-vinda ao Meu Mundo
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-serif leading-tight mb-8 text-stone-900">
              Olá, sou <br />
              <span className="italic text-rose-400">Priscila.</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-stone-600 max-w-lg mb-10 leading-relaxed font-light">
              Criadora de histórias através de design, arte e criatividade. Cada projeto é uma nova aventura cheia de possibilidades.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <motion.a
                href="#portfólio"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(251, 113, 133, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-rose-400 text-white px-10 py-4 rounded-full shadow-xl shadow-rose-200 font-semibold flex items-center gap-2 transition-shadow cursor-pointer"
              >
                Ver Portfólio <ChevronRight size={18} />
              </motion.a>
              <motion.a
                href="#contato"
                whileHover={{ scale: 1.05, backgroundColor: "#f5f5f4" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white border-2 border-stone-200 px-10 py-4 rounded-full font-semibold text-stone-700 cursor-pointer"
              >
                Contato
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Foto de Perfil Destacada */}
          <motion.div
            style={{ y: yImage }}
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            <motion.div
              whileHover={{ rotate: 5 }}
              transition={{ type: "spring" }}
              className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-[8px] border-white w-full max-w-md aspect-square"
            >
              <img
                src="/me.jpeg"
                alt="Priscila - Foto de Perfil"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
              {/* Overlay com Badge */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent"></div>
            </motion.div>

            {/* Badge Flutuante */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl z-20 hidden md:flex items-center gap-4 border border-stone-100 cursor-default"
            >
              <div className="bg-rose-100 p-4 rounded-full text-rose-600 shadow-inner">
                <Sparkles size={28} />
              </div>
              <div>
                <p className="text-base font-extrabold text-stone-800">Criativa</p>
                <p className="text-sm text-stone-500 font-medium">Apaixonada por detalhes</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <SkillsMarquee />

      {/* Seção Sobre */}
      <section id="sobre" className="py-32 px-6 bg-white relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <span className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-2 block">Quem Sou Eu</span>
            <h2 className="text-5xl font-serif mb-6 text-stone-900">Sobre Mim</h2>
            <div className="w-24 h-1.5 bg-rose-200 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInUp} className="space-y-8">
              <p className="text-xl text-stone-600 leading-relaxed font-light">
                Com mais de 5 anos de experiência em criatividade e design, ajudo marcas e pessoas a contar suas histórias de forma única e envolvente.
              </p>
              <p className="text-lg text-stone-500 leading-relaxed">
                Cada projeto é uma oportunidade de criar algo que deixe um impacto positivo. Acredito que a qualidade nos detalhes faz toda a diferença.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-8">
                {[
                  { number: "50+", label: "Projetos Realizados" },
                  { number: "100%", label: "Clientes Satisfeitos" },
                  { number: "5+", label: "Anos de Experiência" },
                  { number: "∞", label: "Paixão" },
                ].map((stat, idx) => (
                  <motion.div key={idx} variants={fadeInUp} className="text-center">
                    <p className="text-4xl font-bold text-rose-400 mb-2">{stat.number}</p>
                    <p className="text-sm text-stone-600 font-medium">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-6">
              {[
                { title: "Missão", desc: "Transformar ideias em realidades visualmente incríveis que conectam as pessoas." },
                { title: "Valores", desc: "Honestidade, qualidade, criatividade e respeito ao seu tempo e visão." },
                { title: "Visão", desc: "Ser referência em criatividade, ajudando cada cliente a alcançar seus objetivos." },
                { title: "Paixão", desc: "Fazer trabalhos que deixem um legado e tragam satisfação genuína." },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 10 }}
                  className="p-6 bg-rose-50 rounded-2xl border border-rose-100 cursor-pointer transition-all"
                >
                  <h3 className="text-lg font-bold text-rose-600 mb-2">{item.title}</h3>
                  <p className="text-stone-600 font-light">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Seção Portfólio */}
      <section id="portfólio" className="py-32 px-6 bg-[#FAF9F6]">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-20">
            <span className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-2 block">Meus Trabalhos</span>
            <h2 className="text-5xl font-serif mb-6 text-stone-900">Portfólio</h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-lg">Conheça alguns dos meus melhores trabalhos e projetos que realizei com paixão.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolioItems.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -15, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-[30px] overflow-hidden mb-6 h-64 bg-stone-200">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.8 }}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-end p-6">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full border border-white/40 hover:bg-rose-400 transition-colors"
                    >
                      <ExternalLink size={20} />
                    </motion.button>
                  </div>
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-rose-100 text-rose-600 text-xs font-bold uppercase mb-3">{item.category}</span>
                <h3 className="text-2xl font-serif font-bold mb-2 text-stone-900">{item.title}</h3>
                <p className="text-stone-600 font-light">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeInUp} className="text-center mt-16">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#f5f5f4" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white border-2 border-stone-300 px-8 py-3 rounded-full font-semibold text-stone-700 inline-flex items-center gap-2"
            >
              Ver Mais Trabalhos <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Seção Habilidades */}
      <section id="habilidades" className="py-32 px-6 bg-white">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-20">
            <span className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-2 block">Competências</span>
            <h2 className="text-5xl font-serif mb-6 text-stone-900">Minhas Habilidades</h2>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skill, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-bold text-stone-800">{skill.name}</h3>
                  <span className="text-rose-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-stone-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeInUp} className="mt-20 p-12 bg-rose-50 rounded-[40px] border border-rose-100">
            <div className="flex items-start justify-between gap-8">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-stone-900">Pronto para transformar sua ideia em realidade?</h3>
                <p className="text-stone-600 font-light mb-6">Entre em contato comigo e vamos conversar sobre como posso ajudar seu projeto.</p>
              </div>
              <motion.a
                href="#contato"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 bg-rose-400 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow whitespace-nowrap cursor-pointer"
              >
                <Mail size={20} /> Contato
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Testemunhos */}
      <section className="py-32 px-6 bg-[#FAF9F6]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto bg-white rounded-[50px] p-12 md:p-20 text-center relative overflow-hidden border border-stone-200"
        >
          <Heart size={300} className="absolute -top-20 -right-20 text-rose-100 opacity-50 rotate-12 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex justify-center gap-1 mb-10">
              {[...Array(5)].map((_, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <Star size={24} fill="#f43f5e" className="text-rose-500" />
                </motion.div>
              ))}
            </div>
            <blockquote className="text-2xl md:text-4xl font-serif leading-relaxed mb-12 italic text-stone-800">
              "Trabalhar com a Priscila foi transformador. Sua criatividade e atenção aos detalhes elevaram meu projeto a um novo patamar!"
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-rose-200 border-4 border-white shadow-md overflow-hidden">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80" alt="Cliente" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <p className="font-bold text-lg text-stone-900">Marina Costa</p>
                <p className="text-sm text-stone-500">CEO - Marca Premium</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Seção de Contato */}
      <section id="contato" className="py-32 px-6 bg-white relative">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-20">
            <span className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-2 block">Vamos Conversar</span>
            <h2 className="text-5xl font-serif mb-6 text-stone-900">Entre em Contato</h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-lg">Estou sempre aberta para conversar sobre novos projetos, oportunidades e ideias incríveis!</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: <Mail size={32} />, label: "Email", value: "oi@priscila.com", color: "bg-rose-100 text-rose-600" },
              { icon: <MessageCircle size={32} />, label: "Instagram", value: "@priscila.criativa", color: "bg-blue-100 text-blue-600" },
              { icon: <Inbox size={32} />, label: "WhatsApp", value: "(11) 99999-9999", color: "bg-green-100 text-green-600" },
            ].map((contact, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="text-center p-8 rounded-3xl bg-stone-50 border border-stone-200 hover:border-rose-300 transition-colors">
                <div className={`w-16 h-16 mx-auto ${contact.color} rounded-full flex items-center justify-center mb-4`}>
                  {contact.icon}
                </div>
                <h3 className="font-bold text-stone-900 mb-2">{contact.label}</h3>
                <p className="text-stone-600 font-light cursor-pointer hover:text-rose-400 transition-colors">{contact.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Formulário */}
          <motion.div variants={fadeInUp} className="bg-rose-50 rounded-[40px] p-12 border border-rose-100">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Seu nome" className="bg-white border border-stone-300 rounded-2xl px-6 py-3 focus:outline-none focus:border-rose-400 transition-colors" />
                <input type="email" placeholder="Seu email" className="bg-white border border-stone-300 rounded-2xl px-6 py-3 focus:outline-none focus:border-rose-400 transition-colors" />
              </div>
              <input type="text" placeholder="Assunto" className="w-full bg-white border border-stone-300 rounded-2xl px-6 py-3 focus:outline-none focus:border-rose-400 transition-colors" />
              <textarea placeholder="Sua mensagem..." rows="6" className="w-full bg-white border border-stone-300 rounded-2xl px-6 py-3 focus:outline-none focus:border-rose-400 transition-colors resize-none"></textarea>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full md:w-auto bg-stone-800 text-white px-10 py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
              >
                <Mail size={18} /> Enviar Mensagem
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-300 py-20 px-6 rounded-t-[50px] md:rounded-t-[100px]">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16"
        >
          <motion.div variants={fadeInUp} className="col-span-2 md:pr-10">
            <h3 className="text-4xl font-serif text-white mb-6">Priscila<span className="text-rose-400">.</span></h3>
            <p className="max-w-sm mb-10 leading-relaxed font-light text-stone-400">Criadora de histórias visuais que inspiram, conectam e transformam. Cada projeto é uma nova oportunidade de fazer a diferença.</p>
            <div className="flex gap-4">
              <motion.a whileHover={{ y: -5, backgroundColor: "#fb7185", color: "white" }} href="#" className="p-4 bg-stone-800 rounded-full text-stone-400 transition-colors">
                <Camera size={22} />
              </motion.a>
              <motion.a whileHover={{ y: -5, backgroundColor: "#fb7185", color: "white" }} href="#" className="p-4 bg-stone-800 rounded-full text-stone-400 transition-colors">
                <MessageCircle size={22} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Links</h4>
            <ul className="space-y-4 text-sm font-light text-stone-400">
              <li><a href="#sobre" className="hover:text-rose-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Sobre</a></li>
              <li><a href="#portfólio" className="hover:text-rose-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Portfólio</a></li>
              <li><a href="#habilidades" className="hover:text-rose-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Habilidades</a></li>
              <li><a href="#contato" className="hover:text-rose-400 transition-colors flex items-center gap-2"><ChevronRight size={14}/> Contato</a></li>
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Novidades</h4>
            <p className="text-sm mb-6 font-light text-stone-400">Receba atualizações sobre meus novos projetos.</p>
            <div className="flex gap-2 bg-stone-900 p-1.5 rounded-full border border-stone-800">
              <input type="email" placeholder="Seu email" className="bg-transparent border-none px-4 py-2 text-sm w-full outline-none text-white placeholder-stone-500" />
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-rose-500 text-white p-3 rounded-full shadow-lg">
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }}
          className="max-w-7xl mx-auto border-t border-stone-800/50 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest uppercase text-stone-500"
        >
          <p>© 2026 Priscila - Criadora</p>
          <p className="mt-4 md:mt-0 flex items-center gap-2">Feito com <Heart size={12} className="text-rose-500 fill-rose-500" /> e criatividade</p>
        </motion.div>
      </footer>
    </div>
  );
}
