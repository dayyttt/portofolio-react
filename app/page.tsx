"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Sparkles, Sun, Moon, Cpu, Code2, Database, Cloud, Layers, Boxes, Container, Rocket, ShieldCheck, MousePointerClick, Terminal, GraduationCap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows, Html } from "@react-three/drei";

// ======================================================
// SUPER-PORTFOLIO — Hidayat Syahidin Ambo
// One-file React app with TailwindCSS + shadcn/ui + Framer Motion
// Eye-catching gradients, glassmorphism, particles, parallax & dark mode
// ======================================================

const BRAND = {
  primary: "from-sky-500 via-fuchsia-500 to-cyan-400",
  soft: "from-sky-100/60 via-fuchsia-100/60 to-cyan-100/60",
};

const skills = {
  languages: ["JavaScript (ES6+)", "PHP", "Golang", "Node.js", "Java", "SQL", "HTML5", "CSS3", "Bash"],
  frameworks: ["Laravel", "Spring Boot", "Express.js", "NestJS", "Vue.js", "React", "CodeIgniter", "jQuery"],
  databases: ["MySQL", "MariaDB", "PostgreSQL"],
  devops: ["GitLab CI/CD", "Docker", "Kubernetes", "Terraform", "Ansible", "AWS", "GCP", "Azure", "Linux"],
  monitoring: ["Prometheus", "Grafana", "ELK Stack"],
};

const experiences = [
  {
    role: "Lead Software & DevOps Engineer",
    company: "PT. TechThinkHub Indonesia",
    period: "Jan 2024 – Present",
    icon: <Rocket className="h-5 w-5 text-sky-500" />,
    responsibilities: {
      "Software Engineering": [
        "Lead the design and development of scalable and high-performance software solutions",
        "Conduct code reviews, testing, and debugging to ensure system reliability",
        "Collaborate with cross-functional teams to align development with business goals",
        "Optimize application performance and database efficiency",
        "Mentor junior developers and provide technical guidance"
      ],
      "DevOps Engineering": [
        "Implement and manage CI/CD pipelines for automated deployment",
        "Oversee infrastructure management using cloud services (AWS, GCP, Azure)",
        "Monitor system performance and logs using Prometheus, Grafana, and ELK Stack",
        "Ensure security best practices in system deployment and management",
        "Automate infrastructure provisioning and configuration using Terraform, Ansible"
      ]
    }
  },
  {
    role: "Senior Software Engineer",
    company: "PT. ADIS Dimension Footwear",
    period: "May 2023 – Nov 2023 · 7 months",
    icon: <Code2 className="h-5 w-5 text-fuchsia-500" />,
    responsibilities: {
      "Key Responsibilities": [
        "Analysis and Design: Conducted system analysis and designed scalable solutions",
        "Development: Developed and maintained high-quality software applications",
        "Testing and Debugging: Performed unit testing and code reviews",
        "Team Collaboration: Worked with cross-functional teams",
        "Performance Optimization: Improved system performance and database queries",
        "Mentorship: Guided junior developers with best practices",
        "Maintenance: Ensured continuous system improvements and bug fixes"
      ]
    }
  },
  {
    role: "Fullstack Web Developer",
    company: "PT. Averin Informasi Teknologi",
    period: "Sep 2022 – Present",
    icon: <Layers className="h-5 w-5 text-cyan-500" />,
    responsibilities: {
      "Key Responsibilities": [
        "Created mockups based on UI design to ensure seamless user experience",
        "Integrated APIs for frontend display and developed RESTful APIs",
        "Managed and optimized databases for performance and scalability",
        "Deployed projects and ensured smooth implementation",
        "Conducted troubleshooting and debugging to enhance system performance",
        "Collaborated with frontend and backend teams to improve efficiency"
      ]
    }
  },
  {
    role: "Fullstack Web Developer",
    company: "Secretariat of the Republic of Indonesia",
    period: "Sep 2021 – Sep 2022 · 1 year 1 month",
    icon: <Database className="h-5 w-5 text-indigo-500" />,
    responsibilities: {
      "Attendance System Development": [
        "Developed a web-based attendance application using Laravel",
        "Created a timeline page for WFH and WFO tracking",
        "Implemented attendance history and certificate generation features"
      ],
      "Employee Management System": [
        "Built an Employee Management System with Laravel",
        "Developed master data management and reporting features",
        "Created interactive dashboards using ChartJS"
      ]
    }
  },
  {
    role: "Web Developer Intern",
    company: "GLC Network",
    period: "May 2020 – Nov 2020 · 7 months",
    icon: <Terminal className="h-5 w-5 text-emerald-500" />,
    responsibilities: {
      "Backend Development": [
        "Designed and developed databases for the system",
        "Implemented backend CRUD system for E-Commerce"
      ],
      "Frontend Development": [
        "Developed a secure login system",
        "Created UI mockups and implemented responsive designs",
        "Built activity log feature and integrated with GitLab"
      ]
    }
  }
];

const projects = [
  {
    title: "SIMRS (Hospital Information System)",
    desc: "Comprehensive hospital management system integrating patient records, billing, pharmacy, and laboratory management with real-time data processing.",
    tags: ["Laravel", "Vue.js", "MySQL", "Redis", "Docker"],
    icon: <Layers className="h-5 w-5" />,
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    title: "CMMS (Computerized Maintenance Management System)",
    desc: "Enterprise-grade maintenance management solution with work order tracking, asset management, and preventive maintenance scheduling.",
    tags: ["Node.js", "React", "PostgreSQL", "Docker", "Kubernetes"],
    icon: <Container className="h-5 w-5" />,
    gradient: "from-emerald-500 to-teal-400"
  },
  {
    title: "TMS (Transportation Management System)",
    desc: "End-to-end logistics platform for fleet management, route optimization, and real-time shipment tracking with IoT integration.",
    tags: ["Golang", "React", "MongoDB", "Redis", "Kafka"],
    icon: <Boxes className="h-5 w-5" />,
    gradient: "from-violet-500 to-fuchsia-400"
  },
  {
    title: "RESTful API Platform",
    desc: "Scalable API gateway with authentication, rate limiting, and microservices orchestration for enterprise applications.",
    tags: ["Node.js", "Express", "JWT", "Redis", "Kong"],
    icon: <Code2 className="h-5 w-5" />,
    gradient: "from-amber-500 to-orange-400"
  },
  {
    title: "E-Government Platform",
    desc: "Digital transformation platform for government services with document management, workflow automation, and citizen portal.",
    tags: ["Laravel", "Vue.js", "PostgreSQL", "MinIO", "Docker"],
    icon: <ShieldCheck className="h-5 w-5" />,
    gradient: "from-indigo-500 to-blue-400"
  },
  {
    title: "E-Learning System",
    desc: "Comprehensive online learning platform with course management, video conferencing, and assessment tools.",
    tags: ["Laravel", "Livewire", "MySQL", "WebRTC", "Redis"],
    icon: <GraduationCap className="h-5 w-5" />,
    gradient: "from-purple-500 to-indigo-400"
  },
  {
    title: "IoT Monitoring Dashboard",
    desc: "Real-time monitoring and analytics platform for IoT devices with alerting and reporting capabilities.",
    tags: ["Node.js", "React", "InfluxDB", "MQTT", "Grafana"],
    icon: <Cpu className="h-5 w-5" />,
    gradient: "from-cyan-500 to-sky-400"
  },
  {
    title: "Inventory Management System",
    desc: "End-to-end inventory tracking solution with barcode scanning, stock alerts, and reporting features.",
    tags: ["Laravel", "Vue.js", "MySQL", "Redis", "Docker"],
    icon: <Boxes className="h-5 w-5" />,
    gradient: "from-emerald-500 to-teal-400"
  },
  {
    title: "HR Management System",
    desc: "Comprehensive HR platform with employee management, attendance tracking, payroll, and performance evaluation.",
    tags: ["Laravel", "React", "PostgreSQL", "Redis", "Docker"],
    icon: <Users className="h-5 w-5" />,
    gradient: "from-rose-500 to-pink-400"
  },
];

// ---------- Visual helpers ----------
function Particles() {
  const [mounted, setMounted] = useState(false);
  
  // This effect will only run on the client side
  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render anything on the server or during hydration
  if (!mounted) {
    return null;
  }

  // Generate stable positions based on index
  const getPosition = (i: number, type: 'top' | 'left') => {
    const base = type === 'top' ? Math.sin(i) * 40 : Math.cos(i) * 40;
    const random = Math.sin(i * 1000) * 10; // Use deterministic "randomness" based on index
    return base + random + 50; // Center around 50%
  };

  const dots = Array.from({ length: 40 });
  
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {dots.map((_, i) => (
        <span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-sky-400/50 dark:bg-sky-300/40"
          style={{
            top: `${getPosition(i, 'top')}%`,
            left: `${getPosition(i, 'left')}%`,
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </div>
  );
}

function GradientBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full blur-3xl opacity-30 bg-gradient-to-br ${BRAND.primary}`} />
      <div className={`absolute -left-32 top-20 h-[520px] w-[520px] rounded-full blur-3xl opacity-25 bg-gradient-to-tr ${BRAND.primary}`} />
      <div className={`absolute bottom-[-10%] left-[20%] h-[500px] w-[500px] rounded-full blur-3xl opacity-30 bg-gradient-to-tl ${BRAND.primary}`} />
    </div>
  );
}

// Magnetic button effect
function useMagnet() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const onMouseMove = (e: any) => {
    const b = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (b.left + b.width / 2)) / 6);
    y.set((e.clientY - (b.top + b.height / 2)) / 6);
  };
  const onMouseLeave = () => { x.set(0); y.set(0); };
  return { springX, springY, onMouseMove, onMouseLeave };
}

// ---- 3D & SVG Animations ----
function SpinningKnot() {
  // simple animated torus knot
  const speed = 0.005;
  const [t] = useState(() => Math.random() * Math.PI * 2);
  // @ts-ignore
  useFrame((state) => {
    const time = state.clock.getElapsedTime() + t;
    // @ts-ignore
    state.scene.rotation.y = time * speed * 6;
  });
  return (
    <Float speed={2} floatIntensity={1.5} rotationIntensity={0.6}>
      <mesh castShadow receiveShadow>
        <torusKnotGeometry args={[1.2, 0.36, 180, 24]} />
        <meshStandardMaterial color="#7c3aed" metalness={0.6} roughness={0.25} />
      </mesh>
    </Float>
  );
}

function Hero3D() {
  return (
    <div className="relative mx-auto h-72 w-72 md:h-96 md:w-96">
      {/* Remove blurry gradient background */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 dark:from-slate-800 dark:to-slate-900`} />
      <div className="relative h-full w-full overflow-hidden rounded-full p-2">
        <motion.div
          className="h-full w-full rounded-full overflow-hidden"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="relative h-full w-full">
            <div className="absolute inset-0 bg-white/30 backdrop-blur-sm rounded-full"></div>
            <img
              src="/profil.png"
              alt="Profile"
              className="h-full w-full object-cover object-center rounded-full"
              width={400}
              height={400}
              loading="eager"
              style={{ filter: 'blur(0.5px)' }}
            />
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-white/30 dark:border-slate-800/50" />
        </motion.div>
      </div>

    </div>
  );
}

function AnimatedWaves() {
  return (
    <svg className="pointer-events-none absolute inset-x-0 -bottom-20 -z-10 h-56 w-full opacity-40 dark:opacity-30" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path fill="url(#g1)" d="M0,64L48,90.7C96,117,192,171,288,181.3C384,192,480,160,576,149.3C672,139,768,149,864,154.7C960,160,1056,160,1152,165.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Nav({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const items = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) { // md breakpoint
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    setMounted(true);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent rendering on server-side to avoid hydration issues
  if (!mounted) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50">
        <div className="h-16"></div> {/* Placeholder with same height as navbar */}
      </div>
    );
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md dark:bg-slate-900/80">
      <div className="mx-auto w-full px-1">
        <div className="flex h-12 items-center justify-between">
          {/* Left side - Logo and mobile menu */}
          <div className="flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mr-2 flex h-8 w-8 items-center justify-center rounded-full p-0 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? '×' : '☰'}
            </button>
            <a 
              href="#home" 
              className="text-sm font-bold text-slate-800 dark:text-white"
            >
              Hidayat.Dev
            </a>
          </div>
          
          {/* Right side - Only dark mode */}
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={toggleDark} 
            className="h-8 w-8 min-w-8 p-0"
            aria-label={dark ? "Light mode" : "Dark mode"}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full mt-1 w-full rounded-lg border border-white/40 bg-white/90 p-2 shadow-lg backdrop-blur-md transition-all dark:border-slate-700/60 dark:bg-slate-900/95 md:hidden">
            <nav className="flex flex-col space-y-1">
              {items.map((i) => (
                <a
                  key={i.href}
                  href={i.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {i.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 60]);
  const { springX, springY, onMouseMove, onMouseLeave } = useMagnet();
  
  return (
    <section id="hero" className="relative z-10 flex min-h-0 flex-col items-center justify-center pt-16 sm:pt-20 md:min-h-[90vh] md:pt-0">
      <GradientBlobs />
      <AnimatedWaves />
      <motion.div style={{ y }} className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative inline-block"
            >
              <motion.span 
                className="absolute -left-2 -top-2 -z-10 h-full w-full rounded-lg bg-gradient-to-r from-sky-500/20 to-cyan-400/20"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              />
              <motion.h1 
                className="relative text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl md:text-5xl"
              >
                Hi, I'm Hidayat —
                <motion.span 
                  className="block bg-gradient-to-r from-sky-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent"
                  initial={{ backgroundPosition: '0% 50%' }}
                  animate={{ backgroundPosition: '100% 50%' }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    repeatType: 'reverse',
                    ease: 'linear'
                  }}
                  style={{
                    backgroundSize: '200% 100%'
                  }}
                >
                  Full‑Stack & DevOps Engineer
                </motion.span>
              </motion.h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-3 text-base text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-lg"
            >
              I build scalable web apps, automate CI/CD, and ship reliable systems in the cloud.
            </motion.p>
            
            <motion.div 
              className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <motion.div 
                style={{ x: springX, y: springY }} 
                onMouseMove={onMouseMove} 
                onMouseLeave={onMouseLeave}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto">
                  View My Work
                  <ArrowRight className="ml-1 sm:ml-2 h-4 w-4" />
                </Button>
              </motion.div>
              
              <div className="flex items-center justify-center gap-2 sm:gap-4">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://github.com/dayyttt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5 sm:h-6 sm:w-6" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href="https://id.linkedin.com/in/hidayat-syahidin-ambo-077863185"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
                </motion.a>
              </div>
            </motion.div>
          </div>
          
          <div className="relative h-64 w-full sm:h-80 md:h-96">
            <Hero3D />
          </div>
        </div>
      </motion.div>
    </section>
  );
}


function SectionTitle({ icon: Icon, title, subtitle }: { icon: any; title: string; subtitle?: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="rounded-2xl bg-sky-100 p-2 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white md:text-2xl">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle icon={Code2} title="About" subtitle="Who I am & what I do" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardContent className="pt-6 text-slate-600 dark:text-slate-300">
            I’m a full‑stack developer with a DevOps mindset. I design APIs, craft responsive UIs, and automate deployments. 
            I value clean architecture, measurable performance, and delightful user experience.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Highlights</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-2 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2"><Rocket className="h-4 w-4 text-fuchsia-500"/> 40% faster deployments</div>
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-sky-500"/> Security‑first workflows</div>
            <div className="flex items-center gap-2"><Cpu className="h-4 w-4 text-cyan-500"/> Scalable microservices</div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Skills() {
  const chips = [
    { icon: Code2, label: "Languages", items: skills.languages },
    { icon: Boxes, label: "Frameworks", items: skills.frameworks },
    { icon: Database, label: "Databases", items: skills.databases },
    { icon: Container, label: "DevOps", items: skills.devops },
    { icon: Layers, label: "Monitoring", items: skills.monitoring },
  ];
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle icon={Cpu} title="Skills" subtitle="Breadth & depth across the stack" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {chips.map((c, idx) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}>
            <Card className="transition-all hover:shadow-xl">
              <CardHeader className="flex flex-row items-center gap-2">
                <div className="rounded-xl bg-gradient-to-tr from-sky-100 to-cyan-100 p-2 text-sky-600 dark:from-sky-900/40 dark:to-cyan-900/40 dark:text-sky-300">
                  <c.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-base">{c.label}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {c.items.map((i) => (
                  <Badge key={i} variant="secondary" className="rounded-full">{i}</Badge>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle icon={Database} title="Work Experience" />
      
      <div className="relative mt-8">
        {/* Animated timeline line */}
        <div className="absolute left-4 top-0 bottom-0 hidden w-0.5 bg-gradient-to-b from-sky-300 via-fuchsia-300 to-cyan-300 md:block" />
        
        <div className="space-y-8 md:space-y-10">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative md:pl-10"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 hidden h-3 w-3 -translate-x-1.5 rounded-full bg-gradient-to-r from-sky-500 to-fuchsia-500 ring-4 ring-white transition-all duration-300 group-hover:scale-125 dark:ring-slate-900 md:block" />
              
              <motion.div 
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-slate-700"
                whileHover={{ y: -5 }}
              >
                <div 
                  className="flex cursor-pointer items-center justify-between p-6"
                  onClick={() => setActiveTab(activeTab === idx ? -1 : idx)}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 shadow-sm dark:from-slate-800/50 dark:to-slate-900/50 dark:text-slate-300">
                      {exp.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400">
                        {exp.company} · {exp.period}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: activeTab === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg
                      className="h-5 w-5 text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: activeTab === idx ? 'auto' : 0,
                    opacity: activeTab === idx ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-slate-200 p-6 pt-0 dark:border-slate-800">
                    {Object.entries(exp.responsibilities).map(([category, items]: [string, string[]]) => (
                      <div key={category} className="mb-6 last:mb-0">
                        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                          {category}
                        </h4>
                        <ul className="space-y-2">
                          {(items as string[]).map((item: string, i: number) => (
                            <motion.li 
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 * i }}
                              className="flex items-start gap-2 text-slate-600 dark:text-slate-300"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500"></span>
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 -z-10 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl"></div>
      </div>
      
      <div className="mt-16">
        <SectionTitle icon={Cpu} title="Technical Skills" />
        <div className="mt-6 flex flex-wrap gap-3">
          {[
            'Laravel', 'Golang', 'Node.js', 'React', 'Database', 
            'Spring Boot', 'Linux Server', 'CI/CD', 'Docker', 'Kubernetes',
            'Agile/Scrum', 'Performance Tuning'
          ].map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 300 }}
              viewport={{ once: true }}
              whileHover={{ y: -3, scale: 1.03 }}
              className="rounded-full bg-gradient-to-r from-sky-500/10 to-fuchsia-500/10 px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:shadow-md dark:text-slate-200"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const openProject = (project: typeof projects[0]) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
      <SectionTitle icon={Cloud} title="Projects" subtitle="Selected works & case studies" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            transition={{ 
              delay: Math.min(idx * 0.05, 0.3),
              type: 'spring',
              stiffness: 300
            }}
            className="group h-full"
          >
            <Card className="relative h-full overflow-hidden border-slate-200/70 bg-white/70 backdrop-blur transition-all duration-300 hover:shadow-xl dark:border-slate-700/60 dark:bg-slate-900/60">
              {/* Animated gradient header */}
              <div className={`h-2 w-full bg-gradient-to-r ${project.gradient} transition-all duration-500 group-hover:opacity-90`} />
              
              <CardHeader className="pb-3">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 text-slate-700 shadow-sm dark:from-slate-800/50 dark:to-slate-900/50 dark:text-slate-300">
                  {project.icon}
                </div>
                <CardTitle className="text-lg font-semibold text-slate-800 dark:text-white">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
                  {project.desc}
                </p>
                
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <Badge 
                        variant="secondary" 
                        className="rounded-full border border-slate-200 bg-white/80 text-xs font-medium text-slate-700 backdrop-blur-sm transition-all hover:bg-white hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {tag}
                      </Badge>
                    </motion.span>
                  ))}
                </div>
                
                <motion.div 
                  className="mt-4 flex items-center justify-between"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-2">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {idx % 3 === 0 ? 'In Production' : 'Active Development'}
                    </span>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => openProject(project)}
                    className="group flex items-center gap-1 text-sm font-medium text-sky-600 hover:bg-sky-50 hover:text-sky-700 dark:text-sky-400 dark:hover:bg-sky-900/30"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </motion.div>
              </CardContent>
              
              {/* Decorative elements */}
              <div className="absolute -right-10 -top-10 h-20 w-20 rounded-full bg-gradient-to-r from-sky-500/20 to-cyan-400/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute -bottom-10 -left-10 h-20 w-20 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-pink-400/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <Button 
          variant="outline" 
          asChild
          className="group mx-auto flex items-center gap-2 border-slate-300 bg-white/50 px-6 py-5 text-slate-700 backdrop-blur-sm transition-all hover:border-slate-400 hover:bg-white/80 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/80"
        >
          <a href="https://github.com/dayyttt" target="_blank" rel="noopener noreferrer">
            <Github className="h-5 w-5" />
            <span>View All Projects on GitHub</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Button>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onClick={closeProject}>
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900" onClick={e => e.stopPropagation()}>
            {/* Close Button */}
            <button 
              onClick={closeProject}
              className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
              aria-label="Close"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Modal Content */}
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className={`rounded-lg p-2 ${selectedProject.gradient.replace('from-', 'bg-gradient-to-r from-').replace('to-', ' to-')} bg-clip-text text-transparent`}>
                  {selectedProject.icon}
                </div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {selectedProject.title}
                </h2>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                {selectedProject.desc}
              </p>

              {/* Technologies Used */}
              <div>
                <h4 className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, i) => (
                    <Badge 
                      key={i} 
                      variant="secondary"
                      className="rounded-full border border-slate-200 bg-white/80 text-slate-700 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Project Highlights */}
              <div>
                <h4 className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">Project Highlights</h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                  {getProjectHighlights(selectedProject.title).map((highlight, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-2 mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500"></span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={closeProject}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// Helper function to get project highlights
function getProjectHighlights(projectTitle: string): string[] {
  const highlights: Record<string, string[]> = {
    "SIMRS (Hospital Information System)": [
      "Integrated patient records across multiple departments",
      "Automated billing and insurance claim processing",
      "Real-time pharmacy inventory management",
      "Secure and HIPAA-compliant data handling"
    ],
    "CMMS (Computerized Maintenance Management System)": [
      "Reduced equipment downtime by 40% with preventive maintenance",
      "Streamlined work order management process",
      "Asset lifecycle tracking and management",
      "Mobile-friendly interface for field technicians"
    ],
    "TMS (Transportation Management System)": [
      "Optimized route planning reducing fuel costs by 25%",
      "Real-time shipment tracking with IoT integration",
      "Automated dispatch and driver assignment",
      "Comprehensive reporting and analytics"
    ],
    "RESTful API Platform": [
      "Handled 10,000+ requests per second",
      "Implemented JWT and OAuth2 authentication",
      "Rate limiting and throttling for API consumers",
      "Comprehensive API documentation with Swagger"
    ],
    "E-Government Platform": [
      "Digitalized 50+ government services",
      "Secure document management system",
      "Automated workflow approvals",
      "Citizen portal with service tracking"
    ],
    "E-Learning System": [
      "Interactive course builder with multimedia support",
      "Live video conferencing with WebRTC",
      "Automated grading and feedback system",
      "Gamification and certification"
    ],
    "IoT Monitoring Dashboard": [
      "Real-time device monitoring and alerts",
      "Customizable dashboards with drag-and-drop",
      "Historical data analysis and reporting",
      "Multi-tenant architecture"
    ],
    "Inventory Management System": [
      "Barcode and QR code scanning",
      "Automated stock level alerts",
      "Supplier and purchase order management",
      "Multi-location inventory tracking"
    ],
    "HR Management System": [
      "Employee self-service portal",
      "Automated payroll processing",
      "Performance review and goal tracking",
      "Leave and attendance management"
    ]
  };

  return highlights[projectTitle] || [
    "Detailed project information coming soon.",
    "Check back later for more updates!"
  ];
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 md:py-24">
      <SectionTitle icon={Mail} title="Contact" subtitle="Let’s build something great" />
      <Card className="overflow-hidden border border-slate-200/50 dark:border-slate-700/50">
        <CardContent className="flex flex-col items-center justify-between gap-8 p-8 sm:flex-row sm:gap-6">
          <div className="w-full text-center sm:w-auto sm:flex-1 sm:text-left">
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">Open for full‑time, contract, and collaboration opportunities.</p>
          </div>
          <div className="flex w-full flex-wrap justify-center gap-3 sm:w-auto sm:flex-nowrap">
            <Button asChild className="w-full sm:w-auto px-6">
              <a href="mailto:hidayatsyahidin5@gmail.com" className="flex items-center justify-center">
                <Mail className="mr-2 h-4 w-4 flex-shrink-0"/>Email me
              </a>
            </Button>
            <Button variant="secondary" asChild className="w-full sm:w-auto px-6">
              <a href="https://github.com/dayyttt" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                <Github className="mr-2 h-4 w-4 flex-shrink-0"/>
                <span>GitHub</span>
              </a>
            </Button>
            <Button variant="secondary" asChild className="w-full sm:w-auto px-6">
              <a href="https://id.linkedin.com/in/hidayat-syahidin-ambo-077863185" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                <Linkedin className="mr-2 h-4 w-4 flex-shrink-0"/>
                <span>LinkedIn</span>
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
      <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">© {new Date().getFullYear()} Hidayat Syahidin Ambo — Crafted with React, Tailwind & Framer Motion.</p>
    </section>
  );
}

export default function SuperPortfolio() {
  const [dark, setDark] = useState(false);
  
  // Initialize dark mode from system preference or localStorage
  useEffect(() => {
    // Check for saved preference or use system preference
    const isDark = localStorage.getItem('darkMode') === 'true' || 
                  (!('darkMode' in localStorage) && 
                   window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    setDark(isDark);
  }, []);

  // Update dark mode class and save preference
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
    root.style.scrollBehavior = 'smooth';
    
    // Force reflow to ensure transitions work on mobile
    const body = document.body;
    body.style.display = 'none';
    body.offsetHeight; // Trigger reflow
    body.style.display = '';
  }, [dark]);

  // Toggle dark mode function with animation
  const toggleDark = () => {
    setDark(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 transition-colors duration-300 dark:from-slate-950 dark:to-slate-900 dark:text-white">
      <Nav dark={dark} toggleDark={toggleDark} />
      <main className="transition-colors duration-300">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

