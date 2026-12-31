import type { ReactNode } from 'react';
import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Reveal({
	children,
	className = '',
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.7, delay, ease }}
		>
			{children}
		</motion.div>
	);
}
