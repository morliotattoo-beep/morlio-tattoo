import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY, OUT, STAMP, clamp} from '../brand';
import {DotGrid} from '../components/DotGrid';
import {Logo} from '../components/Logo';

// Placa 5 (8–10 s): el logo se arma girando, cae el nombre
// y aparece la llamada a la acción para pedir cita.

const AnimatedLogo: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<Logo
			size={500}
			progress={interpolate(frame, [0, 18], [0, 1], {...clamp, easing: OUT})}
			text={interpolate(frame, [8, 16], [0, 1], {...clamp, easing: STAMP})}
		/>
	);
};

const Cta: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<div
			style={{
				marginTop: 20,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				opacity: interpolate(frame, [22, 30], [0, 1], clamp),
				translate: interpolate(frame, [22, 34], ['0px 30px', '0px 0px'], {...clamp, easing: OUT}),
			}}
		>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 900,
					fontSize: 92,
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
					fontSize: 46,
					color: C.soft,
					marginTop: 30,
				}}
			>
				WhatsApp 614 172 852 · <span style={{color: C.ink}}>@morlio_tattoo</span>
			</div>
		</div>
	);
};

export const Placa5Cierre: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill style={{backgroundColor: C.bg, opacity: interpolate(frame, [0, 3], [0, 1], clamp)}}>
			<DotGrid />
			<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, transparent 0%, rgba(12,12,12,.9) 65%)'}} />
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					scale: interpolate(frame, [0, 60], [1, 1.03], clamp),
				}}
			>
				<AnimatedLogo />
				<Cta />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
