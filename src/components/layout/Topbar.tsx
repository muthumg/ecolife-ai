import { Bell, ChevronDown, Leaf } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <p className="topbar-kicker">YOUR SPACE</p>
          <h1 className="topbar-title">Dashboard</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
        <button className="profile-button">
          <span className="profile-avatar"><Leaf size={17} /></span>
          <span className="profile-name">Eco Explorer</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}
