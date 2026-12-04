import React from 'react';
import {Composition} from 'remotion';
import {StockLoop} from './StockLoop';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="StockLoop"
    component={StockLoop as any}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={450}
    defaultProps={{headline: '', primaryColor: '#1E90FF', secondaryColor: '#0B0F1A', style: 'particles', durationInSeconds: 15}}
    calculateMetadata={({props}: any) => ({
      durationInFrames: Math.round(Math.min(20, Math.max(5, Number(props.durationInSeconds) || 15)) * 30),
    })}
  />
);
