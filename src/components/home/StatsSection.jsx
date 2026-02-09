import { stats } from '../../data/stats';
import { useCounter } from '../../hooks';
import styles from './StatsSection.module.css';

const StatItem = ({ number, suffix, label }) => {
  const { count, ref } = useCounter(number, 2000);

  return (
    <div className={styles.statItem} ref={ref}>
      <div className={styles.number}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className={styles.label}>{label}</div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((stat) => (
            <StatItem
              key={stat.id}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
