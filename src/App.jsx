import React, { Suspense, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Html, Float, ContactShadows, Environment, Center } from '@react-three/drei'
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion'

// --- 1. THE 3D LAPTOP SCENE (SCROLL DRIVEN) ---
function PortfolioScene({ activeImage }) {
  const moveGroup = useRef() 
  const spinGroup = useRef() 
  const shadowRef = useRef()
  const { scene } = useGLTF('/scene.gltf')
  const { scrollYProgress } = useScroll()

  useFrame(() => {
    if (moveGroup.current && spinGroup.current && shadowRef.current) {
      // Base variables with minimal default rotation (-0.4 rad)
      let targetX = 2.8; let targetY = -0.5; let targetZ = 0; let targetRotX = 0; let targetRotY = -0.4; let targetRotZ = 0;
      const progress = scrollYProgress.get()

      if (progress < 0.05) { 
        targetX = 2.8; targetRotY = -0.4; 
      }
      else if (progress < 0.15) { 
        const t = (progress - 0.05) / 0.10; 
        targetX = THREE.MathUtils.lerp(2.8, 15, t); 
        targetRotY = -0.4; 
      }
      else if (progress < 0.25) {
        if (progress < 0.20) { 
          targetX = 15; moveGroup.current.position.x = 15; 
        }
        else { 
          targetX = -15; targetY = 0.20; targetRotY = 0.15 - Math.PI; 
          moveGroup.current.position.x = -15; spinGroup.current.rotation.y = 0.15 - Math.PI; 
        }
      }
      else if (progress < 0.30) { 
        const t = (progress - 0.25) / 0.05; 
        targetX = THREE.MathUtils.lerp(-15, -2.70, t); 
        targetY = THREE.MathUtils.lerp(-0.5, 0.20, t); 
        targetRotY = THREE.MathUtils.lerp(0.15 - Math.PI, 0.15, t); 
        targetRotX = THREE.MathUtils.lerp(0, -0.02, t); 
        targetRotZ = THREE.MathUtils.lerp(0, 0.01, t); 
      }
      else if (progress < 0.87) { 
        targetX = -2.70; targetY = 0.20; 
        targetRotX = -0.02; targetRotY = 0.15; targetRotZ = 0.01; 
      }
      else if (progress < 0.89) { 
        const t = (progress - 0.87) / 0.02; 
        targetX = THREE.MathUtils.lerp(-2.70, 0, t); 
        targetY = THREE.MathUtils.lerp(0.20, -0.5, t); 
        targetRotY = THREE.MathUtils.lerp(0.15, 0, t); 
        targetRotZ = THREE.MathUtils.lerp(0.01, 0, t); 
        targetRotX = THREE.MathUtils.lerp(-0.02, 0, t); 
      }
      else { 
        targetX = 0; targetRotY = 0; 
      }

      moveGroup.current.position.x = THREE.MathUtils.lerp(moveGroup.current.position.x, targetX, 0.08);
      moveGroup.current.position.y = THREE.MathUtils.lerp(moveGroup.current.position.y, targetY, 0.08);
      moveGroup.current.position.z = THREE.MathUtils.lerp(moveGroup.current.position.z, targetZ, 0.08);
      spinGroup.current.rotation.x = THREE.MathUtils.lerp(spinGroup.current.rotation.x, targetRotX, 0.08);
      spinGroup.current.rotation.y = THREE.MathUtils.lerp(spinGroup.current.rotation.y, targetRotY, 0.08);
      spinGroup.current.rotation.z = THREE.MathUtils.lerp(spinGroup.current.rotation.z, targetRotZ, 0.08);
      shadowRef.current.position.x = moveGroup.current.position.x - 0.2;
    }
  })

  return (
    <group ref={moveGroup} position={[2.8, -0.5, 0]}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.2}>
        <group ref={spinGroup} rotation={[0, -0.4, 0]} scale={1.2}>
          <Center>
            <primitive object={scene} scale={0.316} position={[0.04, -1.4, 0]} />
            <mesh position={[0.01, 0.7, 0.74]}>
              <Html transform distanceFactor={2.39}>
                <div className="relative w-[825px] h-[520px] bg-[#0d1321] border-[10px] border-zinc-900 rounded-xl flex flex-col items-center justify-center shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] overflow-hidden">
                  
                  {/* PROJECT IMAGE LAYER */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out z-30" 
                    style={{ 
                      backgroundImage: activeImage ? `url(${activeImage})` : 'none', 
                      opacity: activeImage ? 1 : 0, 
                      transform: activeImage ? 'scale(1)' : 'scale(1.05)' 
                    }} 
                  />

                  {/* DEFAULT AVATAR PROFILE LAYER */}
                  <div className={`absolute inset-0 transition-all duration-700 z-10 ${!activeImage ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <div className="absolute top-6 left-6 w-12 h-12 border-t-4 border-l-4 border-white/30 rounded-tl-lg" />
                    <div className="absolute bottom-6 right-6 w-12 h-12 border-b-4 border-r-4 border-white/30 rounded-br-lg" />
                    <div className="absolute top-6 right-8 font-mono text-white/50 text-xs tracking-widest font-bold">PROFILE.SYS_ACTIVE</div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 w-full h-full px-12">
                      <div className="w-56 h-56 rounded-full border-2 border-white/80 bg-[#0a0f18] overflow-hidden flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                        <img src="/avatar.jpg" alt="Ajay" className="w-full h-full object-cover" />
                      </div>
                      <div className="font-mono text-white text-[22px] font-bold tracking-widest text-center leading-relaxed max-w-3xl">
                        Self Taught Game Developer - Tech Enthusiast - Building Games & AI Models
                      </div>
                    </div>
                  </div>

                </div>
              </Html>
            </mesh>
          </Center>
        </group>
      </Float>
      <ContactShadows ref={shadowRef} position={[2.6, -3.0, 0]} opacity={0.4} scale={15} blur={3} color="#000000" />
    </group>
  )
}

// --- 2. ARTICLE DATA ---
const ARTICLES = [
  { id: "physics", date: "Mar 02, 2026", tags: ["Physics", "GameDev"], title: "Nailing Game Feel", excerpt: "Technical breakdown of building a character controller in GDScript.", content: `Game feel is the invisible art of making a digital character feel alive. In this deep dive, I explore the mechanics behind coyote time and jump buffering.\n\nCoyote time gives players a brief window to jump after leaving a ledge, making the platforming experience feel fair rather than frustratingly precise. Combine this with jump buffering—saving a jump input made milliseconds before landing—and you create a character that responds intuitively to the player's intent rather than just the raw physics engine constraints.` },
  { id: "ai", date: "Feb 15, 2026", tags: ["AI", "Innovation"], title: "AI World Models", excerpt: "How AI is reshaping game development and paving the path to AGI.", content: `Generative AI is moving beyond static images and text into 'World Models'. These are neural networks trained to simulate physical environments internally.\n\nFor game developers, this means the possibility of procedural generation that doesn't just follow rules, but understands spatial logic. Imagine an AI that predicts player movement to render only what is necessary, or creates reactive environments that 'learn' from your gameplay style to keep the challenge perfectly balanced.` },
  { id: "cpp", date: "Jan 28, 2026", tags: ["C++", "Architecture"], title: "C++ Engine Logic", excerpt: "Building interactive systems from scratch using SFML architecture.", content: `While commercial engines like Unity and Godot are powerful, building a custom engine in C++ teaches you the core fundamentals of memory management and the game loop.\n\nUsing SFML, I implemented a custom entity-component system (ECS). This architecture decouples data from logic, allowing for highly optimized performance and scalable systems where hundreds of entities can interact simultaneously without frame drops.` }
];

// --- 3. UI COMPONENTS ---

const Typewriter = ({ text, delay = 0, speed = 0.03 }) => {
  const [isDone, setIsDone] = useState(false);
  return (
    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10% 0px" }} onAnimationComplete={() => setIsDone(true)} variants={{ hidden: {}, visible: { transition: { staggerChildren: speed, delayChildren: delay } } }}>
      {text.split("").map((char, index) => (<motion.span key={index} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>{char}</motion.span>))}
      <motion.span initial={{ opacity: 0 }} animate={isDone ? { opacity: 0 } : { opacity: [0, 1, 0] }} transition={isDone ? { duration: 0.3 } : { duration: 0.8, repeat: Infinity, ease: "linear" }} className="inline-block w-[0.4em] h-[0.8em] bg-indigo-500 ml-1 translate-y-[0.1em]" />
    </motion.span>
  );
};

const Header = () => {
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-24 py-6 border-b border-white/5 bg-[#111111]/60 backdrop-blur-md">
      <div 
        onClick={() => scrollTo('hero')}
        className="text-white font-black text-xl tracking-tighter uppercase font-mono cursor-pointer hover:text-indigo-400 transition-colors"
      >
        AJAY KAUSIK.
      </div>
      
      {/* Navigation Links (Hidden on small screens, visible on desktop) */}
      <nav className="hidden lg:flex items-center gap-8 font-mono text-[10px] sm:text-xs uppercase tracking-widest font-bold">
        <button onClick={() => scrollTo('about')} className="text-zinc-500 hover:text-white transition-colors">About</button>
        <button onClick={() => scrollTo('arsenal')} className="text-zinc-500 hover:text-white transition-colors">Arsenal</button>
        <button onClick={() => scrollTo('projects')} className="text-zinc-500 hover:text-white transition-colors">Projects</button>
        <button onClick={() => scrollTo('blog')} className="text-zinc-500 hover:text-white transition-colors">Logs</button>
        <button onClick={() => scrollTo('contact')} className="text-zinc-500 hover:text-white transition-colors">Contact</button>
      </nav>

      <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
        <span className="hidden sm:inline-block">System // Active</span>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
      </div>
    </motion.header>
  );
};

// Added id prop so smooth scrolling can find the section
const Section = ({ children, className = "", id }) => (
  <section id={id} className={`min-h-screen w-full flex items-center px-8 md:px-24 py-32 ${className}`}>
    <div className="max-w-7xl w-full mx-auto h-full flex flex-col">{children}</div>
  </section>
)

const ScrollFocusItem = ({ children, onFocus }) => (
  <motion.div initial={{ opacity: 0.3, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1.05, x: 40 }} viewport={{ margin: "-40% 0px -40% 0px", once: false }} onViewportEnter={onFocus} transition={{ duration: 0.4 }} className="w-full origin-left">{children}</motion.div>
)

const GlassCard = ({ title, subtitle, items, link, bgImage }) => (
  <div className="group relative p-10 rounded-[2.5rem] bg-zinc-800/20 backdrop-blur-xl border border-white/5 overflow-hidden min-h-[350px] flex flex-col shadow-2xl">
    {bgImage && (<div className="absolute inset-0 bg-cover bg-center opacity-30 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" style={{ backgroundImage: `url(${bgImage})` }} />)}
    <div className="relative z-10 flex flex-col h-full">
      <h3 className="text-3xl font-black text-white mb-2">{title}</h3>
      <p className="text-indigo-400 font-mono text-xs uppercase mb-6 tracking-widest">{subtitle}</p>
      <ul className="space-y-3 mb-8 flex-grow">{items?.map(i => (<li key={i} className="text-zinc-300 text-sm flex items-start leading-relaxed"><span className="w-1 h-1 bg-zinc-400 rounded-full mt-2 mr-3 shrink-0" />{i}</li>))}</ul>
      {link && (<a href={link} target="_blank" rel="noopener noreferrer" className="w-max px-6 py-2 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest transition-transform hover:scale-105">View Code</a>)}
    </div>
  </div>
)

const BlogCard = ({ date, title, excerpt, tags, onRead }) => (
  <div className="group p-8 rounded-[2rem] bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-indigo-500/30 transition-all duration-500 shadow-xl flex flex-col h-full">
    <div className="flex justify-between items-start mb-4">
      <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2"><span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />{date}</p>
      <div className="flex gap-2">{tags?.map(tag => (<span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-zinc-400 uppercase">{tag}</span>))}</div>
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors leading-tight">{title}</h3>
    <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-grow">{excerpt}</p>
    <button onClick={onRead} className="w-max inline-flex items-center text-xs font-bold uppercase tracking-widest text-white border-b border-white/20 pb-1 hover:border-indigo-500 transition-colors">Read Article <span className="ml-2">&rarr;</span></button>
  </div>
)

// --- 4. MAIN APPLICATION ---
export default function App() {
  const [activeImage, setActiveImage] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const { scrollYProgress } = useScroll();

  // Clear project preview images when scrolling away from the projects section
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.28 || latest > 0.88) {
       if (activeImage !== null) setActiveImage(null);
    }
  });

  return (
    <div className="relative w-full min-h-screen bg-[#1a1a1a] text-zinc-400 selection:bg-indigo-500/30 overflow-x-hidden font-sans">
      <Header />
      <style>{`.custom-scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>

      {/* --- ARTICLE READER OVERLAY --- */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-12 pointer-events-auto">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setActiveArticle(null)} />
            <motion.div initial={{ y: 50, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.95 }} className="relative w-full max-w-3xl bg-zinc-900 border border-white/10 rounded-[3rem] p-10 md:p-16 overflow-y-auto max-h-[85vh] shadow-2xl custom-scrollbar-hide">
              <button onClick={() => setActiveArticle(null)} className="absolute top-8 right-8 text-zinc-500 hover:text-white font-mono text-xl transition-colors tracking-widest">CLOSE_X</button>
              <div className="text-indigo-400 font-mono text-xs uppercase mb-4 tracking-[0.4em]">{activeArticle.date}</div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-10 leading-tight">{activeArticle.title}</h2>
              <div className="text-zinc-300 text-lg leading-relaxed space-y-6">
                {activeArticle.content.split('\n').map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 10], fov: 35 }}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <PortfolioScene activeImage={activeImage} />
        </Canvas>
      </div>

      <div className="fixed inset-0 z-[5] pointer-events-none bg-gradient-to-b from-[#1a1a1a]/40 via-transparent to-[#0a0a0a]/90" />

      <main className={`relative z-10 transition-all duration-500 ${activeArticle ? 'blur-lg scale-[0.98]' : 'blur-0 scale-100'}`}>
        
        {/* S1: HERO */}
        <Section id="hero" className="pointer-events-none justify-between !pt-48 !pb-16">
           <div className="w-full flex flex-col items-start text-left">
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter"><Typewriter text="Ajay Kausik G A." speed={0.05} /></h1>
              <p className="text-indigo-400 font-mono text-sm tracking-widest uppercase mt-3 h-6"><Typewriter text="Systems Architect // 2026" delay={0.8} speed={0.03} /></p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }} className="flex flex-wrap gap-8 mt-12 pointer-events-auto">
                <a href="https://github.com/AlphesterX1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">GitHub</a>
                <a href="https://alphester.itch.io/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors uppercase font-bold text-sm tracking-widest">Itch.io</a>
              </motion.div>
           </div>
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="mt-auto animate-bounce text-zinc-500 flex justify-center w-full">↓</motion.div>
        </Section>

        {/* S2: ABOUT */}
        <Section id="about">
          <div className="flex flex-col justify-center h-full max-w-4xl">
            <h2 className="text-5xl font-black text-white mb-10 tracking-tighter">
              <Typewriter text="ABOUT ME." />
            </h2>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} className="text-zinc-300 text-lg md:text-xl leading-relaxed space-y-6">
              <p>I'm a game developer who bridges the gap between creative vision and technical execution. Currently studying at <span className="text-white font-bold">VIT Vellore</span>, my core expertise lies in <span className="text-white font-bold">Unity development</span>, but my passion extends across the entire creative spectrum—including <span className="text-white font-bold">3D modeling, animation, and comprehensive game design</span>.</p>
              <p>I take a multidisciplinary approach to game creation, ensuring that the mechanics feel just as good as the visuals look. I'm also actively exploring the field of <span className="text-white font-bold">artificial intelligence</span> to see how machine learning and intelligent behaviors can be integrated into interactive environments.</p>
              <p>Beyond personal projects, I'm a big believer in community and collaboration, contributing to clubs like <span className="text-white font-bold">CodeChef-VIT</span> and <span className="text-white font-bold">Google Developer Group VIT (GDG)</span> and helping run hackathons to foster a strong tech culture.</p>
            </motion.div>
          </div>
        </Section>

        {/* S3: TECHNICAL ARSENAL */}
        <Section id="arsenal">
          <div className="flex flex-col justify-center h-full">
            <h2 className="text-5xl font-black text-white mb-16 tracking-tighter"><Typewriter text="TECHNICAL ARSENAL." /></h2>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <GlassCard title="Systems" subtitle="Low-Level" items={['C/C++ Architecture', 'Memory Management', 'Operating Systems', 'Algorithms']} />
              <GlassCard title="Interactive" subtitle="Frontend / 3D" items={['React & Three.js', 'Godot (GDScript)', 'Tailwind CSS', 'Indie Game Design']} />
              <GlassCard title="Research" subtitle="AI & Cyber" items={['AI World Models', 'Pen-Testing', 'Raw Socket Protocols', 'Data Analysis']} />
            </motion.div>
          </div>
        </Section>

        {/* S4: PROJECT ARCHIVE */}
        <section id="projects" className="w-full px-8 md:px-24 py-32 relative">
          <div className="max-w-7xl w-full mx-auto flex">
            <div className="hidden lg:block w-1/2 pointer-events-none" />
            <div className="w-full lg:w-1/2 flex flex-col pl-0 lg:pl-12">
              <h2 className="text-5xl font-black text-white mb-16 tracking-tighter"><Typewriter text="PROJECT ARCHIVE." /></h2>
              <div className="flex flex-col gap-16 pb-32">
                <ScrollFocusItem onFocus={() => setActiveImage('/artemis.jpg')}><GlassCard title="Artemis" subtitle="React • Tailwind • AI" items={['AI-powered task manager and document editor.', 'Integrated Gemini API for workflow automation.']} bgImage="/artemis.jpg" link="https://github.com/AlphesterX1/Artemis" /></ScrollFocusItem>
                <ScrollFocusItem onFocus={() => setActiveImage('/pong.jpg')}><GlassCard title="Native Pong" subtitle="C++ • SFML" items={['Built without a game engine.', 'Custom ball physics and AI paddle logic.']} bgImage="/pong.jpg" link="https://github.com/AlphesterX1/C-Pong-Clone" /></ScrollFocusItem>
                <ScrollFocusItem onFocus={() => setActiveImage('/myst.jpg')}><GlassCard title="Myst Editor" subtitle="Python • PyQt5" items={['Lightweight desktop text editor.', 'Custom file handling and dynamic UI.']} bgImage="/myst.jpg" link="https://github.com/AlphesterX1/MystTextEditor" /></ScrollFocusItem>
                <ScrollFocusItem onFocus={() => setActiveImage('/repeat.jpg')}><GlassCard title="60s Till Repeat" subtitle="Game Design" items={['Innovative twist on health bar mechanics.', 'Game jam project with unique level design.']} bgImage="/repeat.jpg" link="https://github.com/AlphesterX1/60s-Till-Repeat" /></ScrollFocusItem>
                <ScrollFocusItem onFocus={() => setActiveImage('/delta.jpg')}><GlassCard title="Delta Zero" subtitle="Unity • C#" items={['Week-long indie game jam prototype.', 'Custom hacking and mind-control mechanics.']} bgImage="/delta.jpg" /></ScrollFocusItem>
                <ScrollFocusItem onFocus={() => setActiveImage('/warp.jpg')}><GlassCard title="Level Warp" subtitle="Unity • C#" items={['Unique environmental platforming puzzles.', 'Built under a strict 48-hour deadline.']} bgImage="/warp.jpg" /></ScrollFocusItem>
                <ScrollFocusItem onFocus={() => setActiveImage('/bugs.jpg')}><GlassCard title="Bug Tracker" subtitle="Python" items={['Streamlined issue management for teams.', 'Automated project tracking system.']} bgImage="/bugs.jpg" link="https://github.com/AlphesterX1/bug_tracker" /></ScrollFocusItem>
              </div>
            </div>
          </div>
        </section>

        {/* S5: BLOG SECTION */}
        <Section id="blog" className="!py-16">
          <div className="w-full">
            <h2 className="text-5xl font-black text-white mb-12 tracking-tighter"><Typewriter text="SYSTEM LOGS // BLOG." /></h2>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ARTICLES.map(article => (<BlogCard key={article.id} {...article} onRead={() => setActiveArticle(article)} />))}
            </motion.div>
          </div>
        </Section>

        {/* S6: CONTACT */}
        <Section id="contact">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-20 bg-zinc-900/40 p-12 md:p-20 rounded-[4rem] border border-white/5 backdrop-blur-xl shadow-2xl">
            <div className="flex flex-col justify-center border-r border-white/10 pr-10 space-y-12">
              <h3 className="text-2xl font-bold text-white mb-8">Experience</h3>
              <div>
                <h4 className="text-white font-bold text-lg leading-tight">Google Developer Groups on Campus</h4>
                <p className="text-indigo-400 font-mono text-xs mt-1 uppercase tracking-widest font-bold underline decoration-indigo-500/50 underline-offset-4">Core Member // VIT Vellore</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg leading-tight">CodeChef VIT</h4>
                <p className="text-indigo-400 font-mono text-xs mt-1 uppercase tracking-widest font-bold">DEVSOC'26 Organizing Committee</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg leading-tight">VIT Vellore</h4>
                <p className="text-indigo-400 font-mono text-xs mt-1 uppercase tracking-widest font-bold">B.Tech Undergraduate Student</p>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-6xl md:text-7xl font-black text-white leading-none tracking-tighter mb-8 drop-shadow-2xl">
                <Typewriter text="INITIATE" /><br/><Typewriter text="CONTACT." delay={0.5} speed={0.03} />
              </h2>
              <motion.a initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }} href="mailto:ajaykausik@vit.ac.in" className="w-max px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform shadow-xl">Send Transmission</motion.a>
            </div>
          </div>
        </Section>
      </main>
    </div>
  )
}