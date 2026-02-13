import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiTailwindcss, SiMongodb, SiExpress, SiNextdotjs, SiPostman, SiVite } from 'react-icons/si';
import { useState } from 'react';

const Skills = () => {

    const skillCategories = [
        {
            id: 'frontend',
            title: 'Frontend Development',
            skills: [
                { name: 'React.js', level: 'Expert', years: '3+ years', value: 95, icon: FaReact },
                { name: 'JavaScript', level: 'Expert', years: '4+ years', value: 90, icon: SiJavascript },
                { name: 'TypeScript', level: 'Advanced', years: '2+ years', value: 85, icon: SiTypescript },
                { name: 'Next.js', level: 'Advanced', years: '2+ years', value: 85, icon: SiNextdotjs },
                { name: 'Tailwind CSS', level: 'Expert', years: '3+ years', value: 95, icon: SiTailwindcss },
            ]
        },
        {
            id: 'backend',
            title: 'Backend & APIs',
            skills: [
                { name: 'Node.js', level: 'Intermediate', years: '2+ years', value: 80, icon: FaNodeJs },
                { name: 'Express.js', level: 'Advanced', years: '2+ years', value: 85, icon: SiExpress },
                { name: 'MongoDB', level: 'Advanced', years: '2+ years', value: 85, icon: SiMongodb },
                { name: 'REST APIs', level: 'Advanced', years: '3+ years', value: 90, icon: FaNodeJs },
            ]
        },
        {
            id: 'tools',
            title: 'Tools & Others',
            skills: [
                { name: 'Git & GitHub', level: 'Advanced', years: '4+ years', value: 90, icon: FaGitAlt },
                { name: 'Responsive Design', level: 'Expert', years: '3+ years', value: 95, icon: FaHtml5 },
                { name: 'Figma', level: 'Intermediate', years: '2+ years', value: 75, icon: FaFigma },
                { name: 'Vite', level: 'Advanced', years: '1+ years', value: 85, icon: SiVite },
            ]
        }
    ];

    const getLevelColor = (level) => {
        switch (level) {
            case 'Expert': return 'text-emerald-400 border-emerald-500/40 bg-emerald-500/15';
            case 'Advanced': return 'text-blue-400 border-blue-500/40 bg-blue-500/15';
            case 'Intermediate': return 'text-yellow-400 border-yellow-500/40 bg-yellow-500/15';
            default: return 'text-gray-400 border-gray-500/40 bg-gray-500/15';
        }
    };

    const getProgressGradient = (level) => {
        switch (level) {
            case 'Expert': return 'from-emerald-500 via-emerald-400 to-cyan-400';
            case 'Advanced': return 'from-blue-500 via-blue-400 to-cyan-400';
            case 'Intermediate': return 'from-yellow-500 via-yellow-400 to-orange-400';
            default: return 'from-gray-500 via-gray-400 to-gray-300';
        }
    };

    return (
        <section id="skills" className="min-h-screen bg-black py-32 text-white relative overflow-hidden">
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

                {/* Accent lines */}
                <div className="absolute top-1/4 left-0 w-1 h-40 bg-gradient-to-b from-emerald-500 via-emerald-400 to-transparent opacity-40" />
                <div className="absolute bottom-1/4 right-0 w-1 h-40 bg-gradient-to-t from-cyan-500 via-cyan-400 to-transparent opacity-40" />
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
                            className="text-lg"
                        >
                            ✨
                        </motion.span>
                        My Expertise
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
                            Skills &
                        </span>{' '}
                        <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                            Technologies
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
                            A comprehensive overview of my technical skills and proficiency levels in building modern web applications.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {/* Card container */}
                            <div
                                className="relative bg-gray-900/60 backdrop-blur-2xl rounded-3xl p-8 border border-emerald-500/20 overflow-hidden"
                            >
                                {/* Accent line on left */}
                                <div
                                    className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-500 via-cyan-500 to-transparent opacity-50"
                                />

                                {/* Category Title */}
                                <h3 className="relative text-2xl font-bold mb-8 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                    {category.title}
                                </h3>

                                {/* Skills List */}
                                <div className="relative space-y-6">
                                    {category.skills.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skillIndex}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 + (skillIndex * 0.1) }}
                                            viewport={{ once: true }}
                                        >
                                            {/* Skill Header */}
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex items-center gap-3">
                                                    {/* Icon Container with glassmorphism */}
                                                    <div
                                                        className="relative p-2.5 bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl text-emerald-400 border border-emerald-500/20"
                                                    >
                                                        <skill.icon size={20} className="relative z-10" />
                                                    </div>

                                                    {/* Skill Name & Years */}
                                                    <div>
                                                        <h4 className="font-bold text-gray-200">
                                                            {skill.name}
                                                        </h4>
                                                        <span className="text-xs text-gray-500 font-medium">
                                                            {skill.years}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Level Badge with glassmorphism */}
                                                <span
                                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border backdrop-blur-sm ${getLevelColor(skill.level)}`}
                                                >
                                                    {skill.level}
                                                </span>
                                            </div>

                                            {/* Enhanced Progress Bar */}
                                            <div className="relative h-2 bg-gray-800/60 backdrop-blur-sm rounded-full overflow-hidden border border-gray-700/50">
                                                {/* Glow background */}
                                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 blur-sm" />

                                                {/* Animated Progress */}
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.value}%` }}
                                                    transition={{ duration: 1.5, delay: 0.5 + (skillIndex * 0.1), ease: "easeOut" }}
                                                    viewport={{ once: true }}
                                                    className={`relative h-full bg-gradient-to-r ${getProgressGradient(skill.level)} rounded-full`}
                                                >
                                                    {/* Shine effect */}
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />

                                                    {/* Glow at the end */}
                                                    <div className="absolute right-0 top-0 bottom-0 w-3 bg-white/40 blur-[3px] rounded-full" />
                                                </motion.div>
                                            </div>

                                            {/* Percentage indicator */}
                                            <div
                                                className="text-xs text-emerald-400 font-semibold mt-1"
                                            >
                                                {skill.value}%
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
