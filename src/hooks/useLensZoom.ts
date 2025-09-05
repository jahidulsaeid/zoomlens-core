import { useState, useCallback, RefObject } from 'react';
import { LensPosition } from '../types';

interface UseLensZoomProps {
  containerRef: RefObject<HTMLDivElement>;
  imageRef: RefObject<HTMLImageElement>;
  lensSize: number;
  zoomScale: number;
  zoomWidth: number;
}

interface UseLensZoomReturn {
  lensPosition: LensPosition;
  zoomOffset: LensPosition;
  handleMouseMove: (event: React.MouseEvent<HTMLDivElement>) => void;
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
}

export const useLensZoom = ({
  containerRef,
  imageRef,
  lensSize,
  zoomScale,
  // zoomWidth, // Reserved for future use
}: UseLensZoomProps): UseLensZoomReturn => {
  const [lensPosition, setLensPosition] = useState<LensPosition>({ x: 0, y: 0 });
  const [zoomOffset, setZoomOffset] = useState<LensPosition>({ x: 0, y: 0 });

  const calculatePositions = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current || !imageRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const imageRect = imageRef.current.getBoundingClientRect();

    // Calculate mouse position relative to the image
    const mouseX = clientX - imageRect.left;
    const mouseY = clientY - imageRect.top;

    // Constrain lens position within image boundaries
    const halfLens = lensSize / 2;
    const constrainedX = Math.max(halfLens, Math.min(imageRect.width - halfLens, mouseX));
    const constrainedY = Math.max(halfLens, Math.min(imageRect.height - halfLens, mouseY));

    // Calculate lens position relative to container
    const lensX = constrainedX - (imageRect.left - containerRect.left);
    const lensY = constrainedY - (imageRect.top - containerRect.top);

    setLensPosition({ x: lensX, y: lensY });

    // Calculate zoom offset
    // The zoom shows the area under the lens, magnified
    const zoomX = -(constrainedX - halfLens) * zoomScale;
    const zoomY = -(constrainedY - halfLens) * zoomScale;

    setZoomOffset({ x: zoomX, y: zoomY });
  }, [containerRef, imageRef, lensSize, zoomScale]);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    calculatePositions(event.clientX, event.clientY);
  }, [calculatePositions]);

  const handleMouseEnter = useCallback(() => {
    // Could be used for additional enter logic
  }, []);

  const handleMouseLeave = useCallback(() => {
    // Reset positions or handle leave logic
    setLensPosition({ x: 0, y: 0 });
    setZoomOffset({ x: 0, y: 0 });
  }, []);

  return {
    lensPosition,
    zoomOffset,
    handleMouseMove,
    handleMouseEnter,
    handleMouseLeave,
  };
};
