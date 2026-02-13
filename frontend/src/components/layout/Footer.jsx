import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-20 pb-10 border-t border-emerald-500/10 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-900/5 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <motion.div
                        className="col-span-1 lg:col-span-2 space-y-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <a href="#home" className="flex items-center space-x-2 group">
                            <motion.span
                                className="text-emerald-500 text-2xl font-bold"
                                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                transition={{ duration: 0.5 }}
                            >
                                &lt;/&gt;
                            </motion.span>
                            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-white to-gray-300 group-hover:from-emerald-400 group-hover:to-cyan-400 bg-clip-text text-transparent transition-all duration-300">
                                Deep
                            </span>
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            Crafting seamless digital experiences with modern web technologies. Specialized in building scalable, performant web applications.
                        </p>

                        <div className="space-y-4 pt-4">
                            {/* Email Card */}
                            <motion.div
                                className="relative group"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                                <div className="relative flex items-center gap-4 p-4 bg-gray-900/60 backdrop-blur-xl border border-emerald-500/20 rounded-xl hover:border-emerald-500/40 transition-all">
                                    <motion.div
                                        className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg"
                                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <FaEnvelope className="text-white text-sm" />
                                    </motion.div>
                                    <span className="text-gray-300 text-sm group-hover:text-white transition-colors font-medium">
                                        alex@timetoprogram.com
                                    </span>
                                </div>
                            </motion.div>

                            {/* Location Card */}
                            <motion.div
                                className="relative group"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                                <div className="relative flex items-center gap-4 p-4 bg-gray-900/60 backdrop-blur-xl border border-emerald-500/20 rounded-xl hover:border-emerald-500/40 transition-all">
                                    <motion.div
                                        className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg"
                                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <FaMapMarkerAlt className="text-white text-sm" />
                                    </motion.div>
                                    <span className="text-gray-300 text-sm group-hover:text-white transition-colors font-medium">
                                        San Francisco, CA
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-lg font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Quick Links</h3>
                        <ul className="space-y-4">
                            {['About', 'Skills', 'Projects', 'Services', 'Contact'].map((item, index) => (
                                <motion.li
                                    key={item}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + (index * 0.1) }}
                                    viewport={{ once: true }}
                                >
                                    <motion.a
                                        href={`#${item.toLowerCase()}`}
                                        className="text-gray-400 hover:text-emerald-400 flex items-center gap-2 transition-colors group"
                                        whileHover={{ x: 5 }}
                                    >
                                        <motion.div
                                            className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors"
                                            whileHover={{ scale: 1.5 }}
                                        />
                                        {item}
                                    </motion.a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Socials */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-lg font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Connect With Me</h3>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                            Let's connect and create something amazing together.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { Icon: FaGithub, gradient: 'from-gray-600 to-gray-800' },
                                { Icon: FaLinkedin, gradient: 'from-blue-600 to-blue-800' },
                                { Icon: FaTwitter, gradient: 'from-cyan-500 to-blue-600' }
                            ].map(({ Icon, gradient }, index) => (
                                <motion.a
                                    key={index}
                                    href="#"
                                    whileHover={{ scale: 1.15, y: -5 }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`relative w-12 h-12 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center text-white backdrop-blur-sm border border-white/20 shadow-lg overflow-hidden group`}
                                >
                                    {/* Shine effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                                    <Icon size={20} className="relative z-10" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    className="pt-8 border-t border-emerald-500/10 flex flex-col md:flex-row justify-between items-center gap-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                >
                    <div className="text-gray-500 text-sm">
                        © 2025 Deep Sorathiya. All rights reserved.
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>Built with</span>
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <FaHeart className="text-emerald-500" />
                        </motion.div>
                        <span>using <span className="text-white font-semibold">React</span> & <span className="text-white font-semibold">Tailwind</span></span>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
