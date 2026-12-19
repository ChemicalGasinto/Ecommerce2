import { ShieldCheck, Truck, BadgeCheck, RotateCcw, Headset } from 'lucide-react';
import styles from './WhyShopWithUs.module.css';

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    description: 'Every transaction is encrypted end-to-end and PCI-compliant.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'White-glove delivery available, with most items arriving within 1–2 weeks.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Materials',
    description: 'Solid wood, full-grain leather and responsibly sourced fabrics on every piece.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '30-day no-questions-asked returns on eligible items.',
  },
  {
    icon: Headset,
    title: 'Customer Support',
    description: 'A real person replies to your message in under an hour, on average.',
  },
];

export default function WhyShopWithUs() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Why Fernwood</span>
          <h2 className={styles.title}>Why shop with us</h2>
        </div>

        <div className={styles.grid}>
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div className={styles.item} key={title}>
              <div className={styles.iconWrap}>
                <Icon size={22} strokeWidth={1.8} />
              </div>
              <h3 className={styles.itemTitle}>{title}</h3>
              <p className={styles.itemDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
