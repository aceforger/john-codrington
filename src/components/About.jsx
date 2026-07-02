import { authorInfo } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#243B53] relative overflow-hidden">
      {/* Divine light */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C41E3A]/40 to-transparent"></div>

      {/* Floating orbs */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-[#E84057]/5 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div
        className="absolute bottom-20 left-10 w-60 h-60 bg-[#C41E3A]/3 rounded-full blur-3xl pointer-events-none animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/3 w-32 h-32 bg-[#E84057]/4 rounded-full blur-2xl pointer-events-none animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Floating particles */}
      {[...Array(10)].map((_, i) => (
        <div
          key={`about-particle-${i}`}
          className="absolute rounded-full pointer-events-none z-[1]"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            backgroundColor: Math.random() > 0.5 ? "#E84057" : "#FFFFFF",
            opacity: 0,
            animation: `floatUpParticle ${8 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 8}s`,
            boxShadow: "0 0 4px rgba(232,64,87,0.4)",
          }}
        ></div>
      ))}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#07182E]/50 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-6 text-xs font-inter font-bold tracking-[0.25em] uppercase rounded-full">
            <span className="w-1.5 h-1.5 bg-gradient-to-r from-[#C41E3A] to-[#E84057] rounded-full animate-pulse"></span>
            The Author Behind the Words
          </div>
          <h2 className="text-5xl md:text-6xl font-cinzel text-[#FFFFFF] mb-4 tracking-wider font-bold">
            About {authorInfo.firstName}
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057] mx-auto mb-6"></div>
          <p className="text-[#CBD5E1] font-inter max-w-2xl mx-auto text-lg leading-relaxed">
            A veteran, advocate, and author whose work shines light on
            employment discrimination, family healing, and the power of faith to
            overcome life's greatest obstacles.
          </p>
        </div>

        {/* Profile + Bio Grid */}
        <div className="grid md:grid-cols-5 gap-10 mb-10 animate-fade-up-delayed">
          {/* Profile Image - Left (2 cols) - DOOR SHAPE */}
          <div className="md:col-span-2 flex justify-center md:justify-end items-start">
            <div className="relative pt-14">
              {/* Glow behind profile - animated */}
              <div className="absolute -inset-4 top-8 bg-[#C41E3A]/10 rounded-3xl blur-2xl animate-pulse"></div>

              {/* Decorative frames - rotating */}
              <div className="absolute -inset-3 top-10 border-2 border-[#C41E3A]/20 rounded-3xl animate-spin-very-slow"></div>
              <div
                className="absolute -inset-3 top-10 border-2 border-[#E84057]/10 rounded-3xl animate-spin-very-slow"
                style={{
                  animationDirection: "reverse",
                  animationDuration: "25s",
                }}
              ></div>

              {/* Roles - Curved on top of door with bounce */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                <div className="flex gap-2 flex-wrap justify-center">
                  {authorInfo.roles.map((role, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-[#C41E3A] text-white text-[10px] font-inter font-bold tracking-wider uppercase rounded-full shadow-lg shadow-[#C41E3A]/30 hover:bg-[#E84057] hover:scale-110 transition-all duration-300 cursor-default whitespace-nowrap animate-bounce-gentle"
                      style={{
                        transform: `translateY(${i % 2 === 0 ? "0px" : "8px"})`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Profile Image - Door Shape with hover zoom */}
              <div
                className="relative w-56 h-72 md:w-64 md:h-80 lg:w-72 lg:h-96 overflow-hidden border-3 border-[#C41E3A]/30 shadow-2xl group hover:border-[#E84057]/50 transition-all duration-500"
                style={{ borderRadius: "120px 120px 16px 16px" }}
              >
                <img
                  src="/images/profile.png"
                  alt={authorInfo.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.classList.add(
                      "bg-gradient-to-br",
                      "from-[#07182E]",
                      "to-[#243B53]",
                      "flex",
                      "items-center",
                      "justify-center",
                    );
                    e.target.parentElement.innerHTML = `
                      <div class="text-center">
                        <span class="text-5xl font-cinzel red-gradient-text font-bold">JC</span>
                        <div class="w-10 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057] mx-auto mt-3"></div>
                      </div>
                    `;
                  }}
                />
                {/* Inner shadow for depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow: "inset 0 0 30px rgba(0,0,0,0.2)",
                    borderRadius: "120px 120px 16px 16px",
                  }}
                ></div>
                {/* Light reflection sweep */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
                {/* Shine sweep on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"></div>
              </div>

              {/* Door hinges - subtle pulse */}
              <div
                className="absolute -left-1.5 w-2.5 h-8 bg-[#C41E3A]/40 rounded-full animate-pulse"
                style={{ top: "calc(25% + 30px)" }}
              ></div>
              <div
                className="absolute -left-1.5 w-2.5 h-8 bg-[#C41E3A]/40 rounded-full animate-pulse bottom-[25%]"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </div>
          </div>

          {/* Bio Cards - Right (3 cols) */}
          <div className="md:col-span-3 space-y-6">
            {/* Origins */}
            <div className="bg-[#07182E]/60 backdrop-blur-sm p-7 rounded-xl border-l-4 border-[#C41E3A] hover:border-[#E84057] hover:bg-[#07182E]/80 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#C41E3A]/10 border border-[#C41E3A]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#C41E3A]/20 group-hover:scale-110 transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-[#C41E3A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                </div>
                <span className="text-[#C41E3A] font-inter font-bold text-sm tracking-wider uppercase">
                  Origins
                </span>
              </div>
              <p className="text-[#CBD5E1] leading-relaxed font-inter text-sm">
                {authorInfo.bio1}
              </p>
            </div>

            {/* The Journey */}
            <div className="bg-[#07182E]/60 backdrop-blur-sm p-7 rounded-xl border-l-4 border-[#C41E3A]/50 hover:border-[#C41E3A] hover:bg-[#07182E]/80 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#C41E3A]/10 border border-[#C41E3A]/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#C41E3A]/20 group-hover:scale-110 transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-[#C41E3A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <span className="text-[#C41E3A] font-inter font-bold text-sm tracking-wider uppercase">
                  The Journey
                </span>
              </div>
              <p className="text-[#CBD5E1] leading-relaxed font-inter text-sm">
                {authorInfo.bio2}
              </p>
            </div>
          </div>
        </div>

        {/* Quote */}
        <div className="bg-[#07182E]/60 backdrop-blur-sm p-8 rounded-xl text-center border border-[#C41E3A]/15 hover:border-[#C41E3A]/30 transition-all duration-300 animate-divine-glow mb-10 max-w-3xl mx-auto group hover:scale-[1.02]">
          <svg
            className="w-8 h-8 text-[#C41E3A]/30 mx-auto mb-4 group-hover:text-[#C41E3A]/50 transition-colors duration-300"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-[#C41E3A] font-playfair italic text-xl md:text-2xl leading-relaxed">
            "{authorInfo.quote}"
          </p>
        </div>
      </div>
    </section>
  );
}
