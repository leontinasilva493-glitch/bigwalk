import type { CSSProperties } from 'react';

type WalkerColor = 'blue' | 'red' | 'green' | 'pink' | 'orange';
type WalkerPose = 'stand' | 'walk' | 'wave' | 'lift';

type WalkerPalette = {
  head: string;
  torso: string;
  pelvis: string;
  arms: string;
  legs: string;
  belt: string;
  facing: 'left' | 'right';
};

const walkerPalettes: Record<WalkerColor, WalkerPalette> = {
  blue: {
    head: '#4B72B0',
    torso: '#7A421D',
    pelvis: '#1D3E78',
    arms: '#7A421D',
    legs: '#1D3E78',
    belt: '#B5945B',
    facing: 'left',
  },
  orange: {
    head: '#DF5A26',
    torso: '#262322',
    pelvis: '#7B7F78',
    arms: '#262322',
    legs: '#7B7F78',
    belt: '#8C734B',
    facing: 'right',
  },
  pink: {
    head: '#911F44',
    torso: '#CE9B24',
    pelvis: '#3B6B9E',
    arms: '#CE9B24',
    legs: '#3B6B9E',
    belt: '#27496E',
    facing: 'right',
  },
  green: {
    head: '#1C9063',
    torso: '#BB3102',
    pelvis: '#2B2927',
    arms: '#BB3102',
    legs: '#2B2927',
    belt: '#6A655E',
    facing: 'left',
  },
  red: {
    head: '#BB3102',
    torso: '#F5CC47',
    pelvis: '#3D6799',
    arms: '#D9A514',
    legs: '#3D6799',
    belt: '#8B691B',
    facing: 'right',
  },
};

export function Walker({
  color = 'blue',
  pose = 'stand',
  className = '',
}: {
  color?: WalkerColor;
  pose?: WalkerPose;
  className?: string;
}) {
  const p = walkerPalettes[color];
  const isRight = p.facing === 'right';
  const style = { '--walker-body': p.head } as CSSProperties;

  // Peg nose & side target eye coordinates based on 3/4 facing direction
  const nosePath = isRight
    ? 'M48 18.5 H58.5 A3.3 3.3 0 0 1 58.5 25.1 H48 Z'
    : 'M28 18.5 H17.5 A3.3 3.3 0 0 0 17.5 25.1 H28 Z';
  const eyeCx = isRight ? 40.5 : 35.5;
  const pupilCx = isRight ? 41.3 : 34.7;

  // Arms & spherical ball hands
  const backArm = pose === 'lift'
    ? { path: isRight ? 'M43 39 C49 32 52 24 51 15' : 'M33 39 C27 32 24 24 25 15', hx: isRight ? 51 : 25, hy: 14 }
    : pose === 'walk'
      ? { path: isRight ? 'M43 40 C50 45 53 50 55 55' : 'M33 40 C26 45 23 50 21 55', hx: isRight ? 55 : 21, hy: 56 }
      : { path: isRight ? 'M44 40 C50 46 52 52 52 58' : 'M32 40 C26 46 24 52 24 58', hx: isRight ? 52 : 24, hy: 59 };

  const frontArm = pose === 'wave'
    ? { path: isRight ? 'M31 39 C22 33 17 24 18 13' : 'M45 39 C54 33 59 24 58 13', hx: isRight ? 18 : 58, hy: 12 }
    : pose === 'lift'
      ? { path: isRight ? 'M32 39 C25 32 23 23 25 14' : 'M44 39 C51 32 53 23 51 14', hx: isRight ? 25 : 51, hy: 13 }
      : pose === 'walk'
        ? { path: isRight ? 'M32 40 C25 46 21 51 18 55' : 'M44 40 C51 46 55 51 58 55', hx: isRight ? 18 : 58, hy: 56 }
        : { path: isRight ? 'M31 40 C25 46 23 52 23 58' : 'M45 40 C51 46 53 52 53 58', hx: isRight ? 23 : 53, hy: 59 };

  return (
    <svg aria-hidden="true" className={`walker ${className}`} viewBox="0 0 76 96" fill="none" style={style}>
      {/* Ground contact shadow */}
      <ellipse cx="38" cy="91.5" rx="16" ry="3" fill="#201D1D" fillOpacity="0.13" />

      {/* Back arm & spherical ball hand */}
      <path d={backArm.path} stroke="#201D1D" strokeWidth="6.4" strokeLinecap="round" />
      <path d={backArm.path} stroke={p.arms} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx={backArm.hx} cy={backArm.hy} r="4.3" fill={p.arms} stroke="#201D1D" strokeWidth="2.1" />

      {/* Tubular legs & capsule feet */}
      {pose === 'walk' ? (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M33 71 L25 88" stroke="#201D1D" strokeWidth="6.4" />
          <path d="M33 71 L25 88" stroke={p.legs} strokeWidth="3.6" />
          <ellipse cx="23.5" cy="89" rx="5.2" ry="2.6" fill={p.legs} stroke="#201D1D" strokeWidth="2" />
          <path d="M43 71 L50 88" stroke="#201D1D" strokeWidth="6.4" />
          <path d="M43 71 L50 88" stroke={p.legs} strokeWidth="3.6" />
          <ellipse cx="52" cy="89" rx="5.2" ry="2.6" fill={p.legs} stroke="#201D1D" strokeWidth="2" />
        </g>
      ) : (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M33.5 71 L31.5 88.5" stroke="#201D1D" strokeWidth="6.4" />
          <path d="M33.5 71 L31.5 88.5" stroke={p.legs} strokeWidth="3.6" />
          <ellipse cx="30" cy="89.5" rx="5" ry="2.5" fill={p.legs} stroke="#201D1D" strokeWidth="2" />
          <path d="M42.5 71 L44.5 88.5" stroke="#201D1D" strokeWidth="6.4" />
          <path d="M42.5 71 L44.5 88.5" stroke={p.legs} strokeWidth="3.6" />
          <ellipse cx="46" cy="89.5" rx="5" ry="2.5" fill={p.legs} stroke="#201D1D" strokeWidth="2" />
        </g>
      )}

      {/* Bottom sphere: Pelvis / Hip + webbing belt */}
      <circle cx="38" cy="59" r="14.8" fill={p.pelvis} stroke="#201D1D" strokeWidth="2.4" />
      <path d="M23.6 58.2 Q38 62.2 52.4 58.2" stroke={p.belt} strokeWidth="3.2" strokeLinecap="round" />
      <rect x="36" y="57.6" width="4.2" height="3.8" rx="1" fill="#EAE1CD" stroke="#201D1D" strokeWidth="1.3" />

      {/* Middle sphere: Chest / Torso */}
      <circle cx="38" cy="39.5" r="9.2" fill={p.torso} stroke="#201D1D" strokeWidth="2.4" />

      {/* Protruding wooden peg nose */}
      <path d={nosePath} fill={p.head} stroke="#201D1D" strokeWidth="2.3" strokeLinejoin="round" />

      {/* Top sphere: Head + subtle matte highlight + iconic side target eye */}
      <circle cx="38" cy="21" r="12.2" fill={p.head} stroke="#201D1D" strokeWidth="2.4" />
      <path d="M31 14.5 A9 9 0 0 1 42 12.2" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
      <circle cx={eyeCx} cy="20.5" r="5.8" fill="#FFFFFF" stroke="#201D1D" strokeWidth="2.1" />
      <circle cx={pupilCx} cy="20.5" r="2.9" fill="#201D1D" />

      {/* Front arm & spherical ball hand */}
      <path d={frontArm.path} stroke="#201D1D" strokeWidth="6.4" strokeLinecap="round" />
      <path d={frontArm.path} stroke={p.arms} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx={frontArm.hx} cy={frontArm.hy} r="4.4" fill={p.arms} stroke="#201D1D" strokeWidth="2.1" />
    </svg>
  );
}

export function RedGourdProp({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 36 44" fill="none">
      <path
        d="M18 6 C12.5 6 9.5 10.2 11 15.2 C11.7 17.5 11.2 19.5 9.4 21.6 C6.5 25 6.8 31.8 10.8 35.6 C14.6 39 21.4 39 25.2 35.6 C29.2 31.8 29.5 25 26.6 21.6 C24.8 19.5 24.3 17.5 25 15.2 C26.5 10.2 23.5 6 18 6 Z"
        fill="#BB3102"
        stroke="#201D1D"
        strokeWidth="2.3"
      />
      <path d="M14 11.5 A4.5 4.5 0 0 1 19.5 9.5" stroke="#FFFFFF" strokeOpacity="0.32" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 3 V6.5" stroke="#201D1D" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function WalkerStack() {
  return (
    <div className="walker-stack" aria-hidden="true">
      <svg className="trail-dashes" viewBox="0 0 250 64" fill="none">
        <path d="M8 52C78 16 148 70 242 20" />
      </svg>
      <Walker color="orange" pose="lift" className="walker-stack__orange" />
      <Walker color="pink" pose="walk" className="walker-stack__pink" />
      <Walker color="blue" pose="stand" className="walker-stack__blue" />
      <Walker color="green" pose="wave" className="walker-stack__green" />
      <RedGourdProp className="walker-stack__gourd" />
      <span className="brand-orb brand-orb--red" />
      <span className="brand-orb brand-orb--blue" />
      <span className="brand-orb brand-orb--sun" />
    </div>
  );
}

export function SignalFlareIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 40 40" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 17 8 15-7 4-8-15 7-4Z" fill="#BB3102" stroke="#201D1D" strokeWidth="2.2" />
      <path d="m13 10 3 3m6-7v5m8 2-4 2m-13-8 2 4" stroke="#F5CC47" strokeWidth="3" />
    </svg>
  );
}

export function LanternWalker() {
  return (
    <div className="lantern-walker" aria-hidden="true">
      <Walker color="blue" pose="wave" />
      <span className="lantern-walker__lamp"><i /></span>
    </div>
  );
}

export function RadioIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16h20a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4Z" />
      <path d="m18 16 6-8" />
      <circle cx="19" cy="28" r="4" />
      <path d="M29 26h4m-4 6h4" />
    </svg>
  );
}

export function TrophyIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8h16v11a8 8 0 0 1-16 0V8Z" />
      <path d="M16 12H8c0 7 3 10 10 10m14-10h8c0 7-3 10-10 10M24 27v9m-8 5h16" />
      <path d="M19 13h10" />
    </svg>
  );
}

export function MapIcon({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="m7 11 11-4 12 4 11-4v29l-11 4-12-4-11 4V11Z" />
      <path d="M18 7v29m12-25v29" />
      <path d="m12 19 4 3-4 3" />
    </svg>
  );
}
