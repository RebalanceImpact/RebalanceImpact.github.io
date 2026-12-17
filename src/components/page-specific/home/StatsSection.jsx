import { Container } from '../../ui';
import { StatCounter } from '../../shared';

/** Counting figures on a deep green band: stats [{ value, suffix, label }]. */
const StatsSection = ({ stats }) => (
  <section className="py-20 md:py-28 bg-forest-deep relative overflow-hidden">
    <div className="absolute inset-0 noise-overlay" />
    <Container className="relative z-10">
      <div className={`grid grid-cols-2 ${stats.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'} gap-8 md:gap-12`}>
        {stats.map((stat) => (
          <StatCounter
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            theme="dark"
          />
        ))}
      </div>
    </Container>
  </section>
);

export default StatsSection;
