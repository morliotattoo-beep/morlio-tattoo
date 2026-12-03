import {AbsoluteFill} from 'remotion';

// La trama de puntos de la web (puntillismo): un punto cada 14 px.
export const DotGrid: React.FC<{opacity?: number; size?: number}> = ({
	opacity = 1,
	size = 14,
}) => (
	<AbsoluteFill
		style={{
			opacity,
			backgroundImage:
				'radial-gradient(rgba(239,235,228,.10) 1px, transparent 1.4px)',
			backgroundSize: `${size}px ${size}px`,
		}}
	/>
);
