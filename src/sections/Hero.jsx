import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Hero3D from '../components/canvas/Hero3D';

const Hero = () => {
    return (
        <section id="home" className="relative w-full h-screen flex items-center pt-20 overflow-hidden">
            {/* Cinematic Background Glows */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] mix-blend-screen" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-violet-900/10 rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full relative z-10">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-purple-500/30 rounded-full bg-purple-500/10 text-purple-300 text-xs font-medium tracking-wide uppercase"
                    >
                        <Sparkles size={12} className="text-purple-400" />
                        Available for new opportunities
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
                        Loukik Kadam
                        <br />
                        <span className="bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                            Software Engineer
                        </span>
                    </h1>

                    <h2 className="text-2xl text-slate-300 mb-6 font-light">
                        AI • Web • Systems
                    </h2>

                    <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
                        Building premium, high-performance web applications and AI-powered systems.
                        Focused on clean engineering and futuristic user experiences.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a href="#projects" className="group py-4 px-8 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]">
                            View Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#contact" className="py-4 px-8 border border-slate-700 hover:border-purple-500/50 hover:bg-purple-500/5 text-slate-300 rounded-full font-medium transition-all">
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                {/* Right 3D Content */}
                <div className="h-[50vh] lg:h-full w-full relative z-0 opacity-90">
                    <Hero3D />
                </div>
            </div>
        </section>
    );
};

export default Hero;
