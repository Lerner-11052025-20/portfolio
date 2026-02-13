import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from 'react-icons/fa';
import { useToast } from '../../context/ToastContext';
import { SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiJavascript } from 'react-icons/si';
import profileImg from '../../assets/images/profile.jpg';
import { useState } from 'react';

const Hero = () => {
    const { showToast } = useToast();
    const [imageHovered, setImageHovered] = useState(false);

    const handleDownloadResume = (e) => {
        e.preventDefault();
        try {
            const link = document.createElement('a');
            link.href = '/resume.jpg';
            link.download = 'Deep_Sorathiya_Resume.jpg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast('Resume downloaded successfully!', 'success');
        } catch (error) {
            showToast('Failed to download resume. Please try again.', 'error');
        }
    };

    const stats = [
        { label: 'Years\nExperience', value: '3+', icon: '🚀' },
        { label: 'Projects\nCompleted', value: '50+', icon: '💼' },
        { label: 'Technologies\nMastered', value: '15+', icon: '⚡' },
        { label: 'Client\nSatisfaction', value: '98%', icon: '⭐' }
    ];

    const techStack = [
        { icon: SiReact, name: 'React', color: '#61DAFB' },
        { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
        { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
        { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
        { icon: SiMongodb, name: 'MongoDB', color: '#47A248' }
    ];

    const socialLinks = [
        { icon: FaGithub, href: 'https://github.com/Lerner-11052025-20', label: 'GitHub' },
        { icon: FaLinkedin, href: 'https://linkedin.com/in/deepsorathiya7990', label: 'LinkedIn' },
        { icon: FaEnvelope, href: 'mailto:deep.professional803@gmail.com', label: 'Email' }
    ];

    return (
        <section id="home" className="min-h-screen relative overflow-hidden bg-black text-white pt-32 pb-20">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Main gradient orbs */}
                <motion.div
                    className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-emerald-500/20 rounded-full blur-[150px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.3, 0.2]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{ transform: 'translate(-50%, -50%)' }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-cyan-500/15 rounded-full blur-[120px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.15, 0.25, 0.15]
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{ transform: 'translate(30%, 30%)' }}
                />

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

                {/* Accent lines */}
                <div className="absolute top-1/4 left-0 w-1 h-40 bg-gradient-to-b from-emerald-500 via-emerald-400 to-transparent opacity-60" />
                <div className="absolute bottom-1/4 right-0 w-1 h-40 bg-gradient-to-t from-cyan-500 via-cyan-400 to-transparent opacity-60" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 h-full min-h-[calc(100vh-160px)] items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8 relative"
                    >
                        {/* Badge with glassmorphism */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-6 py-3 backdrop-blur-xl shadow-lg shadow-emerald-500/10"
                        >
                            <motion.span
                                className="text-emerald-400 text-lg"
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            >
                                ★
                            </motion.span>
                            <span className="text-gray-300 text-sm font-medium tracking-wide">
                                React Developer & UI/UX Enthusiast | Based in Ahmedabad, India
                            </span>
                        </motion.div>

                        {/* Heading with gradient */}
                        <div className="space-y-4">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight"
                            >
                                <span className="block bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                                    React.js
                                </span>
                                <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                                    Developer
                                </span>
                                <span className="block text-white">Portfolio</span>
                            </motion.h1>
                        </div>

                        {/* Description with blur background */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-2xl blur-xl" />
                            <p className="relative text-gray-400 text-lg leading-relaxed max-w-xl font-light">
                                Building modern, scalable web applications with React, JavaScript, and cutting-edge technologies. Transforming ideas into exceptional digital experiences.
                            </p>
                        </motion.div>

                        {/* CTA Buttons with enhanced effects */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <motion.a
                                href="#contact"
                                className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-full overflow-hidden shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <span className="relative flex items-center gap-2">
                                    Get in Touch
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </motion.a>

                            <motion.button
                                onClick={handleDownloadResume}
                                className="group relative px-8 py-4 border-2 border-emerald-500/50 text-emerald-400 font-semibold rounded-full backdrop-blur-sm hover:border-emerald-400 transition-all duration-300 overflow-hidden"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                                <span className="relative flex items-center gap-2">
                                    <FaDownload size={16} />
                                    Download Resume
                                </span>
                            </motion.button>
                        </motion.div>

                        {/* Stats Section with glassmorphism */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.0 }}
                            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12"
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.2 + index * 0.1 }}
                                    whileHover={{ y: -5, scale: 1.05 }}
                                    className="relative group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="relative bg-gray-900/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 hover:border-emerald-500/40 transition-all duration-300">
                                        <div className="text-2xl mb-2">{stat.icon}</div>
                                        <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                                            {stat.value}
                                        </div>
                                        <div className="text-xs text-gray-400 whitespace-pre-line leading-tight">
                                            {stat.label}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Enhanced Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-full flex flex-col justify-center items-center"
                    >
                        {/* Floating orbs around image */}
                        <motion.div
                            className="absolute top-20 left-10 w-20 h-20 bg-emerald-500/20 rounded-full blur-2xl"
                            animate={{
                                y: [0, -20, 0],
                                scale: [1, 1.2, 1]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <motion.div
                            className="absolute bottom-32 right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"
                            animate={{
                                y: [0, 20, 0],
                                scale: [1, 1.3, 1]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />

                        {/* Profile Image Frame with advanced hover effects */}
                        <motion.div
                            className="relative z-10 w-full max-w-md group"
                            onHoverStart={() => setImageHovered(true)}
                            onHoverEnd={() => setImageHovered(false)}
                        >
                            {/* Glow effect on hover */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                                animate={imageHovered ? {
                                    scale: [1, 1.1, 1],
                                } : {}}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />

                            {/* Main image container */}
                            <motion.div
                                className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl shadow-emerald-500/20"
                                whileHover={{
                                    scale: 1.02,
                                    rotateY: 5,
                                    rotateX: 5,
                                }}
                                transition={{ duration: 0.3 }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Animated border gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />

                                {/* Decorative accents */}
                                <motion.div
                                    className="absolute top-10 left-0 w-1 h-24 bg-gradient-to-b from-emerald-500 to-cyan-500"
                                    animate={{ height: imageHovered ? 32 : 24 }}
                                />
                                <motion.div
                                    className="absolute bottom-20 right-0 w-1 h-24 bg-gradient-to-t from-cyan-500 to-emerald-500"
                                    animate={{ height: imageHovered ? 32 : 24 }}
                                />

                                {/* Corner accents */}
                                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-emerald-500/50 rounded-tl-3xl" />
                                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-500/50 rounded-br-3xl" />

                                {/* Image with overlay effects */}
                                <div className="relative">
                                    <motion.img
                                        src={profileImg}
                                        alt="Deep Sorathiya - React Developer"
                                        className="w-full h-auto object-cover relative z-10"
                                        animate={imageHovered ? {
                                            scale: 1.05,
                                        } : {}}
                                        transition={{ duration: 0.3 }}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/600x700/1f2937/10b981?text=Deep+Sorathiya';
                                        }}
                                    />

                                    {/* Gradient overlay on hover */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    />
                                </div>

                                {/* Floating badge on image */}
                                <motion.div
                                    className="absolute top-6 right-6 bg-emerald-500/90 backdrop-blur-xl text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1.2 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    Available for Hire
                                </motion.div>
                            </motion.div>
                        </motion.div>

                        {/* Floating Tech Stack Dock */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.0 }}
                            className="relative mt-8 bg-gray-900/60 backdrop-blur-2xl border border-emerald-500/20 rounded-2xl px-8 py-4 flex items-center gap-6 shadow-2xl shadow-emerald-500/10"
                        >
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-emerald-500/10 rounded-2xl blur-xl" />

                            {techStack.map((tech, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.2 + index * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.3 }}
                                    className="relative text-gray-400 hover:text-emerald-400 transition-all duration-300 cursor-pointer group"
                                    title={tech.name}
                                >
                                    <motion.div
                                        className="absolute inset-0 bg-emerald-500/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    />
                                    <tech.icon size={28} className="relative z-10" />
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Social Links - Enhanced */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.4 }}
                            className="absolute bottom-0 right-0 flex gap-3"
                        >
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="relative group"
                                    whileHover={{ y: -4, scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    title={social.label}
                                >
                                    <div className="absolute inset-0 bg-emerald-500/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative bg-gray-900/60 backdrop-blur-xl border border-gray-700 group-hover:border-emerald-500/50 rounded-lg p-3 text-gray-400 group-hover:text-emerald-400 transition-all duration-300">
                                        <social.icon size={20} />
                                    </div>
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
