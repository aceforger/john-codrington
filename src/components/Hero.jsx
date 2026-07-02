import { useEffect, useRef, useState } from "react";
import { authorInfo, books } from "../data";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [currentBook, setCurrentBook] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoOpacity, setVideoOpacity] = useState(1);
  const heroRef = useRef(null);
  const videoRef = useRef(null);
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

  // Smooth video loop transition
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoError) return;

    const handleTimeUpdate = () => {
      // Start fade out at 4 seconds (1 second before end for 5s video)
      if (video.currentTime >= 4 && video.currentTime < 4.8) {
        const progress = (video.currentTime - 4) / 0.8;
        setVideoOpacity(1 - progress * 0.6); // Fade to 40% opacity
      }
      // Quick fade back in at the start
      if (video.currentTime < 0.3) {
        const progress = video.currentTime / 0.3;
        setVideoOpacity(0.4 + progress * 0.6); // Fade from 40% to 100%
      }
      // Full opacity during middle
      if (video.currentTime >= 0.3 && video.currentTime < 4) {
        setVideoOpacity(1);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [videoError]);

  // Synced Carousel + Typewriter (FASTER)
  useEffect(() => {
    const cycleTimeout = setTimeout(() => {
      setIsDeleting(true);
      const deleteTime = displayText.length * 15 + 300; // Was: 25 + 400
      setTimeout(() => {
        setCurrentBook((prev) => (prev + 1) % carouselBooks.length);
        setDisplayText("");
        setIsDeleting(false);
        setIsPaused(false);
      }, deleteTime);
    }, 2000); // Was: 3000 — show each book for 2 seconds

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
      }, 30); // Was: 50 — type faster
    } else if (!isDeleting && displayText.length === currentTitle.length) {
      setIsPaused(true);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(displayText.slice(0, -1));
      }, 12); // Was: 20 — delete faster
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
      {/* ===== VIDEO BACKGROUND WITH SMOOTH LOOP TRANSITION ===== */}
      {!videoError && (
        <div
          className="absolute inset-0 z-0 transition-opacity duration-300"
          style={{ opacity: videoOpacity }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setVideoError(true)}
            onLoadedData={() => {
              if (videoRef.current) {
                videoRef.current.play().catch(() => setVideoError(true));
              }
            }}
          >
            <source src="/images/bg.mp4" type="video/mp4" />
          </video>
        </div>
      )}

      {/* ===== PNG FALLBACK ===== */}
      {videoError && (
        <div
          className="absolute inset-0 z-0 parallax-bg"
          style={{
            backgroundImage: "url('/images/bg.png')",
            backgroundSize: "cover",
            backgroundPosition: `center ${scrollY * 0.3}px`,
            backgroundRepeat: "no-repeat",
          }}
        ></div>
      )}

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-[#07182E]/70 z-[1] pointer-events-none"></div>

      {/* Divine light */}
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

      {/* Shooting Stars */}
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

      {/* All Light Rays */}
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
        className="absolute top-0 right-1/4 w-[2px] h-[350px] bg-gradient-to-b from-[#FFFFFF]/25 via-[#E84057]/15 to-transparent -rotate-12 animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "1.5s" }}
      ></div>
      <div
        className="absolute top-0 right-[14%] w-[2.5px] h-[420px] bg-gradient-to-b from-[#FFFFFF]/30 via-[#C41E3A]/22 to-transparent -rotate-[15deg] animate-light-break pointer-events-none z-[2]"
        style={{ animationDelay: "0.4s" }}
      ></div>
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

            <h1 className="text-5xl md:text-7xl lg:text-7xl font-cinzel mb-6 leading-[1.1] tracking-wider font-bold">
              <span
                className="text-[#C41E3A] animate-name-glow inline-block"
                style={{
                  textShadow:
                    "0 0 20px rgba(196,30,58,0.6), 0 0 40px rgba(196,30,58,0.4), 0 0 80px rgba(196,30,58,0.2)",
                  animation:
                    "nameReveal 1.5s ease-out forwards, nameGlow 2s ease-in-out infinite alternate",
                }}
              >
                {authorInfo.firstName}
              </span>{" "}
              <span
                className="text-[#FFFFFF] animate-name-glow inline-block"
                style={{
                  textShadow:
                    "0 0 20px rgba(255,255,255,0.4), 0 0 40px rgba(255,255,255,0.2)",
                  animation:
                    "nameReveal 1.5s ease-out 0.3s forwards, nameGlowWhite 2s ease-in-out infinite alternate",
                }}
              >
                {authorInfo.lastName || authorInfo.name}
              </span>
            </h1>

            <div className="mb-8 animate-fade-up-delayed">
              <p className="text-[#CBD5E1]/50 font-inter text-xs tracking-[0.2em] uppercase mb-2">
                Creator of
              </p>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-cinzel text-[#E84057] tracking-wider font-semibold min-h-[40px]">
                {displayText}
                <span className="inline-block w-[2px] h-6 md:h-8 bg-[#E84057] ml-1 animate-pulse align-middle"></span>
              </h2>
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

          {/* Right - Book Carousel */}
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
