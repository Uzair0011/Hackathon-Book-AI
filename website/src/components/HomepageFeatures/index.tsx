import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Core Modules',
    description: (
      <>
        Explore foundational concepts from ROS and Gazebo to advanced topics like NVIDIA Isaac and Vision-Language-Action (VLA) models.
      </>
    ),
  },
  {
    title: 'Practical Labs',
    description: (
      <>
        Apply what you learn with hands-on labs and code examples designed to build real-world skills in robotics and AI.
      </>
    ),
  },
  {
    title: 'Capstone Project',
    description: (
      <>
        Integrate your knowledge in a final capstone project where you'll build and deploy a complete Physical AI system.
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4', styles.feature)}>
      <div className={styles.featureCard}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}