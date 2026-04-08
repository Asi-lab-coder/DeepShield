# AI Detection UI Example

## Visual Layout

When a user uploads an image and runs analysis, they will see:

```
┌────────────────────────────────────────────────────────────────┐
│                      Analysis Results                           │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  ✓  Authentic Image - No Manipulation Found    [XceptionNet-v3]│
│                                                                  │
│  Confidence: 95.67%                                             │
│                                                                  │
│  XceptionNet analysis indicates this image is likely authentic. │
│  The model detected no significant AI-generated artifacts or    │
│  manipulation patterns. Face detection, frequency analysis, and │
│  CNN classification all show consistency with genuine content.  │
│                                                                  │
│  Detection Indicators:                                          │
│  ┌──────────────────────────┐ ┌──────────────────────────────┐│
│  │ No significant markers   │ │ Content appears authentic    ││
│  └──────────────────────────┘ └──────────────────────────────┘│
│                                                                  │
│  ├─────────────────┬─────────────────┬─────────────────┐      │
│  │ Face Detection  │ Frequency Analy │  CNN Prediction  │      │
│  │     88.5%       │      92.3%      │      86.7%       │      │
│  └─────────────────┴─────────────────┴─────────────────┘      │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  ✓  Content Appears Authentic                                  │
│     91.5% confidence                                            │
│     Multi-layer Analysis                                        │
└────────────────────────────────────────────────────────────────┘
```

## Color Scheme

### Authentic Image (Green Theme)
- Background: Gradient from green-50 to emerald-50
- Border: green-300
- Icon: Green checkmark
- Text: green-800 (heading), green-700 (body)
- Badge: green-200 background, green-800 text

### Deepfake Detected (Red Theme)
- Background: Gradient from red-50 to rose-50
- Border: red-300
- Icon: Red warning triangle
- Text: red-800 (heading), red-700 (body)
- Badge: red-200 background, red-800 text

## Example: Authentic Image Result

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  ✓  Authentic Image - No Manipulation Found    [XceptionNet-v3]┃
┃                                                                  ┃
┃  Confidence: 95.67%                                             ┃
┃                                                                  ┃
┃  XceptionNet analysis indicates this image is likely authentic. ┃
┃  The model detected no significant AI-generated artifacts or    ┃
┃  manipulation patterns. Face detection, frequency analysis,     ┃
┃  and CNN classification all show consistency with genuine       ┃
┃  photographic content. Confidence: 95.7%                        ┃
┃                                                                  ┃
┃  Detection Indicators:                                          ┃
┃  • No significant manipulation markers found                    ┃
┃  • Content appears authentic                                    ┃
┃                                                                  ┃
┃  ┌──────────────┬──────────────┬──────────────┐               ┃
┃  │Face Detection│Frequency Anal│CNN Prediction │               ┃
┃  │    88.5%     │    92.3%     │    86.7%      │               ┃
┃  └──────────────┴──────────────┴──────────────┘               ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

## Example: Deepfake Detected Result

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃  ⚠  AI Deepfake Detected                       [XceptionNet-v3]┃
┃                                                                  ┃
┃  Confidence: 87.3%                                              ┃
┃                                                                  ┃
┃  XceptionNet has identified this image as a potential deepfake. ┃
┃  Multiple detection layers found suspicious patterns including: ┃
┃  Facial asymmetry detected, Abnormal frequency distribution.    ┃
┃  The combination of facial inconsistencies, frequency anomalies,┃
┃  and neural network artifacts suggests AI-generated or          ┃
┃  manipulated content. Confidence: 87.3%                         ┃
┃                                                                  ┃
┃  Detection Indicators:                                          ┃
┃  • Facial asymmetry detected                                    ┃
┃  • GAN fingerprints identified                                  ┃
┃  • Neural network artifacts present                             ┃
┃  • Spatial-frequency mismatch                                   ┃
┃                                                                  ┃
┃  ┌──────────────┬──────────────┬──────────────┐               ┃
┃  │Face Detection│Frequency Anal│CNN Prediction │               ┃
┃  │    45.2%     │    38.7%     │    41.5%      │               ┃
┃  └──────────────┴──────────────┴──────────────┘               ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```

## Component Structure

```html
<div class="rounded-xl p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300">
  <!-- Header -->
  <div class="flex items-start">
    <div class="p-2 rounded-lg bg-green-100">
      <CheckCircle class="h-6 w-6 text-green-600" />
    </div>
    <div class="ml-3 flex-1">
      <!-- Title & Badge -->
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-bold text-green-800">
          Authentic Image - No Manipulation Found
        </h3>
        <span class="px-3 py-1 rounded-full text-xs font-semibold bg-green-200 text-green-800">
          XceptionNet-v3
        </span>
      </div>

      <!-- Confidence -->
      <p class="text-sm text-green-700">
        Confidence: 95.67%
      </p>

      <!-- Explanation -->
      <p class="text-sm text-gray-700 leading-relaxed">
        [Detailed explanation text...]
      </p>

      <!-- Manipulation Markers -->
      <div class="mt-4 pt-4 border-t border-gray-200">
        <p class="text-xs font-semibold text-gray-600">Detection Indicators:</p>
        <div class="flex flex-wrap gap-2">
          [Marker badges...]
        </div>
      </div>
    </div>
  </div>

  <!-- Technical Metrics -->
  <div class="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-200">
    <div class="text-center">
      <p class="text-xs text-gray-600">Face Detection</p>
      <p class="text-sm font-bold text-gray-800">88.5%</p>
    </div>
    [... other metrics ...]
  </div>
</div>
```

## Responsive Behavior

### Desktop (> 1024px)
- Full 3-column grid for technical metrics
- Side-by-side manipulation markers
- Expanded explanation text

### Tablet (768px - 1024px)
- 3-column grid maintained
- Wrapped manipulation markers
- Full explanation text

### Mobile (< 768px)
- Stacked layout
- Single column metrics
- Badge moves below title
- Condensed spacing

## Interactive Elements

### Hover States
- Cards: Slight shadow increase
- Buttons: Scale transform (1.05)
- Badges: Brightness increase

### Loading State
```
┌────────────────────────────────────────────┐
│        ⟳                                    │
│   Analyzing with AI...                     │
│                                            │
│   AI models are analyzing your content... │
└────────────────────────────────────────────┘
```

### Empty State (Before Analysis)
```
┌────────────────────────────────────────────┐
│        🛡️                                   │
│                                            │
│   Upload a file and run analysis          │
│   to see results                           │
└────────────────────────────────────────────┘
```

## Download Report Format

```
DEEPSHIELD ANALYSIS REPORT
==========================

Report ID: RPT-123456
File Name: image.jpg
Analysis Date: 2/27/2025

AI DEEPFAKE DETECTION (XceptionNet-v3):
Prediction: Authentic Image - No Manipulation Found
Confidence: 95.67%

Explanation:
XceptionNet analysis indicates this image is likely authentic...

Technical Metrics:
- Face Detection Score: 88.50%
- Frequency Analysis Score: 92.30%
- CNN Prediction Score: 86.70%

Manipulation Markers:
- No significant manipulation markers found
- Content appears authentic

MULTI-LAYER ANALYSIS RESULTS:
Status: Authentic
Confidence: 91.5%
Identity Risk Score: 15/100
...
```

## User Flow

```
1. User lands on Detection page
   ↓
2. Clicks "Image Detection" tab
   ↓
3. Uploads image file
   ↓
4. Clicks "Run DeepShield Analysis"
   ↓
5. Loading spinner appears
   ↓
6. AI Detection card appears (animated)
   ↓
7. Multi-Layer card appears below
   ↓
8. User reviews both results
   ↓
9. Downloads combined report
```

## Accessibility

### Screen Reader Text
- "Authentic image detected with 95.67% confidence"
- "XceptionNet version 3 analysis model"
- "Face detection score: 88.5 percent"
- "Manipulation indicator: No significant markers found"

### Keyboard Navigation
- Tab through action buttons
- Enter to download/share
- Escape to close modals

### Color Contrast
- All text meets WCAG AA standards
- Green/red distinguishable for colorblind users
- Icons supplement color coding

---

This UI provides users with clear, actionable insights from the AI detection system while maintaining the professional DeepShield aesthetic.
