import { useRef, useState, type InputHTMLAttributes } from 'react';
import { Link } from 'react-router';
import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import {
	useForm,
	useWatch,
	type SubmitHandler,
	type UseFormRegisterReturn,
} from 'react-hook-form';

type SignupValues = {
	fullName: string;
	username: string;
	email: string;
	password: string;
	confirmPassword: string;
	terms: boolean;
};

type StatusMessage = {
	kind: 'error' | 'success';
	text: string;
};

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
	label: string;
	error?: string;
	registration: UseFormRegisterReturn;
};

function FormField({ label, error, registration, type, ...input }: FieldProps) {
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

function passwordStrength(password: string) {
	if (!password) return { score: 0, label: 'Use 8+ characters with a number.' };
	const score = Math.min(
		4,
		[
			password.length >= 8,
			/[a-zA-Z]/.test(password),
			/\d/.test(password),
			/[^a-zA-Z0-9]/.test(password) || password.length >= 12,
		].filter(Boolean).length,
	);
	return {
		score,
		label: ['', 'Weak', 'Fair', 'Good', 'Strong'][score],
	};
}

async function registerAccount(values: SignupValues): Promise<void> {
	const response = await fetch('http://localhost:3000/auth/register', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			fullName: values.fullName,
			username: values.username,
			email: values.email,
			password: values.password,
		}),
	});

	if (!response.ok) {
		throw new Error(`Signup request failed (${response.status}).`);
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

export default function SignupForm() {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [legalTitle, setLegalTitle] = useState('');
	const [statusMessage, setStatusMessage] = useState<StatusMessage | null>(
		null,
	);
	const {
		register,
		handleSubmit,
		getValues,
		control,
		formState: { errors, isSubmitting },
	} = useForm<SignupValues>({
		mode: 'onTouched',
		defaultValues: {
			fullName: '',
			username: '',
			email: '',
			password: '',
			confirmPassword: '',
			terms: false,
		},
	});
	const password = useWatch({ control, name: 'password' });
	const strength = passwordStrength(password);

	const onSubmit: SubmitHandler<SignupValues> = async (values) => {
		setStatusMessage(null);
		try {
			await registerAccount(values);
			setStatusMessage({
				kind: 'success',
				text: 'Your account has been created. You can now sign in.',
			});
		} catch (error) {
			setStatusMessage({
				kind: 'error',
				text:
					error instanceof Error
						? error.message
						: 'Something went wrong. Please try again.',
			});
		}
	};

	const showLegal = (title: string) => {
		setLegalTitle(title);
		dialogRef.current?.showModal();
	};

	return (
		<>
			<form
				noValidate
				onSubmit={handleSubmit(onSubmit)}
				onChange={() => setStatusMessage(null)}
				className="space-y-4"
			>
				<div className="grid gap-4 sm:grid-cols-2">
					<FormField
						label="Full name"
						placeholder="Your name"
						autoComplete="name"
						error={errors.fullName?.message}
						registration={register('fullName', {
							required: 'Enter your full name.',
							minLength: {
								value: 2,
								message: 'Your name must be at least 2 characters.',
							},
						})}
					/>
					<FormField
						label="Username"
						placeholder="Choose a username"
						autoComplete="username"
						autoCapitalize="none"
						error={errors.username?.message}
						registration={register('username', {
							required: 'Choose a username.',
							pattern: {
								value: /^[a-zA-Z0-9_]{3,20}$/,
								message: 'Use 3–20 letters, numbers, or underscores.',
							},
						})}
					/>
				</div>
				<FormField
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
				<div>
					<FormField
						label="Password"
						type="password"
						placeholder="Create a password"
						autoComplete="new-password"
						error={errors.password?.message}
						registration={register('password', {
							required: 'Create a password.',
							validate: {
								length: (value) =>
									value.length >= 8 || 'Use at least 8 characters.',
								letter: (value) =>
									/[a-zA-Z]/.test(value) || 'Include at least one letter.',
								number: (value) =>
									/\d/.test(value) || 'Include at least one number.',
							},
						})}
					/>
					<div className="mt-2 flex gap-1.5" aria-hidden="true">
						{[1, 2, 3, 4].map((level) => (
							<span
								key={level}
								className={`h-1 flex-1 rounded-full transition-colors ${level <= strength.score ? 'bg-[#8065DF]' : 'bg-[#ECEAF2]'}`}
							/>
						))}
					</div>
					<p aria-live="polite" className="mt-1.5 text-xs text-[#858194]">
						{strength.label}
					</p>
				</div>
				<FormField
					label="Confirm password"
					type="password"
					placeholder="Enter your password again"
					autoComplete="new-password"
					error={errors.confirmPassword?.message}
					registration={register('confirmPassword', {
						required: 'Confirm your password.',
						validate: (value) =>
							value === getValues('password') || 'Passwords do not match.',
					})}
				/>

				<div>
					<div className="flex items-start gap-2.5 pt-1 text-sm leading-5 text-[#777487]">
						<input
							id="terms"
							type="checkbox"
							{...register('terms', {
								validate: (accepted) =>
									accepted || 'Accept the terms to continue.',
							})}
							aria-invalid={Boolean(errors.terms)}
							aria-describedby={errors.terms ? 'terms-error' : undefined}
							className="mt-0.5 size-4 shrink-0 accent-[#725BD4]"
						/>
						<label htmlFor="terms">I agree to the</label>{' '}
						<button
							type="button"
							onClick={() => showLegal('Terms of Service')}
							className="font-medium text-[#624BC3] underline decoration-[#D3CAF5] underline-offset-2"
						>
							Terms of Service
						</button>{' '}
						and{' '}
						<button
							type="button"
							onClick={() => showLegal('Privacy Policy')}
							className="font-medium text-[#624BC3] underline decoration-[#D3CAF5] underline-offset-2"
						>
							Privacy Policy
						</button>
						.
					</div>
					{errors.terms?.message && (
						<p id="terms-error" className="mt-1.5 text-xs text-red-600">
							{errors.terms.message}
						</p>
					)}
				</div>

				{statusMessage && (
					<p
						role="status"
						className={`rounded-xl px-4 py-3 text-sm ${statusMessage.kind === 'error' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}
					>
						{statusMessage.text}
					</p>
				)}

				<button
					type="submit"
					disabled={isSubmitting}
					className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6D55D3] text-sm font-semibold text-white shadow-[0_10px_22px_-12px_rgba(91,68,187,.8)] transition hover:-translate-y-0.5 hover:bg-[#5D45C0] disabled:cursor-wait disabled:opacity-60"
				>
					{isSubmitting && <LoaderCircle size={17} className="animate-spin" />}
					{isSubmitting ? 'Creating account…' : 'Create account'}
				</button>
				<p className="pt-1 text-center text-sm text-[#858194]">
					Already have an account?{' '}
					<Link
						to="/login"
						className="font-semibold text-[#624BC3] hover:text-[#45329D]"
					>
						Sign in
					</Link>
				</p>
			</form>

			<dialog
				ref={dialogRef}
				aria-labelledby="signup-legal-title"
				className="m-auto max-w-sm rounded-3xl p-8 text-[#19172A] shadow-2xl backdrop:bg-[#17132B]/60"
			>
				<h2
					id="signup-legal-title"
					className="text-xl font-semibold tracking-tight"
				>
					{legalTitle}
				</h2>
				<p className="mt-3 text-sm leading-6 text-[#777487]">
					This document has not been published yet.
				</p>
				<button
					type="button"
					onClick={() => dialogRef.current?.close()}
					className="mt-6 rounded-full bg-[#6D55D3] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5D45C0]"
				>
					Close
				</button>
			</dialog>
		</>
	);
}
