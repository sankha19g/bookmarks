import { useState } from 'react';
import './Grid.css';

const CARDS = [
  {
    id: 1, emoji: '🚀', title: 'Launch Pad', desc: 'Accelerate your projects to orbit', tag: 'New',
    gradient: 'linear-gradient(135deg,#7c3aed,#4f46e5)', glow: 'rgba(124,58,237,0.45)',
    badge: '#7c3aed', badgeLabel: 'Hot', category: 'Featured', meta: '2.4k views',
  },
  {
    id: 2, emoji: '🌊', title: 'Wave Studio', desc: 'Design flows that carry your vision', tag: 'Pro',
    gradient: 'linear-gradient(135deg,#0ea5e9,#06b6d4)', glow: 'rgba(6,182,212,0.4)',
    badge: '#0ea5e9', badgeLabel: 'Pro', category: 'Design', meta: '1.1k views',
  },
  {
    id: 3, emoji: '🌸', title: 'Bloom Kit', desc: 'Beautiful UI components for any project', tag: 'UI',
    gradient: 'linear-gradient(135deg,#ec4899,#f43f5e)', glow: 'rgba(236,72,153,0.4)',
    badge: '#ec4899', badgeLabel: 'UI', category: 'Tools', meta: '3.8k views',
  },
  {
    id: 4, emoji: '⚡', title: 'SpeedForge', desc: 'Build and ship faster than ever before', tag: 'Dev',
    gradient: 'linear-gradient(135deg,#f59e0b,#f97316)', glow: 'rgba(245,158,11,0.4)',
    badge: '#f59e0b', badgeLabel: 'Fast', category: 'Featured', meta: '5.2k views',
  },
  {
    id: 5, emoji: '🧠', title: 'Neural Hub', desc: 'AI-powered intelligence for your apps', tag: 'AI',
    gradient: 'linear-gradient(135deg,#10b981,#059669)', glow: 'rgba(16,185,129,0.4)',
    badge: '#10b981', badgeLabel: 'AI', category: 'AI', meta: '7.0k views',
  },
  {
    id: 6, emoji: '🎨', title: 'ChromaLab', desc: 'Explore infinite color palettes & themes', tag: 'Art',
    gradient: 'linear-gradient(135deg,#a855f7,#8b5cf6)', glow: 'rgba(168,85,247,0.4)',
    badge: '#a855f7', badgeLabel: 'Art', category: 'Design', meta: '2.9k views',
  },
  {
    id: 7, emoji: '🛡️', title: 'VaultGuard', desc: 'Secure your data with advanced encryption', tag: 'Sec',
    gradient: 'linear-gradient(135deg,#3b82f6,#1d4ed8)', glow: 'rgba(59,130,246,0.4)',
    badge: '#3b82f6', badgeLabel: 'Safe', category: 'Tools', meta: '1.6k views',
  },
  {
    id: 8, emoji: '🌍', title: 'GlobalNet', desc: 'Connect with creators around the world', tag: 'Social',
    gradient: 'linear-gradient(135deg,#14b8a6,#0d9488)', glow: 'rgba(20,184,166,0.4)',
    badge: '#14b8a6', badgeLabel: 'Live', category: 'Featured', meta: '4.3k views',
  },
  {
    id: 9, emoji: '📊', title: 'DataPulse', desc: 'Real-time analytics and live dashboards', tag: 'Data',
    gradient: 'linear-gradient(135deg,#f472b6,#ec4899)', glow: 'rgba(244,114,182,0.4)',
    badge: '#f472b6', badgeLabel: 'Live', category: 'AI', meta: '3.1k views',
  },
  {
    id: 10, emoji: '🔮', title: 'CrystalCore', desc: 'Predict trends before they happen', tag: 'New',
    gradient: 'linear-gradient(135deg,#818cf8,#6366f1)', glow: 'rgba(129,140,248,0.4)',
    badge: '#818cf8', badgeLabel: 'Beta', category: 'AI', meta: '920 views',
  },
  {
    id: 11, emoji: '🎮', title: 'GameForge', desc: 'Build immersive interactive experiences', tag: 'Game',
    gradient: 'linear-gradient(135deg,#fb923c,#ef4444)', glow: 'rgba(251,146,60,0.4)',
    badge: '#fb923c', badgeLabel: 'Fun', category: 'Tools', meta: '6.7k views',
  },
  {
    id: 12, emoji: '🌙', title: 'Nightscape', desc: 'Dark-mode first design ecosystem', tag: 'Dark',
    gradient: 'linear-gradient(135deg,#475569,#1e293b)', glow: 'rgba(71,85,105,0.5)',
    badge: '#64748b', badgeLabel: 'Dark', category: 'Design', meta: '2.2k views',
  },
];

const FILTERS = ['All', 'Featured', 'Design', 'Tools', 'AI'];

export default function Grid() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? CARDS : CARDS.filter(c => c.category === active);

  return (
    <section className="grid-section" id="grid-section">
      <div className="grid-section__header">
        <div>
          <h1 className="grid-section__title">Discover Collections</h1>
          <p className="grid-section__subtitle">Explore handpicked tools, kits, and resources</p>
        </div>
        <span className="grid-section__count">{filtered.length} items</span>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Category filters">
        {FILTERS.map(f => (
          <button
            key={f}
            role="tab"
            aria-selected={active === f}
            id={`filter-tab-${f.toLowerCase()}`}
            className={`filter-tab${active === f ? ' active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid" role="list">
        {filtered.map((card, i) => (
          <article
            key={card.id}
            className="glass-card"
            role="listitem"
            id={`grid-card-${card.id}`}
            style={{
              '--card-glow': card.glow,
              animationDelay: `${i * 55}ms`,
            }}
            tabIndex={0}
            aria-label={card.title}
          >
            <span className="card__tag">{card.tag}</span>

            <div
              className="card__icon-wrap"
              style={{ background: card.gradient, boxShadow: `0 8px 24px ${card.glow}` }}
            >
              {card.emoji}
            </div>

            <h2 className="card__title">{card.title}</h2>
            <p className="card__desc">{card.desc}</p>

            <div className="card__footer">
              <span className="card__meta">{card.meta}</span>
              <span
                className="card__badge"
                style={{ background: card.badge, boxShadow: `0 0 10px ${card.glow}` }}
              >
                {card.badgeLabel}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
