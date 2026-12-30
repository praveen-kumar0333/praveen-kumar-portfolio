import { DISCIPLINE_ITEMS } from '../../data/portfolioData';
import './SectionDivider.css';

export default function SectionDivider() {
  const repeated = [...DISCIPLINE_ITEMS, ...DISCIPLINE_ITEMS];

  return (
    <div className="divider-ribbon" aria-hidden="true">
      <div className="divider-ribbon__track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="divider-ribbon__item">
            <span>{item}</span>
            <span className="divider-ribbon__sep">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
