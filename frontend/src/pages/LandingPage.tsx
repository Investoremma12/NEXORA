import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { MotionConfig, motion, useScroll } from 'motion/react';
import {
	ArrowUpRight,
	Check,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SiteFooter from '../components/layout/SiteFooter';
import SiteNav from '../components/layout/SiteNav';
import { ActionButton, ActionLink } from '../components/ui/Action';
import Reveal from '../components/ui/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import {
	audience,
	communityHighlights,
	features,
	heroTiles,
	learningPaths,
	whyPoints,
} from '../features/landing/landingData';
import '../features/landing/landing.css';
import { landingPhotoUrl } from '../features/landing/imageUrl';
import useSmoothScroll, { scrollToSection } from '../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const story =
	"Everyone has something they're passionate about, something they're learning, or something they hope to achieve. But finding people who share that drive isn't always easy.";

export default function LandingPage() {
	const { hash, key } = useLocation();
	const { scrollYProgress } = useScroll();
	const whySection = useRef<HTMLElement>(null);

	useSmoothScroll();

	useEffect(() => {
		const media = gsap.matchMedia(whySection);
		media.add('(prefers-reduced-motion: no-preference)', () => {
			gsap.fromTo(
				'[data-word]',
				{ opacity: 0.18 },
				{
					opacity: 1,
					stagger: 0.1,
					scrollTrigger: {
						trigger: '[data-story]',
						start: 'top 85%',
						end: 'bottom 55%',
						scrub: true,
					},
				},
			);
		});

		return () => media.revert();
	}, []);

	useEffect(() => {
		if (hash) scrollToSection(hash.slice(1));
	}, [hash, key]);

	return (
		<MotionConfig reducedMotion="user">
			<div className="nx min-h-screen overflow-x-clip">
				<motion.div
					className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
					style={{
						scaleX: scrollYProgress,
						background: 'var(--nexora-gradient-main)',
					}}
				/>
				<SiteNav />
				<div className="mx-auto max-w-7xl px-4 pt-24 sm:px-8">
					<main className="space-y-28 sm:space-y-40">
						<section
							className="relative overflow-hidden rounded-[2rem] border border-white/20 px-4 pt-20 pb-4 text-center text-white shadow-[0_28px_80px_-38px_#21104F] sm:px-8 sm:pt-28"
							style={{ background: 'var(--nexora-gradient-main)' }}
						>
							<div className="nx-glow" />
							<div className="nx-floor" />
							<div className="relative">
								<h1
									aria-label="Connect. Grow. Create."
									className="text-6xl leading-none font-semibold tracking-[-0.05em] text-white sm:text-8xl xl:text-9xl"
								>
									{['Connect.', 'Grow.', 'Create.'].map((word, index) => (
										<motion.span
											aria-hidden
											key={word}
											initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
											animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
											transition={{
												delay: index * 0.18,
												duration: 0.8,
												ease: [0.22, 1, 0.36, 1],
											}}
											className={`block lg:mx-2 lg:inline-block ${index === 1 ? 'nexora-highlight' : ''}`}
										>
											{word}
										</motion.span>
									))}
								</h1>
								<Reveal delay={0.5}>
									<p className="mx-auto mt-7 max-w-2xl leading-7 text-[#F0E7FF]">
										Meet people who share your interests, connect with
										individuals who understand your ambitions, learn from one
										another, and turn ideas into meaningful opportunities.
										Nexora is where connections become growth.
									</p>
									<div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
										<ActionLink to="/signup">Join Nexora</ActionLink>
										<ActionButton
											variant="secondary"
											onClick={() => scrollToSection('why')}
										>
											Discover Nexora
										</ActionButton>
									</div>
								</Reveal>
								<div className="mt-16 grid gap-4 text-left md:grid-cols-3">
									{heroTiles.map((tile, index) => (
										<motion.div
											key={tile.title}
											initial={{ opacity: 0, y: 80 }}
											animate={{ opacity: 1, y: 0 }}
											whileHover={{ y: -8 }}
											transition={{
												delay: 0.1 * index,
												duration: 0.6,
												ease: [0.22, 1, 0.36, 1],
											}}
											className="group relative h-64 overflow-hidden rounded-2xl border border-white/20 bg-[#21104F]"
										>
											<img
												src={landingPhotoUrl(tile.image)}
												alt={tile.alt}
												className="size-full object-cover transition duration-700 group-hover:scale-110"
											/>
											<div className="absolute inset-0 bg-gradient-to-t from-[#171B4D] via-[#21104F]/45 to-transparent" />
											<div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
												<div>
													<p className="text-lg font-semibold text-white">
														{tile.title}
													</p>
													<p className="text-xs text-[#F0E7FF]">
														{tile.subtitle}
													</p>
												</div>
												<ActionLink
													to="/signup"
													className="!px-4 !py-2"
												>
													Join
												</ActionLink>
											</div>
										</motion.div>
									))}
								</div>
							</div>
						</section>

						<section id="why" ref={whySection}>
							<SectionTitle
								small="MORE THAN JUST A COMMUNITY"
								title="Find your people. Build your journey."
							/>
							<p
								data-story
								className="mt-10 max-w-5xl text-2xl leading-snug font-medium text-[#1F2937] sm:text-4xl"
							>
								{story.split(' ').map((word, index) => (
									<span data-word key={index}>
										{word}{' '}
									</span>
								))}
							</p>
							<div className="mt-12 grid gap-10 lg:grid-cols-2">
								<Reveal>
									<p className="leading-7 text-[#6B7280]">
										Nexora brings people together around shared interests,
										ambitions, creativity, and the desire to grow. Whether
										you're developing a skill, exploring a new passion, or
										working towards an idea, there's room for you here.
									</p>
									<ActionLink
										to="/about"
										variant="secondary"
										className="mt-8"
									>
										Learn More <ArrowUpRight size={16} />
									</ActionLink>
								</Reveal>
								<ul>
									{whyPoints.map((item, index) => (
										<li
											key={item}
											className="border-b border-[#E9E5F5] py-4"
										>
											<Reveal
												delay={index * 0.08}
												className="flex gap-4 text-[#1F2937]"
											>
												<Check
													className="shrink-0 text-[#5426A8]"
													size={20}
												/>
												{item}
											</Reveal>
										</li>
									))}
								</ul>
							</div>
						</section>

						<section id="features">
							<SectionTitle
								center
								small="EXPLORE THE POSSIBILITIES"
								title="More than connections. A place to grow."
								text="Nexora gives you the space to connect with people, share your journey, explore interests, and discover opportunities to grow."
							/>
							<div className="mt-12 grid gap-4 lg:grid-cols-3">
								{features.map(([Icon, title, description, layout], index) => (
									<Reveal
										key={title}
										delay={index * 0.08}
										className={`nexora-feature nexora-panel group relative min-h-72 overflow-hidden rounded-3xl p-8 text-[#171B4D] transition-colors hover:border-[#9872F5] ${layout}`}
									>
										<Icon
											className="absolute -right-6 -bottom-6 size-44 text-[#9872F5] opacity-10 transition duration-500 group-hover:-rotate-12 group-hover:scale-110"
											strokeWidth={1}
										/>
										<Icon size={28} className="text-[#5426A8]" />
										<h3 className="mt-20 text-2xl font-semibold">
											{title}
										</h3>
										<p className="mt-3 max-w-md text-sm leading-6 text-[#6B7280]">
											{description}
										</p>
									</Reveal>
								))}
							</div>
							<div className="mt-10 text-center">
								<ActionLink to="/signup">Explore Nexora</ActionLink>
							</div>
						</section>

						<section>
							<SectionTitle
								small="BUILT FOR THE CURIOUS AND AMBITIOUS"
								title="Whatever your passion, there's room to grow."
								text="Nexora brings together people from different backgrounds, industries, and interests. You don't have to be an expert to belong. You just need an interest, a willingness to learn, or something you're passionate about."
							/>
							<ul className="mt-12 border-t border-[#E9E5F5]">
								{audience.map(([Icon, name, description], index) => (
									<li
										key={name}
										className="group border-b border-[#E9E5F5] transition-colors hover:bg-[#F0E7FF]"
									>
										<Reveal
											delay={index * 0.05}
											className="grid items-center gap-3 px-2 py-7 sm:grid-cols-[4rem_1fr_1fr]"
										>
											<span className="grid size-12 place-items-center rounded-full border border-[#E9E5F5] bg-white text-[#5426A8] transition group-hover:rotate-12 group-hover:border-[#6D4AFF] group-hover:bg-[#6D4AFF] group-hover:text-white">
												<Icon size={20} />
											</span>
											<h3 className="text-2xl font-semibold text-[#171B4D] transition-transform group-hover:translate-x-2 sm:text-3xl">
												{name}
											</h3>
											<p className="text-sm leading-6 text-[#6B7280]">
												{description}
											</p>
										</Reveal>
									</li>
								))}
							</ul>
							<Reveal>
								<p className="mx-auto mt-10 max-w-2xl text-center text-lg text-[#1F2937]">
									You don't need to have everything figured out before joining.
									Everyone starts somewhere, and Nexora gives you a place to
									grow.
								</p>
							</Reveal>
						</section>

						<section
							id="community"
							className="relative isolate grid gap-12 overflow-hidden rounded-[2rem] px-5 py-10 shadow-[0_28px_80px_-40px_#171B4D] sm:px-8 sm:py-14 lg:grid-cols-2 lg:items-center lg:px-12"
							style={{ background: 'var(--nexora-gradient-midnight)' }}
						>
							<div
								aria-hidden="true"
								className="absolute -top-36 right-[-8rem] size-[30rem] rounded-full bg-[#9872F5]/25 blur-3xl"
							/>
							<Reveal className="nexora-panel relative z-10 overflow-hidden rounded-3xl p-3">
								<img
									src={landingPhotoUrl('3182768')}
									alt="Group collaborating around a table"
									loading="lazy"
									className="h-96 w-full rounded-2xl object-cover lg:h-[40rem]"
								/>
							</Reveal>
							<div className="relative z-10">
								<SectionTitle
									small="GROWTH HAPPENS BETTER TOGETHER"
									title="Find your people. Grow together."
									text="Imagine being surrounded by people who understand what you're working towards. People you can learn from, share ideas with, ask questions, celebrate progress with, and potentially build something meaningful alongside."
									dark
								/>
								<p className="mt-4 text-[#F0E7FF]">
									That's the kind of environment Nexora aims to create.
								</p>
								<ul className="my-8 space-y-3">
									{communityHighlights.map((highlight, index) => (
										<motion.li
											key={highlight}
											initial={{
												opacity: 0,
												x: index % 2 ? 40 : -40,
											}}
											whileInView={{ opacity: 1, x: 0 }}
											viewport={{ once: true }}
											className={`w-fit max-w-[90%] rounded-2xl border px-5 py-3 text-sm ${index % 2 ? 'ml-auto rounded-br-sm border-[#E9E5F5] bg-white text-[#171B4D]' : 'rounded-bl-sm border-white/20 bg-white/10 text-white'}`}
										>
											{highlight}
										</motion.li>
									))}
								</ul>
								<ActionLink to="/signup">Become a Member</ActionLink>
							</div>
						</section>

						<section id="learning">
							<SectionTitle
								center
								small="KNOWLEDGE GOES FURTHER WHEN SHARED"
								title="Learn something new. Share what you know."
								text="Everyone has something to learn, and everyone has something they can teach. Nexora creates opportunities for members to learn from experienced individuals and share their knowledge with others."
							/>
							<div className="mt-12 grid gap-4 md:grid-cols-2">
								{learningPaths.map((path, index) => (
									<Reveal
										key={path.title}
										delay={index * 0.12}
										className="nexora-panel flex flex-col rounded-3xl p-8 text-[#171B4D] sm:p-10"
									>
										<h3 className="text-3xl font-semibold text-[#171B4D]">
											{path.title}
										</h3>
										<ol className="my-8 flex-1">
											{path.items.map((item, itemIndex) => (
												<li
													key={item}
													className="flex gap-4 border-b border-[#E9E5F5] py-4 text-sm text-[#6B7280]"
												>
													<span className="font-semibold text-[#6D4AFF]">
														0{itemIndex + 1}
													</span>
													{item}
												</li>
											))}
										</ol>
										<ActionLink
											to="/login"
											state={{ from: path.from }}
											variant={index ? 'primary' : 'secondary'}
										>
											{path.action}
										</ActionLink>
									</Reveal>
								))}
							</div>
						</section>

						<Reveal className="nx-cta rounded-[2rem] px-6 py-24 text-center text-white shadow-[0_28px_80px_-40px_#5426A899] sm:py-32">
							<h2 className="mx-auto max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-7xl">
								Your next chapter starts with a connection.
							</h2>
							<p className="mx-auto mt-6 max-w-xl leading-7 text-white/85">
								Meet people, discover new perspectives, learn together, and
								create something meaningful. There's a place for you on Nexora.
							</p>
							<ActionLink to="/signup" className="mt-10 !px-8 !py-4">
								Join Nexora Today <ArrowUpRight size={18} />
							</ActionLink>
						</Reveal>
					</main>
					<SiteFooter />
				</div>
			</div>
		</MotionConfig>
	);
}
