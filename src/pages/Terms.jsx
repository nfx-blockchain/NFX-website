import { useState } from 'react'
import { useEffect } from 'react'
import './Legal.css'

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: `By accessing or using the NFX Chain blockchain ecosystem, including the blockchain network, website, APIs, CLI/SDK tools, Qt Wallet, smart contracts, and any related services (collectively, the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you must not use the Services. These Terms apply to all users, including validators, Hypernode operators, island owners, stakers, and developers.`,
    items: [],
  },
  {
    id: 'description',
    title: '2. Description of Services',
    content: `NFX Chain is a decentralized, quantum-resistant blockchain platform with the following core features:`,
    items: [
      { label: 'PoES Consensus', desc: 'Proof of Evolutionary Stake consensus mechanism, driven by AI proposals and validated by Hypernode guardians.' },
      { label: 'NFXT Token', desc: 'Native utility token (NFXT) with 8 decimals and a max supply of 1,000,000,000, used for gas, staking, island creation, and governance.' },
      { label: 'NFX Islands', desc: 'Evolutionary virtual spaces (starting at 8x8, expandable) that can be subdivided into lots for sale or rent via smart contracts.' },
      { label: 'Smart Contracts', desc: 'Deploy smart contracts to mint NFTs and tokens with full flexibility, just like on Ethereum, Polygon, or BSC. No ties to islands or specific ecosystem components.' },
      { label: 'Hypernodes', desc: 'Guardian nodes that validate AI proposals and secure the network, requiring 10,000 NFXT stake and island bond.' },
      { label: 'Governance', desc: 'On-chain voting for proposals that affect network parameters, emission rates, and protocol upgrades.' },
    ],
  },
  {
    id: 'eligibility',
    title: '3. Eligibility',
    content: `To use the Services, you must:`,
    items: [
      { label: 'Age Requirement', desc: 'Be at least 18 years of age. Minors are not permitted to use NFX Chain services.' },
      { label: 'Legal Compliance', desc: 'Comply with all applicable laws and regulations in your jurisdiction, including those related to cryptocurrency, digital assets, and smart contracts.' },
      { label: 'Technical Capability', desc: 'Possess the technical knowledge necessary to safely manage cryptographic keys, wallet software, and blockchain interactions. You are solely responsible for the security of your private keys.' },
      { label: 'No Restricted Access', desc: 'Not be located in, or a resident of, any jurisdiction where the use of cryptocurrency or blockchain services is prohibited by law.' },
    ],
  },
  {
    id: 'token',
    title: '4. NFXT Token & Economic Model',
    content: `The NFXT token is a native utility token and is not an ERC-20 token. By using NFXT, you acknowledge and agree to:`,
    items: [
      { label: 'No Investment Guarantee', desc: 'NFXT is a utility token designed for network operations. It is not a security, investment contract, or financial instrument. We make no guarantees regarding the value, liquidity, or appreciation of NFXT.' },
      { label: 'AI-Driven Emission', desc: 'Token emission rates are determined by the AI oracle and approved by Hypernode guardians. Emission may increase or decrease based on network conditions. 10% of the total supply (100M NFXT) is pre-mined; distribution of the pre-mined allocation will be determined as the project evolves.' },
      { label: 'Staking Risks', desc: 'Staking NFXT involves locking tokens for a period. Rewards are not guaranteed and depend on network participation, validator performance, and AI-adjusted rates.' },
      { label: 'Gas & Fees', desc: 'All transactions require gas paid in NFXT. Fee amounts are determined by network demand and AI adjustments. Failed transactions may still consume gas fees.' },
    ],
  },
  {
    id: 'islands',
    title: '5. NFX Islands & Virtual Property',
    content: `NFX Islands are smart contract-based virtual spaces with the following terms:`,
    items: [
      { label: 'Creation Fee', desc: 'Creating an NFX Island requires a fee of 1,000 NFXT, paid to the network. This fee is non-refundable.' },
      { label: 'Evolution Mechanism', desc: 'Islands evolve from 8x8 to larger dimensions based on on-chain activity. Evolution is determined by the AI oracle and is not guaranteed by any specific timeline.' },
      { label: 'Subdivision & Rental', desc: 'Island owners may subdivide their terrain into lots (1x1, 2x2, 3x3, 4x4) for sale or rental. A 2% sale fee and 5% rental fee apply to these transactions.' },
      { label: 'Rental Rules', desc: 'Renters must follow the rules set by the island owner. Sub-renting is prohibited. Default on rental payments results in automatic space reversion to the owner.' },
      { label: 'Ownership Rights', desc: 'Island ownership is recorded on-chain and is immutable. Owners define rules for their islands, but enforcement is arbitrated by the AI and Guardian system.' },
    ],
  },
  {
    id: 'hypernodes',
    title: '6. Hypernode Operation',
    content: `Operating a Hypernode on NFX Chain requires adherence to the following terms:`,
    items: [
      { label: 'Stake Requirement', desc: 'A minimum of 10,000 NFXT must be staked and bonded to an active NFX Island to register a Hypernode.' },
      { label: 'Life Link', desc: 'Hypernodes are linked to their bonded island. If the island is destroyed or becomes inactive, the Hypernode is automatically deactivated.' },
      { label: 'Performance Obligations', desc: 'Hypernodes must maintain adequate uptime and low validation latency. Performance is continuously measured and determines reward tier (Tier 1–5, 1.0x–2.0x multiplier).' },
      { label: 'Guardian Duties', desc: 'Hypernode operators must review and vote on AI proposals in good faith. Malicious voting, collusion, or network disruption may result in stake slashing.' },
      { label: 'Reward Distribution', desc: 'Hypernodes receive 15% of block rewards; 85% goes to stakers. Rewards are distributed automatically by the protocol and are subject to AI adjustments.' },
    ],
  },
  {
    id: 'nfts',
    title: '7. Smart Contract NFTs & Tokens',
    content: `NFTs and tokens on NFX Chain are created via smart contracts, providing full flexibility:`,
    items: [
      { label: 'Smart Contract Minting', desc: 'NFTs and tokens are minted through smart contracts deployed by users, just like on Ethereum, Polygon, or BSC. No island or ecosystem component is required.' },
      { label: 'Full Flexibility', desc: 'Creators have full control over their smart contract logic, metadata, supply, and distribution mechanisms.' },
      { label: 'No IP Rights', desc: 'Owning an NFT does not grant you intellectual property rights to its visual representation unless explicitly stated in the smart contract or by the creator.' },
    ],
  },
  {
    id: 'risks',
    title: '8. Risks & Disclaimers',
    content: `Using blockchain services involves significant risks. By using NFX Chain, you acknowledge:`,
    items: [
      { label: 'Technical Risks', desc: 'Software bugs, protocol vulnerabilities, network attacks, or consensus failures could result in loss of funds, data corruption, or service disruption.' },
      { label: 'Key Loss', desc: 'If you lose your private keys or mnemonic phrase, you will permanently lose access to your tokens and on-chain assets. There is no recovery mechanism.' },
      { label: 'Regulatory Risk', desc: 'Cryptocurrency regulations vary by jurisdiction and may change. You are responsible for ensuring your use of NFX Chain complies with local laws.' },
      { label: 'AI Decisions', desc: 'The AI oracle makes autonomous adjustments to network parameters. While guardians approve changes, AI-driven decisions may result in unexpected emission changes or threshold modifications.' },
      { label: 'No Warranty', desc: 'THE SERVICES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.' },
    ],
  },
  {
    id: 'liability',
    title: '9. Limitation of Liability',
    content: `To the fullest extent permitted by applicable law:`,
    items: [
      { label: 'No Indirect Damages', desc: 'NFX Chain and its contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities.' },
      { label: 'Liability Cap', desc: 'Our total liability to you for any claim arising from these Terms or the Services shall not exceed the equivalent of 100 USD in NFXT at the time of the claim.' },
      { label: 'Decentralized Nature', desc: 'NFX Chain is a decentralized network. No single entity controls the network. Liability is limited to the Services provided directly by our team, not the actions of other network participants.' },
    ],
  },
  {
    id: 'prohibited',
    title: '10. Prohibited Activities',
    content: `You must not engage in any of the following activities while using NFX Chain:`,
    items: [
      { label: 'Network Attacks', desc: 'Attempting to disrupt, compromise, or attack the NFX Chain network, including DDoS attacks, 51% attacks, or exploitation of vulnerabilities.' },
      { label: 'Fraud', desc: 'Using the Services for fraudulent activities, money laundering, terrorist financing, or any other illegal purpose.' },
      { label: 'Manipulation', desc: 'Attempting to manipulate consensus, staking rewards, governance votes, or AI proposals through collusion or exploitation.' },
      { label: 'Unauthorized Access', desc: 'Attempting to gain unauthorized access to other users\' wallets, Hypernodes, or islands, or to the network infrastructure.' },
      { label: 'Spam', desc: 'Submitting excessive, unnecessary, or malicious transactions to congest the network (spam attacks).' },
    ],
  },
  {
    id: 'governance',
    title: '11. Governance & Protocol Changes',
    content: `NFX Chain uses on-chain governance to make protocol-level decisions:`,
    items: [
      { label: 'Proposal System', desc: 'Any stakeholder may submit governance proposals. Proposals are voted on by the community and Hypernode guardians.' },
      { label: 'AI Integration', desc: 'The AI oracle may propose parameter adjustments (emission rates, thresholds, rewards). These require guardian approval before execution.' },
      { label: 'Binding Decisions', desc: 'Approved governance proposals are executed on-chain and are binding for all network participants. You accept that protocol changes may affect your staking, rewards, or island operations.' },
    ],
  },
  {
    id: 'indemnity',
    title: '12. Indemnification',
    content: `You agree to indemnify, defend, and hold harmless NFX Chain, its contributors, Hypernode operators, and affiliates from and against any and all claims, liabilities, damages, losses, or expenses (including reasonable attorneys' fees) arising from: (a) your use of the Services; (b) your violation of these Terms; (c) your violation of any applicable law or regulation; (d) your infringement of any third-party right; or (e) any content or activity associated with your NFX Islands or smart contracts.`,
    items: [],
  },
  {
    id: 'changes',
    title: '13. Changes to Terms',
    content: `We reserve the right to modify these Terms at any time. Material changes will be announced through our website and official communication channels at least 14 days before taking effect. Your continued use of the Services after changes become effective constitutes acceptance of the revised Terms. We recommend reviewing this page periodically.`,
    items: [],
  },
  {
    id: 'dispute',
    title: '14. Dispute Resolution',
    content: `Any disputes arising from these Terms or the Services shall be resolved as follows:`,
    items: [
      { label: 'Informal Resolution', desc: 'You must first attempt to resolve the dispute informally by contacting support@nfxchain.io. We will attempt to resolve the matter within 60 days.' },
      { label: 'Arbitration', desc: 'If informal resolution fails, disputes shall be resolved through binding arbitration in accordance with applicable rules. Each party shall bear its own costs.' },
      { label: 'Governing Law', desc: 'These Terms shall be governed by and construed in accordance with applicable international law, without regard to conflict of law principles.' },
    ],
  },
  {
    id: 'contact',
    title: '15. Contact Information',
    content: `For questions, concerns, or notices regarding these Terms of Service:`,
    items: [
      { label: 'Email', desc: 'support@nfxchain.io' },
      { label: 'Response Time', desc: 'We aim to respond to all inquiries within 30 business days.' },
    ],
  },
]

export default function Terms() {
  const [activeSection, setActiveSection] = useState(null)

  return (
    <div className="legal">
      <header className="legal__header">
        <h1 className="legal__title">Terms of Service</h1>
        <p className="legal__updated">Last updated: May 10, 2026</p>
        <p className="legal__intro">
          These Terms of Service ("Terms") govern your access to and use of the NFX Chain
          blockchain ecosystem. Please read them carefully before using any of our Services.
          By using NFX Chain, you agree to be bound by these Terms.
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
