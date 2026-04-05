import {Composition} from 'remotion';
import {DokTekComposition} from './Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DokTekComposition"
        component={DokTekComposition}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1350}
        defaultProps={{}}
      />
    </>
  );
};
