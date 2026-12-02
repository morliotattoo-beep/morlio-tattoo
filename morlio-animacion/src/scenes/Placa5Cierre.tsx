import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY, OUT, STAMP, clamp, pick, useFormato} from '../brand';
import {DotGrid} from '../components/DotGrid';

// Placa 5 (8–10 s): el logo de Morlio cae como un sello
// y aparece la llamada a la acción para pedir cita.

const AnimatedLogo: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<Img
			src={staticFile('logo/morlio-logo.png')}
			style={{
				height: pick(f, 560, 660, 520),
				width: 'auto',
				opacity: interpolate(frame, [0, 5], [0, 1], clamp),
				scale: interpolate(frame, [0, 8], [1.35, 1], {...clamp, easing: STAMP}),
				rotate: interpolate(frame, [0, 8], ['-8deg', '0deg'], {...clamp, easing: OUT}),
			}}
		/>
	);
};

const Cta: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	const ig = <span style={{color: C.ink}}>@morlio_tattoo</span>;
	return (
		<div
			style={{
				marginTop: pick(f, 20, 40, 24),
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				opacity: interpolate(frame, [18, 26], [0, 1], clamp),
				translate: interpolate(frame, [18, 30], ['0px 30px', '0px 0px'], {...clamp, easing: OUT}),
			}}
		>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 900,
					fontSize: pick(f, 92, 100, 88),
					letterSpacing: '0.04em',
					background: C.ink,
					color: C.bg,
					borderRadius: 999,
					padding: '10px 64px 14px',
					lineHeight: 1,
				}}
			>
				PIDE TU CITA
			</div>
			<div
				style={{
					fontFamily: BODY,
					fontWeight: 500,
					fontSize: pick(f, 46, 50, 46),
					lineHeight: 1.35,
					color: C.soft,
					marginTop: 30,
					textAlign: 'center',
				}}
			>
				{f === 'h' ? (
					<>WhatsApp 614 172 852 · {ig}</>
				) : (
					<>
						WhatsApp 614 172 852
						<br />
						{ig}
					</>
				)}
			</div>
		</div>
	);
};

export const Placa5Cierre: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<AbsoluteFill style={{backgroundColor: C.bg, opacity: interpolate(frame, [0, 3], [0, 1], clamp)}}>
			<DotGrid />
			<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, transparent 0%, rgba(12,12,12,.9) 65%)'}} />
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					paddingBottom: pick(f, 0, 120, 0),
					scale: interpolate(frame, [0, 60], [1, 1.03], clamp),
				}}
			>
				<AnimatedLogo />
				<Cta />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
