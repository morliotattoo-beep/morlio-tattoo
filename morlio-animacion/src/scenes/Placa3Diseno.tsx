import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY, OUT, clamp, pick, useFormato} from '../brand';
import {DotGrid} from '../components/DotGrid';

// Placa 3 (4,5–6,5 s): el ángel en grande con zoom lento
// y el mensaje "Diseño a medida. Sin prisas. Solo para ti."
// Horizontal: ángel a la derecha · Vertical y feed: ángel arriba, texto abajo.

const Line: React.FC<{children: React.ReactNode; start: number}> = ({children, start}) => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div style={{overflow: 'hidden', paddingBottom: 8}}>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 900,
					fontSize: pick(f, 190, 180, 150),
					lineHeight: 0.9,
					color: C.ink,
					translate: interpolate(frame, [start, start + 14], ['0px 110%', '0px 0%'], {...clamp, easing: OUT}),
				}}
			>
				{children}
			</div>
		</div>
	);
};

const Angel: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	const box: React.CSSProperties =
		f === 'h'
			? {right: 0, top: 0, width: 1080, height: 1080}
			: {left: 0, top: 0, width: 1080, height: f === 'v' ? 1260 : 920};
	const fade =
		f === 'h'
			? 'linear-gradient(90deg, #0c0c0c 0%, rgba(12,12,12,.75) 22%, rgba(12,12,12,0) 55%), linear-gradient(transparent 75%, #0c0c0c)'
			: 'linear-gradient(transparent 45%, rgba(12,12,12,.7) 75%, #0c0c0c 100%)';
	return (
		<div style={{position: 'absolute', overflow: 'hidden', ...box}}>
			<Img
				src={staticFile('img/angel-black-grey.jpg')}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					filter: 'grayscale(.15) contrast(1.05)',
					scale: interpolate(frame, [0, 60], [1.16, 1.02], {...clamp, easing: OUT}),
				}}
			/>
			<AbsoluteFill style={{background: fade}} />
		</div>
	);
};

const Rule: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div
			style={{
				height: 2,
				background: C.soft,
				margin: pick(f, '36px 0 30px', '30px 0 26px', '24px 0 22px'),
				width: interpolate(frame, [14, 30], [0, 420], {...clamp, easing: OUT}),
			}}
		/>
	);
};

const Sub: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<div
			style={{
				fontFamily: BODY,
				fontWeight: 500,
				fontSize: 50,
				color: C.soft,
				opacity: interpolate(frame, [18, 28], [0, 1], clamp),
				translate: interpolate(frame, [18, 30], ['0px 20px', '0px 0px'], {...clamp, easing: OUT}),
			}}
		>
			Sin prisas. Solo para ti.
		</div>
	);
};

export const Placa3Diseno: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	const textBox: React.CSSProperties =
		f === 'h'
			? {left: 128, top: 0, bottom: 0, justifyContent: 'center'}
			: {left: 90, right: 90, top: f === 'v' ? 1010 : 830};
	return (
		<AbsoluteFill
			style={{
				backgroundColor: C.bg,
				opacity: interpolate(frame, [0, 4, 55, 60], [0, 1, 1, 0], clamp),
			}}
		>
			<Angel />
			<DotGrid />
			<div style={{position: 'absolute', display: 'flex', flexDirection: 'column', ...textBox}}>
				<Line start={2}>Diseño</Line>
				<Line start={7}>a medida.</Line>
				<Rule />
				<Sub />
			</div>
		</AbsoluteFill>
	);
};
