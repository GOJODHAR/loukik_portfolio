import React from 'react';
import { motion } from 'framer-motion';
import {
    SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiHtml5, SiCss3, SiSass, SiBootstrap,
    SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiFirebase, SiDocker, SiAmazonwebservices, SiCanva
} from 'react-icons/si';

const skills = [
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
    { name: 'SCSS', icon: SiSass, color: '#CC6699' },
    { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express', icon: SiExpress, color: '#ffffff' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    { name: 'AWS', icon: SiAmazonwebservices, color: '#FF9900' },
    { name: 'Canva', icon: SiCanva, color: '#00C4CC' },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-[#050505]">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Skills & <span className="text-purple-500">Technologies</span></h2>
                    <p className="text-slate-400">My technical toolkit for building scalable solutions.</p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{
                                scale: 1.05,
                                borderColor: 'rgba(124, 58, 237, 0.5)',
                                boxShadow: '0 0 20px rgba(124, 58, 237, 0.2)'
                            }}
                            className="flex flex-col items-center justify-center p-6 bg-[#0f0f12] rounded-2xl border border-white/5 transition-all duration-300 group cursor-default aspect-square"
                        >
                            <div className="mb-4 text-4xl text-slate-400 group-hover:text-white transition-colors duration-300" style={{ color: null }}>
                                <skill.icon className="group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all" />
                            </div>
                            <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">{skill.name}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
