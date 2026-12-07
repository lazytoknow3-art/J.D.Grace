import { useState, useRef, useEffect } from 'react';
import '@google/model-viewer';
import { QRCodeSVG } from 'qrcode.react';
import { Smartphone, Box, Play, RotateCcw, Loader2 } from 'lucide-react';
import { useARSupport, useIsMobile } from '@/hooks';
import { cn } from '@/utils';

export default function ModelViewer({
  glbUrl,
  usdzUrl,
  posterUrl,
  productName = 'Product',
  annotations = [],
  workingDemoUrl,
}) {
  const arSupported = useARSupport();
  const isMobile = useIsMobile();
  const [modelLoaded, setModelLoaded] = useState(false);
  const [activeView, setActiveView] = useState('product'); // 'product' | 'working'
  const modelRef = useRef(null);

  useEffect(() => {
    const el = modelRef.current;
    if (!el) return;

    const handleLoad = () => setModelLoaded(true);
    el.addEventListener('load', handleLoad);
    return () => el.removeEventListener('load', handleLoad);
  }, [glbUrl]);

  // No GLB — show fallback
  if (!glbUrl) {
    return (
      <div className="w-full rounded-xl border border-steel-100 bg-steel-50 overflow-hidden">
        <div className="flex items-center justify-center h-64 sm:h-80">
          <div className="text-center space-y-3">
            <Box size={48} className="mx-auto text-steel-300" />
            <p className="text-steel-500 font-heading font-semibold">
              3D view coming soon
            </p>
            <p className="text-steel-400 text-sm max-w-xs mx-auto">
              We&apos;re working on an interactive 3D model for this product.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="w-full space-y-4">
      {/* View toggle (product vs working demo) */}
      {workingDemoUrl && (
        <div className="flex gap-2">
          <button
            onClick={() => setActiveView('product')}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 min-h-[44px]',
              activeView === 'product'
                ? 'bg-navy-500 text-white shadow-md'
                : 'bg-steel-50 text-steel-600 hover:bg-steel-100'
            )}
            aria-pressed={activeView === 'product'}
          >
            <Box size={14} className="inline mr-1.5 -mt-0.5" />
            Product View
          </button>
          <button
            onClick={() => setActiveView('working')}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 min-h-[44px]',
              activeView === 'working'
                ? 'bg-navy-500 text-white shadow-md'
                : 'bg-steel-50 text-steel-600 hover:bg-steel-100'
            )}
            aria-pressed={activeView === 'working'}
          >
            <Play size={14} className="inline mr-1.5 -mt-0.5" />
            Working View
          </button>
        </div>
      )}

      {/* Working demo video/gif */}
      {activeView === 'working' && workingDemoUrl ? (
        <div className="w-full rounded-xl overflow-hidden border border-steel-100 bg-black">
          {workingDemoUrl.endsWith('.mp4') || workingDemoUrl.endsWith('.webm') ? (
            <video
              src={workingDemoUrl}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-64 sm:h-80 lg:h-96 object-contain"
              aria-label={`${productName} working demonstration`}
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={workingDemoUrl}
              alt={`${productName} working demonstration`}
              className="w-full h-64 sm:h-80 lg:h-96 object-contain"
            />
          )}
        </div>
      ) : (
        /* 3D Model viewer */
        <div className="relative w-full rounded-xl overflow-hidden border border-steel-100 bg-steel-50">
          {/* Loading skeleton */}
          {!modelLoaded && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-steel-50">
              <div className="text-center space-y-3">
                <Loader2 size={36} className="mx-auto text-aqua-500 animate-spin" />
                <p className="text-sm text-steel-500 font-medium">Loading 3D model…</p>
              </div>
            </div>
          )}

          <model-viewer
            ref={modelRef}
            src={glbUrl}
            ios-src={usdzUrl || undefined}
            poster={posterUrl || undefined}
            alt={`3D model of ${productName}`}
            ar
            ar-modes="webxr scene-viewer quick-look"
            camera-controls
            auto-rotate
            shadow-intensity="1"
            shadow-softness="1"
            environment-image="neutral"
            loading="lazy"
            style={{ width: '100%', height: isMobile ? '280px' : '400px' }}
            className="w-full"
          >
            {/* AR button */}
            <button
              slot="ar-button"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-5 py-2.5 bg-aqua-500 text-white font-heading font-semibold text-sm rounded-full shadow-lg hover:bg-aqua-600 transition-colors min-h-[44px]"
              aria-label="View in augmented reality"
            >
              <Smartphone size={16} />
              View in your space
            </button>

            {/* Hotspot annotations */}
            {annotations.map((anno, i) => (
              <button
                key={i}
                className="annotation-hotspot"
                slot={`hotspot-${i}`}
                data-position={anno.position}
                data-normal={anno.normal}
                aria-label={anno.label}
              >
                <span className="text-xs font-semibold bg-navy-500 text-white px-2 py-1 rounded shadow-md whitespace-nowrap">
                  {anno.label}
                </span>
              </button>
            ))}
          </model-viewer>

          {/* Reset camera */}
          <button
            onClick={() => {
              const mv = modelRef.current;
              if (mv) {
                mv.cameraOrbit = 'auto auto auto';
                mv.fieldOfView = 'auto';
              }
            }}
            className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm text-navy-500 hover:bg-white transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Reset camera view"
            title="Reset camera"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      )}

      {/* QR code for desktop users (no AR) */}
      {!arSupported && !isMobile && glbUrl && activeView === 'product' && (
        <div className="flex items-center gap-4 p-4 bg-steel-50 rounded-xl border border-steel-100">
          <div className="shrink-0 p-2 bg-white rounded-lg shadow-sm">
            <QRCodeSVG
              value={currentUrl}
              size={96}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#0B2545"
              includeMargin={false}
            />
          </div>
          <div className="space-y-1">
            <p className="font-heading font-semibold text-navy-500 text-sm">
              View in Augmented Reality
            </p>
            <p className="text-steel-500 text-xs leading-relaxed">
              Scan this QR code with your phone to see this product in your space using AR.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
