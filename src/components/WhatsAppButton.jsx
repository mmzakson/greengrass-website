export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2347037883754"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-[50%] bg-[#25D366] text-white flex items-center justify-center shadow-[0_6px_20px_rgba(0,0,0,0.25)] hover:scale-105 transition-transform"
    >
      <span className="absolute inset-0 rounded-[50%] bg-[#25D366] opacity-40 animate-ping"></span>
      <span className="material-symbols-outlined relative text-[30px]">
        chat
      </span>
    </a>
  );
}
