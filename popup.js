document.getElementById("apply").addEventListener("click", async () => {
  let speed = parseFloat(document.getElementById("speed").value);

  if (!isNaN(speed) && speed > 0) {
    // Inject code into the current tab
    chrome.scripting.executeScript({
      target: { tabId: (await getCurrentTab()).id },
      func: (speed) => {
        let video = document.querySelector("video");
        if (video) {
          video.playbackRate = speed;
        } else {
          alert("No video found on this page.");
        }
      },
      args: [speed]
    });
  }
});

async function getCurrentTab() {
  let queryOptions = { active: true, currentWindow: true };
  let [tab] = await chrome.tabs.query(queryOptions);
  return tab;
}
