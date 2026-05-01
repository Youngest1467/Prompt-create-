import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

interface AdUnitProps {
  id?: string;
  format?: 'banner' | 'social-bar' | 'native';
  className?: string;
}

/**
 * AdUnit component for Adsterra integration.
 * To use this, you must provide the script URL and Key from your Adsterra dashboard.
 */
export const AdUnit = ({ id, format = 'banner', className = '' }: AdUnitProps) => {
  const adRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scriptUrl = import.meta.env.VITE_ADSTERRA_SCRIPT_URL;
    const scriptKey = import.meta.env.VITE_ADSTERRA_SCRIPT_KEY;

    if (!scriptUrl || !scriptKey) {
      console.warn('Adsterra environment variables not set.');
      return;
    }

    const container = adRef.current;
    if (container && !container.hasChildNodes()) {
      try {
        const scriptId = `adsterra-${scriptKey}-${format}`;
        
        // Configuration script
        const configScript = document.createElement('script');
        configScript.type = 'text/javascript';
        configScript.id = `${scriptId}-config`;
        configScript.innerHTML = `
          atOptions = {
            'key' : '${scriptKey}',
            'format' : 'iframe',
            'height' : ${format === 'social-bar' ? 0 : 250},
            'width' : ${format === 'social-bar' ? 0 : 300},
            'params' : {}
          };
        `;
        container.appendChild(configScript);

        // Invocation script
        const invokeScript = document.createElement('script');
        invokeScript.type = 'text/javascript';
        invokeScript.id = `${scriptId}-invoke`;
        invokeScript.src = scriptUrl.startsWith('//') ? `https:${scriptUrl}` : scriptUrl;
        container.appendChild(invokeScript);

      } catch (err) {
        console.error('Failed to load Adsterra script:', err);
      }
    }

    return () => {
      // Cleanup
      if (container) {
        while (container.firstChild) {
          container.removeChild(container.firstChild);
        }
      }
    };
  }, [format]);

  const placeholderStyles = {
    banner: 'min-h-[250px] w-full max-w-[300px]',
    'social-bar': 'min-h-[50px] w-full',
    native: 'min-h-[100px] w-full'
  };

  return (
    <div className={`ad-unit-container flex flex-col items-center justify-center overflow-hidden transition-all duration-500 hover:opacity-100 opacity-90 ${className}`}>
      <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
        Sponsored Content
      </span>
      <div 
        ref={adRef} 
        className={`bg-zinc-50 border border-border border-dashed rounded-[2rem] flex items-center justify-center shadow-inner ${placeholderStyles[format]}`}
      >
        <div className="text-center p-6 space-y-2">
          <Sparkles className="w-6 h-6 text-zinc-200 mx-auto" />
          <p className="text-[10px] text-zinc-300 font-medium italic">Advertisement</p>
        </div>
      </div>
    </div>
  );
};
