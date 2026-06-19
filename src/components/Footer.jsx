import { authorInfo, navLinks, contactInfo } from "../data";

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[#243B53] border-t border-[#C41E3A]/10 relative overflow-hidden">
      {/* Subtle light at top */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C41E3A]/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Stripe Payment Button */}
        <div className="mb-16 flex justify-center">
          <a
            href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-gradient-to-r from-[#C41E3A] via-[#E84057] to-[#C41E3A]
              text-white text-2xl font-bold py-8 px-16 rounded-full
              shadow-2xl shadow-[#C41E3A]/30
              transform transition-all duration-300
              hover:scale-105 hover:shadow-[#E84057]/50
              animate-pulse font-inter tracking-wider uppercase
            "
          >
            Launch & Go-Live Portal
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-gradient-to-br from-[#C41E3A] to-[#E84057] rounded-sm flex items-center justify-center">
                <span className="font-cinzel text-white text-sm font-bold">
                  JC
                </span>
              </div>
              <h3 className="font-cinzel text-xl text-[#C41E3A] font-bold">
                {authorInfo.name}
              </h3>
            </div>
            <p className="text-[#CBD5E1] font-inter text-sm leading-relaxed mb-4">
              Author, Veteran, and Advocate sharing stories of faith,
              resilience, and overcoming through spiritual wisdom.
            </p>
            <p className="text-[#C41E3A]/40 font-playfair italic text-sm">
              "So, help me God."
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-5 flex items-center gap-2">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-[#CBD5E1] hover:text-[#C41E3A] transition-colors font-inter text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#C41E3A]/0 group-hover:bg-[#C41E3A] rounded-full transition-all"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-5 flex items-center gap-2">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors font-inter text-sm"
                >
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors font-inter text-sm"
                >
                  {contactInfo.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#C41E3A]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#CBD5E1]/40 font-inter text-xs">
            &copy; {new Date().getFullYear()} {authorInfo.name}. All rights
            reserved.
          </p>
          <p className="text-[#CBD5E1]/20 font-inter text-xs">
            Built with faith • Powered by truth
          </p>
        </div>
      </div>
    </footer>
  );
}
