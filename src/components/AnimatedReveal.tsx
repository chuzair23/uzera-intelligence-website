import { motion, useReducedMotion } from 'motion/react';

type AnimatedRevealProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  offset?: { start: string; end: string };
};

export function AnimatedReveal({
  children,
  delay = 0,
  duration = 0.7,
  once = true,
  className = '',
  offset = { start: '0.15', end: '0.9' },
}: AnimatedRevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration, delay, ease: 'expoOut' },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedReveal;
