export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt="TAE Capital"
          width={120}
          height={36}
          className="opacity-40"
        />
        <div className="flex items-center gap-8 text-xs text-white/30">
          <a href="mailto:contact@taecapital.com" className="hover:text-white/60 transition-colors">
            Contact
          </a>
          <span>&copy; {new Date().getFullYear()} TAE Capital. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
