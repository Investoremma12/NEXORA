import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

export function scrollToSection(id: string) {
	const section = document.getElementById(id);
	if (!section) return;

	if (lenis) lenis.scrollTo(section, { offset: -90 });
	else section.scrollIntoView();
}

export default function useSmoothScroll() {
	useEffect(() => {
		const media = gsap.matchMedia();
		media.add('(prefers-reduced-motion: no-preference)', () => {
			const smoothScroll = new Lenis();
			lenis = smoothScroll;
			smoothScroll.on('scroll', ScrollTrigger.update);

			const tick = (time: number) => smoothScroll.raf(time * 1000);
			gsap.ticker.add(tick);

			return () => {
				gsap.ticker.remove(tick);
				smoothScroll.destroy();
				lenis = null;
			};
		});

		return () => media.revert();
	}, []);
}
