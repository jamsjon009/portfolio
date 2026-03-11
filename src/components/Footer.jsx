import { Github, Mail, ArrowRight, Linkedin, Twitter, Instagram, MapPin, Phone, } from "lucide-react";
function Footer() {
  return (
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
            <p>© 2024 DEV.PY PORTFOLIO. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition">PRIVACY POLICY</a>
              <a href="#" className="hover:text-white transition">TERMS OF SERVICE</a>
            </div>
          </div>
        </div>
    </footer>
  )
}

export default Footer