import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaMobileAlt, FaPalette, FaCode, FaRocket, FaHandshake } from 'react-icons/fa';

const Services = () => {
    const [hoveredService, setHoveredService] = useState(null);

    const services = [
        {
            id: 1,
            title: 'Frontend Development',
            description: 'Building responsive and performant web applications using React, Next.js, and modern JavaScript frameworks with pixel-perfect designs.',
            icon: FaLaptopCode,
            className: 'md:col-span-2',
            color: 'emerald',
            gradient: 'from-emerald-500 to-cyan-500'
        },
        {
            id: 2,
            title: 'Responsive Design',
            description: 'Creating mobile-first, responsive interfaces that work seamlessly across all devices and screen sizes with exceptional user experience.',
            icon: FaMobileAlt,
            className: 'md:col-span-2',
            color: 'blue',
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            id: 3,
            title: 'UI/UX Design',
            description: 'Designing intuitive and visually appealing user interfaces with a focus on usability.',
            icon: FaPalette,
            className: 'md:col-span-1',
            color: 'purple',
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            id: 4,
            title: 'Custom Components',
            description: 'Developing reusable, scalable component libraries and design systems.',
            icon: FaCode,
            className: 'md:col-span-1',
            color: 'yellow',
            gradient: 'from-yellow-500 to-orange-500'
        },
        {
            id: 5,
            title: 'Performance Optimization',
            description: 'Optimizing web applications for speed and efficiency through code splitting and best practices.',
            icon: FaRocket,
            className: 'md:col-span-1',
            color: 'red',
            gradient: 'from-red-500 to-orange-500'
        },
        {
            id: 6,
            title: 'Code Review & Consulting',
            description: 'Providing expert code reviews, architecture consulting, and technical guidance.',
            icon: FaHandshake,
            className: 'md:col-span-1',
            color: 'green',
            gradient: 'from-green-500 to-emerald-500'
        }
    ];

    return (
        <section id="services" className="min-h-screen bg-black py-32 text-white relative overflow-hidden">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated gradient orbs */}
                <motion.div
                    className="absolute top-1/4 left-0 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-[130px]"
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
                    className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[110px]"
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

                {/* Accent lines */}
                <div className="absolute top-1/3 right-0 w-1 h-40 bg-gradient-to-b from-emerald-500 via-emerald-400 to-transparent opacity-40" />
                <div className="absolute bottom-1/3 left-0 w-1 h-40 bg-gradient-to-t from-cyan-500 via-cyan-400 to-transparent opacity-40" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                        <motion.span
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <FaCode size={14} />
                        </motion.span>
                        WHAT I OFFER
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
                            Built for innovation.
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 bg-clip-text text-transparent">
                            Designed for results.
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
                            Comprehensive solutions to transform your ideas into exceptional digital experiences.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            onHoverStart={() => setHoveredService(service.id)}
                            onHoverEnd={() => setHoveredService(null)}
                            className={`relative group ${service.className}`}
                        >
                            {/* Glow effect on hover */}
                            <motion.div
                                className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                                animate={hoveredService === service.id ? {
                                    scale: [1, 1.05, 1],
                                } : {}}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />

                            {/* Card container */}
                            <motion.div
                                className="relative bg-gray-900/60 backdrop-blur-2xl rounded-3xl p-8 border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 h-full"
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Animated border gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

                                {/* Corner accents */}
                                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-emerald-500/0 group-hover:border-emerald-500/40 rounded-tr-3xl transition-all duration-500" />
                                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-emerald-500/0 group-hover:border-emerald-500/40 rounded-bl-3xl transition-all duration-500" />

                                {/* Icon container with glassmorphism */}
                                <div className="relative mb-6">
                                    <motion.div
                                        className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-lg`}
                                        whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <service.icon className="text-white text-2xl" />
                                    </motion.div>

                                    {/* Icon glow */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                                </div>

                                {/* Title with gradient on hover */}
                                <h3 className="relative text-2xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all duration-300">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="relative text-gray-400 leading-relaxed text-sm">
                                    {service.description}
                                </p>

                                {/* Decorative element */}
                                <div className="absolute bottom-8 right-8 w-2 h-2 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping" />
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
