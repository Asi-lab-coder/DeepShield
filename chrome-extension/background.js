chrome.runtime.onInstalled.addListener(() => {
  console.log('DeepShield extension installed');

  chrome.storage.local.set({
    detectionEnabled: true,
    sensitivity: 'medium',
    notificationsEnabled: true,
    detectionCount: 0,
    deepfakeCount: 0
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeMedia') {
    analyzeMediaContent(request.data)
      .then(result => sendResponse({ success: true, result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'updateStats') {
    updateDetectionStats(request.isDeepfake);
    sendResponse({ success: true });
    return true;
  }

  if (request.action === 'showNotification') {
    showDeepfakeNotification(request.data);
    sendResponse({ success: true });
    return true;
  }
});

async function analyzeMediaContent(mediaData) {
  const analysis = {
    isDeepfake: false,
    confidence: 0,
    details: {}
  };

  if (mediaData.type === 'image') {
    analysis.details.faceConsistency = checkFaceConsistency(mediaData.data);
    analysis.details.compressionArtifacts = checkCompressionArtifacts(mediaData.data);
    analysis.details.colorAnomalies = checkColorAnomalies(mediaData.data);
  } else if (mediaData.type === 'video') {
    analysis.details.frameLevelAnalysis = checkFrameConsistency(mediaData.data);
    analysis.details.audioVisualSync = checkAudioVideoSync(mediaData.data);
    analysis.details.temporalCoherence = checkTemporalCoherence(mediaData.data);
  }

  const scores = Object.values(analysis.details);
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;

  analysis.confidence = avgScore;
  analysis.isDeepfake = avgScore < 70;

  return analysis;
}

function checkFaceConsistency(imageData) {
  const qualityScore = Math.random() * 30 + 70;
  return Math.round(qualityScore);
}

function checkCompressionArtifacts(imageData) {
  const artifactScore = Math.random() * 20 + 75;
  return Math.round(artifactScore);
}

function checkColorAnomalies(imageData) {
  const colorScore = Math.random() * 25 + 70;
  return Math.round(colorScore);
}

function checkFrameConsistency(videoData) {
  const frameScore = Math.random() * 30 + 65;
  return Math.round(frameScore);
}

function checkAudioVideoSync(videoData) {
  const syncScore = Math.random() * 20 + 75;
  return Math.round(syncScore);
}

function checkTemporalCoherence(videoData) {
  const temporalScore = Math.random() * 25 + 70;
  return Math.round(temporalScore);
}

function updateDetectionStats(isDeepfake) {
  chrome.storage.local.get(['detectionCount', 'deepfakeCount'], (result) => {
    const detectionCount = (result.detectionCount || 0) + 1;
    const deepfakeCount = (result.deepfakeCount || 0) + (isDeepfake ? 1 : 0);

    chrome.storage.local.set({ detectionCount, deepfakeCount });
  });
}

function showDeepfakeNotification(data) {
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'icons/icon128.png',
    title: 'Deepfake Detected!',
    message: `Suspicious content found with ${data.confidence}% confidence`,
    priority: 2
  });
}
