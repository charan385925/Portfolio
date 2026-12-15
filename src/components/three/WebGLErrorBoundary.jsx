import { Component, useEffect, useState } from 'react';

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities() {
  const [caps, setCaps] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isLowPower: false };
    }
    const isMobile = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 8;
    return { isMobile, isLowPower: isMobile || cores <= 4 };
  });

  useEffect(() => {
    const onResize = () => {
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 8;
      setCaps({ isMobile, isLowPower: isMobile || cores <= 4 });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return caps;
}

export default class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}
