import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

type Props = {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
};

const Shape: React.FC<Props> = ({
  primaryColor = '#1E90FF',
  accentColor = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const angle = (frame / durationInFrames) * Math.PI * 2;

  return (
    <mesh rotation={[0.4, angle, 0.2]}>
      <torusKnotGeometry args={[1.2, 0.35, 256, 32]} />
      <meshStandardMaterial
        color={primaryColor}
        metalness={0.65}
        roughness={0.2}
        emissive={accentColor}
        emissiveIntensity={0.05}
      />
    </mesh>
  );
};

export const Stock3D: React.FC<Props> = (props) => {
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{backgroundColor: props.secondaryColor || '#0B0F1A'}}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: [0, 0, 7], fov: 45}}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[4, 5, 5]} intensity={3} />
        <pointLight position={[-4, -2, 3]} intensity={30} />
        <Shape {...props} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

