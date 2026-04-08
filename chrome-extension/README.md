# DeepShield Chrome Extension

Real-time deepfake detection for videos and images across the web.

## Installation Instructions

### Loading the Extension in Chrome

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/` in your Chrome browser
   - Or click the three-dot menu > More Tools > Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to the `chrome-extension` folder
   - Select the folder and click "Open"

4. **Verify Installation**
   - The DeepShield icon should appear in your extensions toolbar
   - Click the icon to open the popup interface

### Creating Extension Icons

To complete the installation, create placeholder icons or use your own:

1. Create an `icons` folder inside the `chrome-extension` directory:
   ```bash
   mkdir chrome-extension/icons
   ```

2. Add icon files (you can use any image editor or online tools):
   - `icon16.png` - 16x16 pixels
   - `icon48.png` - 48x48 pixels
   - `icon128.png` - 128x128 pixels

   For testing, you can create simple colored squares or use a logo.

## Features

- **Real-time Detection**: Automatically scans images and videos on web pages
- **Visual Warnings**: Marks suspicious content with red borders and warning labels
- **Confidence Scores**: Shows detection confidence percentage
- **Stats Tracking**: Tracks number of scans and deepfakes detected
- **Customizable Settings**: Adjust detection sensitivity and notification preferences
- **Privacy First**: All analysis happens locally in your browser

## Usage

### Automatic Scanning
- Once enabled, the extension automatically scans all images and videos on web pages you visit
- Suspicious content is highlighted with a red border and warning label

### Manual Scanning
- Click the extension icon to open the popup
- Click "Scan This Page" to manually trigger a scan

### Settings
- **Detection Toggle**: Enable/disable automatic detection
- **Notifications**: Turn on/off browser notifications for deepfakes
- **Sensitivity**: Choose between Low, Medium, and High detection sensitivity

## Supported Platforms

The extension works on all major websites including:
- YouTube
- Facebook
- Instagram
- TikTok
- Twitter/X
- LinkedIn
- Reddit
- News sites

## Technical Details

### Detection Methods

The extension uses multiple analysis techniques:
1. **Face Consistency Analysis**: Checks for unnatural facial features
2. **Compression Artifact Detection**: Identifies suspicious compression patterns
3. **Color Anomaly Detection**: Detects unusual color distributions
4. **Frame-level Analysis**: Examines video frame consistency
5. **Audio-Visual Sync**: Checks for lip-sync mismatches
6. **Temporal Coherence**: Validates consistency across frames

### Privacy

- No data is sent to external servers
- All analysis happens locally in your browser
- No tracking or user data collection
- Open source and transparent

## Development

### File Structure
```
chrome-extension/
├── manifest.json       # Extension configuration
├── background.js       # Background service worker
├── content.js          # Content script for page scanning
├── popup.html          # Extension popup interface
├── popup.js            # Popup functionality
├── icons/              # Extension icons
└── README.md           # This file
```

### Modifying the Extension

1. Make changes to the relevant files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the DeepShield extension card
4. Test your changes

## Troubleshooting

### Extension Not Working

1. **Check Permissions**: Ensure the extension has permission to access the website
2. **Reload Extension**: Click the refresh icon on the extension card
3. **Check Console**: Open DevTools (F12) and check for error messages
4. **Verify Icons**: Make sure icon files exist in the `icons` folder

### Detection Not Accurate

- The extension uses heuristic methods and may have false positives/negatives
- Adjust sensitivity settings in the popup
- Report issues to help improve the algorithms

### High CPU Usage

- Lower the detection sensitivity
- Disable automatic detection on certain sites
- The extension analyzes media content which requires processing power

## Support

For issues, questions, or feedback:
- Visit the main DeepShield platform
- Check the Learning Center for deepfake education
- Contact support through the Victim Portal

## License

© 2025 DeepShield. All rights reserved.
