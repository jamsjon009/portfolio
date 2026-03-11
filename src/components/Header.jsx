import { useState, useEffect } from "react";
function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [activeTab, setActiveTab] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
        setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const GlassCard = ({ children, className = "" }) => (
        <div className={`backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[2.5rem] shadow-2xl ${className}`}>
        {children}
        </div>
    );
    const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };
  return (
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
  )
}

export default Header