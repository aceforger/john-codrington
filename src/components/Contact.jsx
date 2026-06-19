import { useState } from "react";
import { contactInfo } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#07182E] relative overflow-hidden"
    >
      {/* Divine light */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C41E3A]/40 to-transparent"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E84057]/2 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#243B53]/30 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-6 text-xs font-inter font-bold tracking-[0.25em] uppercase rounded-full">
            <span className="w-1.5 h-1.5 bg-[#C41E3A] rounded-full"></span>
            Contact
          </div>
          <h2 className="text-5xl md:text-6xl font-cinzel text-[#FFFFFF] mb-4 tracking-wider font-bold">
            Get In Touch
          </h2>
          <p className="text-[#CBD5E1] font-inter max-w-xl mx-auto">
            For speaking engagements, book inquiries, or to connect with John
            directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6 animate-fade-up">
            {/* Email & Phone Card */}
            <div className="bg-[#243B53]/50 backdrop-blur-sm p-8 rounded-xl border border-[#C41E3A]/10 hover:border-[#C41E3A]/30 transition-all duration-500 hover-lift group">
              <div className="flex items-center gap-5 mb-6">
                <div className="w-14 h-14 bg-[#C41E3A]/10 border border-[#C41E3A]/20 rounded-xl flex items-center justify-center group-hover:bg-[#C41E3A]/20 transition-all duration-500">
                  <svg
                    className="w-6 h-6 text-[#C41E3A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors font-inter text-sm"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-[#C41E3A]/10 border border-[#C41E3A]/20 rounded-xl flex items-center justify-center group-hover:bg-[#C41E3A]/20 transition-all duration-500">
                  <svg
                    className="w-6 h-6 text-[#C41E3A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-1">
                    Phone
                  </p>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors font-inter text-sm"
                  >
                    {contactInfo.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Speaking Card */}
            <div className="bg-[#243B53]/50 backdrop-blur-sm p-8 rounded-xl border border-[#C41E3A]/10 hover:border-[#C41E3A]/30 transition-all duration-500">
              <div className="flex items-center gap-3 mb-4">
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <h3 className="text-[#C41E3A] font-cinzel font-bold text-lg">
                  Speaking Inquiries
                </h3>
              </div>
              <p className="text-[#CBD5E1] font-inter text-sm leading-relaxed">
                John is available for speaking engagements, book signings, and
                community events. Reach out to discuss availability and topics.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-up-delayed">
            <div className="bg-[#243B53]/50 backdrop-blur-sm p-8 rounded-xl border border-[#C41E3A]/10 hover:border-[#C41E3A]/30 transition-all duration-500">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-r from-[#C41E3A]/20 to-[#E84057]/20 border border-[#C41E3A]/30 rounded-full flex items-center justify-center mx-auto mb-6 animate-divine-glow">
                    <svg
                      className="w-10 h-10 text-[#C41E3A]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-[#C41E3A] font-cinzel font-bold text-xl mb-2">
                    Message Sent
                  </h3>
                  <p className="text-[#CBD5E1] font-inter text-sm">
                    Thank you for reaching out. John will respond soon. God
                    bless.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-[#07182E] border border-[#C41E3A]/15 text-[#FFFFFF] font-inter text-sm px-5 py-3.5 rounded-xl focus:border-[#C41E3A] focus:outline-none focus:ring-1 focus:ring-[#C41E3A]/20 transition-all duration-300 placeholder:text-[#CBD5E1]/30"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#07182E] border border-[#C41E3A]/15 text-[#FFFFFF] font-inter text-sm px-5 py-3.5 rounded-xl focus:border-[#C41E3A] focus:outline-none focus:ring-1 focus:ring-[#C41E3A]/20 transition-all duration-300 placeholder:text-[#CBD5E1]/30"
                      placeholder="Your email"
                    />
                  </div>
                  <div>
                    <label className="block text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-[#07182E] border border-[#C41E3A]/15 text-[#FFFFFF] font-inter text-sm px-5 py-3.5 rounded-xl focus:border-[#C41E3A] focus:outline-none focus:ring-1 focus:ring-[#C41E3A]/20 transition-all duration-300 resize-none placeholder:text-[#CBD5E1]/30"
                      placeholder="Your message..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#C41E3A] to-[#E84057] text-white font-inter font-bold text-sm tracking-wider uppercase hover:from-[#E84057] hover:to-[#C41E3A] transition-all duration-300 rounded-xl hover-lift shadow-lg shadow-[#C41E3A]/20"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
