export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  duration: string;
  totalLessons: number;
  image: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string;
  orderIndex: number;
  duration: string;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Deepfake Detection Fundamentals',
    description: 'Learn the basics of identifying and protecting against AI-generated fake content',
    category: 'Basics',
    difficulty: 'Beginner',
    duration: '90 min',
    totalLessons: 6,
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
    lessons: [
      {
        id: '1-1',
        courseId: '1',
        title: 'Introduction to Deepfakes',
        orderIndex: 1,
        duration: '15 min',
        content: `# What are Deepfakes?

Deepfakes are synthetic media in which a person's likeness is replaced with someone else's using artificial intelligence and deep learning techniques.

## Key Characteristics

1. **AI-Generated**: Created using neural networks and machine learning
2. **Highly Realistic**: Can be difficult to detect with the naked eye
3. **Multiple Forms**: Images, videos, or audio recordings
4. **Evolving Technology**: Continuously improving in quality

## How They Work

Deepfakes use Generative Adversarial Networks (GANs) to:
- Learn facial features from thousands of images
- Generate new synthetic content
- Refine output through multiple iterations

## Why This Matters

Understanding deepfakes is crucial for:
- Protecting your digital identity
- Recognizing misinformation
- Defending against fraud and harassment
- Maintaining trust in digital media`
      },
      {
        id: '1-2',
        courseId: '1',
        title: 'Types of Deepfakes',
        orderIndex: 2,
        duration: '18 min',
        content: `# Understanding Different Types of Deepfakes

## Face Swap Deepfakes

The most common type, where one person's face replaces another in video or images.

**Common Uses:**
- Entertainment and satire
- Malicious impersonation
- Non-consensual content

## Face Reenactment

Manipulating facial expressions and movements to match a source video.

**Key Features:**
- Preserves original face
- Changes expressions and movements
- Used in puppeteering attacks

## Voice Cloning

Creating synthetic audio that sounds like a specific person.

**Applications:**
- Phone scams
- Fake audio evidence
- Impersonation fraud

## Full Body Deepfakes

Advanced manipulation of entire body movements and gestures.

**Challenges:**
- More complex to create
- Harder to detect
- Requires extensive training data

## Text-to-Video Generation

Emerging technology that creates videos from text descriptions.

**Implications:**
- Entirely fabricated content
- No source material needed
- Future threat landscape`
      },
      {
        id: '1-3',
        courseId: '1',
        title: 'Visual Detection Methods',
        orderIndex: 3,
        duration: '20 min',
        content: `# How to Spot Deepfakes Visually

## Facial Inconsistencies

Look for these telltale signs:

### Unnatural Blinking
- Too frequent or too rare blinking
- Irregular patterns
- Mechanical appearance

### Lighting Anomalies
- Inconsistent light direction
- Unnatural shadows
- Mismatched skin tones

### Edge Artifacts
- Blurry boundaries around face
- Sharp transitions at hairline
- Inconsistent background integration

## Movement Analysis

### Micro-expressions
- Missing subtle facial movements
- Delayed reactions
- Unnatural transitions

### Head Movement
- Limited range of motion
- Robotic turning
- Unnatural neck movements

## Color and Texture

### Skin Texture
- Too smooth or plastic-like
- Missing pores and imperfections
- Inconsistent across angles

### Color Distribution
- Unnatural skin tones
- Inconsistent coloring
- Digital artifacts

## Practical Tips

Practice detecting deepfakes by:
1. Comparing multiple frames
2. Watching in slow motion
3. Analyzing lighting consistency
4. Checking edge boundaries`
      },
      {
        id: '1-4',
        courseId: '1',
        title: 'Audio-Visual Synchronization',
        orderIndex: 4,
        duration: '15 min',
        content: `# Detecting Audio-Visual Mismatches

## Lip Sync Analysis

Key indicators of manipulation:

### Timing Issues
- Delayed or advanced lip movements
- Inconsistent sync across video
- Sudden synchronization breaks

### Mouth Shape
- Incorrect phoneme formation
- Missing tongue movements
- Unnatural jaw motion

## Voice Characteristics

### Natural Speech Patterns
- Breathing sounds
- Vocal fry and breaks
- Emotional inflection

### Artificial Indicators
- Robotic tone
- Missing ambient sound
- Unnatural pauses

## Environmental Audio

### Background Consistency
- Matching room acoustics
- Consistent ambient noise
- Proper echo and reverb

### Suspicious Signs
- Clean audio with noisy video
- Missing environmental sounds
- Inconsistent audio quality

## Best Practices

- Listen with headphones
- Compare multiple sections
- Check for consistency
- Verify with original sources`
      },
      {
        id: '1-5',
        courseId: '1',
        title: 'Metadata and Technical Analysis',
        orderIndex: 5,
        duration: '12 min',
        content: `# Technical Detection Methods

## File Metadata Examination

### What to Check
- Creation date and time
- Modification history
- Software used
- Camera information
- GPS location data

### Red Flags
- Missing or altered metadata
- Inconsistent timestamps
- Unknown editing software
- Suspicious file properties

## Compression Analysis

### Understanding Compression
- Multiple compression cycles
- Quality degradation patterns
- Artifact distribution
- Compression algorithm traces

## Digital Forensics

### Advanced Methods
- Noise pattern analysis
- Color filter array analysis
- Sensor pattern noise
- Chromatic aberration

### Tools and Software
- Forensic image analysis tools
- Metadata extractors
- Compression analyzers
- AI detection platforms

## Practical Application

Steps for technical analysis:
1. Extract and examine metadata
2. Analyze compression patterns
3. Check for editing traces
4. Verify with trusted sources
5. Document findings`
      },
      {
        id: '1-6',
        courseId: '1',
        title: 'Protection and Prevention',
        orderIndex: 6,
        duration: '10 min',
        content: `# Protecting Yourself from Deepfakes

## Personal Prevention

### Limit Public Data
- Review social media privacy settings
- Reduce public photo/video sharing
- Use watermarks on important content
- Control who can access your media

### Digital Hygiene
- Regular privacy audits
- Remove old unnecessary content
- Monitor your digital footprint
- Set up alerts for your name

## Detection Tools

### Browser Extensions
- DeepShield Chrome Extension
- Real-time content scanning
- Automatic warnings
- Confidence scoring

## Response Strategies

### If Targeted

1. **Document Everything**
   - Screenshots and URLs
   - Timestamps
   - Distribution channels
   - Impact evidence

2. **Report Immediately**
   - Platform reporting tools
   - Law enforcement
   - Legal counsel
   - Support organizations

3. **Protect Your Reputation**
   - Public statements
   - Verification from trusted sources
   - Legal takedown notices
   - Media response

## Future-Proofing

Stay protected by:
- Keeping informed about new threats
- Updating security practices
- Using latest detection tools
- Participating in awareness campaigns`
      }
    ]
  },
  {
    id: '2',
    title: 'Advanced Video Analysis Techniques',
    description: 'Master sophisticated methods for detecting deepfake videos and manipulated media',
    category: 'Detection',
    difficulty: 'Advanced',
    duration: '120 min',
    totalLessons: 8,
    image: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=400',
    lessons: [
      {
        id: '2-1',
        courseId: '2',
        title: 'Advanced Frame Analysis',
        orderIndex: 1,
        duration: '15 min',
        content: `# Advanced Frame Analysis Techniques

## Temporal Coherence

Understanding how frames relate to each other over time.

### Key Concepts
- Frame-to-frame consistency
- Motion vector analysis
- Optical flow examination
- Temporal artifacts

## Multi-Frame Comparison

Analyzing patterns across multiple frames to detect inconsistencies.

### Techniques
- Cross-frame correlation
- Statistical analysis
- Pattern recognition
- Anomaly detection

## Advanced Detection

Professional methods for frame-level analysis.`
      },
      {
        id: '2-2',
        courseId: '2',
        title: 'Neural Network Artifacts',
        orderIndex: 2,
        duration: '18 min',
        content: `# Detecting Neural Network Artifacts

## GAN Fingerprints

Every generative model leaves unique traces.

### Common Artifacts
- Checkerboard patterns
- Color bleeding
- Texture repetition
- Unnatural gradients

## Model-Specific Detection

Different AI models create different artifacts.

### Analysis Methods
- Frequency domain analysis
- Spectral examination
- Pattern recognition
- Statistical testing`
      },
      {
        id: '2-3',
        courseId: '2',
        title: 'Facial Landmark Analysis',
        orderIndex: 3,
        duration: '16 min',
        content: `# Advanced Facial Landmark Detection

## 3D Face Reconstruction

Understanding facial geometry and structure.

### Key Points
- 68-point facial landmarks
- 3D mesh generation
- Geometric consistency
- Pose estimation

## Movement Patterns

Analyzing natural vs. synthetic facial movements.`
      },
      {
        id: '2-4',
        courseId: '2',
        title: 'Lighting and Shadow Analysis',
        orderIndex: 4,
        duration: '14 min',
        content: `# Lighting Consistency Detection

## Light Source Analysis

Identifying inconsistent lighting in manipulated videos.

### Techniques
- Shadow direction analysis
- Specular highlight examination
- Ambient occlusion checking
- Light color temperature

## Physical Realism

Understanding how light behaves naturally.`
      },
      {
        id: '2-5',
        courseId: '2',
        title: 'Compression Pattern Recognition',
        orderIndex: 5,
        duration: '17 min',
        content: `# Video Compression Forensics

## Codec Analysis

Understanding video compression and its forensic value.

### Key Areas
- H.264/H.265 analysis
- Compression artifact patterns
- Quantization noise
- GOP structure examination

## Multiple Encoding Detection

Identifying videos that have been re-encoded multiple times.`
      },
      {
        id: '2-6',
        courseId: '2',
        title: 'Audio Forensics',
        orderIndex: 6,
        duration: '15 min',
        content: `# Advanced Audio Analysis

## Spectral Analysis

Deep dive into audio frequency examination.

### Methods
- FFT analysis
- Spectrogram reading
- Harmonic structure
- Noise floor analysis

## Voice Biometrics

Understanding unique vocal characteristics.`
      },
      {
        id: '2-7',
        courseId: '2',
        title: 'AI-Powered Detection Tools',
        orderIndex: 7,
        duration: '13 min',
        content: `# Using AI for Detection

## Machine Learning Models

Leveraging AI to fight AI-generated content.

### Approaches
- Supervised learning
- Ensemble methods
- Transfer learning
- Real-time detection

## Tool Integration

Implementing automated detection pipelines.`
      },
      {
        id: '2-8',
        courseId: '2',
        title: 'Professional Reporting',
        orderIndex: 8,
        duration: '12 min',
        content: `# Creating Professional Analysis Reports

## Documentation Standards

Proper forensic documentation practices.

### Requirements
- Chain of custody
- Methodology documentation
- Evidence preservation
- Technical specifications

## Court-Admissible Reports

Creating reports suitable for legal proceedings.`
      }
    ]
  },
  {
    id: '3',
    title: 'Audio Deepfake Detection',
    description: 'Identify synthetic speech and voice cloning in audio recordings',
    category: 'Detection',
    difficulty: 'Intermediate',
    duration: '75 min',
    totalLessons: 5,
    image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400',
    lessons: [
      {
        id: '3-1',
        courseId: '3',
        title: 'Voice Cloning Technologies',
        orderIndex: 1,
        duration: '16 min',
        content: `# Understanding Voice Cloning

## How Voice Cloning Works

Modern voice synthesis technologies.

### Key Technologies
- Text-to-Speech (TTS)
- Voice conversion
- Neural vocoders
- Prosody modeling

## Common Applications

Both legitimate and malicious uses of voice cloning.`
      },
      {
        id: '3-2',
        courseId: '3',
        title: 'Spectral Analysis Techniques',
        orderIndex: 2,
        duration: '18 min',
        content: `# Audio Spectral Analysis

## Frequency Domain Analysis

Understanding audio in the frequency domain.

### Analysis Tools
- Spectrogram reading
- Harmonic analysis
- Formant tracking
- Pitch contour analysis

## Identifying Synthetic Audio

Key markers of AI-generated speech.`
      },
      {
        id: '3-3',
        courseId: '3',
        title: 'Voice Biometric Verification',
        orderIndex: 3,
        duration: '15 min',
        content: `# Voice Authentication Methods

## Biometric Markers

Unique characteristics of human voices.

### Key Features
- Pitch and tone
- Speech patterns
- Breathing patterns
- Accent and dialect

## Verification Techniques

Comparing known authentic samples with questioned audio.`
      },
      {
        id: '3-4',
        courseId: '3',
        title: 'Real-World Scam Detection',
        orderIndex: 4,
        duration: '14 min',
        content: `# Detecting Voice Scams

## Common Attack Vectors

How voice cloning is used in scams.

### Scenarios
- CEO fraud
- Family emergency scams
- Financial fraud
- Identity theft

## Prevention Strategies

Protecting yourself and your organization.`
      },
      {
        id: '3-5',
        courseId: '3',
        title: 'Audio Forensic Tools',
        orderIndex: 5,
        duration: '12 min',
        content: `# Professional Audio Analysis Tools

## Software Solutions

Industry-standard tools for audio forensics.

### Tools Covered
- Audacity for basic analysis
- iZotope RX for advanced work
- Adobe Audition
- Specialized forensic software

## Automated Detection

Using AI-powered audio detection platforms.`
      }
    ]
  },
  {
    id: '4',
    title: 'Legal Rights and Digital Protection',
    description: 'Understand your legal options and rights when targeted by deepfakes',
    category: 'Legal',
    difficulty: 'Intermediate',
    duration: '105 min',
    totalLessons: 7,
    image: 'https://images.pexels.com/photos/8386421/pexels-photo-8386421.jpeg?auto=compress&cs=tinysrgb&w=400',
    lessons: [
      {
        id: '4-1',
        courseId: '4',
        title: 'Deepfake Laws Overview',
        orderIndex: 1,
        duration: '17 min',
        content: `# Legal Framework for Deepfakes

## Current Legislation

Understanding laws protecting against deepfake abuse.

### Federal Laws
- Computer Fraud and Abuse Act
- Identity Theft laws
- Copyright protection
- First Amendment considerations

### State Laws
- California AB 602
- Texas HB 3572
- Virginia SB 1296
- New York pending legislation

## International Perspectives

How different countries approach deepfake regulation.`
      },
      {
        id: '4-2',
        courseId: '4',
        title: 'Your Legal Rights',
        orderIndex: 2,
        duration: '16 min',
        content: `# Understanding Your Rights

## Right to Privacy

Protecting your personal likeness.

### Legal Grounds
- Right of publicity
- Privacy tort claims
- Personality rights
- Image rights

## Right to Take Action

What you can legally do when targeted.`
      },
      {
        id: '4-3',
        courseId: '4',
        title: 'Evidence Collection',
        orderIndex: 3,
        duration: '15 min',
        content: `# Building Your Legal Case

## Proper Documentation

How to collect admissible evidence.

### Requirements
- Chain of custody
- Timestamp verification
- Source documentation
- Technical analysis reports

## Working with Experts

Engaging forensic analysts and legal professionals.`
      },
      {
        id: '4-4',
        courseId: '4',
        title: 'Takedown Procedures',
        orderIndex: 4,
        duration: '14 min',
        content: `# Content Removal Strategies

## Platform Policies

Understanding social media takedown processes.

### Major Platforms
- YouTube procedures
- Facebook/Instagram
- TikTok
- Twitter/X

## Legal Demands

Using DMCA and other legal tools for content removal.`
      },
      {
        id: '4-5',
        courseId: '4',
        title: 'Civil Litigation Options',
        orderIndex: 5,
        duration: '16 min',
        content: `# Pursuing Civil Cases

## Types of Claims

Legal theories for deepfake cases.

### Common Claims
- Defamation
- Intentional infliction of emotional distress
- Invasion of privacy
- Copyright infringement

## Calculating Damages

Understanding potential compensation.`
      },
      {
        id: '4-6',
        courseId: '4',
        title: 'Criminal Prosecution',
        orderIndex: 6,
        duration: '15 min',
        content: `# Criminal Charges for Deepfakes

## Criminal Statutes

When deepfakes become criminal acts.

### Potential Charges
- Identity theft
- Fraud
- Harassment
- Extortion
- Distribution of intimate images

## Working with Law Enforcement

How to report deepfake crimes effectively.`
      },
      {
        id: '4-7',
        courseId: '4',
        title: 'International Enforcement',
        orderIndex: 7,
        duration: '12 min',
        content: `# Cross-Border Legal Issues

## Jurisdiction Challenges

Pursuing perpetrators across international boundaries.

### Considerations
- Mutual legal assistance treaties
- Extradition procedures
- International cooperation
- Enforcement limitations

## Global Resources

International organizations and support networks.`
      }
    ]
  }
];

export const getCourseById = (id: string): Course | undefined => {
  return courses.find(course => course.id === id);
};

export const getLessonById = (courseId: string, lessonId: string): Lesson | undefined => {
  const course = getCourseById(courseId);
  return course?.lessons.find(lesson => lesson.id === lessonId);
};
