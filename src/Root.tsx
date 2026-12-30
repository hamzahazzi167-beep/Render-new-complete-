import React from 'react';
import {Composition} from 'remotion';
import {StockLoop} from './StockLoop';
import {Stock3D} from './Stock3D';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StockLoop"
        component={StockLoop}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Stock3D"
        component={Stock3D}
        durationInFrames={150}
        fps={30}
        width={3840}
        height={2160}
      />
    </>
  );
};
