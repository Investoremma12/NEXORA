import { Link } from 'react-router';
import nexoraLogo from '../../assets/nexora-logo.png';

export default function Brand({ inverse = false }: { inverse?: boolean }) {
	return (
		<Link
			to="/"
			className={`group flex items-center gap-2.5 font-semibold ${inverse ? 'text-white' : ''}`}
		>
			<img
				src={nexoraLogo}
				alt=""
				className="size-11 object-contain drop-shadow-[0_5px_14px_#6D4AFF55] transition-transform duration-300 group-hover:scale-105"
			/>
			<span className={inverse ? 'text-lg text-white' : 'nexora-wordmark text-lg'}>
				Nexora
			</span>
		</Link>
	);
}
