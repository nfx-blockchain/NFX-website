import useInView from '../hooks/useInView'
import './Token.css'

export default function Token() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  const specs = [
    { label: 'Name', value: 'NFX Chain Token' },
    { label: 'Symbol', value: 'NFXT' },
    { label: 'Type', value: 'Native Utility' },
    { label: 'Decimals', value: '8' },
    { label: 'Max Supply', value: '1,000,000,000' },
    { label: 'Pre-mined', value: '100,000,000 (10%)' },
    { label: 'Emission', value: 'Staking Rewards (5% APY)' },
  ]

  const consensusPhases = [
    {
      phase: 'Phase 1',
      range: 'Blocks 0 – 5,000',
      name: 'Evolutionary PoW',
      desc: 'SHA-3 quantum-resistant mining. 100 NFXT per block. Bootstraps initial distribution and network security.',
      color: '#00f0ff',
      reward: '100 NFXT/block',
    },
    {
      phase: 'Phase 2',
      range: 'Blocks 5,001 – 50,000',
      name: 'Proof of Stake',
      desc: 'Transition to staking delegations. Proposers selected by Evolution Shares. Network shifts from mining to validation.',
      color: '#6000ff',
      reward: '5% APY',
    },
    {
      phase: 'Phase 3',
      range: 'Blocks 50,001+',
      name: 'Proof of Evolutionary Stake',
      desc: 'AI-driven consensus with guardian approval. Dynamic thresholds, adaptive emission, and self-regulating economy.',
      color: '#b000ff',
      reward: 'AI-adjusted',
    },
  ]

  const utilities = [
    { icon: '⟐', title: 'Gas & Fees', desc: 'Pay for transactions, smart contract execution, and network operations' },
    { icon: '⬡', title: 'Staking', desc: 'Delegate NFXT to validators and earn Evolution Share rewards' },
    { icon: '◈', title: 'Smart Contracts', desc: 'Deploy contracts, mint NFTs and tokens—full flexibility like Ethereum, Polygon, or BSC' },
    { icon: '⊗', title: 'Hypernode Bond', desc: 'Lock 10,000 NFXT to run a Hypernode and earn tiered guardian rewards' },
    { icon: '◎', title: 'Governance', desc: 'Vote on proposals that shape the network and its evolutionary path' },
  ]

  return (
    <section className="token" id="token" ref={ref}>
      <div className="token__container">
        <div className={`token__header ${isInView ? 'token__header--visible' : ''}`}>
      <h2 className="token__title">The Native Fuel of NFX Chain</h2>
      <p className="token__desc">
        NFXT is not an ERC-20 token. It is the native utility token of NFX Chain—
        powering gas, staking, smart contract deployment, and governance with AI-adaptive emission.
      </p>
        </div>

        <div className="token__layout">
          <div className={`token__left ${isInView ? 'token__left--visible' : ''}`}>
            <div className="token__specs-card">
              <h3 className="token__specs-title">Token Specifications</h3>
              <div className="token__specs-grid">
                {specs.map((s, i) => (
                  <div key={i} className="token__spec">
                    <span className="token__spec-label">{s.label}</span>
                    <span className="token__spec-value">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="token__utilities">
              <h3 className="token__specs-title">Utility</h3>
              <div className="token__utility-grid">
                {utilities.map((u, i) => (
                  <div key={i} className="token__utility">
                    <span className="token__utility-icon">{u.icon}</span>
                    <div>
                      <h4 className="token__utility-title">{u.title}</h4>
                      <p className="token__utility-desc">{u.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`token__right ${isInView ? 'token__right--visible' : ''}`}>
            <h3 className="token__specs-title" style={{ marginBottom: '1.5rem' }}>Consensus Evolution</h3>
            <div className="token__phases">
              {consensusPhases.map((p, i) => (
                <div key={i} className="token__phase">
                  <div className="token__phase-header">
                    <span className="token__phase-badge" style={{ color: p.color, borderColor: p.color }}>
                      {p.phase}
                    </span>
                    <span className="token__phase-range">{p.range}</span>
                  </div>
                  <h4 className="token__phase-name">{p.name}</h4>
                  <p className="token__phase-desc">{p.desc}</p>
                  <div className="token__phase-reward" style={{ color: p.color }}>
                    {p.reward}
                  </div>
                  {i < consensusPhases.length - 1 && <div className="token__phase-connector" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
