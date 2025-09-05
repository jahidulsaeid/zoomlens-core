import React, { useState, useRef, useCallback } from 'react';
import { ZoomLensProps } from '../types';
import { useLensZoom } from '../hooks/useLensZoom';

const ZoomLens: React.FC<ZoomLensProps> = ({
  src,
  zoomSrc = src,
  width = 'auto',
  height = 'auto',
  zoomPosition = 'right',
  zoomWidth = 300,
  zoomScale = 2,
  lensSize = 100,
  lensStyle = {},
  zoomStyle = {},
  containerStyle = {},
  // enableScrollZoom = false, // TODO: Implement in future
  // enableModal = false, // TODO: Implement in future
  offset = { x: 0, y: 0 },
  alt = 'Zoomable image',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [zoomImageLoaded, setZoomImageLoaded] = useState(false);

  const {
    lensPosition,
    zoomOffset,
    handleMouseMove,
    handleMouseEnter: hookMouseEnter,
    handleMouseLeave: hookMouseLeave,
  } = useLensZoom({
    containerRef,
    imageRef,
    lensSize,
    zoomScale,
    zoomWidth,
  });

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
    hookMouseEnter();
  }, [hookMouseEnter]);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    hookMouseLeave();
  }, [hookMouseLeave]);

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const handleZoomImageLoad = useCallback(() => {
    setZoomImageLoaded(true);
  }, []);

  // Default lens styles
  const defaultLensStyle: React.CSSProperties = {
    position: 'absolute',
    border: '2px solid #000',
    borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    pointerEvents: 'none',
    display: isHovering && imageLoaded ? 'block' : 'none',
    width: lensSize,
    height: lensSize,
    left: lensPosition.x - lensSize / 2,
    top: lensPosition.y - lensSize / 2,
    zIndex: 10,
  };

  // Default zoom container styles
  const defaultZoomStyle: React.CSSProperties = {
    position: 'absolute',
    border: '1px solid #ccc',
    backgroundColor: '#fff',
    overflow: 'hidden',
    display: isHovering && imageLoaded && zoomImageLoaded ? 'block' : 'none',
    width: zoomWidth,
    height: zoomWidth,
    zIndex: 5,
  };

  // Position zoom container based on zoomPosition prop
  const getZoomContainerPosition = (): React.CSSProperties => {
    const baseStyle = { ...defaultZoomStyle };
    
    switch (zoomPosition) {
      case 'right':
        return {
          ...baseStyle,
          left: '100%',
          top: 0,
          marginLeft: 10 + offset.x,
          marginTop: offset.y,
        };
      case 'left':
        return {
          ...baseStyle,
          right: '100%',
          top: 0,
          marginRight: 10 - offset.x,
          marginTop: offset.y,
        };
      case 'top':
        return {
          ...baseStyle,
          left: 0,
          bottom: '100%',
          marginLeft: offset.x,
          marginBottom: 10 - offset.y,
        };
      case 'bottom':
        return {
          ...baseStyle,
          left: 0,
          top: '100%',
          marginLeft: offset.x,
          marginTop: 10 + offset.y,
        };
      case 'original':
      default:
        return {
          ...baseStyle,
          left: 0,
          top: 0,
          marginLeft: offset.x,
          marginTop: offset.y,
        };
    }
  };

  // Merge custom styles with defaults
  const finalLensStyle = {
    ...defaultLensStyle,
    ...(typeof lensStyle === 'object' ? lensStyle : {}),
  };

  const finalZoomStyle = {
    ...getZoomContainerPosition(),
    ...(typeof zoomStyle === 'object' ? zoomStyle : {}),
  };

  const finalContainerStyle = {
    position: 'relative' as const,
    display: 'inline-block',
    ...(typeof containerStyle === 'object' ? containerStyle : {}),
  };

  return (
    <div
      ref={containerRef}
      className={className}
      style={finalContainerStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main Image */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        style={{
          width,
          height,
          display: 'block',
          maxWidth: '100%',
        }}
        onLoad={handleImageLoad}
        draggable={false}
      />

      {/* Lens */}
      <div
        ref={lensRef}
        style={finalLensStyle}
        className={typeof lensStyle === 'string' ? lensStyle : ''}
      />

      {/* Zoom Container */}
      <div
        ref={zoomRef}
        style={finalZoomStyle}
        className={typeof zoomStyle === 'string' ? zoomStyle : ''}
      >
        {isHovering && imageLoaded && (
          <img
            src={zoomSrc}
            alt={`${alt} - zoomed view`}
            style={{
              position: 'absolute',
              left: zoomOffset.x,
              top: zoomOffset.y,
              width: 'auto',
              height: 'auto',
              maxWidth: 'none',
              transform: `scale(${zoomScale})`,
              transformOrigin: '0 0',
            }}
            onLoad={handleZoomImageLoad}
            draggable={false}
          />
        )}
      </div>
    </div>
  );
};

export default ZoomLens;
