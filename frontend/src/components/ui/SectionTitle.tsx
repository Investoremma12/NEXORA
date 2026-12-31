import Reveal from './Reveal';

export default function SectionTitle({
	small,
	title,
	text,
	center,
	dark = false,
}: {
	small: string;
	title: string;
	text?: string;
	center?: boolean;
	dark?: boolean;
}) {
	return (
		<Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
			<p
				className={`mb-4 text-xs font-semibold tracking-[0.2em] ${dark ? 'text-[#C5E4FF]' : 'text-[#5426A8]'}`}
			>
				{small}
			</p>
			<h2
				className={`text-4xl font-semibold tracking-tight sm:text-5xl ${dark ? 'text-white' : 'text-[#171B4D]'}`}
			>
				{title}
			</h2>
			{text && (
				<p
					className={`mt-5 leading-7 ${dark ? 'text-[#F0E7FF]' : 'text-[#6B7280]'}`}
				>
					{text}
				</p>
			)}
		</Reveal>
	);
}
