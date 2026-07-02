import { useEffect, useRef, useState } from "react";
import { authorInfo, books } from "../data";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [currentBook, setCurrentBook] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const heroRef = useRef(null);
  const carouselBooks = books.slice(0, 3);

  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Parallax effect
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Synced Carousel + Typewriter (FASTER)
  useEffect(() => {
    const bookTitles = carouselBooks.map((b) => b.title);

    const cycleTimeout = setTimeout(() => {
      setIsDeleting(true);

      const deleteTime = displayText.length * 25 + 400; // Was: 40 + 500
      setTimeout(() => {
        setCurrentBook((prev) => (prev + 1) % carouselBooks.length);
        setDisplayText("");
        setIsDeleting(false);
        setIsPaused(false);
      }, deleteTime);
    }, 3000); // Was: 4000 — show each book for 3 seconds

    return () => clearTimeout(cycleTimeout);
  }, [currentBook, carouselBooks]);

  // Typewriter effect (FASTER)
  useEffect(() => {
    const bookTitles = carouselBooks.map((b) => b.title);
    const currentTitle = bookTitles[currentBook];

    if (isPaused) return;

    let timeout;

    if (!isDeleting && displayText.length < currentTitle.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentTitle.slice(0, displayText.length + 1));
      }, 50); // Was: 80 — type faster
    } else if (!isDeleting && displayText.length === currentTitle.length) {
      setIsPaused(true);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(displayText.slice(0, -1));
      }, 20); // Was: 30 — delete faster
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, isPaused, currentBook, carouselBooks]);

  // Generate floating particles
  const particles = [...Array(25)].map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1.5 + Math.random() * 3.5,
    delay: Math.random() * 12,
    duration: 8 + Math.random() * 14,
    type: Math.random() > 0.5 ? "up" : "down",
  }));

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0 parallax-bg"
        style={{
          backgroundImage: "url('/images/bg.png')",
          backgroundSize: "cover",
          backgroundPosition: `center ${scrollY * 0.3}px`,
          backgroundRepeat: "no-repeat",
          opacity: 0.15,
        }}
      ></div>

      {/* Divine light breaking through darkness */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#E84057]/10 via-[#C41E3A]/5 to-transparent animate-light-break pointer-events-none z-[2]"></div>
      <div className="absolute bottom-0 left-0 w-full h-60 bg-gradient-to-t from-[#C41E3A]/5 via-[#C41E3A]/2 to-transparent pointer-events-none z-[2]"></div>

      {/* White glow pulses */}
      <div className="absolute top-1/3 right-[15%] w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl animate-pulse pointer-events-none z-[2]"></div>
      <div
        className="absolute bottom-1/4 left-[10%] w-[300px] h-[300px] bg-white/3 rounded-full blur-3xl animate-pulse pointer-events-none z-[2]"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 right-[30%] w-[200px] h-[200px] bg-white/4 rounded-full blur-2xl animate-pulse pointer-events-none z-[2]"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/4 left-[40%] w-[250px] h-[250px] bg-white/4 rounded-full blur-2xl animate-pulse pointer-events-none z-[2]"
        style={{ animationDelay: "0.5s" }}
      ></div>

      {/* Floating Particles */}
      {particles.map((p) => (
        <div
          key={`particle-${p.id}`}
          className="absolute rounded-full pointer-events-none z-[3]"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            backgroundColor: p.type === "up" ? "#E84057" : "#FFFFFF",
            opacity: 0,
            animation: `${p.type === "up" ? "floatUpParticle" : "floatDownParticle"} ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
            boxShadow:
              p.type === "up"
                ? "0 0 6px rgba(232,64,87,0.5), 0 0 12px rgba(196,30,58,0.3)"
                : "0 0 4px rgba(255,255,255,0.6), 0 0 8px rgba(255,255,255,0.2)",
          }}
        ></div>
      ))}

      {/* ===== SHOOTING STARS ===== */}
      {/* Shooting Star 1 */}
      <div
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "10%",
          right: "20%",
          animation: "shootingStar 4s ease-in-out infinite",
        }}
      >
        <div className="w-20 h-[1.5px] bg-gradient-to-l from-white via-white/60 to-transparent rounded-full rotate-[-25deg]"></div>
      </div>

      {/* Shooting Star 2 */}
      <div
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "20%",
          left: "15%",
          animation: "shootingStar 5s ease-in-out infinite",
          animationDelay: "1s",
        }}
      >
        <div className="w-16 h-[1px] bg-gradient-to-r from-white via-white/50 to-transparent rounded-full rotate-[20deg]"></div>
      </div>

      {/* Shooting Star 3 */}
      <div
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "55%",
          right: "10%",
          animation: "shootingStar 4.5s ease-in-out infinite",
          animationDelay: "2s",
        }}
      >
        <div className="w-24 h-[1.5px] bg-gradient-to-l from-white via-white/50 to-transparent rounded-full rotate-[-30deg]"></div>
      </div>

      {/* Shooting Star 4 */}
      <div
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "35%",
          left: "30%",
          animation: "shootingStar 3.5s ease-in-out infinite",
          animationDelay: "0.5s",
        }}
      >
        <div className="w-14 h-[1px] bg-gradient-to-r from-white via-white/40 to-transparent rounded-full rotate-[15deg]"></div>
      </div>

      {/* Shooting Star 5 */}
      <div
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "70%",
          left: "50%",
          animation: "shootingStar 5.5s ease-in-out infinite",
          animationDelay: "3s",
        }}
      >
        <div className="w-18 h-[1px] bg-gradient-to-r from-white via-white/40 to-transparent rounded-full rotate-[25deg]"></div>
      </div>

      {/* Shooting Star 6 */}
      <div
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "5%",
          right: "35%",
          animation: "shootingStar 4s ease-in-out infinite",
          animationDelay: "1.5s",
        }}
      >
        <div className="w-22 h-[1.5px] bg-gradient-to-l from-white via-white/50 to-transparent rounded-full rotate-[-20deg]"></div>
      </div>

      {/* All Light Rays (keeping all existing) */}
      <div className="absolute top-0 left-1/4 w-[2px] h-[400px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#C41E3A]/20 to-transparent rotate-12 animate-light-break pointer-events-none z-[2]"></div>
      <div
        className="absolute top-0 left-[12%] w-[2.5px] h-[450px] bg-gradient-to-b from-[#FFFFFF]/35 via-[#E84057]/25 to-transparent rotate-[14deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.6s" }}
      ></div>
      <div
        className="absolute top-0 left-[18%] w-[1.5px] h-[380px] bg-gradient-to-b from-white/25 via-[#C41E3A]/18 to-transparent rotate-[10deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.8s" }}
      ></div>
      <div
        className="absolute top-10 left-[15%] w-[1px] h-[350px] bg-gradient-to-b from-[#FFFFFF]/25 via-[#E84057]/15 to-transparent rotate-[18deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.5s" }}
      ></div>
      <div
        className="absolute top-5 left-[20%] w-[1.5px] h-[380px] bg-gradient-to-b from-white/15 via-[#C41E3A]/10 to-transparent rotate-[8deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.2s" }}
      ></div>
      <div
        className="absolute top-0 left-[30%] w-[1px] h-[300px] bg-gradient-to-b from-[#FFFFFF]/20 via-[#E84057]/10 to-transparent rotate-[22deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-15 left-[10%] w-[1px] h-[280px] bg-gradient-to-b from-white/10 via-[#C41E3A]/8 to-transparent rotate-[5deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.3s" }}
      ></div>
      <div
        className="absolute top-8 left-[22%] w-[0.5px] h-[320px] bg-gradient-to-b from-white/18 via-[#E84057]/12 to-transparent rotate-[16deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.7s" }}
      ></div>
      <div
        className="absolute top-3 left-[8%] w-[1px] h-[400px] bg-gradient-to-b from-[#FFFFFF]/22 via-[#C41E3A]/14 to-transparent rotate-[3deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.5s" }}
      ></div>
      <div
        className="absolute top-20 left-[28%] w-[0.5px] h-[260px] bg-gradient-to-b from-white/12 via-[#E84057]/6 to-transparent rotate-[20deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "3.1s" }}
      ></div>

      <div
        className="absolute top-0 right-1/4 w-[2px] h-[350px] bg-gradient-to-b from-[#FFFFFF]/25 via-[#E84057]/15 to-transparent -rotate-12 animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.5s" }}
      ></div>
      <div
        className="absolute top-0 right-[14%] w-[2.5px] h-[420px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#C41E3A]/22 to-transparent -rotate-[15deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.4s" }}
      ></div>
      <div
        className="absolute top-0 right-[20%] w-[1.5px] h-[370px] bg-gradient-to-b from-white/22 via-[#E84057]/16 to-transparent -rotate-[9deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.4s" }}
      ></div>
      <div
        className="absolute top-8 right-[18%] w-[1px] h-[320px] bg-gradient-to-b from-[#FFFFFF]/20 via-[#C41E3A]/12 to-transparent -rotate-[16deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.7s" }}
      ></div>
      <div
        className="absolute top-3 right-[22%] w-[1.5px] h-[400px] bg-gradient-to-b from-white/15 via-[#E84057]/10 to-transparent -rotate-[7deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.8s" }}
      ></div>
      <div
        className="absolute top-0 right-[30%] w-[1px] h-[280px] bg-gradient-to-b from-[#FFFFFF]/18 via-[#C41E3A]/8 to-transparent -rotate-[20deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.2s" }}
      ></div>
      <div
        className="absolute top-12 right-[12%] w-[1px] h-[260px] bg-gradient-to-b from-white/12 via-[#E84057]/8 to-transparent -rotate-[3deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.9s" }}
      ></div>
      <div
        className="absolute top-6 right-[26%] w-[0.5px] h-[340px] bg-gradient-to-b from-white/16 via-[#C41E3A]/10 to-transparent -rotate-[18deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.8s" }}
      ></div>
      <div
        className="absolute top-18 right-[8%] w-[1px] h-[300px] bg-gradient-to-b from-[#FFFFFF]/20 via-[#E84057]/12 to-transparent -rotate-[2deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.3s" }}
      ></div>
      <div
        className="absolute top-25 right-[28%] w-[0.5px] h-[250px] bg-gradient-to-b from-white/10 via-[#C41E3A]/5 to-transparent -rotate-[22deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "3.3s" }}
      ></div>

      {/* Center Light Rays */}
      <div
        className="absolute top-20 left-1/3 w-[1px] h-[250px] bg-gradient-to-b from-white/20 to-transparent rotate-6 animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.8s" }}
      ></div>
      <div
        className="absolute top-0 left-[40%] w-[1px] h-[350px] bg-gradient-to-b from-[#FFFFFF]/15 via-[#C41E3A]/8 to-transparent rotate-[2deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.4s" }}
      ></div>
      <div
        className="absolute top-25 right-[35%] w-[1px] h-[300px] bg-gradient-to-b from-white/10 via-[#E84057]/8 to-transparent -rotate-[5deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.5s" }}
      ></div>
      <div
        className="absolute top-5 left-1/2 w-[1px] h-[280px] bg-gradient-to-b from-[#FFFFFF]/12 to-transparent rotate-[1deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.4s" }}
      ></div>
      <div
        className="absolute top-10 left-[35%] w-[0.5px] h-[320px] bg-gradient-to-b from-white/14 via-[#C41E3A]/6 to-transparent rotate-[4deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.9s" }}
      ></div>
      <div
        className="absolute top-15 right-[38%] w-[1.5px] h-[280px] bg-gradient-to-b from-[#FFFFFF]/18 via-[#E84057]/10 to-transparent -rotate-[3deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "3s" }}
      ></div>
      <div
        className="absolute top-0 left-[44%] w-[0.5px] h-[380px] bg-gradient-to-b from-white/10 via-[#C41E3A]/4 to-transparent rotate-[0.5deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.1s" }}
      ></div>
      <div
        className="absolute top-30 right-[42%] w-[1px] h-[240px] bg-gradient-to-b from-[#FFFFFF]/12 to-transparent -rotate-[1deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.2s" }}
      ></div>

      {/* Bottom Light Rays */}
      <div
        className="absolute bottom-0 left-[25%] w-[1px] h-[200px] bg-gradient-to-t from-[#C41E3A]/15 via-[#E84057]/8 to-transparent rotate-[-15deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.1s" }}
      ></div>
      <div
        className="absolute bottom-0 right-[30%] w-[1px] h-[180px] bg-gradient-to-t from-white/10 via-[#C41E3A]/5 to-transparent rotate-[10deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.1s" }}
      ></div>
      <div
        className="absolute bottom-10 left-[45%] w-[1px] h-[220px] bg-gradient-to-t from-[#E84057]/10 to-transparent rotate-[-8deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.6s" }}
      ></div>
      <div
        className="absolute bottom-5 left-[35%] w-[0.5px] h-[160px] bg-gradient-to-t from-[#C41E3A]/12 via-[#E84057]/6 to-transparent rotate-[-12deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.9s" }}
      ></div>
      <div
        className="absolute bottom-0 right-[20%] w-[1.5px] h-[200px] bg-gradient-to-t from-white/8 via-[#C41E3A]/4 to-transparent rotate-[7deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.7s" }}
      ></div>
      <div
        className="absolute bottom-15 left-[15%] w-[1px] h-[170px] bg-gradient-to-t from-[#E84057]/8 to-transparent rotate-[-5deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "3.5s" }}
      ></div>

      {/* Diagonal Cross Rays */}
      <div
        className="absolute top-1/3 left-0 w-[1px] h-[300px] bg-gradient-to-r from-transparent via-white/8 via-[#C41E3A]/10 to-transparent rotate-[35deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.6s" }}
      ></div>
      <div
        className="absolute top-1/3 right-0 w-[1px] h-[300px] bg-gradient-to-l from-transparent via-white/8 via-[#E84057]/10 to-transparent rotate-[-35deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "2.3s" }}
      ></div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none z-[2]"
        style={{
          backgroundImage:
            "linear-gradient(#C41E3A 1px, transparent 1px), linear-gradient(90deg, #C41E3A 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="max-w-3xl flex-1">
            <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#C41E3A]/5 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-10 text-xs font-inter font-bold tracking-[0.25em] uppercase animate-fade-up rounded-full">
              <span className="w-2 h-2 bg-gradient-to-r from-[#C41E3A] to-[#E84057] rounded-full animate-pulse"></span>
              Author • Veteran • Advocate
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-7xl font-cinzel mb-6 leading-[1.1] animate-fade-up tracking-wider font-bold">
              <span className="text-[#C41E3A]">{authorInfo.firstName}</span>{" "}
              <span className="text-[#FFFFFF]">
                {authorInfo.lastName || authorInfo.name}
              </span>
            </h1>

            {/* Typewriter - Synced with Carousel */}
            <div className="mb-8 animate-fade-up-delayed">
              <p className="text-[#CBD5E1]/500 font-inter text-xs tracking-[0.2em] uppercase mb-2">
                Creator of
              </p>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-cinzel text-[#E84057] tracking-wider font-semibold min-h-[40px]">
                {displayText}
                <span className="inline-block w-[2px] h-6 md:h-8 bg-[#E84057] ml-1 animate-pulse align-middle"></span>
              </h2>
              {/* Subtitle */}
              {carouselBooks[currentBook]?.subtitle && (
                <p className="text-sm md:text-base text-[#ec919e] font-inter italic mt-1 min-h-[20px]">
                  {carouselBooks[currentBook].subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 mb-10 animate-fade-up-delayed">
              <div className="w-16 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057]"></div>
              <div className="w-2 h-2 bg-[#C41E3A] rounded-full"></div>
            </div>

            <p className="text-xl md:text-2xl text-[#CBD5E1] mb-10 font-playfair italic animate-fade-up-delayed max-w-xl leading-relaxed">
              "Stories of struggle, faith, healing, and transformation."
            </p>

            <div className="flex flex-wrap gap-3 mb-10 animate-fade-up-delayed-2">
              {authorInfo.roles.map((role, i) => (
                <span
                  key={i}
                  className="px-5 py-2.5 bg-[#243B53]/40 backdrop-blur-sm text-[#CBD5E1] text-sm font-inter font-semibold border border-[#C41E3A]/10 hover:border-[#C41E3A]/30 hover:text-[#FFFFFF] hover-lift transition-all rounded-lg"
                >
                  {role}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delayed-2">
              <a
                href="#about"
                onClick={(e) => handleScroll(e, "#about")}
                className="px-8 py-4 bg-gradient-to-r from-[#C41E3A] to-[#E84057] text-white font-inter font-bold hover:from-[#E84057] hover:to-[#C41E3A] transition-all duration-300 text-center hover-lift tracking-wider uppercase text-sm rounded-lg shadow-lg shadow-[#C41E3A]/20"
              >
                About the Author
              </a>
              <a
                href="#books"
                onClick={(e) => handleScroll(e, "#books")}
                className="px-8 py-4 border-2 border-[#C41E3A]/30 text-[#C41E3A] font-inter font-bold hover:border-[#C41E3A] hover:bg-[#C41E3A]/5 transition-all duration-300 text-center hover-lift tracking-wider uppercase text-sm rounded-lg"
              >
                Explore the Books
              </a>
            </div>
          </div>

          {/* Right - Book Carousel (Synced) */}
          <div className="flex-shrink-0 animate-fade-up-delayed">
            <div className="relative">
              <div className="absolute -inset-6 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -inset-4 rounded-full border-2 border-[#C41E3A]/20 transition-all duration-500"></div>

              <div className="relative w-72 h-96 md:w-80 md:h-[420px] lg:w-96 lg:h-[500px] overflow-hidden rounded-2xl shadow-2xl">
                {carouselBooks.map((book, index) => (
                  <div
                    key={book.id}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      index === currentBook
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95"
                    }`}
                  >
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-full h-full object-contain bg-[#07182E]/80 p-4"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.classList.add(
                          "flex",
                          "items-center",
                          "justify-center",
                          "bg-gradient-to-br",
                          "from-[#243B53]",
                          "to-[#07182E]",
                        );
                        e.target.parentElement.innerHTML = `
                          <div class="text-center p-6">
                            <span class="text-4xl font-cinzel red-gradient-text font-bold">JC</span>
                            <div class="w-10 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057] mx-auto mt-3"></div>
                            <p class="text-[#CBD5E1]/70 text-xs font-inter mt-2 line-clamp-1">${book.title}</p>
                          </div>
                        `;
                      }}
                    />
                  </div>
                ))}

                {/* <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#07182E] via-[#07182E]/80 to-transparent p-6">
                  <p className="text-white font-cinzel text-sm font-bold text-center tracking-wider">
                    {carouselBooks[currentBook]?.title}
                  </p>
                  <p className="text-[#C41E3A]/70 text-[10px] font-inter font-bold tracking-wider uppercase text-center mt-1">
                    {carouselBooks[currentBook]?.statusText || "Available"}
                  </p>
                </div> */}

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {carouselBooks.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentBook(index);
                        setDisplayText("");
                        setIsDeleting(false);
                        setIsPaused(false);
                      }}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentBook
                          ? "bg-[#C41E3A] w-6"
                          : "bg-white/30 hover:bg-white/50"
                      }`}
                      aria-label={`Go to book ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
