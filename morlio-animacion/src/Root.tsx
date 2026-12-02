import {Composition, Folder} from 'remotion';
import {MorlioVideo} from './MorlioVideo';
import {Placa1Apertura} from './scenes/Placa1Apertura';
import {Placa2Estilos} from './scenes/Placa2Estilos';
import {Placa3Diseno} from './scenes/Placa3Diseno';
import {Placa4Precio} from './scenes/Placa4Precio';
import {Placa5Cierre} from './scenes/Placa5Cierre';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition id="MorlioTattoo" component={MorlioVideo} durationInFrames={300} fps={30} width={1920} height={1080} />
			<Folder name="Instagram">
				{/* Historia y Reel: mismo tamaño 9:16 */}
				<Composition id="MorlioHistoriaReel" component={MorlioVideo} durationInFrames={300} fps={30} width={1080} height={1920} />
				{/* Publicación del feed: 4:5 */}
				<Composition id="MorlioFeed" component={MorlioVideo} durationInFrames={300} fps={30} width={1080} height={1350} />
			</Folder>
			<Folder name="Placas">
				<Composition id="Placa1" component={Placa1Apertura} durationInFrames={60} fps={30} width={1920} height={1080} />
				<Composition id="Placa2" component={Placa2Estilos} durationInFrames={75} fps={30} width={1920} height={1080} />
				<Composition id="Placa3" component={Placa3Diseno} durationInFrames={60} fps={30} width={1920} height={1080} />
				<Composition id="Placa4" component={Placa4Precio} durationInFrames={45} fps={30} width={1920} height={1080} />
				<Composition id="Placa5" component={Placa5Cierre} durationInFrames={60} fps={30} width={1920} height={1080} />
			</Folder>
		</>
	);
};
