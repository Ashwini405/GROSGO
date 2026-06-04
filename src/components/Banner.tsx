import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Leaf,
  Apple,
  ShoppingCart,
  Carrot,
} from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Fresh & Organic",
    subtitle: "Farm to Home",
    description: "Experience farm-fresh vegetables and fruits delivered instantly to your doorstep.",
    gradient: "from-emerald-400 via-green-500 to-lime-400",
    accent: "#10b981",
    icon: Leaf,
  },
  {
    id: 2,
    title: "Healthy Living",
    subtitle: "Eat Better Everyday",
    description: "Premium quality groceries curated for a healthier and vibrant lifestyle.",
    gradient: "from-orange-400 via-pink-500 to-red-400",
    accent: "#fb7185",
    icon: Apple,
  },
  {
    id: 3,
    title: "Fast Delivery",
    subtitle: "Under 30 Minutes",
    description: "Lightning fast grocery delivery right to your kitchen with care.",
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
    accent: "#3b82f6",
    icon: ShoppingCart,
  },
  {
    id: 4,
    title: "Daily Essentials",
    subtitle: "Everything You Need",
    description: "From dairy to snacks, your everyday needs delivered seamlessly.",
    gradient: "from-yellow-300 via-orange-400 to-red-500",
    accent: "#f59e0b",
    icon: Carrot,
  },
];

export default function GourmetBanner() {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef(null);

  // Mouse Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smoothing springs
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  // Transforms for parallax elements
  const appleX = useTransform(springX, [-500, 500], [-30, 30]);
  const appleY = useTransform(springY, [-500, 500], [-30, 30]);
  const carrotX = useTransform(springX, [-500, 500], [40, -40]);
  const carrotY = useTransform(springY, [-500, 500], [40, -40]);
  const leafX = useTransform(springX, [-500, 500], [-20, 20]);
  const leafY = useTransform(springY, [-500, 500], [20, -20]);

  // Tilt for the Glass Card
  const rotateX = useTransform(springY, [-500, 500], [7, -7]);
  const rotateY = useTransform(springX, [-500, 500], [-7, 7]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const trigger = useCallback((index) => {
    setCurrent(index);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-[750px] md:h-screen overflow-hidden flex items-center bg-gradient-to-br from-green-50 via-white to-emerald-100 transition-colors duration-1000"
    >
      
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] bg-[size:40px_40px] pointer-events-none" />

      {/* Spotlight following cursor */}
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none blur-[120px] opacity-20 z-0"
        style={{ 
          background: slide.accent,
          left: springX, 
          top: springY,
          x: '50%',
          y: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT: TEXT CONTENT */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <p className="uppercase tracking-[0.5em] text-xs font-bold text-gray-400 mb-6 flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-gray-300" />
                  {slide.subtitle}
                </p>

                <h1 className="text-6xl md:text-8xl font-black leading-[0.9] text-gray-900 mb-8 tracking-tighter">
                  {slide.title.split(' ')[0]} <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500">
                    {slide.title.split(' ').slice(1).join(' ')}
                  </span>
                </h1>

                <p className="text-lg text-gray-500 max-w-sm mb-12 font-medium leading-relaxed">
                  {slide.description}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-flex items-center gap-4 px-12 py-5 rounded-full text-white font-bold text-lg overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
                >
                  <span className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
                  <span className="relative z-10 flex items-center gap-3">
                    <Icon size={22} className="group-hover:rotate-12 transition-transform" />
                    Shop Collection
                  </span>
                  <motion.span
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-white/30 skew-x-12"
                  />
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: ENHANCED VISUAL PANEL */}
          <div className="hidden lg:flex justify-center items-center relative perspective-[1200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="relative flex items-center justify-center"
              >
                {/* Orbital Rings */}
                <div className="absolute w-[500px] h-[500px] border border-dashed border-gray-200 rounded-full animate-[spin_60s_linear_infinite] opacity-50" />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[380px] h-[380px] border border-gray-300/30 rounded-full"
                />

                {/* Decorative Elements with Parallax + Float */}
                <motion.div
                  style={{ x: appleX, y: appleY }}
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-12 left-0 text-orange-400 drop-shadow-2xl z-20"
                >
                  <Apple size={54} strokeWidth={1.5} fill="currentColor" fillOpacity={0.1} />
                </motion.div>

                <motion.div
                  style={{ x: carrotX, y: carrotY }}
                  animate={{ rotate: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-10 right-4 text-yellow-500 drop-shadow-2xl z-20"
                >
                  <Carrot size={58} strokeWidth={1.5} fill="currentColor" fillOpacity={0.1} />
                </motion.div>

                <motion.div
                  style={{ x: leafX, y: leafY }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 -right-8 text-emerald-500 drop-shadow-2xl z-20"
                >
                  <Leaf size={48} strokeWidth={1.5} fill="currentColor" fillOpacity={0.1} />
                </motion.div>

                {/* Main Glass Card with 3D Tilt */}
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative w-[420px] h-[420px] rounded-[70px] backdrop-blur-3xl bg-white/40 border border-white/60 shadow-[0_40px_100px_rgba(0,0,0,0.07)] flex items-center justify-center overflow-hidden"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12 }}
                    className={`p-20 rounded-full bg-gradient-to-br ${slide.gradient} shadow-[0_25px_60px_rgba(0,0,0,0.15)] relative z-10`}
                  >
                    <Icon size={130} className="text-white drop-shadow-lg" />
                  </motion.div>
                  
                  {/* Internal Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-tr ${slide.gradient} opacity-5`} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* NAVIGATION INDICATORS */}
      <div className="absolute bottom-12 left-12 flex gap-4 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => trigger(i)}
            className="group py-4"
          >
            <div className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? "w-16 bg-gray-900" : "w-4 bg-gray-300 group-hover:bg-gray-400"
            }`} />
          </button>
        ))}
      </div>

      {/* ARROWS (Sleek Minimalist Version) */}
      <div className="absolute bottom-12 right-12 flex gap-4 z-20">
        <button
          onClick={() => trigger((current - 1 + slides.length) % slides.length)}
          className="p-5 border border-gray-200 rounded-full text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => trigger((current + 1) % slides.length)}
          className="p-5 border border-gray-200 rounded-full text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}