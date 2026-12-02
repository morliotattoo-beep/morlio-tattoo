import {Audio} from '@remotion/media';
import {Sequence, staticFile, Track, useVideoConfig} from 'remotion';
import {Placa1Apertura} from './scenes/Placa1Apertura';
import {Placa2Estilos} from './scenes/Placa2Estilos';
import {Placa3Diseno} from './scenes/Placa3Diseno';
import {Placa4Precio} from './scenes/Placa4Precio';
import {Placa5Cierre} from './scenes/Placa5Cierre';

// Video completo: 10 s a 30 fps = 300 cuadros.
// La música va a 120 BPM (un pulso cada 15 cuadros) y cada cambio de placa cae en un pulso.
export const MorlioVideo: React.FC = () => {
	const {fps} = useVideoConfig();
	return (
		<>
			<Track name="Placas">
				<Sequence name="1 · Apertura" from={0} durationInFrames={2 * fps}>
					<Placa1Apertura />
				</Sequence>
				<Sequence name="2 · Estilos" from={2 * fps} durationInFrames={2.5 * fps}>
					<Placa2Estilos />
				</Sequence>
				<Sequence name="3 · Diseño a medida" from={4.5 * fps} durationInFrames={2 * fps}>
					<Placa3Diseno />
				</Sequence>
				<Sequence name="4 · Precio" from={6.5 * fps} durationInFrames={1.5 * fps}>
					<Placa4Precio />
				</Sequence>
				<Sequence name="5 · Cierre" from={8 * fps} durationInFrames={2 * fps}>
					<Placa5Cierre />
				</Sequence>
			</Track>

			<Track name="Música">
				<Audio name="Música" src={staticFile('audio/musica.wav')} volume={0.9} />
			</Track>

			<Track name="Whooshes">
				<Audio name="Whoosh a placa 2" src={staticFile('audio/sfx-whoosh.wav')} from={52} volume={0.55} />
				<Audio name="Whoosh a placa 3" src={staticFile('audio/sfx-whoosh.wav')} from={127} volume={0.55} />
				<Audio name="Whoosh a placa 4" src={staticFile('audio/sfx-whoosh.wav')} from={187} volume={0.55} />
				<Audio name="Whoosh a placa 5" src={staticFile('audio/sfx-whoosh.wav')} from={232} volume={0.55} />
				<Audio name="Tic: pide tu cita" src={staticFile('audio/sfx-tic.wav')} from={258} volume={0.6} />
			</Track>

			<Track name="Máquina y golpes">
				<Audio name="Máquina: línea aguja" src={staticFile('audio/sfx-maquina.wav')} from={0} volume={0.35} />
				<Audio name="Golpe: MORLIO" src={staticFile('audio/sfx-golpe.wav')} from={44} volume={0.8} />
				<Audio name="Tic foto 1" src={staticFile('audio/sfx-tic.wav')} from={68} volume={0.5} />
				<Audio name="Tic foto 2" src={staticFile('audio/sfx-tic.wav')} from={76} volume={0.5} />
				<Audio name="Tic foto 3" src={staticFile('audio/sfx-tic.wav')} from={84} volume={0.5} />
				<Audio name="Tic foto 4" src={staticFile('audio/sfx-tic.wav')} from={92} volume={0.5} />
				<Audio name="Máquina: diseño" src={staticFile('audio/sfx-maquina-corta.wav')} from={137} volume={0.3} />
				<Audio name="Golpe: 35 €" src={staticFile('audio/sfx-golpe.wav')} from={201} volume={0.85} />
				<Audio name="Golpe grave: logo" src={staticFile('audio/sfx-golpe-grave.wav')} from={247} volume={0.9} />
			</Track>
		</>
	);
};
