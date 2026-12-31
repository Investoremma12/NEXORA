import { useEffect } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
	ArrowUpRight,
	Check,
	HeartHandshake,
	Lightbulb,
	Link2,
	ShieldCheck,
	Sparkles,
	Sprout,
	Users,
	type LucideIcon,
} from 'lucide-react';
import SiteFooter from '../components/layout/SiteFooter';
import SiteNav from '../components/layout/SiteNav';
import { ActionLink } from '../components/ui/Action';
import Reveal from '../components/ui/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import '../features/landing/landing.css';
import { landingPhotoUrl } from '../features/landing/imageUrl';
import useSmoothScroll from '../hooks/useSmoothScroll';

const missionPoints = [
	'Encourage meaningful human connections.',
	'Make knowledge and learning more accessible.',
	'Create an environment for sharing ideas and experiences.',
	'Encourage collaboration and personal development.',
];

const values: [LucideIcon, string, string][] = [
	[
		Link2,
		'Meaningful Connections',
		'We believe genuine relationships are more valuable than collecting contacts or followers.',
	],
	[
		Sprout,
		'Continuous Growth',
		'We encourage curiosity, learning, improvement, and the courage to explore new possibilities.',
	],
	[
		Users,
		'Collaboration',
		'We believe people can achieve meaningful things when they share ideas, knowledge, and experiences.',
	],
	[
		Lightbulb,
		'Creativity and Innovation',
		'We welcome fresh perspectives, original ideas, experimentation, and the desire to create.',
	],
	[
		HeartHandshake,
		'Support and Encouragement',
		'We want people to feel supported, respected, and encouraged throughout their journeys.',
	],
	[
		ShieldCheck,
		'Respect and Integrity',
		'We value honesty, respect for different perspectives, accountability, and responsible participation.',
	],
];

const people = [
	[
		'Developers',
		'Building technology, creating applications, and solving problems.',
	],
	[
		'Designers',
		'Creating visual experiences, exploring creativity, and bringing ideas to life.',
	],
	[
		'Entrepreneurs and Makers',
		'Building businesses, developing products, and exploring new ideas.',
	],
	[
		'Learners',
		'Exploring interests, discovering passions, and developing new skills.',
	],
	[
		'Creatives',
		'Writers, photographers, artists, content creators, and other creative individuals.',
	],
];

const steps = [
	[
		'Discover Your Community',
		"Create your profile, introduce your interests, and let people understand what you're passionate about.",
	],
	[
		'Connect With People',
		'Discover individuals with shared interests, experiences, and ambitions. Start meaningful conversations.',
	],
	[
		'Learn and Share',
		'Share your journey, exchange knowledge, participate in discussions, and explore learning opportunities.',
	],
	[
		'Grow and Create',
		'Build relationships, explore collaborations, exchange opportunities, and work towards meaningful goals.',
	],
];

const distinctions = [
	'People before popularity.',
	'Meaningful interaction over empty engagement.',
	'Shared growth over unnecessary competition.',
	'Learning and collaboration alongside connection.',
	'A community where beginners and experienced individuals can both contribute.',
];

const standards = [
	'Respectful and constructive conversations.',
	'Authentic identities and honest representation.',
	'Sharing knowledge without looking down on beginners.',
	'Respecting different backgrounds and perspectives.',
	'Responsible collaboration and communication.',
	'Maintaining a safe and welcoming environment.',
];

const dots = [
	[200, 50],
	[330, 140],
	[290, 290],
	[110, 290],
	[70, 140],
];

function GrowthNetwork() {
	return (
		<div
			role="img"
			aria-label="People connected around a shared centre"
			className="relative mx-auto grid aspect-square w-full max-w-md place-items-center"
		>
			<motion.div
				aria-hidden="true"
				animate={{ rotate: 360 }}
				transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
				className="absolute inset-[5%] rounded-full border border-dashed border-white/25"
			/>
			<motion.div
				aria-hidden="true"
				animate={{ rotate: -360 }}
				transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
				className="absolute inset-[17%] rounded-full border border-[#C5E4FF]/15"
			/>
			<motion.div
				aria-hidden="true"
				animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.55, 0.3] }}
				transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
				className="absolute size-40 rounded-full bg-[#9872F5]/50 blur-3xl"
			/>
			<span className="absolute top-[6%] left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/20 bg-[#21104F]/60 px-3 py-1.5 text-[9px] font-semibold tracking-[0.2em] text-[#E5D9FF]">
				SHARED IDEAS
			</span>
			<span className="absolute bottom-[6%] left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/20 bg-[#21104F]/60 px-3 py-1.5 text-[9px] font-semibold tracking-[0.2em] text-[#E5D9FF]">
				SHARED GROWTH
			</span>
			<svg
				viewBox="0 0 400 340"
				className="relative z-10 w-full max-w-md overflow-visible"
				fill="none"
				aria-hidden="true"
			>
				{dots.map(([x, y], index) => (
					<g key={index}>
						<motion.path
							d={`M200 180 L${x} ${y}`}
							stroke="#C5E4FF"
							strokeWidth="1.5"
							strokeDasharray="4 7"
							initial={{ pathLength: 0, opacity: 0 }}
							whileInView={{ pathLength: 1, opacity: 0.75 }}
							viewport={{ once: true }}
							transition={{ duration: 1, delay: index * 0.15 }}
						/>
						<motion.circle
							cx={x}
							cy={y}
							r={20 + (index % 2) * 8}
							fill="#6D4AFF"
							stroke="#C5E4FF"
							strokeWidth="1.5"
							initial={{ scale: 0 }}
							whileInView={{ scale: 1 }}
							viewport={{ once: true }}
							transition={{ type: 'spring', delay: 0.6 + index * 0.15 }}
						/>
					</g>
				))}
				<motion.circle
					cx="200"
					cy="180"
					r="52"
					stroke="#C5E4FF"
					strokeWidth="1"
					initial={{ scale: 0.7, opacity: 0 }}
					whileInView={{ scale: 1, opacity: 0.45 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.5 }}
				/>
				<circle cx="200" cy="180" r="42" fill="#21104F" stroke="#C5E4FF" />
				<text
					x="200"
					y="186"
					fill="#FFFFFF"
					fontSize="16"
					fontWeight="600"
					letterSpacing="3"
					textAnchor="middle"
				>
					NEXORA
				</text>
				<circle cx="200" cy="205" r="3" fill="#C5E4FF" />
			</svg>
		</div>
	);
}

export default function AboutPage() {
	useSmoothScroll();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<MotionConfig reducedMotion="user">
			<div className="nx min-h-screen overflow-x-clip">
				<SiteNav />
				<div className="mx-auto max-w-7xl px-4 pt-24 sm:px-8">
					<main className="space-y-28 sm:space-y-40">
						<section
							className="relative overflow-hidden rounded-[2rem] px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-12"
							style={{ background: 'var(--nexora-gradient-main)' }}
						>
							<div className="nx-glow" />
							<div className="nx-floor" />
							<div className="relative grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-2">
								<div className="relative z-10 text-center lg:text-left">
									<motion.span
										initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
										animate={{ opacity: 1, scale: 1, rotate: 0 }}
										transition={{ duration: 0.55 }}
										className="mx-auto mb-6 grid size-14 place-items-center rounded-2xl border border-white/20 bg-white/10 lg:mx-0"
									>
										<Sparkles />
									</motion.span>
									<p className="text-xs font-semibold tracking-[0.2em] text-[#C5E4FF]">
										GET TO KNOW NEXORA
									</p>
									<motion.h1
										initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
										animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
										transition={{
											duration: 0.8,
											delay: 0.1,
											ease: [0.22, 1, 0.36, 1],
										}}
										className="mx-auto mt-5 max-w-2xl text-4xl leading-[1.02] font-semibold tracking-[-0.05em] text-white sm:text-6xl lg:mx-0 xl:text-7xl"
									>
										More than a platform. A community built for{' '}
										<span className="nexora-highlight">growth.</span>
									</motion.h1>
									<motion.p
										initial={{ opacity: 0, y: 18 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.7, delay: 0.3 }}
										className="mx-auto mt-6 max-w-xl leading-7 text-[#F0E7FF] lg:mx-0"
									>
										Nexora is a community built around people, shared
										interests, meaningful connections, and the desire to grow.
										We believe that when people with different experiences,
										ideas, and ambitions come together, amazing things can
										happen.
									</motion.p>
								</div>
								<motion.div
									initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
									animate={{ opacity: 1, scale: 1, rotate: 0 }}
									transition={{
										duration: 0.9,
										delay: 0.2,
										ease: [0.22, 1, 0.36, 1],
									}}
								>
									<GrowthNetwork />
								</motion.div>
							</div>
						</section>

						<section className="grid items-center gap-12 lg:grid-cols-2">
							<div>
								<SectionTitle
									small="THE STORY BEHIND NEXORA"
									title="It starts with a simple idea: growth is better together."
								/>
								<Reveal className="mt-6 space-y-4 leading-7 text-[#6B7280]">
									<p>
										Everyone has something they're working towards. Someone is
										learning to code, another is exploring design, someone is
										building a business, while another is discovering a
										completely new passion.
									</p>
									<p>
										But sometimes, the challenge isn't finding something to do.
										It's finding the right people to share the journey with.
									</p>
									<p>
										People who understand your interests, challenge your
										thinking, exchange ideas, encourage your progress, and
										inspire you to keep moving forward.
									</p>
									<p>
										Nexora was created around this idea: bringing people
										together in an environment where meaningful connections can
										develop into friendships, learning experiences,
										collaborations, and opportunities.
									</p>
									<p className="text-xl font-semibold text-[#171B4D]">
										We believe that people shouldn't have to grow alone when
										they can grow together.
									</p>
								</Reveal>
							</div>
							<Reveal delay={0.15} className="nexora-panel rounded-3xl p-3">
								<img
									src={landingPhotoUrl('3183172')}
									alt="A team working together, seen from above"
									loading="lazy"
									className="h-96 w-full rounded-2xl object-cover lg:h-[36rem]"
								/>
							</Reveal>
						</section>

						<section
							className="rounded-[2rem] px-6 py-14 sm:px-12"
							style={{ background: 'var(--nexora-gradient-midnight)' }}
						>
							<SectionTitle
								dark
								small="WHAT DRIVES US"
								title="Creating connections that make growth possible."
								text="Our mission is to bring people together through shared interests, ambitions, and experiences, creating an environment where individuals can connect meaningfully, exchange knowledge, support one another, and discover opportunities to grow."
							/>
							<ul className="mt-10 grid gap-3 sm:grid-cols-2">
								{missionPoints.map((point, index) => (
									<li key={point}>
										<Reveal
											delay={index * 0.08}
											className="flex h-full gap-3 rounded-2xl border border-white/20 bg-white/10 p-5 text-white"
										>
											<Check className="shrink-0 text-[#C5E4FF]" size={20} />
											{point}
										</Reveal>
									</li>
								))}
							</ul>
						</section>

						<section className="grid items-center gap-10 rounded-[2rem] bg-[#F0E7FF] px-6 py-14 sm:px-12 lg:grid-cols-[0.9fr_1.1fr]">
							<div>
								<SectionTitle
									small="WHERE WE'RE HEADED"
									title="A world where people grow through the power of connection."
									text="We envision a community where people from different backgrounds and fields can find their place, discover new perspectives, develop their abilities, and create meaningful things together."
								/>
								<p className="mt-6 text-xl leading-8 font-medium text-[#171B4D]">
									A place where a connection can become a friendship, a
									conversation can inspire an idea, and shared knowledge can
									open doors to new possibilities.
								</p>
							</div>
							<Reveal
								delay={0.15}
								className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-7 shadow-[0_24px_60px_-40px_#5426A899] sm:p-10"
							>
								<motion.div
									aria-hidden="true"
									animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
									transition={{
										duration: 5,
										repeat: Infinity,
										ease: 'easeInOut',
									}}
									className="absolute -top-16 -right-16 size-40 rounded-full bg-[#9872F5]/20 blur-2xl"
								/>
								<p className="relative text-xs font-semibold tracking-[0.18em] text-[#6D4AFF]">
									THE FUTURE WE'RE BUILDING
								</p>
								<p className="relative mt-5 max-w-lg text-2xl leading-snug font-semibold tracking-[-0.03em] text-[#171B4D] sm:text-3xl">
									Different paths. Shared momentum.
								</p>
							</Reveal>
						</section>

						<section>
							<SectionTitle
								center
								small="WHAT WE STAND FOR"
								title="The principles behind everything we build."
							/>
							<div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
								{values.map(([Icon, title, description], index) => (
									<Reveal
										key={title}
										delay={index * 0.06}
										className="nexora-panel group rounded-3xl p-8 transition hover:-translate-y-1 hover:border-[#9872F5]"
									>
										<span className="grid size-12 place-items-center rounded-2xl bg-[#6D4AFF] text-white transition group-hover:rotate-12">
											<Icon size={22} />
										</span>
										<h3 className="mt-8 text-xl font-semibold text-[#171B4D]">
											{title}
										</h3>
										<p className="mt-3 text-sm leading-6 text-[#6B7280]">
											{description}
										</p>
									</Reveal>
								))}
							</div>
						</section>

						<section>
							<SectionTitle
								small="A COMMUNITY OF DIFFERENT POSSIBILITIES"
								title="Different interests. Different journeys. One community."
								text="Nexora is for people who have something they're passionate about, something they're learning, or something they're working towards."
							/>
							<p className="mt-4 max-w-2xl leading-7 text-[#6B7280]">
								You don't have to be an expert, established professional, or
								successful entrepreneur to belong. You can be at the beginning
								of your journey or already have years of experience. What
								matters is your willingness to connect, learn, share, and grow.
							</p>
							<h3 className="mt-10 font-semibold text-[#171B4D]">
								People we welcome
							</h3>
							<ul className="mt-4 border-t border-[#E9E5F5]">
								{people.map(([name, description]) => (
									<li
										key={name}
										className="group border-b border-[#E9E5F5] transition-colors hover:bg-[#F0E7FF]"
									>
										<Reveal className="grid gap-2 px-2 py-6 sm:grid-cols-2 sm:items-center">
											<h4 className="text-2xl font-semibold text-[#171B4D] transition-transform group-hover:translate-x-2">
												{name}
											</h4>
											<p className="text-sm leading-6 text-[#6B7280]">
												{description}
											</p>
										</Reveal>
									</li>
								))}
							</ul>
							<p className="mx-auto mt-10 max-w-2xl text-center text-lg text-[#1F2937]">
								You don't need to have everything figured out before joining.
								Everyone starts somewhere, and Nexora gives you a place to grow.
							</p>
						</section>

						<section>
							<SectionTitle
								center
								small="YOUR JOURNEY STARTS HERE"
								title="Connect with people. Discover possibilities. Grow together."
							/>
							<ol className="relative mt-14 grid gap-8 lg:grid-cols-4">
								<motion.span
									aria-hidden
									initial={{ opacity: 0 }}
									whileInView={{ opacity: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 1.2 }}
									className="absolute top-0 bottom-0 left-6 w-0.5 bg-[#D9D5FF] lg:top-6 lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-auto"
								/>
								{steps.map(([title, description], index) => (
									<li key={title} className="relative">
										<Reveal
											delay={index * 0.15}
											className="flex gap-5 lg:block"
										>
											<span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#6D4AFF] font-semibold text-white">
												{index + 1}
											</span>
											<div className="lg:mt-6">
												<h3 className="text-xl font-semibold text-[#171B4D]">
													{title}
												</h3>
												<p className="mt-2 text-sm leading-6 text-[#6B7280]">
													{description}
												</p>
											</div>
										</Reveal>
									</li>
								))}
							</ol>
						</section>

						<section
							className="grid gap-10 rounded-[2rem] px-6 py-14 sm:px-12 lg:grid-cols-2"
							style={{ background: 'var(--nexora-gradient-main)' }}
						>
							<div>
								<SectionTitle
									dark
									small="THE NEXORA DIFFERENCE"
									title="Not just about being connected. It's about growing together."
									text="Nexora isn't designed around simply collecting followers or filling a feed with endless content."
								/>
								<p className="mt-4 leading-7 text-[#F0E7FF]">
									It's built around the people behind the profiles: their
									interests, experiences, ideas, goals, and willingness to
									connect with others.
								</p>
								<p className="mt-4 leading-7 text-[#F0E7FF]">
									We want to encourage relationships that extend beyond the
									platform, conversations that lead to new perspectives, and
									connections that can develop into meaningful experiences.
								</p>
							</div>
							<ul className="space-y-3 self-center">
								{distinctions.map((item, index) => (
									<motion.li
										key={item}
										initial={{ opacity: 0, x: 40 }}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true }}
										transition={{ delay: index * 0.1 }}
										className="rounded-2xl bg-white px-5 py-4 font-medium text-[#171B4D]"
									>
										{item}
									</motion.li>
								))}
							</ul>
						</section>

						<section className="text-center">
							<SectionTitle
								center
								small="THE COMMUNITY WE WANT TO BUILD"
								title="A place where everyone has something to contribute."
								text="A meaningful community requires more than shared interests. It requires people who respect one another, participate responsibly, and understand the importance of creating a positive environment."
							/>
							<p className="mt-8 font-semibold text-[#171B4D]">
								At Nexora, we encourage:
							</p>
							<ul className="mt-5 flex flex-wrap justify-center gap-3">
								{standards.map((item) => (
									<li
										key={item}
										className="nexora-panel rounded-full px-5 py-3 text-sm text-[#171B4D]"
									>
										{item}
									</li>
								))}
							</ul>
							<button
								type="button"
								disabled
								className="mt-8 cursor-not-allowed rounded-full border border-[#D9D5FF] px-6 py-3 text-sm font-semibold text-[#5426A8]"
							>
								Read Our Community Guidelines (coming soon)
							</button>
						</section>

						<Reveal className="nx-cta rounded-[2rem] px-6 py-24 text-center text-white sm:py-32">
							<h2 className="mx-auto max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-7xl">
								Your journey doesn't have to happen alone.
							</h2>
							<p className="mx-auto mt-6 max-w-xl leading-7 text-white/85">
								Meet people who share your interests, discover new perspectives,
								exchange ideas, and become part of a community that believes in
								growing together.
							</p>
							<div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
								<ActionLink to="/signup">
									Join Nexora <ArrowUpRight size={18} />
								</ActionLink>
								<ActionLink to="/" variant="secondary">
									Back to Home
								</ActionLink>
							</div>
						</Reveal>
					</main>
					<SiteFooter />
				</div>
			</div>
		</MotionConfig>
	);
}
