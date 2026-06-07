const values = [
  { emoji: "🤝", label: "Honesty" },
  { emoji: "✅", label: "Accountability" },
  { emoji: "💰", label: "Affordable" },
  { emoji: "🌍", label: "Accessible" },
  { emoji: "⏱️", label: "Punctuality" },
  { emoji: "📱", label: "Convenience" },
  { emoji: "🎓", label: "Accredited" },
  { emoji: "🛡️", label: "Integrity" },
];

const WhyChooseUs = () => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 py-8 px-4 sm:px-6 md:px-16 mx-auto max-w-6xl">
    {values.map(({ emoji, label }) => (
      <div
        key={label}
        className="flex flex-col items-center justify-center gap-3 rounded-2xl p-5 sm:p-6 bg-white shadow-md border border-blue-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      >
        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#E4F1FA] text-2xl">
          {emoji}
        </div>
        <span className="text-xs sm:text-sm font-bold text-[#2C3F63] text-center uppercase tracking-wide">
          {label}
        </span>
      </div>
    ))}
  </div>
);

export default WhyChooseUs;
