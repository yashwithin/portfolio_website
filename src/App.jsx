import React, { useState, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Linkedin, Github, Twitter, Star, GraduationCap, Sun, Moon, Award } from 'lucide-react';

// --- DATA: This is your portfolio's content ---
const portfolioData = {
  name: "Yash Pareek",
  title: "Machine Learning Developer",
  elevatorPitch: "I specialize in developing AI systems with a focus on GenAI, Retrieval-Augmented Generation (RAG), and agentic AI workflows, applying them to solve real-world challenges in healthcare, automation, and data-driven decision-making.",
  about: {
    bio1: "My journey into AI started with a strong interest in problem-solving and data science, which evolved into hands-on experience in machine learning, deep learning, and building generative AI applications that are not only technically sound but also impactful for end-users.",
    bio2: "Outside of work, I am deeply passionate about motorsports and aerospace — from Formula 1 and MotoGP to modern jet engineering. I also enjoy contributing to open-source projects and staying at the forefront of advancements in artificial intelligence.",
    resumeUrl: "https://www.indeed.com/career-advice/resumes-cover-letters/how-to-create-resume-pdf" // Link to your resume PDF
  },
  experiences: [
    {
      date: "May 2025 - July 2025 ",
      title: "Research Intern",
      company: "SBME, IIT-BHU",
      description: "Built a DNA sequence classification pipeline for Autism Spectrum Disorder using k-mer features and deep learning. Contributed to early-detection research by analyzing gene datasets and identifying potential biomarkers"
    },
    {
      date: "June 2024 - August 2024",
      title: "Machine Learning Intern",
      company: "Regex Softwares",
      description: "Developed and evaluated ML models on real-world datasets using Python, SQL, and Scikit-learn. Deployed models to production using Docker."
    }
  ],
  education: [
     {
      date: "2026",
      degree: "B.Tech in Information Technology",
      university: "Swami Keshvanand Institute of Technology, Jaipur",
      description: "Focused on advanced algorithms, machine learning, and deep learning. Completed multiple academic and industry projects in data science, deep learning, and GenAI applications.",

    },
     {
      date: "2022",
      degree: "Class 12 (Senior Secondary)",
      university: "Sharda Vidya Mandir, Jaipur",
      description: "Completed Senior Secondary education with a focus on Physics, Chemistry, and Mathematics.Actively participated in NCC, building leadership, discipline, and teamwork skills."
}

  ],
  certifications: [
    {
      name: "Develop Generative AI Applications",
      issuer: "IBM",
      date: "2025",
      credentialUrl: "https://coursera.org/share/f02aaeed9b192bb133bda5be3759d576"
    },
    {
      name: "Supervised Machine Learning: Regression and Classification",
      issuer: "DeepLearning.AI | Stanford online",
      date: "2024",
      credentialUrl: "https://coursera.org/share/01c27fa259aed0a9459df02eb2822aa2"
    },
    {
      name: "Advanced Learning Algorithms",
      issuer: "DeepLearning.AI | Stanford online",
      date: "2024",
      credentialUrl: "https://coursera.org/share/6797efdbed29535562671722f8324803"
    },
  ],
  skills: {
    "Languages & Databases": [
        { name: "Python", level: "Expert" },
        { name: "SQL", level: "Advanced" },
        { name: "Java", level: "Advanced" }
    ],
    "ML Libraries & Frameworks": [
        { name: "TensorFlow", level: "Advanced" },
        { name: "Scikit-learn", level: "Expert" },
        { name: "Pandas & NumPy", level: "Expert" },
        { name: "LangChain", level: "Intermediate" },
        { name: "Hugging Face", level: "Advanced" },
        { name: "AutoGen", level: "Advanced" },
        { name: "CrewAI", level: "Advanced" }
    ],
    "Tools & Platforms": [
        { name: "Docker", level: "Advanced" },
        { name: "RAG", level: "Intermediate" },
        { name: "Jira", level: "Intermediate" },
        { name: "Tableau", level: "Advanced" },
        { name: "Fine-Tuning AI", level: "Advanced" }
    ]
  },
  projects: [
    {
      title: "Sidekick – Autonomous AI Assistant",
      description: "Developed Sidekick, an AI assistant that autonomously browses, codes, and manages files using LangChain, LangGraph, and Playwright. With self-checking loops and context retrieval, it turns complex workflows into seamless automation — showcasing the power of agentic AI for real-world productivity.",
      imageUrl: "https://placehold.co/600x400/304263/white?text=Sidekick+AI+Assistant",
      githubUrl: "https://github.com/yashwithin/sidekick",
      tags: ["Python", "LangChain", "LangGraph", "Playwright", "Agentic AI"]
    },
    {
      title: "Autonomous Engineering Team with CrewAI",
      description: "Built a multi-agent engineering system with CrewAI, where AI roles (Leads, Devs, Testers) collaborated to deliver faster, smarter results. Integrated validation and self-healing retry logic to boost reliability and showcase scalable AI teamwork",
      imageUrl: "https://placehold.co/600x400/008080/white?text=CrewAI+Autonomous+Engineering",
      githubUrl: "https://github.com/yashwithin/engg_team",
      tags: ["Python", "CrewAI", "LLMs", "Multi-Agent Systems", "Workflow Automation", "OpenAI SDK"]
    },
    {
     title: "Career Conversation AI Assistant",
     description: "Developed an AI-powered assistant to simulate realistic career conversations, enabling mock interviews, role-specific Q&A, and personalized feedback using Short-term Memory and agentic workflows.",
     imageUrl: "https://placehold.co/600x400/304263/white?text=Career+Conversation+AI",
     githubUrl: "https://github.com/yashwithin/career-conversation",
     demoUrl: "https://huggingface.co/spaces/YashPareek/career_conversation", // You can add your Hugging Face link here
     tags: ["Claude AI", "Agentic AI", "Prompt Engineering", "NLP","Memory"]
    }
  ],
  writings: [
     {
      title: "Understanding Attention in Transformers",
      description: "A deep dive into the attention mechanism that powers models like BERT and GPT, explained with visualizations.",
      link: "#"
    },
    {
      title: "A Practical Guide to MLOps on a Budget",
      description: "Exploring cost-effective tools and strategies for versioning, deploying, and monitoring ML models.",
      link: "#"
    }
  ],
  contact: {
    invitation: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious team. Feel free to reach out!",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/yash-pareek-ml/",
    github: "https://github.com/yashwithin",
    twitter: "https://x.com/yashbsab"
  }
};

// --- Animation Variants ---
const sectionFadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      delay: 0.2
    }
  }
};

// --- Reusable Components ---
const Section = ({ id, children, className = '' }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={sectionFadeIn}
      className={`py-16 md:py-24 border-t border-slate-200 dark:border-slate-800 ${className}`}
    >
      {children}
    </motion.section>
  );
};

const AnimatedGradientText = ({ children, className }) => (
  <span className={`bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent bg-200% animate-gradient ${className}`}>
    {children}
  </span>
);

const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <motion.button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="w-12 h-12 rounded-full flex items-center justify-center bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
      aria-label="Toggle theme"
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={theme}
          initial={{ y: -20, opacity: 0, rotate: -30 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.2 }}
        >
          {theme === 'light' ? <Sun size={24} className="text-yellow-500" /> : <Moon size={24} />}
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
};

// This component handles the browser tab's title and icon
const HeadManager = ({ name, title }) => {
    useEffect(() => {
      document.title = `${name} | ${title}`;
  
      const favicon = document.getElementById('favicon');
      const faviconSVG = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
          <rect width="100" height="100" rx="20" fill="#0f172a"></rect>
          <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-size="50" font-family="Sora, sans-serif" fill="#14b8a6">YP</text>
        </svg>
      `;
      const faviconURL = `data:image/svg+xml;base64,${btoa(faviconSVG)}`;
      if (favicon) {
        favicon.href = faviconURL;
      } else {
        const link = document.createElement('link');
        link.id = 'favicon';
        link.rel = 'icon';
        link.href = faviconURL;
        document.head.appendChild(link);
      }
    }, [name, title]);
  
    return null; // This component doesn't render anything to the DOM
};
  

// --- Section Components ---
const Header = ({ theme, setTheme }) => (
  <header className="sticky top-0 z-50 bg-slate-100/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <a href="#" className="text-xl font-bold">
        <AnimatedGradientText>{portfolioData.name}</AnimatedGradientText>
      </a>
      <div className="flex items-center gap-6">
          <nav className="hidden md:flex space-x-6 items-center text-slate-600 dark:text-slate-400">
            {['about', 'experience', 'certifications', 'projects', 'contact'].map(item => (
              <a key={item} href={`#${item}`} className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors capitalize text-base">{item}</a>
            ))}
          </nav>
          <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </div>
  </header>
);

const HeroSection = () => (
  <section id="hero" className="text-center min-h-[70vh] flex flex-col items-center justify-center">
    <motion.h1 
      className="text-4xl md:text-6xl font-bold mb-4 text-slate-900 dark:text-slate-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      Hi, I'm <AnimatedGradientText>{portfolioData.name}</AnimatedGradientText>
    </motion.h1>
    <motion.p 
      className="text-lg md:text-xl mb-8 text-slate-600 dark:text-slate-400"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      A {portfolioData.title} Crafting Intelligent Solutions
    </motion.p>
    <motion.p 
      className="max-w-3xl mx-auto mb-8 text-lg md:text-xl text-slate-600 dark:text-slate-400"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {portfolioData.elevatorPitch}
    </motion.p>
    <motion.a 
      href="#projects" 
      className="bg-teal-500 text-white font-semibold py-3 px-8 rounded-lg shadow-lg text-base"
      whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px -5px rgba(20, 184, 166, 0.4)" }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      View My Work
    </motion.a>
  </section>
);

const AboutSection = () => (
  <Section id="about">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 dark:text-slate-100">About Me</h2>
    <div className="grid md:grid-cols-3 gap-10 items-center">
      <motion.div 
        className="md:col-span-1"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <img 
          src="public/yash_hot.jpeg" 
          alt="A professional headshot" 
          className="rounded-lg shadow-xl mx-auto"
        />
      </motion.div>
      <div className="md:col-span-2 space-y-4 text-slate-600 dark:text-slate-400 text-lg md:text-xl">
        <p>{portfolioData.about.bio1}</p>
        <p>{portfolioData.about.bio2}</p>
        <a href={portfolioData.about.resumeUrl} 
           className="inline-block text-teal-600 dark:text-teal-400 font-semibold border-b-2 border-transparent hover:border-teal-500 dark:hover:border-teal-400 transition-all"
           target="_blank" rel="noopener noreferrer" download>
          View My Resume &rarr;
        </a>
      </div>
    </div>
  </Section>
);

const ExperienceSection = () => (
  <Section id="experience">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-slate-100">Work Experience</h2>
    <div className="max-w-3xl mx-auto space-y-12 relative border-l-2 border-slate-200 dark:border-slate-800 pl-10">
      {portfolioData.experiences.map((exp, index) => (
        <motion.div 
          key={index} 
          className="relative"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
        >
          <div className="absolute -left-[49px] top-1 h-4 w-4 rounded-full bg-teal-500 flex items-center justify-center">
            <Star className="w-2.5 h-2.5 text-white"/>
          </div>
          <p className="font-semibold text-teal-600 dark:text-teal-400 text-lg">{exp.date}</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-slate-800 dark:text-slate-100">{exp.title}, {exp.company}</h3>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg md:text-xl">{exp.description}</p>
        </motion.div>
      ))}
    </div>
  </Section>
);

const EducationSection = () => (
  <Section id="education">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-slate-100">Education</h2>
    <div className="max-w-3xl mx-auto space-y-12 relative border-l-2 border-slate-200 dark:border-slate-800 pl-10">
      {portfolioData.education.map((edu, index) => (
        <motion.div 
          key={index} 
          className="relative"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
        >
          <div className="absolute -left-[49px] top-1 h-4 w-4 rounded-full bg-teal-500 flex items-center justify-center">
             <GraduationCap className="w-2.5 h-2.5 text-white"/>
          </div>
          <p className="font-semibold text-teal-600 dark:text-teal-400 text-lg">{edu.date}</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-slate-800 dark:text-slate-100">{edu.degree}, {edu.university}</h3>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg md:text-xl">{edu.description}</p>
        </motion.div>
      ))}
    </div>
  </Section>
);

const CertificationsSection = () => (
  <Section id="certifications">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-slate-100">Certifications</h2>
    <div className="max-w-3xl mx-auto space-y-12 relative border-l-2 border-slate-200 dark:border-slate-800 pl-10">
      {portfolioData.certifications.map((cert, index) => (
        <motion.div 
          key={index} 
          className="relative"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
        >
          <div className="absolute -left-[49px] top-1 h-4 w-4 rounded-full bg-teal-500 flex items-center justify-center">
             <Award className="w-2.5 h-2.5 text-white"/>
          </div>
          <p className="font-semibold text-teal-600 dark:text-teal-400 text-lg">{cert.date}</p>
          <h3 className="text-xl md:text-2xl font-bold mt-1 text-slate-800 dark:text-slate-100">{cert.name}</h3>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg md:text-xl">
            Issued by {cert.issuer}. 
            <a href={cert.credentialUrl} className="text-teal-600 dark:text-teal-400 hover:underline ml-2" target="_blank" rel="noopener noreferrer">
              View Credential
            </a>
          </p>
        </motion.div>
      ))}
    </div>
  </Section>
);

const SkillsSection = () => (
  <Section id="skills">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-slate-100">Technical Skills</h2>
    <div className="max-w-5xl mx-auto space-y-12">
      {Object.entries(portfolioData.skills).map(([category, skills]) => (
        <div key={category}>
          <h3 className="text-xl font-semibold text-center mb-8 text-slate-700 dark:text-slate-300">{category}</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                className="py-3 px-6 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <p className="font-semibold text-slate-800 dark:text-slate-200 text-lg md:text-xl">{skill.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const ProjectCard = ({ project, index }) => (
  <motion.article 
    className="bg-white dark:bg-slate-900 rounded-lg overflow-hidden flex flex-col shadow-lg"
    whileHover={{ 
      y: -8, 
      scale: 1.03
    }}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.5, delay: index * 0.15 }}
  >
    <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover"/>
    <div className="p-6 flex-grow flex flex-col">
      <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-slate-100">{project.title}</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow text-lg md:text-xl">{project.description}</p>
       <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300 px-3 py-1 rounded-full">{tag}</span>
          ))}
        </div>
      <div className="mt-auto flex items-center gap-6">
        {project.demoUrl && project.demoUrl !== "#" && (
            <a href={project.demoUrl} className="bg-teal-500 text-white font-semibold py-2 px-5 rounded-lg text-base" target="_blank" rel="noopener noreferrer">
                Live Demo
            </a>
        )}
        <a href={project.githubUrl} className="text-teal-600 dark:text-teal-400 font-semibold hover:underline text-lg" target="_blank" rel="noopener noreferrer">
          View on GitHub &rarr;
        </a>
      </div>
    </div>
  </motion.article>
);

const ProjectsSection = () => (
  <Section id="projects">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 dark:text-slate-100">Projects</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {portfolioData.projects.map((project, index) => (
        <ProjectCard key={index} project={project} index={index} />
      ))}
    </div>
  </Section>
);

const WritingsSection = () => (
  <Section id="writings">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-900 dark:text-slate-100">Writings & Articles</h2>
    <div className="max-w-3xl mx-auto space-y-8">
      {portfolioData.writings.map((writing, index) => (
        <motion.a 
          href={writing.link} 
          key={index} 
          className="block p-6 bg-white dark:bg-slate-900 rounded-lg shadow-md border border-slate-200 dark:border-slate-800 hover:shadow-xl transition-shadow"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          whileHover={{ y: -5 }}
        >
          <h3 className="text-xl font-bold text-teal-600 dark:text-teal-400">{writing.title}</h3>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg md:text-xl">{writing.description}</p>
        </motion.a>
      ))}
    </div>
  </Section>
);

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [formStatus, setFormStatus] = useState({ submitting: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, success: false, error: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Something went wrong.');
      }
      
      setFormStatus({ submitting: false, success: true, error: '' });
      setFormData({ name: '', email: '', company: '', message: '' });
    } catch (error) {
      setFormStatus({ submitting: false, success: false, error: error.message });
    }
  };


  return(
    <Section id="contact">
      <div className="flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-slate-100">Get In Touch</h2>
        <p className="max-w-2xl text-slate-600 dark:text-slate-400 mb-8 text-lg md:text-xl">{portfolioData.contact.invitation}</p>
        
        <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">Name</label>
              <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition" />
            </div>
            <div>
              <label htmlFor="email" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">Email</label>
              <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition" />
            </div>
          </div>
          <div>
            <label htmlFor="company" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">Company (Optional)</label>
            <input type="text" name="company" id="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition" />
          </div>
          <div>
            <label htmlFor="message" className="block text-base font-semibold text-slate-700 dark:text-slate-300 mb-2">Message</label>
            <textarea name="message" id="message" required rows="5" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition"></textarea>
          </div>
          <div className="text-center">
            <motion.button 
              type="submit"
              disabled={formStatus.submitting}
              className="bg-teal-500 text-white font-semibold py-3 px-8 rounded-lg shadow-lg text-base disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: formStatus.submitting ? 1 : 1.05, y: formStatus.submitting ? 0 : -5, boxShadow: formStatus.submitting ? 'none' : "0 10px 20px -5px rgba(20, 184, 166, 0.4)" }}
              whileTap={{ scale: formStatus.submitting ? 1 : 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {formStatus.submitting ? 'Sending...' : 'Send Message'}
            </motion.button>
          </div>
        </form>
        
        {formStatus.success && <p className="mt-4 text-base text-green-500">Message sent successfully!</p>}
        {formStatus.error && <p className="mt-4 text-base text-red-500">Error: {formStatus.error}</p>}
      </div>
    </Section>
  );
};

const Footer = () => (
  <footer className="border-t border-slate-200 dark:border-slate-800">
    <div className="container mx-auto px-6 py-8 text-center text-slate-600 dark:text-slate-400">
      <div className="flex justify-center space-x-6 mb-4">
        <a href={portfolioData.socials.linkedin} aria-label="LinkedIn" className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors" target="_blank" rel="noopener noreferrer"><Linkedin /></a>
        <a href={portfolioData.socials.github} aria-label="GitHub" className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors" target="_blank" rel="noopener noreferrer"><Github /></a>
        <a href={portfolioData.socials.twitter} aria-label="Twitter" className="hover:text-teal-500 dark:hover:text-teal-400 transition-colors" target="_blank" rel="noopener noreferrer"><Twitter /></a>
      </div>
      <p className="text-base">&copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
    </div>
  </footer>
);

// --- Main App Component ---
export default function App() {
  const [theme, setTheme] = useState('dark'); // Default theme set to dark

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    // If there's a saved theme in localStorage, use it. Otherwise, the default is dark.
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);
  
  const tailwindConfigStyle = `
    @keyframes gradient {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .animate-gradient {
      background-size: 200% 200%;
      animation: gradient 6s ease infinite;
    }
    html {
      scroll-behavior: smooth;
    }
    body {
      font-family: 'Sora', sans-serif;
    }
  `;

  return (
    <>
      <HeadManager name={portfolioData.name} title={portfolioData.title} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap" rel="stylesheet" />
      <style>{tailwindConfigStyle}</style>
      <div className="bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-300 antialiased transition-colors duration-300">
        <Header theme={theme} setTheme={setTheme} />
        <motion.main 
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-6"
        >
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <EducationSection />
          <CertificationsSection />
          <SkillsSection />
          <ProjectsSection />
          <WritingsSection />
          <ContactSection />
        </motion.main>
        <Footer />
      </div>
    </>
  );
}

