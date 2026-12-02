import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY, OUT, STAMP, clamp, pick, useFormato} from '../brand';
import {DotGrid} from '../components/DotGrid';

// Placa 4 (6,5–8 s): "Desde 35 €" cae como un sello sobre la polilla en gris.
// En vertical y feed, "DESDE" va arriba del precio.

const Background: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill>
			<Img
				src={staticFile('img/polilla-puntillismo.jpg')}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					filter: 'grayscale(1) blur(3px) brightness(.32)',
					scale: interpolate(frame, [0, 45], [1.05, 1.15], clamp),
				}}
			/>
			<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(12,12,12,.2), rgba(12,12,12,.9) 75%)'}} />
		</AbsoluteFill>
	);
};

const Price: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: f === 'h' ? 'row' : 'column',
				alignItems: f === 'h' ? 'baseline' : 'center',
				gap: pick(f, 40, 10, 10),
			}}
		>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 700,
					fontSize: 90,
					letterSpacing: '0.18em',
					color: C.soft,
					opacity: interpolate(frame, [0, 6], [0, 1], clamp),
					translate: interpolate(frame, [0, 10], ['-40px 0px', '0px 0px'], {...clamp, easing: OUT}),
				}}
			>
				DESDE
			</div>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 900,
					fontSize: pick(f, 340, 380, 340),
					lineHeight: 0.9,
					color: C.ink,
					opacity: interpolate(frame, [6, 8], [0, 1], clamp),
					scale: interpolate(frame, [6, 14], [1.7, 1], {...clamp, easing: STAMP}),
				}}
			>
				35 €
			</div>
		</div>
	);
};

const Sub: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div
			style={{
				fontFamily: BODY,
				fontWeight: 500,
				fontSize: pick(f, 50, 44, 44),
				color: C.ink,
				marginTop: pick(f, 40, 56, 48),
				padding: '14px 34px',
				border: `1px solid ${C.line}`,
				borderRadius: 999,
				background: 'rgba(21,21,21,.78)',
				opacity: interpolate(frame, [16, 24], [0, 1], clamp),
				translate: interpolate(frame, [16, 26], ['0px 24px', '0px 0px'], {...clamp, easing: OUT}),
			}}
		>
			Estudio privado · con cita previa
		</div>
	);
};

export const Placa4Precio: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<AbsoluteFill
			style={{
				backgroundColor: C.bg,
				opacity: interpolate(frame, [0, 3, 40, 45], [0, 1, 1, 0], clamp),
			}}
		>
			<Background />
			<DotGrid />
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: pick(f, 0, 120, 0)}}>
				<Price />
				<Sub />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
