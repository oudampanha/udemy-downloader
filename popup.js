document.getElementById('downloadBtn').addEventListener('click', async () => {
  const statusDiv = document.getElementById('status');
  statusDiv.innerText = "Searching for video...";

  // Get current active tab
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url.includes("udemy.com")) {
    statusDiv.innerText = "Please open a Udemy course page.";
    return;
  }

  // Send message to content script
  chrome.tabs.sendMessage(tab.id, { action: "FIND_VIDEO" }, (response) => {
    if (chrome.runtime.lastError) {
      statusDiv.innerText = "Error: Please refresh the page and try again.";
      return;
    }

    if (response && response.videoUrl) {
      statusDiv.innerText = "Video found! Starting download...";
      
      // Send URL to background script to download
      chrome.runtime.sendMessage({
        action: "DOWNLOAD_VIDEO",
        url: response.videoUrl,
        filename: response.title || "udemy_video.mp4"
      });
      
      // Optionally notify your web app's backend about the download
      fetch('http://localhost:5000/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: response.title || "Udemy Video",
          url: response.videoUrl,
          courseName: "Udemy Course"
        })
      }).catch(err => console.log('Backend not reachable', err));

    } else {
      statusDiv.innerText = "No video found. Ensure the video is playing.";
    }
  });
});