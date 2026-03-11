import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, ExternalLink, Mail, User, Code, Briefcase, 
  ChevronRight, MessageSquare, Terminal, Layers, 
  Cpu, Database, Globe, Star, Send, ArrowRight,
  Linkedin, Twitter, Instagram, MapPin, Phone,
  Zap, Brain, Shield, Rocket, Loader2
} from 'lucide-react';
// To use this in production, you would install: npm install @emailjs/browser
// For this environment, we will use the CDN approach or a fetch-based mock that you can easily swap.

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error

  const slides = [
    {
      image: "/images/AshikurRahman.png",
      greeting: "Hello, I'm Ashik",
      title: "Python Developer & Next.js Architect",
      description: "I specialize in building high-performance backends and sleek, modern frontends. With over 5 years of experience, I turn complex logic into elegant digital solutions."
    },
    {
      image: "/images/jony.jpg",
      greeting: "My Philosophy",
      title: "Clean Code, Better Experience",
      description: "I believe that software should not only work perfectly but also feel intuitive. I bridge the gap between robust Python engineering and user-centric design."
    },
    {
      image: "/images/AshikurRahman.jpg",
      greeting: "Let's Collaborate",
      title: "Your Vision, My Execution",
      description: "Whether it's a scalable FastAPI microservice or a breathtaking Next.js interface, I'm here to bring your most ambitious ideas to life."
    }
  ];

  const specialties = [
    { label: "Python Expert", icon: <Terminal size={14} />, color: "from-blue-500/20" },
    { label: "Next.js Architect", icon: <Zap size={14} />, color: "from-white/10" },
    { label: "UI/UX Enthusiast", icon: <Layers size={14} />, color: "from-purple-500/20" },
    { label: "AI Integration", icon: <Brain size={14} />, color: "from-pink-500/20" },
    { label: "Cyber Security", icon: <Shield size={14} />, color: "from-red-500/20" },
    { label: "Full Stack Dev", icon: <Code size={14} />, color: "from-green-500/20" },
    { label: "Cloud Native", icon: <Rocket size={14} />, color: "from-orange-500/20" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'projects', 'skills', 'reviews', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveTab(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  const projects = [
    { 
      title: "AI Data Processor", 
      tech: "FastAPI / Redis", 
      desc: "High-concurrency data engine for processing petabytes of analytical data.",
      thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com" 
    },
    { 
      title: "Django Commerce", 
      tech: "Python / React", 
      desc: "Full-stack glassy storefront with integrated stripe payments and inventory management.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com"
    },
    { 
      title: "Neural Visualizer", 
      tech: "Streamlit / PyTorch", 
      desc: "Real-time AI weight tracking and neural network layer inspection tool.",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com"
    },
    { 
      title: "DevOps Automator", 
      tech: "Python / Kubernetes", 
      desc: "CI/CD pipeline orchestrator that reduces deployment overhead by 40%.",
      thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800",
      link: "https://github.com"
    }
  ];

  const skills = [
    { name: "Python", icon: <Terminal size={20} />, level: "95%" },
    { name: "Django", icon: <Layers size={20} />, level: "90%" },
    { name: "FastAPI", icon: <Cpu size={20} />, level: "85%" },
    { name: "PostgreSQL", icon: <Database size={20} />, level: "88%" },
    { name: "Next.js", icon: <Zap size={20} />, level: "85%" },
    { name: "React/JS", icon: <Code size={20} />, level: "82%" }
  ];

  const reviews = [
    { name: "Alex Rivers", role: "CTO, TechFlow", text: "The cleanest Python code I've ever seen integrated into a web project.", rating: 5 },
    { name: "Sarah Chen", role: "Lead Dev, Innovate", text: "Transformed our legacy backend into a modern, lightning-fast API.", rating: 5 },
    { name: "Marcus Thorne", role: "Product Manager", text: "An absolute pro who understands both logic and aesthetics.", rating: 5 },
    { name: "Elena Vogt", role: "Founder, Peak", text: "Delivered a complex AI dashboard ahead of schedule. Incredible work.", rating: 5 }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.name || !formData.message) return;
    
    setFormStatus('sending');

    // MOCK EMAIL SENDING LOGIC
    // In your actual project, you would use:
    // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams, 'YOUR_PUBLIC_KEY')
    
    try {
      // Simulating an API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Email sent to jamsjon009@gmail.com with content:", formData);
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const GlassCard = ({ children, className = "" }) => (
    <div className={`backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[2.5rem] shadow-2xl ${className}`}>
      {children}
    </div>
  );

  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/images/ARresume-backend.pdf";
    link.download = "ARresume-backend.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#020203] text-white selection:bg-purple-500/30 overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-blue-600/10 blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-purple-600/10 blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
        <div className="max-w-5xl mx-auto px-6">
          <GlassCard className="px-8 py-3 flex justify-between items-center !rounded-full border-white/20">
            <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent cursor-pointer" onClick={() => scrollTo('home')}>
              AR.DEV
            </span>
            <div className="hidden md:flex gap-8 text-[13px] font-medium tracking-wide text-gray-400">
              {['home', 'projects', 'skills', 'reviews', 'contact'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => scrollTo(tab)}
                  className={`hover:text-white transition-all uppercase tracking-widest ${activeTab === tab ? 'text-white scale-110' : ''}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              onClick={() => window.open("https://www.upwork.com/freelancers/~016d374ca1476aac77", "_blank")} className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold hover:bg-gray-200 transition">
              HIRE ME
            </button>
          </GlassCard>
        </div>
      </nav>

      {/* Personal Hero Slider */}
      <section id="home" className="relative h-screen min-h-[850px] w-full overflow-hidden flex items-center justify-center pt-20">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out px-6 ${index === currentSlide ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95 pointer-events-none'}`}
          >
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative group flex justify-center lg:justify-end order-2 lg:order-1">
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
                   <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 blur-2xl opacity-20" />
                   <GlassCard className="absolute inset-0 !rounded-[3rem] border-white/20 overflow-hidden shadow-2xl">
                     <img 
                        src={slide.image} 
                        alt="Profile" 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                     />
                   </GlassCard>
                </div>
              </div>

              <div className="text-center lg:text-left order-1 lg:order-2 space-y-6">
                <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-bold text-purple-400 uppercase tracking-[0.2em]">
                  {slide.greeting}
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                  {slide.title}
                </h1>
                <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
                  <button onClick={() => scrollTo('projects')} className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                    View Portfolio <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={downloadCV} className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                    Download CV
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-12 left-1/2 lg:left-auto lg:right-24 -translate-x-1/2 lg:translate-x-0 z-30 flex gap-3">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-12 bg-white' : 'w-4 bg-white/30'}`}
            />
          ))}
        </div>
      </section>

      {/* Specialty Marquee */}
      <div className="relative w-full overflow-hidden py-12 bg-white/[0.02] border-y border-white/5">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-6 items-center px-3">
              {specialties.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center gap-4 px-8 py-4 bg-gradient-to-br ${item.color} to-transparent border border-white/10 rounded-2xl backdrop-blur-md shadow-xl`}
                >
                  <div className="p-2 bg-white/5 rounded-lg text-white/70">
                    {item.icon}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-white/80">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-32">
        <h2 className="text-4xl font-bold mb-16 text-center">Core Expertise</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, idx) => (
            <GlassCard key={idx} className="p-8 hover:bg-white/10 transition-all group border-white/5 hover:border-white/20">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="font-semibold">{skill.name}</h3>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-1000"
                  style={{ width: skill.level }}
                />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-bold mb-4">Selected Works</h2>
            <p className="text-gray-400">A collection of projects built with precision.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <a 
              key={idx} 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group block"
            >
              <GlassCard className="p-8 h-full hover:bg-white/15 transition-all duration-700 border-white/5 hover:border-white/20">
                <div className="aspect-video bg-white/5 rounded-2xl mb-8 overflow-hidden relative border border-white/5">
                  <img 
                    src={project.thumbnail} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                    <div className="bg-white/10 backdrop-blur-xl p-5 rounded-full border border-white/20">
                      <ExternalLink size={32} className="text-white" />
                    </div>
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-purple-400 font-mono text-xs px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20">
                    {project.tech}
                  </span>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm line-clamp-2">
                  {project.desc}
                </p>
              </GlassCard>
            </a>
          ))}
        </div>
      </section>

      {/* Client Reviews Section */}
      <section id="reviews" className="py-32 overflow-hidden">
        <h2 className="text-4xl font-bold mb-16 text-center">What Clients Say</h2>
        <div className="flex gap-8 animate-scroll-x hover:[animation-play-state:paused] w-max px-6">
          {[...reviews, ...reviews].map((review, idx) => (
            <GlassCard key={idx} className="w-[350px] p-8 flex flex-col border-white/5">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" className="text-yellow-500" />)}
              </div>
              <p className="text-gray-300 italic mb-8 flex-grow">"{review.text}"</p>
              <div>
                <h4 className="font-bold">{review.name}</h4>
                <p className="text-sm text-gray-500">{review.role}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Functional Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-32">
        <GlassCard className="p-12 md:p-20 text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
           <h2 className="text-5xl font-bold mb-6">Let's build something <br /> extraordinary.</h2>
           <p className="text-gray-400 mb-12">I'm currently open for freelance work and collaborations.</p>
           
           <form onSubmit={handleSendEmail} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
             <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Your Name" 
                className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition text-white" 
             />
             <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Your Email" 
                className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-white/30 transition text-white" 
             />
             <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Tell me about your project" 
                className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 h-32 outline-none focus:border-white/30 transition text-white resize-none"
             ></textarea>
             
             <button 
                type="submit"
                disabled={formStatus === 'sending'}
                className={`mt-8 md:col-span-2 w-full font-bold py-5 rounded-[1.5rem] flex items-center justify-center gap-2 transition-all duration-300 ${
                  formStatus === 'success' ? 'bg-green-500 text-white' : 
                  formStatus === 'error' ? 'bg-red-500 text-white' : 
                  'bg-white text-black hover:bg-gray-200'
                }`}
             >
               {formStatus === 'idle' && (
                 <>Send Message <Send size={20} /></>
               )}
               {formStatus === 'sending' && (
                 <>Sending... <Loader2 size={20} className="animate-spin" /></>
               )}
               {formStatus === 'success' && (
                 <>Message Sent Successfully!</>
               )}
               {formStatus === 'error' && (
                 <>Error Sending Message</>
               )}
             </button>
           </form>
           
           {formStatus === 'success' && (
             <p className="mt-4 text-sm text-green-400 animate-pulse">
               I will get back to you at {formData.email || 'your email'} shortly!
             </p>
           )}
        </GlassCard>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <span className="text-3xl font-black tracking-tighter bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent">
                DEV.PY
              </span>
              <p className="text-gray-400 leading-relaxed text-sm max-w-xs">
                Designing and developing high-performance Python backends and modern glassy interfaces for the next generation of web apps.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition text-gray-400"><Github size={18}/></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition text-gray-400"><Linkedin size={18}/></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition text-gray-400"><Twitter size={18}/></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition text-gray-400"><Instagram size={18}/></a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Navigation</h4>
              <ul className="space-y-4 text-gray-400 text-sm font-medium">
                <li><button onClick={() => scrollTo('home')} className="hover:text-white transition">Home</button></li>
                <li><button onClick={() => scrollTo('projects')} className="hover:text-white transition">Projects</button></li>
                <li><button onClick={() => scrollTo('skills')} className="hover:text-white transition">Expertise</button></li>
                <li><button onClick={() => scrollTo('reviews')} className="hover:text-white transition">Testimonials</button></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Contact</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-center gap-3"><Mail size={16} /> jamsjon009@gmail.com</li>
                <li className="flex items-center gap-3"><MapPin size={16} /> San Francisco, CA</li>
                <li className="flex items-center gap-3"><Phone size={16} /> +1 (555) 000-0000</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Ready to Talk?</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Have a project in mind? Let’s jump on a call and discuss how I can help.
              </p>
              <button onClick={() => scrollTo('contact')} className="group flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 rounded-full text-xs font-bold hover:bg-white/10 transition-all">
                Book a Session <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
            <p>© 2024 AR.DEV PORTFOLIO. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition">PRIVACY POLICY</a>
              <a href="#" className="hover:text-white transition">TERMS OF SERVICE</a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-x {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-350px * 4 - 8px * 4)); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        .animate-scroll-x {
          animation: scroll-x 30s linear infinite;
        }
        html { scroll-behavior: smooth; }
        body { background-color: #020203; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: #020203; }
        ::-webkit-scrollbar-thumb { 
          background: #1a1a1b; 
          border-radius: 10px;
          border: 2px solid #020203;
        }
        ::-webkit-scrollbar-thumb:hover { background: #2a2a2b; }
      `}</style>
    </div>
  );
};

export default App;