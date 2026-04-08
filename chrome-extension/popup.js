document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  loadSettings();
  setupEventListeners();
});

function loadStats() {
  chrome.storage.local.get(['detectionCount', 'deepfakeCount'], (result) => {
    document.getElementById('detectionCount').textContent = result.detectionCount || 0;
    document.getElementById('deepfakeCount').textContent = result.deepfakeCount || 0;
  });
}

function loadSettings() {
  chrome.storage.local.get(['detectionEnabled', 'notificationsEnabled', 'sensitivity'], (result) => {
    document.getElementById('detectionToggle').checked = result.detectionEnabled !== false;
    document.getElementById('notificationsToggle').checked = result.notificationsEnabled !== false;

    const sensitivity = result.sensitivity || 'medium';
    document.querySelectorAll('.sensitivity-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.level === sensitivity);
    });
  });
}

function setupEventListeners() {
  document.getElementById('detectionToggle').addEventListener('change', (e) => {
    chrome.storage.local.set({ detectionEnabled: e.target.checked });
  });

  document.getElementById('notificationsToggle').addEventListener('change', (e) => {
    chrome.storage.local.set({ notificationsEnabled: e.target.checked });
  });

  document.querySelectorAll('.sensitivity-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sensitivity-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chrome.storage.local.set({ sensitivity: btn.dataset.level });
    });
  });

  document.getElementById('scanPageBtn').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'scanPage' });
    });
  });

  document.getElementById('viewReportsBtn').addEventListener('click', () => {
    chrome.tabs.create({ url: 'https://deepshield.app/reports' });
  });
}
