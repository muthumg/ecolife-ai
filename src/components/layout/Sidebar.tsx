import {
  BarChart3,
  ChartNoAxesCombined,
  LayoutDashboard,
  Leaf,
  Recycle,
  Target,
} from 'lucide-react';

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Carbon footprint', icon: ChartNoAxesCombined, active: false },
  { label: 'Waste assistant', icon: Recycle, active: false },
  { label: 'Green challenges', icon: Target, active: false },
  { label: 'My progress', icon: BarChart3, active: false },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="brand" href="#dashboard" aria-label="EcoLife AI home">
        <span className="brand-mark"><Leaf size={22} strokeWidth={2.5} /></span>
        <span>EcoLife <strong>AI</strong></span>
      </a>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon, active }) => (
          <a
            className={`nav-link${active ? ' active' : ''}`}
            href={active ? '#dashboard' : '#coming-soon'}
            key={label}
            aria-current={active ? 'page' : undefined}
            onClick={(event) => {
              if (!active) event.preventDefault();
            }}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{label}</span>
            {!active && label !== 'Dashboard' && (
              <span className="nav-soon">Soon</span>
            )}
          </a>
        ))}
      </nav>

      <div className="sidebar-note">
        <div className="sidebar-note-icon"><Leaf size={18} /></div>
        <p className="sidebar-note-title">Small steps matter.</p>
        <p>Every positive action is a step towards a healthier planet.</p>
      </div>

      <div className="sidebar-bottom">MADE FOR A GREENER TOMORROW</div>
    </aside>
  );
}
