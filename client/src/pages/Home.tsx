import { Navigation } from "@/components/Navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillCard } from "@/components/SkillCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { 
  Code2, 
  Palette, 
  Database, 
  Layout, 
  Terminal, 
  Rocket,
  Github,
  Linkedin,
  Twitter,
  Mail,
  MapPin
} from "lucide-react";

export default function Home() {
  const skills = [
    { icon: Layout, name: "Frontend Development", description: "Building responsive, pixel-perfect user interfaces with React, Tailwind, and Framer Motion." },
    { icon: Database, name: "Backend Architecture", description: "Designing scalable APIs and database schemas using Node.js, Express, and PostgreSQL." },
    { icon: Code2, name: "Clean Code", description: "Writing maintainable, type-safe code with TypeScript and modern development practices." },
    { icon: Palette, name: "UI/UX Design", description: "Creating intuitive and beautiful user experiences with a focus on accessibility." },
  ];

  const projects = [
    {
      title: "E-Commerce Dashboard",
      description: "A comprehensive analytics dashboard for online retailers featuring real-time data visualization, inventory management, and order processing.",
      tags: ["React", "TypeScript", "Recharts", "Supabase"],
      // Dashboard with charts stock image
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      title: "AI Content Generator",
      description: "SaaS application leveraging OpenAI's GPT-4 API to help marketers generate blog posts, social media captions, and email newsletters.",
      tags: ["Next.js", "OpenAI API", "Tailwind", "Stripe"],
      // AI/Tech abstract stock image
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      githubUrl: "#",
      demoUrl: "#"
    },
    {
      title: "Social Task Manager",
      description: "Collaborative project management tool allowing teams to assign tasks, track progress, and communicate in real-time.",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      // Collaboration/Team stock image
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
      githubUrl: "#",
      demoUrl: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[100px] opacity-30 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
              <span className="text-primary font-medium">Available for freelance work</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
              Building digital <br />
              <span className="text-gradient-primary">experiences</span> that matter.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              I'm a Full Stack Developer passionate about crafting beautiful, intuitive, and performant web applications.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
                View My Work
              </Button>
              <Button variant="outline" size="lg" className="rounded-full text-lg h-14 px-8 border-white/20 hover:bg-white/5">
                Contact Me
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6 text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors"><Github className="w-6 h-6" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-6 h-6" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-6 h-6" /></a>
              <div className="h-px w-12 bg-border"></div>
              <span className="text-sm font-medium">Follow me</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-blue-600 rounded-[2rem] rotate-6 opacity-20 blur-xl"></div>
              {/* Minimalist Desk Setup */}
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80" 
                alt="Developer Workspace" 
                className="relative w-full h-full object-cover rounded-[2rem] shadow-2xl border border-white/10"
              />
              
              {/* Floating Badge 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-8 -right-8 p-4 bg-card border border-border/50 rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="p-2 bg-green-500/20 rounded-lg">
                  <Terminal className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Experience</p>
                  <p className="font-bold">5+ Years</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 p-4 bg-card border border-border/50 rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Rocket className="w-6 h-6 text-purple-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Projects</p>
                  <p className="font-bold">50+ Completed</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-6">
          <SectionHeading title="About Me" subtitle="My Story" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold font-display mb-6">
                I create <span className="text-primary">innovative solutions</span> for complex problems.
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                Hello! I'm a passionate Full Stack Developer based in San Francisco. I enjoy creating things that live on the internet, whether that be websites, applications, or anything in between.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                My goal is to always build products that provide pixel-perfect, performant experiences. I've worked with companies ranging from startups to large corporations, helping them transform their ideas into reality.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-xl mb-1 text-primary">50+</h4>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-primary">30+</h4>
                  <p className="text-sm text-muted-foreground">Happy Clients</p>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-primary">5</h4>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1 text-primary">24/7</h4>
                  <p className="text-sm text-muted-foreground">Support</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative group">
                {/* Developer portrait stock image */}
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" 
                  alt="Portrait" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6">
          <SectionHeading title="My Expertise" subtitle="Skills" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <SkillCard key={skill.name} {...skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-6">
          <SectionHeading title="Featured Work" subtitle="Portfolio" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="rounded-full">
              View All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-transparent to-primary/5">
        <div className="container mx-auto px-6">
          <SectionHeading title="Get In Touch" subtitle="Contact" />
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-3xl font-bold font-display mb-6">Let's work together</h3>
              <p className="text-muted-foreground text-lg mb-8">
                Have a project in mind? I'm currently available for freelance work. Send me a message and let's discuss how we can create something amazing together.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-semibold text-lg">hello@developer.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold text-lg">San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} dev.io. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
