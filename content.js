chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "FIND_VIDEO") {
    // Attempt to find the video element on the page
    const videoElements = document.getElementsByTagName('video');
    
    if (videoElements.length > 0) {
      const video = videoElements[0];
      const videoUrl = video.src || video.currentSrc;
      
      // Try to get the title of the video
      const titleElement = document.querySelector('[data-purpose="video-title"]') || document.querySelector('h1');
      let title = titleElement ? titleElement.innerText : "udemy_video";
      
      // Clean title for filename
      title = title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + ".mp4";

      if (videoUrl) {
        sendResponse({ videoUrl: videoUrl, title: title });
      } else {
        sendResponse({ error: "Video source not found. Might be DRM protected." });
      }
    } else {
      sendResponse({ error: "No video element found." });
    }
  }
  return true;
});