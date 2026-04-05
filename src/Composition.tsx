import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from 'remotion';

const FireParticle: React.FC<{x: number; delay: number; size: number}> = ({
  x,
  delay,
  size,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = ((frame + delay * fps) % (fps * 1.5)) / (fps * 1.5);
  const y = interpolate(progress, [0, 1], [0, -120]);
  const opacity = interpolate(progress, [0, 0.3, 0.8, 1], [0, 1, 0.6, 0]);
  const scale = interpolate(progress, [0, 0.5, 1], [0.3, 1, 0.1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        bottom: 0,
        width: size,
        height: size * 1.8,
        transform: `translateY(${y}px) scale(${scale})`,
        opacity,
        background:
          'radial-gradient(ellipse at 50% 80%, #fff 0%, #ffdd00 20%, #ff6600 50%, #cc0000 80%, transparent 100%)',
        borderRadius: '50% 50% 30% 30%',
        filter: `blur(${size * 0.1}px)`,
        pointerEvents: 'none',
      }}
    />
  );
};

const FireLine: React.FC = () => {
  const particles = Array.from({length: 30}, (_, i) => ({
    x: (1080 / 30) * i + Math.sin(i * 2.5) * 12,
    delay: (i * 0.05) % 1.5,
    size: 18 + Math.sin(i * 1.3) * 8,
  }));

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 340,
        left: 0,
        width: 1080,
        height: 140,
        overflow: 'hidden',
      }}
    >
      {particles.map((p, i) => (
        <FireParticle key={i} x={p.x} delay={p.delay} size={p.size} />
      ))}
    </div>
  );
};

const FlameText: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: {damping: 14, stiffness: 120, mass: 0.6},
  });

  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const opacity = interpolate(enter, [0, 0.4, 1], [0, 1, 1]);
  const scaleX = interpolate(enter, [0, 1], [0.85, 1]);

  const shimmer = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 0, 1],
    [0.85, 1, 1.05]
  );

  return (
    <div
      style={{
        transform: `translateY(${translateY}px) scaleX(${scaleX}) scale(${shimmer})`,
        opacity,
        fontFamily: "'Arial Black', 'Impact', sans-serif",
        fontSize: 88,
        fontWeight: 900,
        letterSpacing: 2,
        textAlign: 'center',
        lineHeight: 1.15,
        color: '#FFD700',
        textShadow: [
          '0 0 10px #fff',
          '0 0 20px #ffdd00',
          '0 0 40px #ff8800',
          '0 0 80px #ff4400',
          '4px 4px 0px #8B0000',
          '-2px -2px 0px #cc2200',
        ].join(', '),
        WebkitTextStroke: '2px #ff4400',
        padding: '0 40px',
      }}
    >
      {text}
    </div>
  );
};

export const DokTekComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const imageScale = spring({
    frame,
    fps,
    config: {damping: 20, stiffness: 60, mass: 1},
  });
  const imageEnter = interpolate(imageScale, [0, 1], [1.08, 1]);

  const overlayOpacity = interpolate(frame, [0, 30], [1, 0]);

  const vignetteOpacity = interpolate(
    Math.sin((frame / fps) * Math.PI * 0.5),
    [-1, 0, 1],
    [0.6, 0.7, 0.75]
  );

  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* Background image */}
      <AbsoluteFill
        style={{
          transform: `scale(${imageEnter})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile('poster.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
          }}
        />
      </AbsoluteFill>

      {/* Dark vignette overlay */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 40%, transparent 30%, rgba(0,0,0,${vignetteOpacity}) 100%)`,
        }}
      />

      {/* Bottom gradient for text area */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 30%, transparent 60%)',
        }}
      />

      {/* Fire particles */}
      <FireLine />

      {/* Text block */}
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 80,
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        <FlameText text="YOK YOK DEMEDİK" delay={15} />
        <FlameText text="ÖNÜMÜZE ÇIKAN TÜM" delay={30} />
        <FlameText text="ENGELLERİ EZDİK GEÇTİK" delay={45} />
      </AbsoluteFill>

      {/* Intro flash */}
      {frame < 8 && (
        <AbsoluteFill
          style={{
            background: `rgba(255,255,255,${overlayOpacity * 0.4})`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
