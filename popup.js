document.getElementById('calculateBtn').addEventListener('click', () => {
  // Get the current active tab to ensure we're targeting the right one.
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTab = tabs[0];
    if (activeTab) {
      // Inject a script into the active tab to perform the calculation.
      chrome.scripting.executeScript({
        target: { tabId: activeTab.id },
        function: calculatePlaylistDuration
      }, (injectionResults) => {
        // Check for errors from the injection process itself.
        if (chrome.runtime.lastError) {
          document.getElementById('result').textContent = `Error: ${chrome.runtime.lastError.message}`;
        } else if (injectionResults && injectionResults[0] && injectionResults[0].result) {
          document.getElementById('result').textContent = "Total Time: " + injectionResults[0].result;
        } else {
          document.getElementById('result').textContent = "Could not find playlist data. Are you on a YouTube playlist page?";
        }
      });
    }
  });
});

// This function runs inside the context of the YouTube page itself
function calculatePlaylistDuration() {
  // Use a more robust selector that targets time elements within playlist items.
  const timeElements = document.querySelectorAll('ytd-playlist-video-renderer span.ytd-thumbnail-overlay-time-status-renderer');
  
  if (timeElements.length === 0) {
    return null;
  }

  let totalSeconds = 0;

  timeElements.forEach(el => {
    const timeString = el.textContent.trim();
    const parts = timeString.split(':').map(Number);

    if (parts.length === 2) {
      // Format: MM:SS
      totalSeconds += parts[0] * 60 + parts[1];
    } else if (parts.length === 3) {
      // Format: HH:MM:SS
      totalSeconds += parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
  });

  // Convert total seconds back into a readable HH:MM:SS format
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  // Format the output strings
  const formatTime = (val) => val.toString().padStart(2, '0');

  if (hours > 0) {
    return `${hours}:${formatTime(minutes)}:${formatTime(seconds)}`;
  } else {
    return `${minutes}:${formatTime(seconds)}`;
  }
}
