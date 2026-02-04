import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, Code } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="py-24 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Academic <span className="text-purple-500">Backround</span></h2>
                    <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full" />
                </motion.div>

                <div className="flex flex-col gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative p-[1px] rounded-2xl bg-gradient-to-r from-purple-500/20 via-white/5 to-transparent hover:from-purple-500/50 transition-all duration-500 group"
                    >
                        <div className="bg-[#0a0a0a]/90 backdrop-blur-xl p-8 rounded-2xl h-full border border-white/5 group-hover:bg-[#0a0a0a]/70 transition-all">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                                            <GraduationCap size={28} />
                                        </span>
                                        <h3 className="text-2xl font-bold text-white">Bachelor of Engineering</h3>
                                    </div>
                                    <p className="text-purple-300 font-medium text-lg pl-14">Information Technology</p>
                                    <p className="text-slate-400 pl-14">Xavier Institute of Engineering, Mumbai</p>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm text-slate-300 border border-white/5 self-start md:self-center">
                                    <Calendar size={14} className="text-purple-500" />
                                    <span>2023 – Present</span>
                                </div>
                            </div>

                            <div className="pl-0 md:pl-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <h4 className="flex items-center gap-2 font-semibold text-white mb-3">
                                        <BookOpen size={16} className="text-purple-400" />
                                        Core Subjects
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['Data Structures', 'DBMS', 'OS', 'CN', 'AI/ML'].map((subject, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-[#030014] rounded border border-white/10 text-slate-400">
                                                {subject}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                    <h4 className="flex items-center gap-2 font-semibold text-white mb-3">
                                        <Code size={16} className="text-purple-400" />
                                        Focus Area
                                    </h4>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        Specializing in modern Web Development architectures and AI-powered system design. Building real-world projects that solve practical problems.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Education;
