import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, DISPLAY, OUT, STAMP, clamp, pick, useFormato} from '../brand';
import {DotGrid} from '../components/DotGrid';

// Placa 1 (0–2 s): trama de puntos, una línea que se dibuja como una aguja
// y las letras de MORLIO que caen como un sello.
const LETRAS = 'MORLIO'.split('');

const Needle: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	const full = pick(f, 1100, 860, 860);
	const w = interpolate(frame, [4, 36], [0, full], {...clamp, easing: OUT});
	return (
		<div style={{position: 'relative', width: full, height: 4, marginTop: pick(f, 56, 48, 48)}}>
			<div style={{width: w, height: 2, marginTop: 1, background: C.soft}} />
			<div
				style={{
					position: 'absolute',
					left: w - 6,
					top: -4,
					width: 12,
					height: 12,
					borderRadius: 6,
					background: C.ink,
					boxShadow: `0 0 24px ${C.ink}`,
					opacity: interpolate(frame, [4, 8, 36, 44], [0, 1, 1, 0], clamp),
				}}
			/>
		</div>
	);
};

const Letter: React.FC<{ch: string; i: number}> = ({ch, i}) => {
	const frame = useCurrentFrame();
	const start = 26 + i * 3;
	return (
		<span
			style={{
				display: 'inline-block',
				opacity: interpolate(frame, [start, start + 4], [0, 1], clamp),
				translate: interpolate(frame, [start, start + 8], ['0px -70px', '0px 0px'], {...clamp, easing: STAMP}),
				scale: interpolate(frame, [start, start + 8], [1.35, 1], {...clamp, easing: OUT}),
			}}
		>
			{ch}
		</span>
	);
};

const Subtitle: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div
			style={{
				fontFamily: DISPLAY,
				fontWeight: 700,
				fontSize: pick(f, 56, 48, 48),
				letterSpacing: '0.22em',
				color: C.soft,
				marginTop: 40,
				opacity: interpolate(frame, [40, 50], [0, 1], clamp),
				translate: interpolate(frame, [40, 52], ['0px 24px', '0px 0px'], {...clamp, easing: OUT}),
			}}
		>
			TATTOO · TARRAGONA
		</div>
	);
};

export const Placa1Apertura: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<AbsoluteFill
			style={{
				backgroundColor: C.bg,
				opacity: interpolate(frame, [55, 60], [1, 0], clamp),
			}}
		>
			<DotGrid opacity={interpolate(frame, [0, 18], [0, 1], clamp)} />
			<AbsoluteFill
				style={{
					background: 'radial-gradient(circle at 50% 48%, transparent 0%, rgba(12,12,12,.85) 70%)',
				}}
			/>
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingTop: 20}}>
				<div
					style={{
						fontFamily: DISPLAY,
						fontWeight: 900,
						fontSize: pick(f, 300, 250, 250),
						lineHeight: 0.88,
						letterSpacing: '0.06em',
						color: C.ink,
						scale: interpolate(frame, [26, 60], [1, 1.04], clamp),
					}}
				>
					{LETRAS.map((ch, i) => (
						<Letter key={i} ch={ch} i={i} />
					))}
				</div>
				<Needle />
				<Subtitle />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
