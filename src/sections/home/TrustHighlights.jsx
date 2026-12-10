const HIGHLIGHTS = [
  {
    icon: "emoji_events",
    title: "Years of Experience",
    text: "Serving Kano and Nigeria since our founding with dedication.",
  },
  {
    icon: "shield",
    title: "Secure & Reliable",
    text: "Your bookings, documents, and payments handled with total integrity.",
  },
  {
    icon: "chat_bubble",
    title: "24/7 Support",
    text: "Always available by phone, email, or WhatsApp.",
  },
  {
    icon: "language",
    title: "Global Reach",
    text: "Connections to airlines, hotels, and tour operators worldwide.",
  },
];

export default function TrustHighlights() {
  return (
    <section className="w-full py-space-xl bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {HIGHLIGHTS.map(({ icon, title, text }) => (
            <div
              key={title}
              className="bg-surface-container-lowest rounded-[1rem] shadow-[0_4px_20px_rgba(6,78,59,0.08)] px-space-lg py-space-xl flex flex-col items-center text-center gap-space-sm"
            >
              <div className="w-[72px] h-[72px] rounded-[50%] bg-secondary-container/30 flex items-center justify-center mb-space-xs">
                <span className="material-symbols-outlined text-secondary text-[32px]">
                  {icon}
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                {title}
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
