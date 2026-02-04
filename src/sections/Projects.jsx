import React from 'react';
import { ExternalLink, Github, Code, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: 'AI Automation Platform',
        desc: 'An enterprise-grade platform for automating complex business workflows using autonomous AI agents and LLMs.',
        tech: ['Python', 'FastAPI', 'LangChain', 'React'],
        link: '#',
        github: '#'
    },
    {
        title: 'Neural Recommendation Engine',
        desc: 'Real-time e-commerce recommendation system processing millions of interactions with hybrid filtering algorithms.',
        tech: ['Next.js', 'TensorFlow', 'MongoDB', 'Redis'],
        link: '#',
        github: '#'
    },
    {
        title: 'Immersive 3D Portfolio',
        desc: 'A high-performance personal portfolio featuring interactive 3D elements and smooth WebGL experiences.',
        tech: ['Three.js', 'R3F', 'GSAP', 'React'],
        link: '#',
        github: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-violet-900/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-violet-600">Works</span></h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A collection of projects demonstrating expertise in full-stack development, AI integration, and modern UI engineering.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(124,58,237,0.3)]"
                        >
                            {/* Card Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity pointer-events-none" />

                            <div className="mb-6 flex justify-between items-start">
                                <div className="p-3 bg-white/5 rounded-lg text-purple-400 group-hover:text-white group-hover:bg-purple-600 transition-colors">
                                    <Code size={24} />
                                </div>
                                <div className="flex gap-3">
                                    <a href={project.github} className="text-slate-400 hover:text-white transition-colors" title="View Code">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.link} className="text-slate-400 hover:text-purple-400 transition-colors" title="Live Demo">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-purple-300 transition-colors">{project.title}</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed min-h-[60px]">{project.desc}</p>

                            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                                {project.tech.map((tag, i) => (
                                    <span key={i} className="text-xs px-3 py-1 bg-white/5 rounded-full border border-white/5 text-slate-300 font-medium group-hover:border-purple-500/30 transition-colors">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
