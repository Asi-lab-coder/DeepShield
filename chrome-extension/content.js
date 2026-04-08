let detectionEnabled = true;
let processedMedia = new Set();

chrome.storage.local.get(['detectionEnabled'], (result) => {
  detectionEnabled = result.detectionEnabled !== false;
  if (detectionEnabled) {
    initializeDetection();
  }
});

function initializeDetection() {
  console.log('DeepShield: Initializing media detection...');

  scanPageForMedia();

  const observer = new MutationObserver((mutations) => {
    scanPageForMedia();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

function scanPageForMedia() {
  const images = document.querySelectorAll('img');
  const videos = document.querySelectorAll('video');

  images.forEach(img => analyzeImage(img));
  videos.forEach(video => analyzeVideo(video));
}

async function analyzeImage(imgElement) {
  if (processedMedia.has(imgElement)) return;
  processedMedia.add(imgElement);

  if (!imgElement.complete || imgElement.naturalWidth === 0) return;

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = imgElement.naturalWidth;
  canvas.height = imgElement.naturalHeight;

  try {
    ctx.drawImage(imgElement, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const result = await chrome.runtime.sendMessage({
      action: 'analyzeMedia',
      data: {
        type: 'image',
        data: imageData,
        url: imgElement.src
      }
    });

    if (result.success && result.result.isDeepfake) {
      markAsDeepfake(imgElement, result.result);

      chrome.runtime.sendMessage({
        action: 'updateStats',
        isDeepfake: true
      });

      chrome.runtime.sendMessage({
        action: 'showNotification',
        data: result.result
      });
    }
  } catch (error) {
    console.error('DeepShield: Error analyzing image', error);
  }
}

async function analyzeVideo(videoElement) {
  if (processedMedia.has(videoElement)) return;
  processedMedia.add(videoElement);

  videoElement.addEventListener('loadeddata', async () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = videoElement.videoWidth;
    canvas.height = videoElement.videoHeight;

    try {
      ctx.drawImage(videoElement, 0, 0);
      const frameData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      const result = await chrome.runtime.sendMessage({
        action: 'analyzeMedia',
        data: {
          type: 'video',
          data: frameData,
          url: videoElement.src
        }
      });

      if (result.success && result.result.isDeepfake) {
        markAsDeepfake(videoElement, result.result);

        chrome.runtime.sendMessage({
          action: 'updateStats',
          isDeepfake: true
        });

        chrome.runtime.sendMessage({
          action: 'showNotification',
          data: result.result
        });
      }
    } catch (error) {
      console.error('DeepShield: Error analyzing video', error);
    }
  });
}

function markAsDeepfake(element, analysisResult) {
  element.style.border = '3px solid #ef4444';
  element.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.5)';

  const warning = document.createElement('div');
  warning.className = 'deepshield-warning';
  warning.style.cssText = `
    position: absolute;
    top: 10px;
    left: 10px;
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: bold;
    z-index: 10000;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  `;
  warning.textContent = `⚠️ Potential Deepfake (${analysisResult.confidence}% confidence)`;

  const parent = element.parentElement;
  if (parent) {
    parent.style.position = 'relative';
    parent.appendChild(warning);
  }
}

chrome.storage.onChanged.addListener((changes) => {
  if (changes.detectionEnabled) {
    detectionEnabled = changes.detectionEnabled.newValue;
    if (detectionEnabled) {
      initializeDetection();
    }
  }
});
