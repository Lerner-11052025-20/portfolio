import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLayerGroup, FaCode, FaServer, FaPython, FaMusic, FaCheckSquare, FaBriefcase, FaLeaf } from 'react-icons/fa';
import { SiReact, SiMongodb, SiExpress, SiNodedotjs, SiTailwindcss, SiTypescript } from 'react-icons/si';

const Projects = () => {
    const [filter, setFilter] = useState('all');
    const [hoveredProject, setHoveredProject] = useState(null);

    const categories = [
        { id: 'all', label: 'All', icon: FaLayerGroup },
        { id: 'web', label: 'Web Apps', icon: FaCode },
        { id: 'fullstack', label: 'Full Stack', icon: FaServer }
    ];

    const projects = [
        {
            id: 1,
            title: 'EcoFinds',
            category: 'fullstack',
            description: 'Sustainable items marketplace built with MERN stack. Features eco-friendly product listings, secure payments, and environmental impact tracking.',
            tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Stripe'],
            stats: '200+ Products',
            image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: 'https://ecofinds-demo.vercel.app',
            icon: FaLeaf,
            color: 'emerald'
        },
        {
            id: 2,
            title: 'StayVista Hub',
            category: 'fullstack',
            description: 'A comprehensive hotel booking platform featuring secure user authentication, real-time room availability, and seamless booking management.',
            tech: ['React', 'Node.js', 'MongoDB', 'Clerk Auth'],
            stats: '100+ Test Users',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: 'https://stay-vista-hub.vercel.app',
            icon: FaBriefcase,
            color: 'blue'
        },
        {
            id: 3,
            title: 'Movie Recommender System',
            category: 'web',
            description: 'Python-based movie recommendation engine using collaborative filtering and content-based algorithms. Provides personalized movie suggestions.',
            tech: ['Python', 'Pandas', 'Scikit-learn', 'Flask', 'API'],
            stats: '10K+ Movies',
            image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: '#',
            icon: FaPython,
            color: 'yellow'
        },
        {
            id: 4,
            title: 'Spotify Clone',
            category: 'web',
            description: 'Frontend-only Spotify clone with modern UI/UX. Features music player controls, playlists, and responsive design using React and Tailwind.',
            tech: ['React', 'Tailwind CSS', 'Spotify API', 'Framer Motion'],
            stats: 'Pixel Perfect',
            image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?ixlib=rb-4.0.3&auto=format&fit=crop&w=1174&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: '#',
            icon: FaMusic,
            color: 'green'
        },
        {
            id: 5,
            title: 'Advanced Todo List',
            category: 'web',
            description: 'Feature-rich task management app with categories, priorities, deadlines, and local storage. Built with React and TypeScript for type safety.',
            tech: ['React', 'TypeScript', 'Tailwind', 'Local Storage'],
            stats: 'Drag & Drop',
            image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1172&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: '#',
            icon: FaCheckSquare,
            color: 'purple'
        },
        {
            id: 6,
            title: 'Developer Portfolio',
            category: 'web',
            description: 'Modern portfolio website showcasing projects and skills. Features smooth animations, dark mode, and responsive design with glassmorphism effects.',
            tech: ['React', 'Tailwind', 'Framer Motion', 'Vite'],
            stats: 'You\'re Here!',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1215&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: '#',
            icon: FaCode,
            color: 'cyan'
        },
        {
            id: 7,
            title: 'Odoo Hackathon Project',
            category: 'fullstack',
            description: 'Collaborative project built in 48 hours. Features secure JWT authentication and optimized RESTful APIs with 200ms response times.',
            tech: ['MERN Stack', 'JWT', 'REST APIs', 'Express'],
            stats: 'Top 10 Finalist',
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: '#',
            icon: FaServer,
            color: 'red'
        },
        {
            id: 8,
            title: 'Task Management Dashboard',
            category: 'web',
            description: 'Collaborative project management tool with drag-and-drop kanban boards, real-time updates, and team collaboration features.',
            tech: ['React', 'TypeScript', 'Tailwind', 'Firebase'],
            stats: '500+ Active Tasks',
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80',
            github: 'https://github.com/Lerner-11052025-20',
            live: '#',
            icon: FaBriefcase,
            color: 'indigo'
        }
    ];

    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(project => project.category === filter);

    const getColorClasses = (color) => {
        const colors = {
            emerald: 'from-emerald-500 to-cyan-500',
            blue: 'from-blue-500 to-cyan-500',
            yellow: 'from-yellow-500 to-orange-500',
            green: 'from-green-500 to-emerald-500',
            purple: 'from-purple-500 to-pink-500',
            cyan: 'from-cyan-500 to-blue-500',
            red: 'from-red-500 to-orange-500',
            indigo: 'from-indigo-500 to-purple-500'
        };
        return colors[color] || colors.emerald;
    };

    return (
        <section id="projects" className="min-h-screen bg-black py-32 text-white relative overflow-hidden">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated gradient orbs */}
                <motion.div
                    className="absolute top-1/3 right-0 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-[130px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/3 left-0 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[110px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.08, 0.15, 0.08]
                    }}
                    transition={{
                        duration: 13,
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
                            💼
                        </motion.span>
                        My Work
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
                            Featured
                        </span>{' '}
                        <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                            Projects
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
                            Showcasing my best work and achievements in web development.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Enhanced Filters */}
                <motion.div
                    className="flex justify-center flex-wrap gap-4 mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    viewport={{ once: true }}
                >
                    {categories.map((cat) => (
                        <motion.button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className={`relative px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 border backdrop-blur-xl ${filter === cat.id
                                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-lg shadow-emerald-500/20'
                                    : 'bg-gray-900/60 border-emerald-500/20 text-gray-400 hover:border-emerald-500/40 hover:text-white'
                                }`}
                        >
                            {filter === cat.id && (
                                <motion.div
                                    layoutId="activeFilter"
                                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-xl"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <cat.icon size={16} className="relative z-10" />
                            <span className="font-semibold relative z-10">{cat.label}</span>
                        </motion.button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                onHoverStart={() => setHoveredProject(project.id)}
                                onHoverEnd={() => setHoveredProject(null)}
                                className="relative group"
                            >
                                {/* Glow effect on hover */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-r ${getColorClasses(project.color)} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                                    animate={hoveredProject === project.id ? {
                                        scale: [1, 1.05, 1],
                                    } : {}}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                />

                                {/* Card container */}
                                <motion.div
                                    className="relative bg-gray-900/60 backdrop-blur-2xl rounded-3xl overflow-hidden border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300"
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Animated border gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                    {/* Image Container */}
                                    <div className="relative h-56 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        {/* Gradient overlay */}
                                        <div className={`absolute inset-0 bg-gradient-to-t ${getColorClasses(project.color)} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />

                                        {/* Hover overlay with buttons */}
                                        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                            <motion.a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.1, rotate: 5 }}
                                                whileTap={{ scale: 0.9 }}
                                                className="p-4 bg-white text-black rounded-full hover:bg-emerald-500 hover:text-white transition-all shadow-lg"
                                                title="View Live"
                                            >
                                                <FaExternalLinkAlt size={20} />
                                            </motion.a>
                                            <motion.a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.1, rotate: -5 }}
                                                whileTap={{ scale: 0.9 }}
                                                className="p-4 bg-gray-900 text-white rounded-full hover:bg-emerald-500 transition-all shadow-lg border border-white/20"
                                                title="View Code"
                                            >
                                                <FaGithub size={20} />
                                            </motion.a>
                                        </div>

                                        {/* Category badge */}
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1.5 bg-black/70 backdrop-blur-xl rounded-lg text-xs font-bold text-white border border-white/20 shadow-lg">
                                                {project.category === 'fullstack' ? 'Full Stack' : 'Web App'}
                                            </span>
                                        </div>

                                        {/* Project icon */}
                                        <div className="absolute top-4 right-4">
                                            <div className={`p-2.5 bg-gradient-to-br ${getColorClasses(project.color)} rounded-xl shadow-lg backdrop-blur-sm border border-white/20`}>
                                                <project.icon className="text-white" size={20} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="relative p-6">
                                        <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-emerald-400 group-hover:to-cyan-400 transition-all duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-400 mb-6 text-sm leading-relaxed line-clamp-3">
                                            {project.description}
                                        </p>

                                        {/* Tech stack */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {project.tech.slice(0, 4).map((tech, techIndex) => (
                                                <motion.span
                                                    key={techIndex}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.6 + (techIndex * 0.1) }}
                                                    className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-xs font-semibold backdrop-blur-sm hover:bg-emerald-500/20 transition-colors"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                            {project.tech.length > 4 && (
                                                <span className="px-3 py-1.5 bg-gray-800/50 border border-gray-700/50 rounded-lg text-gray-400 text-xs font-semibold backdrop-blur-sm">
                                                    +{project.tech.length - 4}
                                                </span>
                                            )}
                                        </div>

                                        {/* Stats */}
                                        <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-sm">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <span className="text-gray-400 font-medium">{project.stats}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Projects;
