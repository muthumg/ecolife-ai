import { ArrowUpRight, Droplets, Earth, Leaf } from 'lucide-react';

type ImpactCardsProps = {
  greenActions: number;
};

export default function ImpactCards({ greenActions }: ImpactCardsProps) {
  const impacts = [
    {
      label: 'Carbon footprint',
      value: 'Not calculated',
      detail: 'Complete your first assessment',
      icon: Earth,
      tone: 'mint',
      tag: 'ASSESSMENT',
    },
    {
      label: 'Water saved',
      value: '0 L',
      detail: 'Your tracked savings will show here',
      icon: Droplets,
      tone: 'blue',
      tag: 'LIFETIME',
    },
    {
      label: 'Green actions',
      value: String(greenActions),
      detail: greenActions > 0 ? 'Challenges completed' : 'Your journey starts here',
      icon: Leaf,
      tone: 'lime',
      tag: 'COMPLETED',
    },
  ];

  return (
    <section className="impact-section" id="impact">
      <div className="section-heading-row">
        <div>
          <p className="section-overline">YOUR PLANET PULSE</p>
          <h2>Your environmental impact</h2>
          <p className="section-subtitle">
            A snapshot of the positive changes you're making.
          </p>
        </div>
        <span className="data-label"><span /> LIVE PERSONAL TRACKER</span>
      </div>

      <div className="impact-grid">
        {impacts.map(({ label, value, detail, icon: Icon, tone, tag }) => (
          <article className="impact-card" key={label}>
            <div className="impact-card-top">
              <div className={`impact-icon ${tone}`}><Icon size={21} strokeWidth={1.9} /></div>
              <span className="impact-tag">{tag}</span>
            </div>
            <p className="card-label">{label}</p>
            <h3 className={value === 'Not calculated' ? 'value-muted' : ''}>{value}</h3>
            <div className="impact-card-bottom">
              <p className="card-detail">{detail}</p>
              <ArrowUpRight size={16} />
            </div>
          </article>
        ))}
      </div>
      <p className="honesty-note">
        Your impact figures will be calculated from the activities you record. No estimated savings are shown as verified results.
      </p>
    </section>
  );
}
