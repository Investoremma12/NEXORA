import { useState, type InputHTMLAttributes } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Eye, EyeOff, LoaderCircle, Sparkles } from 'lucide-react';
import {
	useForm,
	type SubmitHandler,
	type UseFormRegisterReturn,
} from 'react-hook-form';
import Brand from '../../components/layout/Brand';
import Reveal from '../../components/ui/Reveal';

type SigninValues = {
	email: string;
	password: string;
	rememberMe: boolean;
};

type SigninFieldProps = InputHTMLAttributes<HTMLInputElement> & {
	label: string;
	error?: string;
	registration: UseFormRegisterReturn;
};

function SigninField({
	label,
	error,
	registration,
	type,
	...input
}: SigninFieldProps) {
	const [passwordVisible, setPasswordVisible] = useState(false);
	const isPassword = type === 'password';

	return (
		<div>
			<label
				htmlFor={registration.name}
				className="mb-2 block text-sm font-medium text-[#302D42]"
			>
				{label}
			</label>
			<div className="relative">
				<input
					{...registration}
					{...input}
					id={registration.name}
					type={isPassword && passwordVisible ? 'text' : type}
					aria-invalid={Boolean(error)}
					aria-describedby={error ? `${registration.name}-error` : undefined}
					className={`h-12 w-full rounded-xl border bg-white px-4 text-sm text-[#242136] outline-none transition placeholder:text-[#AAA7B6] focus:border-[#846BE2] focus:ring-4 focus:ring-[#846BE2]/10 ${isPassword ? 'pr-12' : ''} ${error ? 'border-red-400' : 'border-[#E8E6EE]'}`}
				/>
				{isPassword && (
					<button
						type="button"
						onClick={() => setPasswordVisible((visible) => !visible)}
						aria-label={`${passwordVisible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
						className="absolute inset-y-0 right-1 grid w-10 place-items-center rounded-lg text-[#77718E] transition hover:text-[#654CC7]"
					>
						{passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
					</button>
				)}
			</div>
			{error && (
				<p
					id={`${registration.name}-error`}
					className="mt-1.5 text-xs text-red-600"
				>
					{error}
				</p>
			)}
		</div>
	);
}

async function signIn(values: SigninValues): Promise<void> {
	const response = await fetch('http://localhost:3000/auth/login', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email: values.email,
			password: values.password,
		}),
	});

	if (!response.ok) {
		throw new Error(`Sign-in request failed (${response.status}).`);
	}

	const result: unknown = await response.json();
	if (
		typeof result === 'object' &&
		result !== null &&
		'token' in result &&
		typeof result.token === 'string' &&
		result.token.length > 0
	) {
		localStorage.setItem('token', result.token);
	}
}

export default function SigninPage() {
	const [statusMessage, setStatusMessage] = useState('');
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<SigninValues>({
		mode: 'onTouched',
		defaultValues: { email: '', password: '', rememberMe: false },
	});

	const onSubmit: SubmitHandler<SigninValues> = async (values) => {
		setStatusMessage('');
		try {
			await signIn(values);
		} catch (error) {
			setStatusMessage(
				error instanceof Error
					? error.message
					: 'Something went wrong. Please try again.',
			);
		}
	};

	return (
		<main className="min-h-screen bg-[#F4F3F8] p-3 text-[#19172A] sm:p-6 lg:p-8">
			<div className="mx-auto grid min-h-[calc(100svh-1.5rem)] max-w-[1440px] overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_100px_-52px_rgba(28,20,62,0.45)] sm:min-h-[calc(100svh-3rem)] lg:grid-cols-[1.02fr_0.98fr]">
				<aside className="relative flex min-h-[500px] flex-col overflow-hidden bg-[#17132B] px-7 py-8 text-white sm:px-11 sm:py-10 lg:min-h-0 lg:px-14">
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
									<Sparkles size={14} />
									Good to have you back
								</p>
								<h1 className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl xl:text-7xl">
									Your people
									<br />
									<span className="bg-gradient-to-r from-[#C8BBFF] via-[#B4C7FF] to-[#8CD9DB] bg-clip-text text-transparent">
										are here.
									</span>
								</h1>
								<p className="mt-6 max-w-md text-base leading-7 text-[#C5C1D7] sm:text-lg">
									Pick up where you left off. The conversations, ideas, and
									people you care about are waiting.
								</p>
							</Reveal>

							<div
								aria-hidden="true"
								className="relative mx-auto mt-12 hidden aspect-[1.8] w-full max-w-lg items-center justify-center sm:flex"
							>
								<div className="absolute inset-[8%] rounded-full border border-white/10" />
								<div className="absolute inset-[22%] rounded-full border border-dashed border-white/15" />
								<div className="absolute inset-[37%] rounded-full border border-white/10" />
								<div className="absolute left-[16%] top-[24%] size-3 rounded-full bg-[#A99AFF] shadow-[0_0_28px_8px_#A99AFF55]" />
								<div className="absolute right-[17%] bottom-[20%] size-2 rounded-full bg-[#8CD9DB] shadow-[0_0_26px_8px_#8CD9DB55]" />
								<div className="relative grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br from-[#9B83F5] to-[#5B47B9] text-4xl font-semibold shadow-[0_22px_65px_-20px_rgba(144,115,246,.75)] ring-1 ring-white/30 sm:size-32">
									N
								</div>
							</div>
						</div>
						<div className="border-t border-white/10 pt-5 text-sm text-[#A7A2BA]">
							Keep growing, together.
						</div>
					</div>
				</aside>

				<section className="flex items-center justify-center px-5 py-12 sm:px-10 lg:px-14 xl:px-20">
					<div className="w-full max-w-[440px]">
						<div className="mb-9">
							<p className="mb-3 text-sm font-semibold text-[#725BD4]">
								Welcome back
							</p>
							<h2 className="text-3xl font-semibold tracking-[-0.05em] text-[#19172A] sm:text-[2.5rem]">
								Sign in to Nexora
							</h2>
							<p className="mt-3 text-sm leading-6 text-[#777487] sm:text-base">
								Continue connecting, sharing, and growing.
							</p>
						</div>

						<form
							noValidate
							onSubmit={handleSubmit(onSubmit)}
							onChange={() => setStatusMessage('')}
							className="space-y-5"
						>
							<SigninField
								label="Email address"
								type="email"
								placeholder="you@example.com"
								autoComplete="email"
								error={errors.email?.message}
								registration={register('email', {
									required: 'Enter your email address.',
									pattern: {
										value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
										message: 'Enter a valid email address.',
									},
								})}
							/>
							<SigninField
								label="Password"
								type="password"
								placeholder="Enter your password"
								autoComplete="current-password"
								error={errors.password?.message}
								registration={register('password', {
									required: 'Enter your password.',
								})}
							/>

							<label className="flex items-center gap-2.5 pt-1 text-sm text-[#777487]">
								<input
									type="checkbox"
									{...register('rememberMe')}
									className="size-4 accent-[#725BD4]"
								/>
								Keep me signed in
							</label>

							{statusMessage && (
								<p
									role="status"
									className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
								>
									{statusMessage}
								</p>
							)}

							<button
								type="submit"
								disabled={isSubmitting}
								className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6D55D3] text-sm font-semibold text-white shadow-[0_10px_22px_-12px_rgba(91,68,187,.8)] transition hover:-translate-y-0.5 hover:bg-[#5D45C0] disabled:cursor-wait disabled:opacity-60"
							>
								{isSubmitting ? (
									<LoaderCircle size={17} className="animate-spin" />
								) : (
									<ArrowRight size={17} />
								)}
								{isSubmitting ? 'Signing in…' : 'Sign in'}
							</button>
							<p className="pt-2 text-center text-sm text-[#858194]">
								New to Nexora?{' '}
								<Link
									to="/signup"
									className="font-semibold text-[#624BC3] hover:text-[#45329D]"
								>
									Create an account
								</Link>
							</p>
						</form>
					</div>
				</section>
			</div>
		</main>
	);
}