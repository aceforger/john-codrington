import { authorInfo } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#243B53] relative overflow-hidden">
      {/* Divine light */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C41E3A]/40 to-transparent"></div>
      <div className="absolute top-20 right-10 w-40 h-40 bg-[#E84057]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 left-10 w-60 h-60 bg-[#C41E3A]/3 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#07182E]/50 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-6 text-xs font-inter font-bold tracking-[0.25em] uppercase rounded-full">
            <span className="w-1.5 h-1.5 bg-[#C41E3A] rounded-full"></span>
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

        {/* Origins & Journey — Side by Side */}
        <div className="grid md:grid-cols-2 gap-8 mb-10 animate-fade-up-delayed">
          {/* Origins */}
          <div className="bg-[#07182E]/60 backdrop-blur-sm p-8 md:p-10 rounded-xl border-t-2 border-[#C41E3A] hover:border-[#E84057] transition-all duration-300 h-full">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#C41E3A]/10 border border-[#C41E3A]/20 rounded-lg flex items-center justify-center">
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
            <p className="text-[#CBD5E1] leading-relaxed font-inter">
              {authorInfo.bio1}
            </p>
          </div>

          {/* The Journey */}
          <div className="bg-[#07182E]/60 backdrop-blur-sm p-8 md:p-10 rounded-xl border-t-2 border-[#C41E3A]/50 hover:border-[#C41E3A] transition-all duration-300 h-full">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#C41E3A]/10 border border-[#C41E3A]/20 rounded-lg flex items-center justify-center">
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
            <p className="text-[#CBD5E1] leading-relaxed font-inter">
              {authorInfo.bio2}
            </p>
          </div>
        </div>

        {/* Quote */}
        <div className="bg-[#07182E]/60 backdrop-blur-sm p-8 rounded-xl text-center border border-[#C41E3A]/15 hover:border-[#C41E3A]/30 transition-all duration-300 animate-divine-glow mb-10 max-w-3xl mx-auto">
          <svg
            className="w-8 h-8 text-[#C41E3A]/30 mx-auto mb-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-[#C41E3A] font-playfair italic text-xl md:text-2xl leading-relaxed">
            "{authorInfo.quote}"
          </p>
        </div>

        {/* Roles */}
        <div className="flex flex-wrap justify-center gap-4">
          {authorInfo.roles.map((role, i) => (
            <span
              key={i}
              className="px-6 py-3 bg-[#07182E]/80 text-[#C41E3A] text-sm font-inter font-bold border border-[#C41E3A]/20 hover:border-[#C41E3A]/50 hover:text-[#E84057] hover:bg-[#C41E3A]/5 hover-lift transition-all duration-300 rounded-lg cursor-default"
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
