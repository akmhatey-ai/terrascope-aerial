import { Composition } from 'remotion';
import { TerrascopeLaunch } from './TerrascopeLaunch';
import { FPS, DURATION_FRAMES, WIDTH, HEIGHT } from './config';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="TerrascopeLaunch"
        component={TerrascopeLaunch}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{}}
      />
    </>
  );
};
