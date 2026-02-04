import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Award, FileText, ExternalLink, Download } from 'lucide-react';

const experiences = [
    {
        company: "Hex Softwares",
        role: "Web Development Intern",
        period: "Nov 2025 – Dec 2025",
        type: "Internship · 2 months",
        location: "Remote",
        desc: "Successfully completed a 4-week Virtual Internship in Web Development at Hex Softwares Pvt. Ltd. Worked on real-world tasks involving frontend and backend development, improving practical skills and industry exposure.",
        skills: ["Web Development", "Python", "Backend Development", "HTML", "CSS", "JavaScript"],
        links: [
            { label: "Internship Certificate", icon: Award, href: "#" },
            { label: "View Resume", icon: FileText, href: "#" }
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="py-24 relative overflow-visible">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience & <span className="text-purple-500">Projects</span></h2>
                    <p className="text-slate-400">Real-world work, internships, and hands-on development experience.</p>
                </motion.div>

                <div className="relative space-y-12">
                    {/* Vertical Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-slate-800 to-transparent hidden md:block" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative md:pl-24 group"
                        >
                            {/* Timeline Indicator */}
                            <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-[#030014] border-2 border-purple-500 z-10 hidden md:block group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_#7c3aed]">
                                <div className="w-full h-full rounded-full bg-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <div className="bg-[#0a0a0a]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5 hover:border-purple-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] group-hover:-translate-y-1">
                                <div className="flex flex-col lg:flex-row gap-6">
                                    {/* Logo Section */}
                                    <div className="flex-shrink-0">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                                            H
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="flex-grow">
                                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">{exp.role}</h3>
                                                <div className="text-lg text-purple-400 font-medium mb-1">{exp.company}</div>
                                                <div className="text-sm text-slate-500 flex items-center gap-2">
                                                    <span>{exp.type}</span>
                                                    <span>•</span>
                                                    <span>{exp.location}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm text-slate-300 border border-white/5 mt-4 md:mt-0 whitespace-nowrap">
                                                <Calendar size={14} className="text-purple-500" />
                                                <span>{exp.period}</span>
                                            </div>
                                        </div>

                                        <p className="text-slate-300 leading-relaxed mb-6 text-base">
                                            {exp.desc}
                                        </p>

                                        {/* Attachments */}
                                        <div className="flex flex-wrap gap-4 mb-6">
                                            {exp.links.map((link, i) => (
                                                <a
                                                    key={i}
                                                    href={link.href}
                                                    className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-lg text-sm font-medium text-purple-300 hover:bg-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105"
                                                >
                                                    <link.icon size={16} />
                                                    {link.label}
                                                </a>
                                            ))}
                                        </div>

                                        {/* Skills */}
                                        <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                                            {exp.skills.map((skill, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-[#1a1a2e] border border-white/5 rounded-full text-xs font-medium text-slate-400 group-hover:border-purple-500/30 group-hover:text-purple-200 transition-colors"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
