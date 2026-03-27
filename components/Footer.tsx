const footerLinks = {
  Platform: ["Features", "How It Works", "Use Cases", "Architecture"],
  Company: ["About", "Careers", "Blog", "Contact"],
  Connect: ["LinkedIn", "Twitter / X", "Email"],
};

export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8"
      style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <a
              href="#"
              className="text-[1.25rem] font-semibold tracking-[-0.02em] flex items-center gap-0.5 mb-4"
            >
              Genios<span className="text-accent-light">AI</span>
            </a>
            <p className="text-sm text-text-secondary leading-relaxed max-w-[240px]">
              Agentic AI for financial operations. Eliminate overhead, not
              organize it.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-text-primary mb-5">
                {title}
              </h4>
              <ul className="flex flex-col gap-3 list-none">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}
        >
          <span className="text-xs text-text-muted">
            &copy; 2026 GeniosAI, Inc. San Francisco, CA.
          </span>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
