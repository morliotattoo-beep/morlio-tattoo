import {loadFont} from '@remotion/fonts';
import {Easing, staticFile, useVideoConfig} from 'remotion';

// Formato según el tamaño de la composición:
// 'h' = horizontal 16:9 · 'v' = historia/reel 9:16 · 'f' = feed 4:5
export type Formato = 'h' | 'v' | 'f';
export const useFormato = (): Formato => {
	const {width, height} = useVideoConfig();
	if (width > height) return 'h';
	return height / width > 1.5 ? 'v' : 'f';
};
// Elige un valor según el formato.
export const pick = <T,>(f: Formato, h: T, v: T, feed: T): T => (f === 'h' ? h : f === 'v' ? v : feed);

// Colores exactos de la web de Morlio Tattoo (index.html, :root).
export const C = {
	bg: '#0c0c0c', // negro tinta
	panel: '#151515',
	ink: '#efebe4', // blanco hueso
	soft: '#a9a39a', // gris piedra
	line: '#2a2826',
	accent: '#d9d2c5',
} as const;

// Tipografías de la web, guardadas en public/fonts (son variables: un archivo, todos los pesos).
export const DISPLAY = '"Big Shoulders Display", Impact, sans-serif';
export const BODY = 'Inter, system-ui, sans-serif';

loadFont({
	family: 'Big Shoulders Display',
	url: staticFile('fonts/BigShouldersDisplay-Variable.woff2'),
	weight: '100 900',
});
loadFont({
	family: 'Inter',
	url: staticFile('fonts/Inter-Variable.woff2'),
	weight: '100 900',
});

// Curvas de movimiento: salida suave y "sello" con rebote leve.
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const STAMP = Easing.bezier(0.34, 1.4, 0.64, 1);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
