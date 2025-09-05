import { CSSProperties } from 'react';

export interface ZoomLensProps {
  /** Main image URL */
  src: string;
  /** High-resolution zoom image URL (defaults to src if not provided) */
  zoomSrc?: string;
  /** Width of the main image */
  width?: number | string;
  /** Height of the main image */
  height?: number | string;
  /** Position where the zoomed image appears */
  zoomPosition?: 'left' | 'right' | 'top' | 'bottom' | 'original';
  /** Width of the zoom preview container */
  zoomWidth?: number;
  /** Magnification scale for the zoom */
  zoomScale?: number;
  /** Size of the lens in pixels */
  lensSize?: number;
  /** Custom CSS styles for the lens */
  lensStyle?: CSSProperties | string;
  /** Custom CSS styles for the zoom container */
  zoomStyle?: CSSProperties | string;
  /** Custom CSS styles for the main container */
  containerStyle?: CSSProperties | string;
  /** Enable zoom in/out with mouse wheel */
  enableScrollZoom?: boolean;
  /** Enable click-to-zoom modal */
  enableModal?: boolean;
  /** Offset for zoom container positioning */
  offset?: {
    x: number;
    y: number;
  };
  /** Alt text for the image */
  alt?: string;
  /** Class name for the main container */
  className?: string;
}

export interface LensPosition {
  x: number;
  y: number;
}

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface ZoomState {
  isZooming: boolean;
  lensPosition: LensPosition;
  scale: number;
  isModalOpen: boolean;
}
