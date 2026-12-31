import { Link } from 'react-router';
import Brand from './Brand';

const columns: Record<string, [string, string?][]> = {
	Explore: [
		['Home', '/'],
		['About', '/about'],
		['Sign Up', '/signup'],
		['Log In', '/login'],
	],
	Discover: [
		['Community', '/#community'],
		['Learning Hub', '/#learning'],
		['Features', '/#features'],
	],
	'Legal and Support': [
		['Contact'],
		['Privacy Policy'],
		['Terms of Service'],
		['Community Guidelines'],
	],
};

export default function SiteFooter() {
	return (
		<footer className="overflow-hidden pt-20 pb-6">
			<div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
				<div>
					<Brand />
					<p className="mt-4 text-sm leading-6 text-[#6B7280]">
						Connecting people. Growing together. Creating opportunities.
					</p>
				</div>
				{Object.entries(columns).map(([heading, links]) => (
					<div key={heading}>
						<h3 className="mb-4 font-semibold text-[#171B4D]">{heading}</h3>
						<ul className="space-y-3 text-sm text-[#6B7280]">
							{links.map(([label, to]) => (
								<li key={label}>
									{to ? (
										<Link to={to} className="hover:text-[#5426A8]">
											{label}
										</Link>
									) : (
										<span>{label} (coming soon)</span>
									)}
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
			<p
				aria-hidden
				className="nexora-wordmark mt-12 text-center text-[19vw] leading-none font-bold tracking-[-0.06em] xl:text-[15rem]"
			>
				NEXORA
			</p>
			<p className="border-t border-[#E9E5F5] pt-5 text-xs text-[#6B7280]">
				© {new Date().getFullYear()} Nexora. All rights reserved.
			</p>
		</footer>
	);
}
