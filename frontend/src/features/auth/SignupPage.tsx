import { ArrowUpRight, BookOpen, Lightbulb, Users } from 'lucide-react';
import Reveal from '../../components/ui/Reveal';
import Brand from '../../components/layout/Brand';
import SignupForm from './SignupForm';

const highlights = [
	{ Icon: Users, label: 'Find your people', position: 'left-0 top-[20%]' },
	{ Icon: Lightbulb, label: 'Share new ideas', position: 'right-0 top-[42%]' },
	{ Icon: BookOpen, label: 'Keep growing', position: 'bottom-[12%] left-[8%]' },
];

export default function SignupPage() {
	return (
		<main className="min-h-screen bg-[#F4F3F8] p-3 text-[#19172A] sm:p-6 lg:p-8">
			<div className="mx-auto grid min-h-[calc(100svh-1.5rem)] max-w-[1440px] overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_100px_-52px_rgba(28,20,62,0.45)] sm:min-h-[calc(100svh-3rem)] lg:grid-cols-[1.02fr_0.98fr]">
				<aside className="relative flex min-h-[580px] flex-col overflow-hidden bg-[#17132B] px-7 py-8 text-white sm:px-11 sm:py-10 lg:min-h-0 lg:px-14">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0"
						style={{
							background:
								'radial-gradient(ellipse at 16% 12%, rgba(123, 93, 230, .36), transparent 38%), radial-gradient(ellipse at 92% 78%, rgba(51, 122, 189, .22), transparent 36%)',
						}}
					/>
					<div className="relative z-10 flex h-full flex-col">
						<Brand inverse />

						<div className="my-auto py-14">
							<Reveal>
								<p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C2B6F7]">
									<span className="size-1.5 rounded-full bg-[#A99AFF]" />
									A place to find your people
								</p>
								<h1 className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl xl:text-7xl">
									People make
									<br />
									<span className="bg-gradient-to-r from-[#C8BBFF] via-[#B4C7FF] to-[#8CD9DB] bg-clip-text text-transparent">
										everything
									</span>
									<br />
									better.
								</h1>
								<p className="mt-6 max-w-md text-base leading-7 text-[#C5C1D7] sm:text-lg">
									Meet curious minds, exchange ideas, and make room for what’s
									next — together.
								</p>
							</Reveal>

							<div
								aria-hidden="true"
								className="relative mx-auto mt-12 hidden aspect-[1.65] w-full max-w-lg items-center justify-center sm:flex"
							>
								<div className="absolute inset-[8%] rounded-full border border-white/10" />
								<div className="absolute inset-[20%] rounded-full border border-dashed border-white/15" />
								<div className="absolute inset-[33%] rounded-full border border-white/10" />
								<div className="relative grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br from-[#9B83F5] to-[#5B47B9] text-4xl font-semibold shadow-[0_22px_65px_-20px_rgba(144,115,246,.75)] ring-1 ring-white/30 sm:size-32">
									N
								</div>
								{highlights.map(({ Icon, label, position }) => (
									<div
										key={label}
										className={`absolute ${position} flex items-center gap-2 rounded-full border border-white/10 bg-[#24203C]/85 px-4 py-2.5 text-xs font-medium text-[#E5E1F1] shadow-lg backdrop-blur-xl sm:text-sm`}
									>
										<Icon size={15} className="text-[#B9A9FF]" />
										{label}
									</div>
								))}
							</div>
						</div>

						<div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A7A2BA] sm:text-sm">
							<span>Good things grow together.</span>
							<span className="flex items-center gap-1.5">
								Community, with purpose <ArrowUpRight size={14} />
							</span>
						</div>
					</div>
				</aside>

				<section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-14 xl:px-20">
					<div className="w-full max-w-[440px]">
						<div className="mb-8">
							<p className="mb-3 text-sm font-semibold text-[#725BD4]">
								Your next chapter starts here
							</p>
							<h2 className="text-3xl font-semibold tracking-[-0.05em] text-[#19172A] sm:text-[2.5rem]">
								Create your account
							</h2>
							<p className="mt-3 text-sm leading-6 text-[#777487] sm:text-base">
								A few details, then you’re part of the conversation.
							</p>
						</div>
						<SignupForm />
					</div>
				</section>
			</div>
		</main>
	);
}
