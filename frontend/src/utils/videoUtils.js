// Utility function to extract YouTube video ID from URL
export const getYouTubeVideoId = (url) => {
  if (!url) return null;
  
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  
  return null;
};

// Generate thumbnail URL from video URL
export const getVideoThumbnail = (videoUrl, thumbnailUrl) => {
  // If custom thumbnail URL is provided, use it
  if (thumbnailUrl) {
    return thumbnailUrl;
  }
  
  // Try to extract YouTube thumbnail
  const youtubeId = getYouTubeVideoId(videoUrl);
  if (youtubeId) {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }
  
  // Return null if no thumbnail can be generated
  return null;
};

