import React from 'react';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
  description?: string;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  isOpen,
  onClose,
  videoUrl,
  title,
  description
}) => {
  if (!isOpen) return null;

  // Check if it's a YouTube video or local video
  const isYouTube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');

  // Extract video ID from various YouTube URL formats
  const getYouTubeEmbedUrl = (url: string): string => {
    // If already an embed URL, return as is
    if (url.includes('/embed/')) {
      return url;
    }

    // Extract video ID from various formats
    let videoId = '';

    // Format: https://www.youtube.com/watch?v=VIDEO_ID
    if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('v=')[1]?.split('&')[0] || '';
    }
    // Format: https://youtu.be/VIDEO_ID
    else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1]?.split('?')[0] || '';
    }
    // Format: https://www.youtube.com/embed/VIDEO_ID
    else if (url.includes('youtube.com/embed/')) {
      videoId = url.split('/embed/')[1]?.split('?')[0] || '';
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  // Get the proper video URL
  const getVideoUrl = (): string => {
    if (isYouTube) {
      return getYouTubeEmbedUrl(videoUrl);
    }
    // Local video - prepend backend URL if needed
    if (videoUrl.startsWith('/')) {
      return `http://localhost:5000${videoUrl}`;
    }
    return videoUrl;
  };

  const finalVideoUrl = getVideoUrl();

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-3xl">play_circle</span>
              <div>
                <h2 className="text-2xl font-bold">{title}</h2>
                {description && (
                  <p className="text-blue-100 text-sm mt-1">{description}</p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              aria-label="Close video"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative bg-black" style={{ paddingBottom: '56.25%' }}>
          {isYouTube ? (
            <iframe
              src={finalVideoUrl}
              title={title}
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <video
              src={finalVideoUrl}
              title={title}
              className="absolute inset-0 w-full h-full"
              controls
              autoPlay
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {/* Footer Controls */}
        <div className="p-4 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-lg">
                {isYouTube ? 'videocam' : 'movie'}
              </span>
              {isYouTube ? 'YouTube Video' : 'Local Video'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
          >
            Close Video
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};
