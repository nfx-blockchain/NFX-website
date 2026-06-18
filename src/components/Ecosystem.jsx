import useInView from '../hooks/useInView'
import './Ecosystem.css'

const features = [
  {
    title: 'Quantum-Resistant Core',
    desc: 'SHA-3 cryptographic hashing ensures NFX Chain is immune to quantum computing attacks, future-proofing your assets and transactions.',
  },
  {
    title: 'AI-Driven Consensus',
    desc: 'Proof of Evolutionary Stake (PoES) uses an AI oracle that dynamically adjusts thresholds and rewards, approved by Hypernode guardians.',
  },
  {
    title: 'Evolutionary Islands',
    desc: 'NFX Islands are expansive virtual spaces that grow from 8x8 to infinity. Subdivide into lots, rent spaces, and create worlds within worlds.',
  },
  {
    title: 'Hypernode Guardians',
    desc: 'A decentralized backbone of Hypernodes validates AI proposals, secures the network, and earns tiered rewards based on performance.',
  },
  {
    title: 'Smart Contract NFTs & Tokens',
    desc: 'NFTs and tokens are minted via smart contracts, just like on Ethereum, Polygon, or BSC. Full flexibility—no ties to islands or any specific ecosystem component.',
  },
  {
    title: 'Self-Adapting Economy',
    desc: 'AI determines emission rates based on network conditions. 10% of total supply is pre-mined (100M NFXT); the remaining 90% is distributed through staking rewards and AI-adaptive emission with guardian oversight.',
  },
]

export default function Ecosystem() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section className="ecosystem" id="ecosystem" ref={ref}>
      <div className="ecosystem__bg-glow" />

      <div className="ecosystem__container">
        <div className={`ecosystem__header ${isInView ? 'ecosystem__header--visible' : ''}`}>
          <h2 className="ecosystem__title">Ecosystem</h2>
          <p className="ecosystem__desc">
            A complete ecosystem where AI, guardians, and evolutionary virtual spaces
            converge to create a blockchain that adapts and evolves.
          </p>
        </div>

        <div className="ecosystem__grid">
          {features.map((f, i) => (
            <FeatureCard key={i} feature={f} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ feature, index, isInView }) {
  const [cardRef, cardInView] = useInView({ threshold: 0.2 })

  return (
    <div
      ref={cardRef}
      className={`ecosystem__card ${cardInView ? 'ecosystem__card--visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <h3 className="ecosystem__card-title">{feature.title}</h3>
      <p className="ecosystem__card-desc">{feature.desc}</p>
      <div className="ecosystem__card-glow" />
    </div>
  )
}
