declare module 'three';

declare module 'vanta/dist/vanta.net.min' {
  export interface VantaNetOptions {
    el: HTMLElement;
    THREE?: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    backgroundColor?: number;
    backgroundAlpha?: number;
    points?: number;
    maxDistance?: number;
    spacing?: number;
  }

  export interface VantaEffect {
    destroy: () => void;
  }

  const NET: (options: VantaNetOptions) => VantaEffect;
  export default NET;
}
