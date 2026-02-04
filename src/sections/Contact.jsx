import React from 'react';
import { Send, Mail, MapPin, Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-gradient-to-b from-[#030014] to-[#0f0720]">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's build something <span className="text-purple-500">amazing</span></h2>
                        <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                            Interested in working together? I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Email Me</p>
                                    <p className="font-medium">contact@loukik.dev</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Location</p>
                                    <p className="font-medium">Remote / Worldwide</p>
                                </div>
                            </div>
                        </div>


                        <div className="mt-8 flex gap-4">
                            <a href="https://github.com/GOJODHAR" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 rounded-full text-slate-400 hover:text-white hover:bg-purple-600 transition-all hover:scale-110 border border-white/5">
                                <Github size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/loukik-kadam-353059296/" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 rounded-full text-slate-400 hover:text-white hover:bg-purple-600 transition-all hover:scale-110 border border-white/5">
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <form className="space-y-6 bg-white/5 p-8 rounded-2xl border border-white/10" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400 ml-1">Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-[#030014] border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white placeholder:text-slate-600"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400 ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-[#030014] border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white placeholder:text-slate-600"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400 ml-1">Message</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Tell me about your project..."
                                        className="w-full bg-[#030014] border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-white placeholder:text-slate-600 resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <button className="w-full bg-purple-600 text-white font-bold py-4 rounded-lg hover:bg-purple-700 transition-all transform hover:-translate-y-1 shadow-[0_4px_14px_0_rgba(124,58,237,0.39)] hover:shadow-[0_6px_20px_rgba(124,58,237,0.23)] flex items-center justify-center gap-2">
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section >
    );
};

export default Contact;
