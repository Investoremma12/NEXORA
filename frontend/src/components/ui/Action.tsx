import type { ButtonHTMLAttributes } from 'react';
import { Link, type LinkProps } from 'react-router';

type ActionVariant = 'primary' | 'secondary';

const actionStyles: Record<ActionVariant, string> = {
	primary:
		'nexora-action inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5',
	secondary:
		'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E9E5F5] bg-white/80 px-6 py-3 text-sm font-semibold text-[#171B4D] transition hover:-translate-y-0.5 hover:border-[#9872F5] hover:bg-[#F0E7FF]',
};

type ActionLinkProps = LinkProps & { variant?: ActionVariant };

export function ActionLink({
	variant = 'primary',
	className = '',
	...props
}: ActionLinkProps) {
	return (
		<Link
			{...props}
			className={`${actionStyles[variant]} ${className}`}
		/>
	);
}

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ActionVariant;
};

export function ActionButton({
	variant = 'primary',
	className = '',
	type = 'button',
	...props
}: ActionButtonProps) {
	return (
		<button
			{...props}
			type={type}
			className={`${actionStyles[variant]} ${className}`}
		/>
	);
}
