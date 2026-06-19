import { useState } from "react";
import { books } from "../data";

export default function Books() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <section id="books" className="py-24 bg-[#07182E] relative overflow-hidden">
      {/* Divine light accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C41E3A]/40 to-transparent"></div>
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-[#E84057]/3 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-3 border border-[#C41E3A]/20 bg-[#243B53]/30 backdrop-blur-sm text-[#C41E3A] px-5 py-2.5 mb-6 text-xs font-inter font-bold tracking-[0.25em] uppercase rounded-full">
            <span className="w-1.5 h-1.5 bg-[#C41E3A] rounded-full"></span>
            Books
          </div>
          <h2 className="text-5xl md:text-6xl font-cinzel text-[#FFFFFF] mb-4 tracking-wider font-bold">
            The Collection
          </h2>
          <p className="text-[#CBD5E1] font-inter max-w-xl mx-auto">
            Stories of employment discrimination, family healing, and finding
            hope through faith.
          </p>
        </div>

        {/* Book Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {books.map((book, i) => (
            <div
              key={book.id}
              className="group animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="bg-[#243B53]/50 backdrop-blur-sm border border-[#C41E3A]/10 hover:border-[#C41E3A]/30 transition-all duration-500 shadow-lg h-full flex flex-col overflow-hidden rounded-xl cursor-pointer hover-lift"
                onClick={() => setSelectedBook(book)}
              >
                {/* Cover Area */}
                <div className="p-6 flex items-center justify-center bg-gradient-to-b from-[#07182E] via-[#07182E]/80 to-transparent relative min-h-[280px]">
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-gradient-to-r from-[#C41E3A] to-[#E84057] text-white text-[10px] font-inter font-bold tracking-wider uppercase rounded-full shadow-lg shadow-[#C41E3A]/20">
                    {book.status}
                  </div>

                  {/* Book Cover Image */}
                  <div className="relative w-40 h-56 rounded-lg overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-500">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Hide broken image
                        e.target.style.display = "none";
                        // Show fallback
                        const fallback =
                          e.target.parentElement.querySelector(
                            ".fallback-cover",
                          );
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                    {/* Fallback Cover */}
                    <div
                      className="fallback-cover absolute inset-0 bg-[#07182E] border-2 border-[#C41E3A]/20 group-hover:border-[#C41E3A]/40 rounded-lg flex items-center justify-center transition-all duration-500"
                      style={{ display: "none" }}
                    >
                      {/* Light effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#C41E3A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="text-center relative z-10">
                        <span className="text-4xl font-cinzel red-gradient-text font-bold">
                          JC
                        </span>
                        <div className="w-8 h-[1px] bg-[#C41E3A]/30 mx-auto mt-2"></div>
                        <p className="text-[#CBD5E1]/30 text-[8px] font-inter mt-1">
                          Cover
                        </p>
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07182E]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {book.subtitle && (
                    <p className="text-[#C41E3A]/70 text-[10px] font-inter font-bold tracking-wider uppercase mb-2 line-clamp-1">
                      {book.subtitle}
                    </p>
                  )}
                  <h3 className="text-lg font-cinzel text-[#FFFFFF] mb-2 group-hover:text-[#C41E3A] transition-colors duration-300 font-bold line-clamp-1">
                    {book.title}
                  </h3>
                  <p className="text-[#CBD5E1] text-xs font-inter leading-relaxed mb-4 flex-1 line-clamp-3">
                    {book.description}
                  </p>

                  {/* Themes */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {book.themes.slice(0, 2).map((theme, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-[#07182E] text-[#C41E3A]/60 text-[9px] font-inter font-bold tracking-wider uppercase border border-[#C41E3A]/10 rounded-full"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className="w-full py-3 border-2 border-[#C41E3A]/20 text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase hover:border-[#C41E3A] hover:bg-[#C41E3A]/5 transition-all duration-300 rounded-lg group/btn">
                    <span className="flex items-center justify-center gap-2">
                      View Details
                      <svg
                        className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07182E]/90 backdrop-blur-md"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-[#243B53] max-w-6xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#C41E3A]/20 rounded-2xl animate-divine-glow"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#C41E3A]/10 sticky top-0 bg-[#243B53]/95 backdrop-blur-xl z-10 rounded-t-2xl">
              <span className="px-3 py-1.5 bg-gradient-to-r from-[#C41E3A] to-[#E84057] text-white text-[10px] font-inter font-bold tracking-wider uppercase rounded-full">
                {selectedBook.status}
              </span>
              <button
                onClick={() => setSelectedBook(null)}
                className="text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors p-2 hover:bg-[#FFFFFF]/5 rounded-lg"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-8">
              <div className="grid md:grid-cols-5 gap-6">
                {/* Cover */}
                <div className="md:col-span-2 flex items-center justify-center bg-[#07182E]/50 rounded-xl p-4 border border-[#C41E3A]/10">
                  <div className="relative w-48 h-auto rounded-lg overflow-hidden shadow-2xl">
                    <img
                      src={selectedBook.coverImage}
                      alt={selectedBook.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = "none";
                        const fallback =
                          e.target.parentElement.querySelector(
                            ".modal-fallback",
                          );
                        if (fallback) fallback.style.display = "flex";
                      }}
                    />
                    <div
                      className="modal-fallback absolute inset-0 bg-[#07182E] border-2 border-[#C41E3A]/30 rounded-lg flex items-center justify-center"
                      style={{ display: "none" }}
                    >
                      <div className="text-center">
                        <span className="text-6xl font-cinzel red-gradient-text font-bold">
                          JC
                        </span>
                        <div className="w-16 h-[2px] bg-[#C41E3A]/30 mx-auto mt-4"></div>
                        <p className="text-[#CBD5E1]/40 text-xs font-inter mt-2">
                          Book Cover
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="md:col-span-3 space-y-6">
                  <div>
                    {selectedBook.subtitle && (
                      <p className="text-[#C41E3A] text-xs font-inter font-bold tracking-wider uppercase mb-2">
                        {selectedBook.subtitle}
                      </p>
                    )}
                    <h2 className="text-3xl font-cinzel text-[#FFFFFF] font-bold">
                      {selectedBook.title}
                    </h2>
                    <div className="w-16 h-[2px] bg-gradient-to-r from-[#C41E3A] to-[#E84057] mt-4"></div>
                  </div>

                  <p className="text-[#CBD5E1] leading-relaxed font-inter text-sm">
                    {selectedBook.longDescription || selectedBook.description}
                  </p>

                  {selectedBook.extraDescription && (
                    <div className="bg-[#07182E]/50 backdrop-blur-sm p-4 rounded-xl border-l-2 border-[#C41E3A]">
                      <p className="text-[#CBD5E1]/80 leading-relaxed font-inter text-xs italic">
                        {selectedBook.extraDescription}
                      </p>
                    </div>
                  )}

                  {selectedBook.solutions && (
                    <div className="space-y-3">
                      <p className="text-[#C41E3A] font-inter font-bold text-xs tracking-wider uppercase flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                          />
                        </svg>
                        The Solution
                      </p>
                      <ul className="space-y-2">
                        {selectedBook.solutions.map((s, i) => (
                          <li
                            key={i}
                            className="text-[#CBD5E1] text-xs font-inter flex items-start gap-3"
                          >
                            <span className="text-[#C41E3A] mt-1 text-lg leading-none">
                              •
                            </span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Themes */}
                  <div className="flex flex-wrap gap-2">
                    {selectedBook.themes.map((theme, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-[#07182E] text-[#C41E3A]/70 text-xs font-inter font-bold tracking-wider uppercase border border-[#C41E3A]/10 rounded-full"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>

                  {/* Purchase */}
                  {selectedBook.purchaseLinks && (
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-[#C41E3A]/10">
                      {selectedBook.purchaseLinks.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-gradient-to-r from-[#C41E3A] to-[#E84057] text-white font-inter font-bold text-sm tracking-wider uppercase hover:from-[#E84057] hover:to-[#C41E3A] transition-all duration-300 rounded-lg shadow-lg shadow-[#C41E3A]/20 hover-lift"
                        >
                          Buy on {link.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
