import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

function VoiceDetectionInteractiveDemo() {
  const [sample, setSample] = useState('human');
  const bars =
    sample === 'human'
      ? [28, 46, 68, 52, 82, 44, 60, 74, 38, 64, 50, 34]
      : [42, 44, 72, 74, 70, 68, 72, 70, 44, 42, 40, 38];

  return (
    <div style={{ display: 'grid', gap: '0.9rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button
          type="button"
          className={`skill-tab ${sample === 'human' ? 'skill-tab--active' : ''}`}
          onClick={() => setSample('human')}
        >
          Sample A · Upload Audio
        </button>
        <button
          type="button"
          className={`skill-tab ${sample === 'synthetic' ? 'skill-tab--active' : ''}`}
          onClick={() => setSample('synthetic')}
        >
          Sample B · Live Mic Segment
        </button>
      </div>

      <div
        style={{
          background: '#FFFFFF',
          padding: '1rem',
          borderRadius: '12px',
          border: '1px solid rgba(16,24,40,0.14)',
          display: 'grid',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <strong>Waveform &amp; Segment-Level Inspection</strong>
          <span
            className={`mockup-stat__pill ${
              sample === 'human' ? 'mockup-stat__pill--pos' : 'mockup-stat__pill--neg'
            }`}
          >
            {sample === 'human' ? 'Human Speech' : 'AI-Generated Segment'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            height: '72px',
            padding: '0.6rem',
            background: '#F5F3ED',
            borderRadius: '10px',
            border: '1px solid rgba(16,24,40,0.12)',
          }}
          aria-hidden="true"
        >
          {bars.map((height, idx) => (
            <span
              key={idx}
              style={{
                flex: 1,
                height: `${height}%`,
                borderRadius: '999px',
                background: sample === 'synthetic' && idx >= 2 && idx <= 7 ? '#FF7657' : '#2457E8',
              }}
            />
          ))}
        </div>

        <div style={{ fontSize: '0.84rem', color: '#344054' }}>
          Model Stack: <strong>Wav2Vec2 / HuBERT</strong> · ONNX Speech Emotion &amp; Prosody Pipeline
        </div>
      </div>
    </div>
  );
}

function SentimentInteractiveDemo() {
  const [input, setInput] = useState(
    'The interface feels clean, intuitive, and easy to navigate!'
  );

  const positiveWords = ['clean', 'great', 'love', 'intuitive', 'fast', 'helpful', 'good', 'easy', 'awesome', 'excellent'];
  const negativeWords = ['slow', 'broken', 'bad', 'confusing', 'error', 'hard', 'poor', 'lag', 'crash', 'issue'];

  const tokens = input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let score = 0;
  tokens.forEach((word) => {
    if (positiveWords.includes(word)) score += 1;
    if (negativeWords.includes(word)) score -= 1;
  });

  const label = score > 0 ? 'Positive' : score < 0 ? 'Negative' : 'Neutral';

  return (
    <div style={{ display: 'grid', gap: '0.85rem' }}>
      <label htmlFor="sentiment-sample-input" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
        Test Sample Brand Feedback (Interactive UI Preview):
      </label>
      <textarea
        id="sentiment-sample-input"
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: '0.75rem',
          borderRadius: '10px',
          border: '1.5px solid rgba(16,24,40,0.28)',
          background: '#FFFFFF',
        }}
      />
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          background: '#FFFFFF',
          padding: '0.85rem 1rem',
          borderRadius: '10px',
          border: '1px solid rgba(16,24,40,0.14)',
        }}
      >
        <div>
          <span style={{ fontSize: '0.78rem', color: '#344054', display: 'block' }}>
            Preprocessed Tokens: {tokens.length}
          </span>
          <strong>3-Class Output: {label}</strong>
        </div>
        <span
          className={`mockup-stat__pill ${
            label === 'Positive'
              ? 'mockup-stat__pill--pos'
              : label === 'Negative'
                ? 'mockup-stat__pill--neg'
                : 'mockup-stat__pill--neu'
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function WasteScheduleInteractiveDemo() {
  const [selectedSlot, setSelectedSlot] = useState('All');
  const routes = [
    { zone: 'Zone A — Central Ward', slot: 'Morning', category: 'Organic & General' },
    { zone: 'Zone B — Market Corridor', slot: 'Afternoon', category: 'Recyclables' },
    { zone: 'Zone C — Residential North', slot: 'Evening', category: 'General Pickup' },
  ];

  const filtered =
    selectedSlot === 'All' ? routes : routes.filter((route) => route.slot === selectedSlot);

  return (
    <div style={{ display: 'grid', gap: '0.85rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {['All', 'Morning', 'Afternoon', 'Evening'].map((slot) => (
          <button
            key={slot}
            type="button"
            className={`skill-tab ${selectedSlot === slot ? 'skill-tab--active' : ''}`}
            onClick={() => setSelectedSlot(slot)}
          >
            {slot}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gap: '0.55rem' }}>
        {filtered.map((item) => (
          <div
            key={item.zone}
            style={{
              background: '#FFFFFF',
              padding: '0.8rem 1rem',
              borderRadius: '10px',
              border: '1px solid rgba(16,24,40,0.15)',
              borderLeft: '4px solid #2457E8',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <strong>{item.zone}</strong>
              <div style={{ fontSize: '0.84rem', color: '#344054' }}>{item.category}</div>
            </div>
            <span className="tech-tag" style={{ background: '#F5F3ED', color: '#101828', borderColor: 'rgba(16,24,40,0.2)' }}>
              {item.slot} Shift
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FrontendComponentsInteractiveDemo() {
  const [variant, setVariant] = useState('primary');
  const [emailVal, setEmailVal] = useState('');
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal.trim());

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div
        style={{
          background: '#FFFFFF',
          padding: '1rem',
          borderRadius: '12px',
          border: '1px solid rgba(16,24,40,0.14)',
        }}
      >
        <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.6rem', color: '#2457E8' }}>
          Props-Driven Button Component Preview
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.85rem' }}>
          {['primary', 'coral', 'outline'].map((v) => (
            <button
              key={v}
              type="button"
              className={`skill-tab ${variant === v ? 'skill-tab--active' : ''}`}
              onClick={() => setVariant(v)}
            >
              variant=&quot;{v}&quot;
            </button>
          ))}
        </div>
        <button type="button" className={`btn btn--${variant} btn--sm`}>
          Reusable Button ({variant})
        </button>
      </div>

      <div
        style={{
          background: '#FFFFFF',
          padding: '1rem',
          borderRadius: '12px',
          border: '1px solid rgba(16,24,40,0.14)',
        }}
      >
        <label
          htmlFor="controlled-demo-email"
          style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.45rem' }}
        >
          Controlled Component Validation Demo
        </label>
        <input
          id="controlled-demo-email"
          type="email"
          value={emailVal}
          placeholder="Type an email address to test validation..."
          onChange={(e) => setEmailVal(e.target.value)}
          style={{
            width: '100%',
            padding: '0.65rem 0.85rem',
            borderRadius: '8px',
            border: '1.5px solid rgba(16,24,40,0.25)',
          }}
        />
        <div style={{ fontSize: '0.82rem', marginTop: '0.45rem', color: isValidEmail ? '#2457E8' : '#344054' }}>
          {emailVal.length === 0
            ? 'Waiting for input...'
            : isValidEmail
              ? 'Valid email format detected.'
              : 'Enter a valid email format (e.g. name@example.com).'}
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="section-kicker" style={{ marginBottom: '0.35rem' }}>
              Project {project.number} · {project.category}
            </span>
            <h3 id="modal-project-title" style={{ fontSize: '1.6rem', fontWeight: 700 }}>
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project preview"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-notice">
          <strong>Interactive Interface Preview:</strong> Exploring the frontend interaction pattern for this project. Add a deployed <code>liveUrl</code> in <code>src/data/portfolioData.js</code> to link directly to an external hosting URL.
        </div>

        {project.mockupType === 'voice' && <VoiceDetectionInteractiveDemo />}
        {project.mockupType === 'sentiment' && <SentimentInteractiveDemo />}
        {project.mockupType === 'waste' && <WasteScheduleInteractiveDemo />}
        {project.mockupType === 'frontend' && <FrontendComponentsInteractiveDemo />}

        <div style={{ marginTop: '1.25rem', display: 'grid', gap: '0.45rem' }}>
          {project.highlights.map((item) => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <CheckCircle2 size={16} color="#2457E8" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--navy btn--sm"
          >
            <GithubIcon size={16} />
            <span>Open GitHub</span>
          </a>
          <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
