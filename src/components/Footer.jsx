import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const techStack = [
    { lang: 'C++', use: 'Core Consensus' },
    { lang: 'Go', use: 'API & SDK' },
    { lang: 'TypeScript', use: 'Smart Contracts' },
    { lang: 'Qt6', use: 'Wallet GUI' },
  ]

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/logo.png" alt="NFX Chain" />
              <span className="footer__logo-text">NFX Chain</span>
            </div>
        <p className="footer__tagline">
          The blockchain that evolves. AI-driven consensus,
          evolutionary virtual spaces, and quantum-resistant security.
        </p>
        <div className="footer__socials">
          <a href="https://discord.gg/s4JWr9Hew3" className="footer__social" target="_blank" rel="noopener noreferrer" aria-label="Discord">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </a>
          <a href="https://t.me/nfxblockchain" className="footer__social" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.504-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
          </a>
          <a href="https://x.com/nfxblockchain" className="footer__social" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
        </div>
      </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Protocol</h4>
            <a href="#ecosystem" className="footer__link">Ecosystem</a>
            <a href="#islands" className="footer__link">NFX Islands</a>
            <a href="#hypernodes" className="footer__link">Hypernodes</a>
            <a href="#token" className="footer__link">NFXT Token</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Development</h4>
            <a href="#roadmap" className="footer__link">Roadmap</a>
            <a href="https://github.com" className="footer__link" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="#" className="footer__link">Documentation</a>
            <a href="#" className="footer__link">API Reference</a>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Tech Stack</h4>
            {techStack.map((t, i) => (
              <div key={i} className="footer__tech">
                <span className="footer__tech-lang">{t.lang}</span>
                <span className="footer__tech-use">{t.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; 2026 NFX Chain. Proof of Evolutionary Stake.
          </p>
          <div className="footer__bottom-links">
            <Link to="/privacy" className="footer__bottom-link">Privacy</Link>
            <Link to="/terms" className="footer__bottom-link">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
