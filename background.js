chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "DOWNLOAD_VIDEO") {
    chrome.downloads.download({
      url: request.url,
      filename: "Panha_Udemy_Downloads/" + request.filename,
      saveAs: false
    });
  }
});