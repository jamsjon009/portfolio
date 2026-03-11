import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const downloadCV = () => {
  const link = document.createElement("a");
  link.href = "/images/ARresume-backend.pdf";
  link.download = "ARresume-backend.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const slides = [
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    greeting: "Hello, I'm Alex",
    title: "Python Developer & Next.js Architect",
    description:
      "I specialize in building high-performance backends and sleek, modern frontends. With over 5 years of experience, I turn complex logic into elegant digital solutions.",
  },
  {
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    greeting: "My Philosophy",
    title: "Clean Code, Better Experience",
    description:
      "I believe that software should not only work perfectly but also feel intuitive. I bridge the gap between robust Python engineering and user-centric design.",
  },
  {
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800",
    greeting: "Let's Collaborate",
    title: "Your Vision, My Execution",
    description:
      "Whether it's a scalable FastAPI microservice or a breathtaking Next.js interface, I'm here to bring your most ambitious ideas to life.",
  },
];

function Slider() {

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen min-h-[850px] w-full overflow-hidden flex items-center justify-center pt-20"
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out px-6 ${
            index === currentSlide
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-10 scale-95 pointer-events-none"
          }`}
        >
          <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Image */}
            <div className="relative group flex justify-center lg:justify-end order-2 lg:order-1">
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
                <img
                  src={slide.image}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>

            {/* Text */}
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
                <button
                  className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all flex items-center gap-2 group"
                >
                  View Portfolio
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button
                  onClick={downloadCV}
                  className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
                >
                  Download CV
                </button>
              </div>
            </div>

          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              i === currentSlide ? "w-12 bg-white" : "w-4 bg-white/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default Slider;