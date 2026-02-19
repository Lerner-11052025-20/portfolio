import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaLayerGroup, FaCode, FaServer, FaPython, FaMusic, FaCheckSquare, FaBriefcase, FaLeaf } from 'react-icons/fa';

const Projects = () => {
    const [filter, setFilter] = useState('all');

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
        <section id="projects" className="min-h-screen bg-black py-32 text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
                <div className="absolute top-1/4 left-0 w-1 h-40 bg-emerald-500/20" />
                <div className="absolute bottom-1/4 right-0 w-1 h-40 bg-cyan-500/20" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/30 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6">
                        <span className="text-lg">💼</span>
                        My Work
                    </div>

                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 italic">
                        <span className="text-white">Featured</span>{' '}
                        <span className="text-emerald-400">Projects</span>
                    </h2>

                    <div className="max-w-2xl mx-auto">
                        <p className="text-gray-400 text-lg leading-relaxed">
                            Showcasing my best work and achievements in web development.
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex justify-center flex-wrap gap-4 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`relative px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 border ${filter === cat.id
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                                : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-white'
                                }`}
                        >
                            <cat.icon size={16} className="relative z-10" />
                            <span className="font-semibold relative z-10">{cat.label}</span>
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="relative">
                            {/* Card container */}
                            <div className="relative bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden h-full">
                                {/* Image Container */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Category badge */}
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1.5 bg-black/70 rounded-lg text-xs font-bold text-white border border-white/20">
                                            {project.category === 'fullstack' ? 'Full Stack' : 'Web App'}
                                        </span>
                                    </div>

                                    {/* Project icon */}
                                    <div className="absolute top-4 right-4">
                                        <div className={`p-2.5 bg-gradient-to-br ${getColorClasses(project.color)} rounded-xl shadow-lg border border-white/20`}>
                                            <project.icon className="text-white" size={20} />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col h-[calc(100%-14rem)]">
                                    <h3 className="text-2xl font-bold mb-3 text-white">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6 text-sm leading-relaxed line-clamp-3">
                                        {project.description}
                                    </p>

                                    {/* Tech stack */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tech.slice(0, 4).map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-xs font-semibold"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.tech.length > 4 && (
                                            <span className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 text-xs font-semibold">
                                                +{project.tech.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    {/* Links Section */}
                                    <div className="flex items-center gap-3 mb-6 mt-auto">
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 text-white rounded-xl font-bold text-sm hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/10"
                                        >
                                            <FaExternalLinkAlt size={14} />
                                            Live Demo
                                        </a>
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-4 py-2.5 bg-gray-800 text-white rounded-xl font-bold text-sm hover:bg-gray-700 transition-colors border border-gray-700 flex items-center justify-center gap-2"
                                            title="View Code"
                                        >
                                            <FaGithub size={18} />
                                            Code
                                        </a>
                                    </div>

                                    {/* Stats */}
                                    <div className="pt-4 border-t border-gray-800 flex items-center gap-2 text-sm">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                        <span className="text-gray-400 font-medium">{project.stats}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

