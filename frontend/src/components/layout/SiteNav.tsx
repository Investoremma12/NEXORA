import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ActionLink } from '../ui/Action';
import Brand from './Brand';

const itemStyles =
	'rounded-lg px-4 py-2.5 text-sm text-[#6B7280] transition hover:bg-[#F0E7FF] hover:text-[#171B4D]';

export default function SiteNav() {
	const [open, setOpen] = useState(false);
	const closeMenu = () => setOpen(false);

	return (
		<header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-5xl rounded-2xl border border-[#E9E5F5]/80 bg-[#F8F7FF]/90 p-2 shadow-[0_12px_36px_-28px_#21104F] backdrop-blur-xl">
			<div className="flex items-center justify-between">
				<Brand />
				<nav aria-label="Main" className="hidden items-center gap-1 md:flex">
					<Link
						to="/"
						onClick={() => {
							closeMenu();
							window.scrollTo(0, 0);
						}}
						className={`${itemStyles} !text-[#5426A8]`}
					>
						Home
					</Link>
					<Link to="/about" className={itemStyles}>
						About
					</Link>
					<Link to="/login" className={itemStyles}>
						Log In
					</Link>
					<ActionLink to="/signup">Sign Up</ActionLink>
				</nav>
				<button
					type="button"
					onClick={() => setOpen(!open)}
					aria-label={open ? 'Close menu' : 'Open menu'}
					aria-expanded={open}
					className="grid size-11 cursor-pointer place-items-center text-[#171B4D] md:hidden"
				>
					{open ? <X /> : <Menu />}
				</button>
			</div>
			<AnimatePresence>
				{open && (
					<motion.nav
						aria-label="Mobile"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						className="overflow-hidden md:hidden"
					>
						<div className="grid gap-1 pt-2">
							<Link to="/" onClick={closeMenu} className={itemStyles}>
								Home
							</Link>
							<Link to="/about" onClick={closeMenu} className={itemStyles}>
								About
							</Link>
							<Link to="/login" onClick={closeMenu} className={itemStyles}>
								Log In
							</Link>
							<ActionLink
								to="/signup"
								onClick={closeMenu}
								className="mt-1"
							>
								Sign Up
							</ActionLink>
						</div>
					</motion.nav>
				)}
			</AnimatePresence>
		</header>
	);
}
