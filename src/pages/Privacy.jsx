import { useState } from 'react'
import { useEffect } from 'react'
import './Legal.css'

const sections = [
  {
    id: 'info',
    title: '1. Information We Collect',
    content: `We collect minimal information necessary to provide and improve the NFX Chain ecosystem. The types of information we may collect include:`,
    items: [
      { label: 'Account Data', desc: 'Wallet addresses, Hypernode registration details, and island ownership records stored on-chain. This data is inherently public and immutable on the blockchain.' },
      { label: 'Transaction Data', desc: 'All transactions (transfers, staking, island creation, lot rentals) are recorded on the NFX Chain blockchain and are publicly verifiable. We do not collect additional transaction metadata beyond what is on-chain.' },
      { label: 'Voluntary Information', desc: 'When you contact us at support@nfxchain.io, we collect the information you provide such as your name, email address, and the content of your message to respond to your inquiry.' },
      { label: 'Technical Data', desc: 'When accessing our website or API endpoints, we may temporarily log IP addresses, browser type, and access times for security and performance monitoring. This data is not permanently stored or linked to your identity.' },
    ],
  },
  {
    id: 'use',
    title: '2. How We Use Your Information',
    content: `We use collected information solely for the following purposes:`,
    items: [
      { label: 'Network Operations', desc: 'To maintain, secure, and operate the NFX Chain blockchain, including consensus validation, block production, and smart contract execution.' },
      { label: 'Support & Communication', desc: 'To respond to your inquiries and provide technical support when you contact support@nfxchain.io.' },
      { label: 'Security', desc: 'To protect the network against malicious activity, spam, abuse, and to ensure the integrity of the PoES consensus mechanism.' },
      { label: 'Improvement', desc: 'To analyze network performance, optimize block generation times, and improve the overall NFX Chain ecosystem without tracking individual users.' },
    ],
  },
  {
    id: 'onchain',
    title: '3. On-Chain Data & Blockchain Transparency',
    content: `NFX Chain is a public blockchain. By design, all transactions, smart contract interactions, island operations, and staking activities are recorded on-chain and are publicly visible. This is a fundamental characteristic of blockchain technology and cannot be reversed. Please consider the following:`,
    items: [
      { label: 'Public Ledger', desc: 'All transaction histories, wallet balances, island ownership, and Hypernode registrations are publicly queryable by any network participant.' },
      { label: 'Immutability', desc: 'Once data is recorded on the blockchain, it cannot be deleted or modified. This applies to all transactions, smart contract deployments, and governance votes.' },
      { label: 'Pseudonymity', desc: 'Wallet addresses are pseudonymous. They do not directly reveal your identity, but transactions can be traced and analyzed. We recommend using separate addresses for different activities to enhance privacy.' },
    ],
  },
  {
    id: 'third',
    title: '4. Third-Party Sharing',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share data only in the following limited circumstances:`,
    items: [
      { label: 'Blockchain Consensus', desc: 'Transaction and state data is shared with all network participants as required by the PoES consensus protocol. This is inherent to the blockchain architecture.' },
      { label: 'Legal Compliance', desc: 'We may disclose information if required by applicable law, regulation, legal process, or governmental request, provided such request is lawful and properly validated.' },
      { label: 'Network Security', desc: 'Information about malicious actors, attack vectors, or network threats may be shared with other Hypernode operators to protect the integrity of the network.' },
    ],
  },
  {
    id: 'security',
    title: '5. Data Security',
    content: `We implement appropriate technical and organizational measures to protect the NFX Chain ecosystem:`,
    items: [
      { label: 'Quantum Resistance', desc: 'NFX Chain uses SHA-3 cryptographic hashing, which is designed to be resistant to quantum computing attacks, ensuring long-term security of on-chain data.' },
      { label: 'Guardian Oversight', desc: 'Hypernode guardians validate and approve AI-driven proposals, adding a human governance layer to network security decisions.' },
      { label: 'Minimal Data Collection', desc: 'We follow a minimal data collection principle. Our website and APIs collect only the information strictly necessary for operation and security.' },
      { label: 'No Centralized Storage', desc: 'We do not maintain a centralized database of user personal information. On-chain data is distributed across the network via LevelDB and the P2P layer.' },
    ],
  },
  {
    id: 'cookies',
    title: '6. Cookies & Tracking',
    content: `Our website uses minimal, essential-only technologies:`,
    items: [
      { label: 'Essential Cookies', desc: 'We may use strictly necessary cookies for website functionality, such as maintaining session state or preventing CSRF attacks. No advertising or tracking cookies are used.' },
      { label: 'No Analytics Tracking', desc: 'We do not use Google Analytics, Meta Pixel, or any third-party tracking services. We do not profile users or create behavioral records.' },
      { label: 'No Fingerprinting', desc: 'We do not employ browser fingerprinting, device identification, or cross-site tracking techniques.' },
    ],
  },
  {
    id: 'rights',
    title: '7. Your Rights',
    content: `Depending on your jurisdiction, you may have the following rights regarding your personal data:`,
    items: [
      { label: 'Access', desc: 'You can request information about the personal data we hold about you by contacting support@nfxchain.io.' },
      { label: 'Correction', desc: 'You can request correction of inaccurate personal data that we hold. Note: on-chain data cannot be modified due to blockchain immutability.' },
      { label: 'Deletion', desc: 'You can request deletion of off-chain personal data we hold. On-chain data cannot be deleted but can be disassociated from your identity by ceasing to use the associated wallet address.' },
      { label: 'Objection', desc: 'You may object to certain processing of your personal data. Contact support@nfxchain.io to exercise this right.' },
    ],
  },
  {
    id: 'children',
    title: '8. Children\'s Privacy',
    content: `NFX Chain is not intended for use by individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal data from a minor, we will take steps to delete such information promptly. If you believe a child has provided us with personal data, please contact support@nfxchain.io.`,
    items: [],
  },
  {
    id: 'changes',
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will notify users through our website or official communication channels. Your continued use of NFX Chain after any changes constitutes your acceptance of the updated policy. We encourage you to review this page periodically.`,
    items: [],
  },
  {
    id: 'contact',
    title: '10. Contact Us',
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:`,
    items: [
      { label: 'Email', desc: 'support@nfxchain.io' },
      { label: 'Response Time', desc: 'We aim to respond to all privacy-related inquiries within 30 business days.' },
    ],
  },
]

export default function Privacy() {
  const [activeSection, setActiveSection] = useState(null)

  return (
    <div className="legal">
      <header className="legal__header">
        <h1 className="legal__title">Privacy Policy</h1>
        <p className="legal__updated">Last updated: May 10, 2026</p>
        <p className="legal__intro">
          This Privacy Policy describes how NFX Chain ("we", "us", or "our") collects,
          uses, and protects information in connection with the NFX Chain blockchain
          ecosystem, including our website, APIs, CLI tools, and related services
          (collectively, the "Services"). By using our Services, you agree to the
          practices described in this policy.
        </p>
      </header>

      <nav className="legal__nav">
        {sections.map(s => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`legal__nav-link ${activeSection === s.id ? 'legal__nav-link--active' : ''}`}
            onClick={e => { e.preventDefault(); setActiveSection(s.id); document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}
          >
            {s.title}
          </a>
        ))}
      </nav>

      <div className="legal__body">
        {sections.map(s => (
          <section key={s.id} id={s.id} className="legal__section">
            <h2 className="legal__section-title">{s.title}</h2>
            <p className="legal__section-text">{s.content}</p>
            {s.items.length > 0 && (
              <div className="legal__items">
                {s.items.map((item, i) => (
                  <div key={i} className="legal__item">
                    <h4 className="legal__item-label">{item.label}</h4>
                    <p className="legal__item-desc">{item.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
