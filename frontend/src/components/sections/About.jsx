import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaRocket, FaMobileAlt } from 'react-icons/fa';
import { SiReact } from 'react-icons/si';
import { useState } from 'react';

const About = () => {
    const [hoveredCard, setHoveredCard] = useState(null);

    const stats = [
        { value: '45+', label: 'Happy Clients', icon: '👥' },
        { value: '2.5K+', label: 'Code Commits', icon: '💻' },
        { value: '500+', label: 'GitHub Stars', icon: '⭐' }
    ];

    const expertiseCards = [
        {
            id: 'expertise',
            icon: FaCode,
            title: 'Expertise',
            description: 'Specialized in building scalable web applications with modern technologies and best practices.',
            colSpan: 'md:col-span-2'
        },
        {
            id: 'clean-code',
            icon: SiReact,
            title: 'Clean Code',
            description: 'Writing maintainable, documented code that scales.'
        },
        {
            id: 'performance',
            icon: FaRocket,
            title: 'Performance',
            description: 'Optimizing for speed and efficiency in every project.'
        }
    ];

    const bottomStats = [
        { value: '100%', label: 'Client Satisfaction' },
        { value: '24/7', label: 'Support Available' },
        { value: 'Fast', label: 'Delivery Time' }
    ];

    return (
        <section id="about" className="min-h-screen bg-black py-32 text-white relative overflow-hidden">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated gradient orbs */}
                <motion.div
                    className="absolute top-20 right-0 w-[800px] h-[800px] bg-emerald-500/15 rounded-full blur-[140px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.25, 0.15]
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

                {/* Accent lines */}
                <div className="absolute top-1/3 left-0 w-1 h-32 bg-gradient-to-b from-emerald-500 via-emerald-400 to-transparent opacity-50" />
                <div className="absolute bottom-1/3 right-0 w-1 h-32 bg-gradient-to-t from-cyan-500 via-cyan-400 to-transparent opacity-50" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Column - Text Content */}
                    <div className="space-y-8">
                        {/* Badge with glassmorphism */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-6 py-3 backdrop-blur-xl shadow-lg shadow-emerald-500/10"
                        >
                            <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            >
                                <FaCode className="text-emerald-400 text-lg" />
                            </motion.div>
                            <span className="text-emerald-400 font-semibold text-sm tracking-wide">Full-Stack Developer</span>
                        </motion.div>

                        {/* Heading with gradient */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            viewport={{ once: true }}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                        >
                            <span className="block bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                                Crafting Digital
                            </span>
                            <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                                Experiences That Matter
                            </span>
                        </motion.h2>

                        {/* Description with blur background */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-2xl blur-xl" />
                            <div className="relative space-y-6 text-gray-400 text-lg leading-relaxed">
                                <p>
                                    I'm a passionate React developer with a strong foundation in building scalable,
                                    performant web applications. I specialize in creating intuitive user interfaces
                                    that combine beautiful design with exceptional functionality.
                                </p>
                                <p>
                                    My expertise spans the entire frontend ecosystem, from React and Next.js to
                                    TypeScript and modern CSS frameworks. I'm committed to writing clean, maintainable
                                    code and staying current with the latest web technologies.
                                </p>
                                <p>
                                    When I'm not coding, you'll find me contributing to open-source projects,
                                    writing technical articles, or exploring new design trends.
                                </p>
                            </div>
                        </motion.div>

                        {/* Stats with glassmorphism */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8"
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -5, scale: 1.05 }}
                                    className="relative group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="relative bg-gray-900/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-5 hover:border-emerald-500/40 transition-all duration-300">
                                        <div className="text-2xl mb-2">{stat.icon}</div>
                                        <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                                            {stat.value}
                                        </div>
                                        <div className="text-xs text-gray-400">
                                            {stat.label}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right Column - Enhanced Bento Grid Features */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Expertise Cards with 3D effects */}
                        {expertiseCards.map((card, index) => (
                            <motion.div
                                key={card.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                                viewport={{ once: true }}
                                onHoverStart={() => setHoveredCard(card.id)}
                                onHoverEnd={() => setHoveredCard(null)}
                                className={`${card.colSpan || ''} relative group`}
                            >
                                {/* Glow effect on hover */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                                    animate={hoveredCard === card.id ? {
                                        scale: [1, 1.05, 1],
                                    } : {}}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                />

                                {/* Card container with 3D effect */}
                                <motion.div
                                    className="relative bg-gray-900/60 backdrop-blur-2xl p-8 rounded-3xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 overflow-hidden"
                                    whileHover={{
                                        scale: 1.02,
                                        rotateY: card.colSpan ? 0 : 3,
                                        rotateX: card.colSpan ? 0 : 3,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {/* Animated border gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    {/* Corner accents */}
                                    <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-emerald-500/30 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Icon container */}
                                    <motion.div
                                        className="relative w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm border border-emerald-500/20"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <card.icon className="text-emerald-400 text-2xl relative z-10" />
                                        <div className="absolute inset-0 bg-emerald-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className="relative text-2xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                        {card.title}
                                    </h3>
                                    <p className="relative text-gray-400 leading-relaxed">
                                        {card.description}
                                    </p>
                                </motion.div>
                            </motion.div>
                        ))}

                        {/* Bottom Stats Card with enhanced glassmorphism */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.7 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="md:col-span-2 relative group"
                        >
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="relative bg-gradient-to-r from-gray-900/80 to-gray-900/60 backdrop-blur-2xl p-8 rounded-3xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 shadow-2xl shadow-emerald-500/5">
                                {/* Animated background gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-emerald-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative flex flex-wrap justify-between items-center gap-8">
                                    {bottomStats.map((stat, index) => (
                                        <div key={index} className="flex-1 text-center min-w-[100px]">
                                            <motion.div
                                                className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
                                                whileHover={{ scale: 1.1 }}
                                            >
                                                {stat.value}
                                            </motion.div>
                                            <div className="text-xs text-gray-400 mt-2 font-medium">{stat.label}</div>
                                        </div>
                                    ))}

                                    {/* Gradient dividers */}
                                    <div className="hidden sm:block absolute top-1/2 left-1/3 -translate-y-1/2 w-px h-12 bg-gradient-to-b from-transparent via-emerald-500/30 to-transparent" />
                                    <div className="hidden sm:block absolute top-1/2 right-1/3 -translate-y-1/2 w-px h-12 bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
