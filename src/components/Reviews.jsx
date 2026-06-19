import { reviews } from "../data";

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-24 bg-[#243B53] relative overflow-hidden"
    >
      {/* Divine light */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C41E3A]/40 to-transparent"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#E84057]/3 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#07182E]/50 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-6 text-xs font-inter font-bold tracking-[0.25em] uppercase rounded-full">
            <span className="w-1.5 h-1.5 bg-[#C41E3A] rounded-full"></span>
            Reviews
          </div>
          <h2 className="text-5xl md:text-6xl font-cinzel text-[#FFFFFF] mb-4 tracking-wider font-bold">
            What Readers Say
          </h2>
          <p className="text-[#CBD5E1] font-inter max-w-xl mx-auto">
            Testimonials from those touched by John's message of faith and
            perseverance.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <div
              key={review.id}
              className="bg-[#07182E]/60 backdrop-blur-sm p-6 rounded-xl border border-[#C41E3A]/10 hover:border-[#C41E3A]/30 transition-all duration-500 animate-fade-up hover-lift group"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? "text-[#C41E3A]" : "text-[#C41E3A]/10"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Book Title */}
              <p className="text-[#C41E3A]/60 text-[10px] font-inter font-bold tracking-wider uppercase mb-3">
                {review.bookTitle}
              </p>

              {/* Headline */}
              <h4 className="text-[#FFFFFF] font-cinzel font-bold text-sm mb-3 group-hover:text-[#C41E3A] transition-colors duration-300">
                {review.headline}
              </h4>

              {/* Text */}
              <p className="text-[#CBD5E1] font-inter text-xs leading-relaxed mb-5">
                {review.text}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-[#C41E3A]/10 pt-4 mt-auto">
                <span className="text-[#C41E3A] font-inter font-bold text-xs">
                  {review.name}
                </span>
                <div className="flex items-center gap-2 text-[#CBD5E1]/50 text-xs">
                  <span>{review.date}</span>
                  {review.verified && (
                    <span className="flex items-center gap-1 text-[#C41E3A]/60">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
