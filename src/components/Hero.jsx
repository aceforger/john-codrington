import { authorInfo } from "../data";

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden "
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('/images/bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.15,
        }}
      ></div>

      {/* Dark overlay to maintain contrast */}
      {/* <div className="absolute inset-0 bg-[#07182E]/20 z-[1] pointer-events-none"></div> */}

      {/* Divine light breaking through darkness */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#E84057]/10 via-[#C41E3A]/5 to-transparent animate-light-break pointer-events-none z-[2]"></div>
      <div className="absolute bottom-0 left-0 w-full h-60 bg-gradient-to-t from-[#C41E3A]/5 via-[#C41E3A]/2 to-transparent pointer-events-none z-[2]"></div>

      {/* White glow pulse */}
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

      {/* ===== LEFT SIDE LIGHT RAYS ===== */}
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

      {/* ===== RIGHT SIDE LIGHT RAYS ===== */}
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

      {/* ===== CENTER LIGHT RAYS ===== */}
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

      {/* ===== BOTTOM LIGHT RAYS (rising up) ===== */}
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

      {/* ===== DIAGONAL CROSS RAYS ===== */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Content */}
          <div className="max-w-3xl flex-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#C41E3A]/5 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-10 text-xs font-inter font-bold tracking-[0.25em] uppercase animate-fade-up rounded-full">
              <span className="w-2 h-2 bg-gradient-to-r from-[#C41E3A] to-[#E84057] rounded-full animate-pulse"></span>
              Author • Veteran • Advocate
            </div>

            {/* Name */}
            <h1 className="text-5xl md:text-7xl lg:text-7xl font-cinzel mb-6 leading-[1.1] animate-fade-up tracking-wider font-bold">
              <span className="text-[#C41E3A]">{authorInfo.firstName}</span>{" "}
              <span className="text-[#FFFFFF]">
                {authorInfo.lastName || authorInfo.name}
              </span>
            </h1>

            {/* Divider */}
            <div className="flex items-center gap-4 mb-10 animate-fade-up-delayed">
              <div className="w-16 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057]"></div>
              <div className="w-2 h-2 bg-[#C41E3A] rounded-full"></div>
            </div>

            {/* Quote */}
            <p className="text-xl md:text-2xl text-[#CBD5E1] mb-10 font-playfair italic animate-fade-up-delayed max-w-xl leading-relaxed">
              "Stories of struggle, faith, healing, and transformation."
            </p>

            {/* Roles */}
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

            {/* CTA Buttons */}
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

          {/* Right - Profile Image */}
          <div className="flex-shrink-0 animate-fade-up-delayed">
            <div className="relative group">
              {/* White glow behind profile */}
              <div className="absolute -inset-4 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700 animate-pulse"></div>

              {/* Red glow ring */}
              {/* <div className="absolute -inset-8 bg-gradient-to-r from-[#C41E3A]/20 via-[#E84057]/15 to-[#C41E3A]/20 rounded-full blur-xl group-hover:from-[#C41E3A]/30 group-hover:via-[#E84057]/25 group-hover:to-[#C41E3A]/30 transition-all duration-700"></div> */}

              {/* Outer border glow */}
              <div className="absolute -inset-3 rounded-full border-2 border-[#043783]/20 group-hover:border-[#043783]/40 transition-all duration-500"></div>

              {/* Profile Image Container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-[#C41E3A]/30 group-hover:border-[#C41E3A]/50 transition-all duration-500 shadow-2xl">
                <img
                  src="/images/profile.png"
                  alt={authorInfo.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.classList.add(
                      "bg-[#243B53]",
                      "flex",
                      "items-center",
                      "justify-center",
                    );
                    const fallback = document.createElement("div");
                    fallback.className = "text-center";
                    fallback.innerHTML = `
        <span class="text-7xl font-cinzel red-gradient-text font-bold">JC</span>
        <div class="w-14 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057] mx-auto mt-3"></div>
        <p class="text-[#CBD5E1]/50 text-xs font-inter mt-2">Profile</p>
      `;
                    e.target.parentElement.appendChild(fallback);
                  }}
                />

                {/* Inner glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07182E]/40 via-transparent to-transparent group-hover:from-[#07182E]/20 transition-all duration-500"></div>

                {/* Light reflection */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
