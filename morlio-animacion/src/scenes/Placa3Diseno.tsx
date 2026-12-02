import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BODY, C, DISPLAY, OUT, clamp} from '../brand';
import {DotGrid} from '../components/DotGrid';

// Placa 3 (4,5–6,5 s): el ángel en grande con zoom lento
// y el mensaje "Diseño a medida. Sin prisas. Solo para ti."

const Line: React.FC<{children: React.ReactNode; start: number}> = ({children, start}) => {
	const frame = useCurrentFrame();
	return (
		<div style={{overflow: 'hidden', paddingBottom: 8}}>
			<div
				style={{
					fontFamily: DISPLAY,
					fontWeight: 900,
					fontSize: 190,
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
	return (
		<div style={{position: 'absolute', right: 0, top: 0, width: 1080, height: 1080, overflow: 'hidden'}}>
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
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(90deg, #0c0c0c 0%, rgba(12,12,12,.75) 22%, rgba(12,12,12,0) 55%), linear-gradient(transparent 75%, #0c0c0c)',
				}}
			/>
		</div>
	);
};

const Rule: React.FC = () => {
	const frame = useCurrentFrame();
	return (
		<div
			style={{
				height: 2,
				background: C.soft,
				margin: '36px 0 30px',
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
	return (
		<AbsoluteFill
			style={{
				backgroundColor: C.bg,
				opacity: interpolate(frame, [0, 4, 55, 60], [0, 1, 1, 0], clamp),
			}}
		>
			<Angel />
			<DotGrid />
			<div style={{position: 'absolute', left: 128, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
				<Line start={2}>Diseño</Line>
				<Line start={7}>a medida.</Line>
				<Rule />
				<Sub />
			</div>
		</AbsoluteFill>
	);
};
