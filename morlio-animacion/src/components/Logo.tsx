import {C, DISPLAY} from '../brand';

// Logo de Morlio (el mismo diseño que public/logo/morlio-logo.svg), animable.
// progress: 0 → 1 arma el aro de puntos; text: 0 → 1 muestra el nombre.
export const Logo: React.FC<{
	size: number;
	progress: number;
	text: number;
	style?: React.CSSProperties;
}> = ({size, progress, text, style}) => {
	const dots = Array.from({length: 96}, (_, i) => {
		const a = (i / 96) * Math.PI * 2;
		const r = 2.2 + 1.6 * (0.5 + 0.5 * Math.cos(a * 3));
		const visible = Math.max(0, Math.min(1, progress * 96 - i));
		return (
			<circle
				key={i}
				cx={256 + 230 * Math.cos(a)}
				cy={256 + 230 * Math.sin(a)}
				r={r * visible}
			/>
		);
	});
	const ring = 2 * Math.PI * 204;
	return (
		<svg viewBox="0 0 512 512" width={size} height={size} style={style}>
			<g fill={C.ink} style={{rotate: `${(1 - progress) * -90}deg`, transformOrigin: '256px 256px'}}>
				{dots}
			</g>
			<circle
				cx="256"
				cy="256"
				r="204"
				fill="none"
				stroke={C.ink}
				strokeWidth="2"
				strokeDasharray={ring}
				strokeDashoffset={ring * (1 - progress)}
				transform="rotate(-90 256 256)"
			/>
			<g opacity={text} style={{scale: `${1.25 - 0.25 * text}`, transformOrigin: '256px 280px'}}>
				<text
					x="256"
					y="285"
					textAnchor="middle"
					fontSize="118"
					letterSpacing="5"
					fill={C.ink}
					style={{fontFamily: DISPLAY, fontWeight: 900}}
				>
					MORLIO
				</text>
				<line x1="150" y1="312" x2="362" y2="312" stroke={C.soft} strokeWidth="2" />
				<text
					x="256"
					y="350"
					textAnchor="middle"
					fontSize="28"
					letterSpacing="7"
					fill={C.soft}
					style={{fontFamily: DISPLAY, fontWeight: 700}}
				>
					TATTOO · TARRAGONA
				</text>
				<g fill={C.ink}>
					<circle cx="256" cy="168" r="5" />
					<circle cx="240" cy="176" r="2.6" />
					<circle cx="272" cy="176" r="2.6" />
					<circle cx="228" cy="186" r="1.5" />
					<circle cx="284" cy="186" r="1.5" />
				</g>
			</g>
		</svg>
	);
};
