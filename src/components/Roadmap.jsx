import { useState } from 'react'
import useInView from '../hooks/useInView'
import './Roadmap.css'

const milestones = [
  {
    phase: 'Marco 0',
    title: 'Preparation',
    status: 'completed',
    items: ['Repository structure', 'Dependencies installed', 'Config files created'],
  },
  {
    phase: 'Marco 1',
    title: 'PoES Simulator',
    status: 'completed',
    items: ['Evolution Shares simulation', 'Dynamic threshold validation', '10,000 cycle test'],
  },
  {
    phase: 'Marco 2',
    title: 'C++ Core',
    status: 'completed',
    items: ['Consensus module (ES, threshold)', 'P2P module (libp2p, GossipSub)', 'Storage (RocksDB + Merkle)', 'VM (QuickJS for TS contracts)'],
  },
  {
    phase: 'Marco 3',
    title: 'API & SDK Go',
    status: 'completed',
    items: ['REST API (tx, state, block)', 'CLI: wallet, stake, hypernode', 'SDK library for external apps', 'CGo bindings to C++ core'],
  },
  {
    phase: 'Marco 4',
    title: 'Smart Contracts',
    status: 'completed',
    items: ['NFXIsland.ts complete contract', 'NFT & token smart contract templates', 'Evolution logic based on activity', 'Terrain/Lot REST endpoints'],
  },
  {
    phase: 'Marco 5',
    title: 'Launch Testnet',
    status: 'active',
    items: ['4-node local testnet', 'PoES block generation', 'Reward distribution (15/85)', 'RocksDB persistence', 'Prometheus metrics'],
  },
  {
    phase: 'Marco 6',
    title: 'Polish & Docs',
    status: 'upcoming',
    items: ['Architecture diagrams', 'API reference docs', 'Deployment guides', 'CI/CD GitHub Actions'],
  },
  {
    phase: 'Marco 7',
    title: 'Release v0.1.0-alpha',
    status: 'upcoming',
    items: ['Full documentation (EN/PT)', 'Cross-platform binaries', '10-node testnet validation', 'TPS > 10, sync < 1min'],
  },
]

const statusMeta = {
  completed: { color: '#00f0ff', glow: 'rgba(0, 240, 255, 0.15)', label: 'Completed', icon: '✓' },
  active: { color: '#b000ff', glow: 'rgba(176, 0, 255, 0.15)', label: 'In Progress', icon: '→' },
  upcoming: { color: 'rgba(255,255,255,0.25)', glow: 'rgba(255,255,255,0.03)', label: 'Upcoming', icon: '○' },
}

export default function Roadmap() {
  const [ref, isInView] = useInView({ threshold: 0.05 })
  const [expanded, setExpanded] = useState(null)

  return (
    <section className="roadmap" id="roadmap" ref={ref}>
      <div className="roadmap__container">
        <div className={`roadmap__header ${isInView ? 'roadmap__header--visible' : ''}`}>
          <h2 className="roadmap__title">From Genesis to Evolution</h2>
          <p className="roadmap__desc">
            A methodical journey from core consensus to full testnet deployment,
            building the infrastructure for a self-evolving blockchain.
          </p>
        </div>

        <div className="roadmap__track">
          <div className="roadmap__track-line">
            <div
              className="roadmap__track-progress"
              style={{ height: `${(milestones.filter(m => m.status === 'completed').length / milestones.length) * 100}%` }}
            />
          </div>

          {milestones.map((m, i) => {
            const meta = statusMeta[m.status]
            const isExpanded = expanded === i
            return (
              <div
                key={i}
                className={`roadmap__phase roadmap__phase--${m.status} ${isExpanded ? 'roadmap__phase--expanded' : ''} ${isInView ? 'roadmap__phase--visible' : ''}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="roadmap__phase-marker">
                  <div
                    className="roadmap__phase-dot"
                    style={{ background: meta.color, boxShadow: `0 0 12px ${meta.glow}` }}
                  />
                  {m.status === 'active' && (
                    <div className="roadmap__phase-pulse" style={{ borderColor: meta.color }} />
                  )}
                </div>

                <div className="roadmap__phase-card" onClick={() => setExpanded(isExpanded ? null : i)}>
                  <div className="roadmap__phase-card-top">
                    <span className="roadmap__phase-number" style={{ color: meta.color }}>
                      {String(i).padStart(2, '0')}
                    </span>
                    <div className="roadmap__phase-card-info">
                      <span className="roadmap__phase-label">{m.phase}</span>
                      <h3 className="roadmap__phase-title">{m.title}</h3>
                    </div>
                    <span className={`roadmap__phase-badge roadmap__phase-badge--${m.status}`}>
                      {meta.label}
                    </span>
                    <span className={`roadmap__phase-chevron ${isExpanded ? 'roadmap__phase-chevron--open' : ''}`}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 5l4 4 4-4"/>
                      </svg>
                    </span>
                  </div>

                  <div className={`roadmap__phase-body ${isExpanded ? 'roadmap__phase-body--open' : ''}`}>
                    <ul className="roadmap__phase-items">
                      {m.items.map((item, j) => (
                        <li key={j} className="roadmap__phase-item">
                          <span className="roadmap__phase-item-icon" style={{ color: meta.color }}>{meta.icon}</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
