// Horizontal stat card row used on overview-style pages such as profile and dashboard.
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import StatCard from '@/components/ui/StatCard';

const StatRow = ({ items }) => {
  const scope = useRef(null);

  useGSAP(
    () => {
      gsap.from('[data-stat-card]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
      });
    },
    { scope },
  );

  return (
    <div ref={scope} className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} data-stat-card>
          <StatCard {...item} />
        </div>
      ))}
    </div>
  );
};

export default StatRow;
