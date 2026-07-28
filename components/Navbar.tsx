'use client';

type View = 'solar' | 'shader' | 'canon';

interface NavbarProps {
  active: View;
  onChange: (view: View) => void;
}

export default function Navbar({ active, onChange }: NavbarProps) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', gap: '1rem', padding: '0.75rem 1.5rem',
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
    }}>
      {(['solar', 'shader', 'canon'] as View[]).map((view) => (
        <button
          key={view}
          onClick={() => onChange(view)}
          style={{
            padding: '0.4rem 1rem',
            borderRadius: '6px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 600,
            background: active === view ? '#ffffff' : 'transparent',
            color: active === view ? '#000000' : '#cccccc',
            transition: 'all 0.2s',
          }}
        >
          {view === 'solar' ? 'Solar System' : view === 'shader' ? 'Vertex / Fragment Shader' : 'Canon'}
        </button>
      ))}
    </nav>
  );
}
