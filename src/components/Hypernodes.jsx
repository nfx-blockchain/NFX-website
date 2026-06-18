import useInView from '../hooks/useInView'
import './Hypernodes.css'

const tiers = [
  { tier: 'Tier 1', mult: '1.0x', latency: '< 200ms', color: '#00f0ff' },
  { tier: 'Tier 2', mult: '1.25x', latency: '< 150ms', color: '#0080ff' },
  { tier: 'Tier 3', mult: '1.5x', latency: '< 100ms', color: '#6000ff' },
  { tier: 'Tier 4', mult: '1.75x', latency: '< 50ms', color: '#9000ff' },
  { tier: 'Tier 5', mult: '2.0x', latency: '< 20ms', color: '#b000ff' },
]

export default function Hypernodes() {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <section className="hypernodes" id="hypernodes" ref={ref}>
      <div className="hypernodes__bg-lines" />
      <div className="hypernodes__container">
        <div className={`hypernodes__header ${isInView ? 'hypernodes__header--visible' : ''}`}>
          <h2 className="hypernodes__title">The Guardian Backbone</h2>
          <p className="hypernodes__desc">
            Hypernodes are the evolutionary step beyond masternodes. They validate AI proposals,
            secure the network backbone, and earn tiered rewards based on performance metrics.
          </p>
        </div>

        <div className="hypernodes__content">
          <div className={`hypernodes__main ${isInView ? 'hypernodes__main--visible' : ''}`}>
            <div className="hypernodes__diagram">
              <div className="hypernodes__diagram-center">
                <div className="hypernodes__diagram-ai">AI</div>
                <div className="hypernodes__diagram-ring" />
                <div className="hypernodes__diagram-ring hypernodes__diagram-ring--2" />
              </div>
              {['HN-1', 'HN-2', 'HN-3', 'HN-4', 'HN-5', 'HN-6'].map((name, i) => (
                <div
                  key={i}
                  className="hypernodes__diagram-node"
                  style={{ '--angle': `${i * 60}deg` }}
                >
                  <div className="hypernodes__diagram-node-dot" />
                  <span className="hypernodes__diagram-node-label">{name}</span>
                </div>
              ))}
              <div className="hypernodes__diagram-line" />
            </div>

            <div className="hypernodes__process">
              <div className="hypernodes__process-step">
                <div className="hypernodes__process-num">01</div>
                <div>
                  <h4 className="hypernodes__process-title">AI Proposes</h4>
                  <p className="hypernodes__process-text">The AI oracle analyzes network conditions and proposes adjustments to parameters, emission rates, or thresholds.</p>
                </div>
              </div>
              <div className="hypernodes__process-connector" />
              <div className="hypernodes__process-step">
                <div className="hypernodes__process-num">02</div>
                <div>
                  <h4 className="hypernodes__process-title">Guardians Vote</h4>
                  <p className="hypernodes__process-text">Hypernodes review and vote on the proposal. Only what the guardians accept is executed—nothing happens without consensus.</p>
                </div>
              </div>
              <div className="hypernodes__process-connector" />
              <div className="hypernodes__process-step">
                <div className="hypernodes__process-num">03</div>
                <div>
                  <h4 className="hypernodes__process-title">Network Adapts</h4>
                  <p className="hypernodes__process-text">Approved changes are applied across the network. The blockchain evolves within the physics of the project.</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`hypernodes__side ${isInView ? 'hypernodes__side--visible' : ''}`}>
            <div className="hypernodes__card">
              <h3 className="hypernodes__card-title">Reward Tiers</h3>
              <p className="hypernodes__card-subtitle">Based on validation latency</p>
              <div className="hypernodes__tiers">
                {tiers.map((t, i) => (
                  <div key={i} className="hypernodes__tier">
                    <span className="hypernodes__tier-badge" style={{ background: t.color }}>{t.tier}</span>
                    <span className="hypernodes__tier-mult">{t.mult}</span>
                    <span className="hypernodes__tier-latency">{t.latency}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hypernodes__card">
              <h3 className="hypernodes__card-title">Requirements</h3>
              <ul className="hypernodes__reqs">
                <li>
                  <span className="hypernodes__req-value">10,000 NFXT</span>
                  <span className="hypernodes__req-label">Minimum Stake</span>
                </li>
                <li>
                  <span className="hypernodes__req-value">1 NFX Island</span>
                  <span className="hypernodes__req-label">Life Link Bond</span>
                </li>
                <li>
                  <span className="hypernodes__req-value">P2P Priority</span>
                  <span className="hypernodes__req-label">Backbone Access</span>
                </li>
              </ul>
            </div>

            <div className="hypernodes__card hypernodes__card--highlight">
              <div className="hypernodes__card-highlight-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#b000ff" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="hypernodes__card-title">15% Reward Share</h3>
              <p className="hypernodes__card-text">
                Hypernodes receive 15% of all block rewards.
                85% goes to stakers. Performance-based tiering
                multiplies your share up to 2x.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
