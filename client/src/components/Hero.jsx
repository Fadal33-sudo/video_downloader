import React from 'react';
import { Download, Clipboard, Play } from 'lucide-react';

const Hero = ({ url, setUrl, onFetch, loading }) => {
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error('Failed to read clipboard', err);
    }
  };

  return (
    <div className="relative overflow-hidden bg-blue-gradient pt-16 pb-32">
      {/* Wave background effect */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0 transform rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-24 fill-gray-50 dark:fill-gray-900">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Download Your Favorite Videos
          </h1>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Paste the video URL below to start downloading. Support for YouTube, TikTok, Instagram, and more!
          </p>

          <div className="max-w-3xl mx-auto">
            <div className="relative group">
              <div className="flex flex-col sm:flex-row gap-4 bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-2xl">
                <div className="flex-1 flex items-center px-4 gap-3">
                  <Play className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter video URL here..."
                    className="w-full py-3 bg-transparent border-none focus:ring-0 text-gray-800 dark:text-white placeholder-gray-400"
                    onKeyDown={(e) => e.key === 'Enter' && onFetch()}
                  />
                  <button 
                    onClick={handlePaste}
                    className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                    title="Paste from clipboard"
                  >
                    <Clipboard className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={onFetch}
                  disabled={loading}
                  className="btn-success flex items-center justify-center gap-2 py-4 px-10 text-lg disabled:opacity-70"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <Download className="w-5 h-5" />
                  )}
                  <span>{loading ? 'Fetching...' : 'Download'}</span>
                </button>
              </div>
            </div>
            {loading && (
              <p className="mt-4 text-blue-100 font-medium animate-pulse">
                Fetching video information...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
