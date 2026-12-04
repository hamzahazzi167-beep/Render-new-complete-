import React from 'react';
import {Composition} from 'remotion';
import {StockLoop} from './StockLoop';

// 4K UHD output (3840x2160, 30 fps). Templates scale from a 1920 base.
export const RemotionRoot: React.FC = () => (
  <Composition
    id="StockLoop"
    component={StockLoop as any}
    width={3840}
    height={2160}
    fps={30}
    durationInFrames={450}
    defaultProps={{template: 'particles', headline: '', icon: '', primaryColor: '#1E90FF', secondaryColor: '#0B0F1A', accentColor: '#FFFFFF', style: 'particles', durationInSeconds: 15}}
    calculateMetadata={({props}: any) => ({
      durationInFrames: Math.round(Math.min(20, Math.max(3, Number(props.durationInSeconds) || 15)) * 30),
    })}
  />
);
