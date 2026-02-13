import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [focusedField, setFocusedField] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="min-h-screen bg-black py-32 text-white relative overflow-hidden flex items-center">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated gradient orbs */}
                <motion.div
                    className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-[130px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[110px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.08, 0.15, 0.08]
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    {/* Badge with glassmorphism */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/30 rounded-full bg-emerald-500/10 backdrop-blur-xl shadow-lg shadow-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        📬 Get in Touch
                    </motion.div>

                    {/* Heading with gradient */}
                    <motion.h2
                        className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Let's Work
                        </span>{' '}
                        <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                            Together
                        </span>
                    </motion.h2>

                    {/* Description with blur background */}
                    <motion.div
                        className="relative max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-2xl blur-xl" />
                        <p className="relative text-gray-400 text-lg leading-relaxed">
                            Have a project in mind? Let's discuss how we can bring your ideas to life.
                        </p>
                    </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

                    {/* Left Column - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

                        <div className="relative bg-gray-900/60 backdrop-blur-2xl p-8 md:p-10 rounded-3xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                            {/* Animated border gradient */}
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

                            <form onSubmit={handleSubmit} className="space-y-6 relative">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-3">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('name')}
                                        onBlur={() => setFocusedField(null)}
                                        className="w-full bg-black/50 backdrop-blur-sm border border-emerald-500/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder-gray-500 hover:border-emerald-500/40"
                                        placeholder="Your Name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-3">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('email')}
                                        onBlur={() => setFocusedField(null)}
                                        className="w-full bg-black/50 backdrop-blur-sm border border-emerald-500/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder-gray-500 hover:border-emerald-500/40"
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-3">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('message')}
                                        onBlur={() => setFocusedField(null)}
                                        rows="5"
                                        className="w-full bg-black/50 backdrop-blur-sm border border-emerald-500/20 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-emerald-500/60 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder-gray-500 resize-none hover:border-emerald-500/40"
                                        placeholder="Tell me about your project..."
                                        required
                                    ></textarea>
                                </div>
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="relative w-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-bold py-5 rounded-xl overflow-hidden group/btn shadow-lg shadow-emerald-500/20"
                                >
                                    {/* Animated shine effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />

                                    <span className="relative flex items-center justify-center gap-2">
                                        <FaPaperPlane />
                                        Send Message
                                    </span>
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Right Column - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="space-y-8 lg:pt-10"
                    >
                        <div>
                            <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                Let's Connect
                            </h3>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
                            </p>
                        </div>

                        <div className="space-y-4">
                            {/* Email Card */}
                            <motion.div
                                className="relative group"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                                <div className="relative bg-gray-900/60 backdrop-blur-2xl p-6 rounded-2xl border border-emerald-500/20 hover:border-emerald-500/40 flex items-center gap-5 transition-all">
                                    <motion.div
                                        className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg"
                                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <FaEnvelope className="text-white text-xl" />
                                    </motion.div>
                                    <div>
                                        <div className="text-sm text-gray-400 mb-1 font-medium">Email</div>
                                        <a href="mailto:alex@timetoprogram.com" className="text-lg font-semibold text-white hover:text-emerald-400 transition-colors">
                                            alex@timetoprogram.com
                                        </a>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Location Card */}
                            <motion.div
                                className="relative group"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                                <div className="relative bg-gray-900/60 backdrop-blur-2xl p-6 rounded-2xl border border-emerald-500/20 hover:border-emerald-500/40 flex items-center gap-5 transition-all">
                                    <motion.div
                                        className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg"
                                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <FaMapMarkerAlt className="text-white text-xl" />
                                    </motion.div>
                                    <div>
                                        <div className="text-sm text-gray-400 mb-1 font-medium">Location</div>
                                        <div className="text-lg font-semibold text-white">
                                            San Francisco, CA
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        <div className="pt-8">
                            <div className="text-sm text-gray-400 mb-6 font-semibold uppercase tracking-wider">Connect with me</div>
                            <div className="flex gap-4">
                                {[
                                    { Icon: FaGithub, gradient: 'from-gray-600 to-gray-800' },
                                    { Icon: FaLinkedin, gradient: 'from-blue-600 to-blue-800' },
                                    { Icon: FaTwitter, gradient: 'from-cyan-500 to-blue-600' }
                                ].map(({ Icon, gradient }, index) => (
                                    <motion.a
                                        key={index}
                                        href="#"
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`relative w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-white backdrop-blur-sm border border-white/20 shadow-lg overflow-hidden group`}
                                    >
                                        {/* Shine effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                                        <Icon size={22} className="relative z-10" />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
