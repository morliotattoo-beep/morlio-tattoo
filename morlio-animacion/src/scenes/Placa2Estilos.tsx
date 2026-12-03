import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, OUT, clamp, pick, useFormato} from '../brand';
import {DotGrid} from '../components/DotGrid';

// Placa 2 (2–4,5 s): "Tatuajes en negro." y cuatro trabajos reales,
// uno por estilo, que se revelan de abajo hacia arriba como tinta.
// Horizontal: fila de 4 · Vertical y feed: mosaico 2×2.

const Photo: React.FC<{src: string; label: string; start: number}> = ({src, label, start}) => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div
			style={{
				position: 'relative',
				width: pick(f, 392, 410, 400),
				height: pick(f, 600, 470, 500),
				borderRadius: 6,
				overflow: 'hidden',
				background: C.panel,
				boxShadow: '0 30px 60px rgba(0,0,0,.55)',
				opacity: interpolate(frame, [start, start + 4], [0, 1], clamp),
				translate: interpolate(frame, [start, start + 14], ['0px 90px', '0px 0px'], {...clamp, easing: OUT}),
				clipPath: `inset(${interpolate(frame, [start, start + 14], [100, 0], {...clamp, easing: OUT})}% 0 0 0)`,
			}}
		>
			<Img
				src={staticFile(src)}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
					filter: 'grayscale(.15) contrast(1.05)',
					scale: interpolate(frame, [start, start + 60], [1.18, 1.02], {...clamp, easing: OUT}),
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					bottom: 0,
					padding: '70px 22px 20px',
					background: 'linear-gradient(transparent, rgba(0,0,0,.85))',
					fontFamily: DISPLAY,
					fontWeight: 700,
					fontSize: pick(f, 44, 40, 40),
					letterSpacing: '0.1em',
					color: C.ink,
					opacity: interpolate(frame, [start + 8, start + 16], [0, 1], clamp),
				}}
			>
				{label}
			</div>
		</div>
	);
};

const Headline: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	return (
		<div
			style={{
				fontFamily: DISPLAY,
				fontWeight: 900,
				fontSize: pick(f, 120, 116, 104),
				lineHeight: 1,
				color: C.ink,
				marginBottom: pick(f, 70, 56, 40),
				opacity: interpolate(frame, [0, 8], [0, 1], clamp),
				translate: interpolate(frame, [0, 14], ['-60px 0px', '0px 0px'], {...clamp, easing: OUT}),
			}}
		>
			Tatuajes en negro.
		</div>
	);
};

export const Placa2Estilos: React.FC = () => {
	const frame = useCurrentFrame();
	const f = useFormato();
	const gap = pick(f, 32, 28, 28);
	return (
		<AbsoluteFill
			style={{
				backgroundColor: C.bg,
				opacity: interpolate(frame, [0, 4, 70, 75], [0, 1, 1, 0], clamp),
			}}
		>
			<DotGrid />
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					// En vertical se sube un poco: abajo Instagram pone la descripción.
					paddingBottom: pick(f, 0, 140, 0),
				}}
			>
				<div style={{display: 'flex', flexDirection: 'column'}}>
					<Headline />
					<div
						style={{
							display: 'grid',
							gridTemplateColumns: f === 'h' ? 'repeat(4, auto)' : 'repeat(2, auto)',
							gap,
							translate: interpolate(frame, [0, 75], ['20px 0px', '-20px 0px'], clamp),
						}}
					>
						<Photo src="img/polilla-puntillismo.jpg" label="PUNTILLISMO" start={8} />
						<Photo src="img/rama-cala-black-grey.jpg" label="BLACK AND GREY" start={16} />
						<Photo src="img/mandala-blackout.jpg" label="BLACKOUT" start={24} />
						<Photo src="img/rosa-linea-fina.jpg" label="LÍNEA FINA" start={32} />
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
