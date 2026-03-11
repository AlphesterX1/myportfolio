import React, { Suspense, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Html, Float, ContactShadows, Environment, PresentationControls, Center } from '@react-three/drei'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

// --- 1. THE 3D LAPTOP SCENE ---
function PortfolioScene({ activeImage }) {
  const moveGroup = useRef() 
  const spinGroup = useRef() 
  const shadowRef = useRef()
  const { scene } = useGLTF('/scene.gltf')

  const { scrollYProgress } = useScroll()

  useFrame(() => {
    if (moveGroup.current && spinGroup.current && shadowRef.current) {
      
      let targetX = 2.8;
      let targetY = -0.5;
      let targetZ = 0;
      let targetRotX = 0;
      let targetRotY = -0.7;
      let targetRotZ = 0;

      const progress = scrollYProgress.get()

      if (progress < 0.05) {
        targetX = 2.8; 
        targetRotY = -0.7;
      } else if (progress < 0.15) {
        const t = (progress - 0.05) / 0.10;
        targetX = THREE.MathUtils.lerp(2.8, 15, t); 
        targetRotY = -0.7; 
      } else if (progress < 0.25) {
        if (progress < 0.20) {
          targetX = 15; 
          moveGroup.current.position.x = 15; 
        } else {
          targetX = -15; 
          targetY = 0.20;
          targetRotY = 0.56 - Math.PI; 
          moveGroup.current.position.x = -15; 
          spinGroup.current.rotation.y = 0.56 - Math.PI; 
        }
      } else if (progress < 0.30) {
        const t = (progress - 0.25) / 0.05;
        targetX = THREE.MathUtils.lerp(-15, -2.70, t);
        targetY = THREE.MathUtils.lerp(-0.5, 0.20, t);
        targetRotY = THREE.MathUtils.lerp(0.56 - Math.PI, 0.56, t); 
        targetRotX = THREE.MathUtils.lerp(0, -0.08, t); 
        targetRotZ = THREE.MathUtils.lerp(0, 0.03, t); 
      } else if (progress < 0.87) {
        targetX = -2.70;
        targetY = 0.20;
        targetRotX = -0.08;
        targetRotY = 0.56;
        targetRotZ = 0.03;
      } else if (progress < 0.89) {
        const t = (progress - 0.87) / 0.02;
        targetX = THREE.MathUtils.lerp(-2.70, 0, t);
        targetY = THREE.MathUtils.lerp(0.20, -0.5, t);
        targetRotY = THREE.MathUtils.lerp(0.56, 0, t); 
        targetRotZ = THREE.MathUtils.lerp(0.03, 0, t);
        targetRotX = THREE.MathUtils.lerp(-0.08, 0, t);
      } else {
        targetX = 0;
        targetRotY = 0;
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
    <>
      <group ref={moveGroup} position={[2.8, -0.5, 0]}>
        <Float speed={1.5} rotationIntensity={0} floatIntensity={0.3}>
          <group ref={spinGroup} rotation={[0, -0.7, 0]} scale={1.2}>
            <Center>
              <primitive object={scene} scale={0.316} position={[0.04, -1.4, 0]} />
              <mesh position={[0.01, 0.7, 0.74]}>
                <Html transform distanceFactor={2.39}>
                  <div className="relative w-[825px] h-[520px] bg-[#0d1321] border-[10px] border-zinc-900 rounded-xl flex flex-col items-center justify-center shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] overflow-hidden">
                    
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
                      style={{ 
                        backgroundImage: activeImage ? `url(${activeImage})` : 'none',
                        opacity: activeImage ? 0.8 : 0,
                        transform: activeImage ? 'scale(1)' : 'scale(1.1)'
                      }}
                    />
                    <div className={`absolute inset-0 bg-[#0d1321]/40 transition-opacity duration-700 ${activeImage ? 'opacity-100' : 'opacity-0'}`} />

                    <div className="absolute top-6 left-6 w-12 h-12 border-t-4 border-l-4 border-white/30 rounded-tl-lg z-20" />
                    <div className="absolute bottom-6 right-6 w-12 h-12 border-b-4 border-r-4 border-white/30 rounded-br-lg z-20" />
                    <div className="absolute top-6 right-8 font-mono text-white/50 text-xs tracking-widest font-bold z-20">
                      {activeImage ? 'PREVIEW.SYS_ACTIVE' : 'PROFILE.SYS_ACTIVE'}
                    </div>

                    <div className={`absolute inset-0 flex flex-col items-center justify-center gap-8 w-full h-full px-12 transition-all duration-700 ${activeImage ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                      <div className="w-56 h-56 rounded-full border-2 border-white/80 bg-[#0a0f18] overflow-hidden flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                         <img src="/avatar.jpg" alt="Ajay" className="w-full h-full object-cover" />
                      </div>
                      <div className="font-mono text-white text-[22px] font-bold tracking-widest text-center leading-relaxed max-w-3xl">
                        Self Taught Game Developer - Tech Enthusiast - Building Games &amp; AI Models
                      </div>
                    </div>

                    <div className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-700 ${activeImage ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                      <div className="px-6 py-3 border border-white/20 bg-black/60 backdrop-blur-md rounded-full">
                         <span className="font-mono text-white tracking-[0.3em] text-sm uppercase font-bold flex items-center gap-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Preview
                         </span>
                      </div>
                    </div>
                  </div>
                </Html>
              </mesh>
            </Center>
          </group>
        </Float>
      </group>
      <ContactShadows ref={shadowRef} position={[2.6, -3.0, 0]} opacity={0.4} scale={15} blur={3} color="#000000" />
    </>
  )
}

// --- 2. UI COMPONENTS ---

const Header = () => (
  <motion.header 
    initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
    className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-24 py-6 border-b border-white/5 bg-[#111111]/60 backdrop-blur-md"
  >
    <div className="text-white font-black text-xl tracking-tighter uppercase">Ajay Kausik G A.</div>
    <div className="flex items-center gap-3 text-xs font-mono text-zinc-400 uppercase tracking-widest">
      <span>System.Status // Active</span>
      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
    </div>
  </motion.header>
)

const Section = ({ children, className = "" }) => (
  <section className={`min-h-screen w-full flex items-center px-8 md:px-24 py-32 ${className}`}>
    <div className="max-w-7xl w-full mx-auto h-full flex flex-col">{children}</div>
  </section>
)

const ScrollFocusItem = ({ children, onFocus }) => (
  <motion.div
    initial={{ opacity: 0.3, scale: 0.95, x: 0 }}
    whileInView={{ opacity: 1, scale: 1.05, x: 40 }}
    viewport={{ margin: "-45% 0px -45% 0px", once: false }}
    onViewportEnter={onFocus}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="w-full origin-left will-change-transform"
  >
    {children}
  </motion.div>
);

const GlassCard = ({ title, subtitle, items, link, linkText = "View Details", bgImage, className = "" }) => (
  <div className={`group relative p-10 rounded-[2.5rem] bg-zinc-800/20 backdrop-blur-xl border border-white/5 hover:border-white/10 transition-all duration-500 shadow-2xl flex flex-col h-full overflow-hidden min-h-[350px] ${className}`}>
    {bgImage && (
      <div className="absolute inset-0 z-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${bgImage})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/70 to-zinc-900/30" />
      </div>
    )}
    <div className="relative z-10 flex flex-col h-full">
      <h3 className="text-3xl font-black text-white mb-3 tracking-tight">{title}</h3>
      <p className="text-indigo-400 font-mono text-xs uppercase mb-6 tracking-widest">{subtitle}</p>
      {items && (
        <ul className="space-y-4 mb-8 flex-grow">
          {items.map(item => (
            <li key={item} className="text-zinc-300 text-base leading-relaxed flex items-start">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mr-4 mt-2 shrink-0" /> <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {link && (
        <div className="mt-auto pt-4 border-t border-white/5 pointer-events-auto">
          <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3 bg-white text-black rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-lg">{linkText}</a>
        </div>
      )}
    </div>
  </div>
)

const BlogCard = ({ date, title, excerpt, tags, link }) => (
  <div className="group p-8 rounded-[2rem] bg-zinc-900/40 backdrop-blur-xl border border-white/5 hover:border-indigo-500/30 transition-all duration-500 shadow-xl flex flex-col h-full">
    <div className="flex justify-between items-start mb-4">
      <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />{date}
      </p>
      <div className="flex gap-2">
        {tags?.map(tag => (<span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-zinc-400 uppercase">{tag}</span>))}
      </div>
    </div>
    <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-indigo-400 transition-colors leading-tight">{title}</h3>
    <p className="text-zinc-400 text-base leading-relaxed mb-8 flex-grow">{excerpt}</p>
    <a href={link || "#"} className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-white group-hover:text-indigo-400 transition-colors">
      Read Article <span className="ml-2 transition-transform group-hover:translate-x-2">&rarr;</span>
    </a>
  </div>
)

// --- 3. MAIN APPLICATION ---
export default function App() {
  const [activeImage, setActiveImage] = useState(null)
  const { scrollYProgress } = useScroll()

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.28 || latest > 0.88) {
       if (activeImage !== null) setActiveImage(null);
    }
  });

  return (
    <div className="relative w-full min-h-screen bg-[#1a1a1a] text-zinc-400 selection:bg-indigo-500/30 overflow-x-hidden font-sans">
      <Header />
      <style>{`.custom-scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>

      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 10], fov: 35 }}>
          <fog attach="fog" args={['#1a1a1a', 8, 20]} />
          <Suspense fallback={null}>
            <Environment preset="city" />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={1.5} />
            <PresentationControls global config={{ mass: 2, tension: 500 }} snap={{ mass: 4, tension: 1500 }} rotation={[0, 0, 0]} polar={[-Math.PI/6, Math.PI/6]} azimuth={[-Math.PI/4, Math.PI/4]}>
              <PortfolioScene activeImage={activeImage} />
            </PresentationControls>
          </Suspense>
        </Canvas>
      </div>

      <div className="fixed inset-0 z-[5] pointer-events-none bg-gradient-to-b from-[#1a1a1a]/40 via-transparent to-[#0a0a0a]/90" />

      <main className="relative z-10">
        
        {/* S1: HERO */}
        <Section className="pointer-events-none justify-between !pt-48 !pb-16">
           <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="w-full flex flex-col items-start text-left">
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Ajay Kausik G A.</h1>
              <p className="text-indigo-400 font-mono text-sm tracking-widest uppercase mt-3">Systems Architect // 2026</p>
              <div className="flex flex-wrap gap-8 mt-12 pointer-events-auto">
                <a href="https://github.com/AlphesterX1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase font-bold text-sm tracking-widest">GitHub</a>
                <a href="https://alphester.itch.io/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors uppercase font-bold text-sm tracking-widest">Itch.io</a>
                <a href="https://www.linkedin.com/in/ajay-kausik-dev/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors uppercase font-bold text-sm tracking-widest">LinkedIn</a>
              </div>
           </motion.div>
           <div className="mt-auto animate-bounce text-zinc-500 flex justify-center w-full">↓</div>
        </Section>

        {/* S2: ABOUT */}
        <Section>
          <div className="flex flex-col justify-center h-full max-w-4xl">
            <h2 className="text-5xl font-black text-white mb-10 tracking-tighter">ABOUT ME.</h2>
            <div className="text-zinc-300 text-lg md:text-xl leading-relaxed space-y-6">
              <p>I am a student at <span className="text-white font-bold">VIT Vellore</span>, a self-taught game developer, and a tech enthusiast driven by how things work under the hood.</p>
              <p>My journey bridges low-level systems and high-level interactivity, from designing custom physics in <span className="text-white font-bold">Godot</span> to exploring <span className="text-white font-bold">AI World Models</span>.</p>
            </div>
          </div>
        </Section>

        {/* S3: TECHNICAL ARSENAL */}
        <Section>
          <h2 className="text-5xl font-black text-white mb-16 tracking-tighter">TECHNICAL ARSENAL.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard title="Systems" subtitle="Low-Level" items={['C/C++ Architecture', 'Memory Management', 'Operating Systems', 'Algorithms']} />
            <GlassCard title="Interactive" subtitle="Frontend / 3D" items={['React & Three.js', 'Godot (GDScript)', 'Tailwind CSS', 'Indie Game Design']} />
            <GlassCard title="Research" subtitle="AI & Cyber" items={['AI World Models', 'Pen-Testing', 'Raw Socket Protocols', 'Data Analysis']} />
          </div>
        </Section>

        {/* S4: PROJECT ARCHIVE */}
        <section className="w-full px-8 md:px-24 py-32 relative">
          <div className="max-w-7xl w-full mx-auto flex">
            <div className="hidden lg:block w-1/2 pointer-events-none" />
            <div className="w-full lg:w-1/2 flex flex-col pl-0 lg:pl-12">
              <h2 className="text-5xl font-black text-white mb-16 tracking-tighter">PROJECT ARCHIVE.</h2>
              <div className="flex flex-col gap-16 pb-32">
                
                <ScrollFocusItem onFocus={() => setActiveImage('/artemis.jpg')}>
                  <GlassCard title="Artemis" subtitle="React • Tailwind • AI" items={['AI-powered task manager and document editor.', 'Integrated Gemini API for workflow automation.']} bgImage="/artemis.jpg" link="https://github.com/AlphesterX1/Artemis" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/veo.jpg')}>
                  <GlassCard title="VEO Remote" subtitle="Python • Sockets" items={['Mobile-to-PC interaction application.', 'Custom raw socket control for system utilities.']} bgImage="/veo.jpg" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/pong.jpg')}>
                  <GlassCard title="Native Pong" subtitle="C++ • SFML" items={['Built without a game engine.', 'Custom ball physics and AI paddle logic.']} bgImage="/pong.jpg" link="https://github.com/AlphesterX1/C-Pong-Clone" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/myst.jpg')}>
                  <GlassCard title="Myst Editor" subtitle="Python • PyQt5" items={['Lightweight desktop text editor.', 'Custom file handling and dynamic UI.']} bgImage="/myst.jpg" link="https://github.com/AlphesterX1/MystTextEditor" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/repeat.jpg')}>
                  <GlassCard title="60s Till Repeat" subtitle="Game Design" items={['Innovative twist on health bar mechanics.', 'Game jam project with unique level design.']} bgImage="/repeat.jpg" link="https://github.com/AlphesterX1/60s-Till-Repeat" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/delta.jpg')}>
                  <GlassCard title="Delta Zero" subtitle="Unity • C#" items={['Week-long indie game jam prototype.', 'Custom hacking and mind-control mechanics.']} bgImage="/delta.jpg" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/warp.jpg')}>
                  <GlassCard title="Level Warp" subtitle="Unity • C#" items={['Unique environmental platforming puzzles.', 'Built under a strict 48-hour deadline.']} bgImage="/warp.jpg" />
                </ScrollFocusItem>

                <ScrollFocusItem onFocus={() => setActiveImage('/bugs.jpg')}>
                  <GlassCard title="Bug Tracker" subtitle="Python" items={['Streamlined issue management for teams.', 'Automated project tracking system.']} bgImage="/bugs.jpg" link="https://github.com/AlphesterX1/bug_tracker" />
                </ScrollFocusItem>

              </div>
            </div>
          </div>
        </section>

        {/* S5: BLOG */}
        <Section className="!py-16">
          <h2 className="text-5xl font-black text-white mb-12 tracking-tighter">SYSTEM LOGS // BLOG.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <BlogCard date="Mar 02, 2026" tags={['Physics']} title="Nailing Game Feel" excerpt="Technical breakdown of building a character controller in GDScript." />
            <BlogCard date="Feb 15, 2026" tags={['AI']} title="AI World Models" excerpt="How AI is reshaping game development and paving the path to AGI." />
            <BlogCard date="Jan 28, 2026" tags={['C++']} title="C++ Engine Logic" excerpt="Building interactive systems from scratch using SFML architecture." />
          </div>
        </Section>

        {/* S6: CONTACT */}
        <Section>
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-20 bg-zinc-900/40 p-12 md:p-20 rounded-[4rem] border border-white/5 backdrop-blur-xl">
            <div className="border-r border-white/10 pr-10 space-y-12">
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
              <h2 className="text-6xl md:text-7xl font-black text-white leading-none tracking-tighter mb-8 drop-shadow-2xl">INITIATE CONTACT.</h2>
              <a href="mailto:ajaykausik@vit.ac.in" className="w-max px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform shadow-xl">Send Transmission</a>
            </div>
          </div>
        </Section>
      </main>
    </div>
  )
}