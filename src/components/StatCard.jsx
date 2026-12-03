
import {
  TrendingUp,
  Truck,
  PackageCheck,
  FileText,
} from "lucide-react";

const icons = {
  blue: FileText,
  green: Truck,
  purple: PackageCheck,
  orange: TrendingUp,
};

function StatCard({ title, value, variation, description, type }) {
  const Icon = icons[type];

  return (
    <article className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__title">{title}</span>

        <div className={`stat-card__icon ${type}`}>
          <Icon size={20} />
        </div>
      </div>

      <h2 className="stat-card__value">{value}</h2>

      <div className="stat-card__footer">
        <span className="stat-card__variation">{variation}</span>
        <span>{description}</span>
      </div>
    </article>
  );
}

export default StatCard;
