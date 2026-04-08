import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, AlertTriangle } from 'lucide-react';

interface CaseStudy {
  id: string;
  title: string;
  description: string;
  category: string;
  impact: string;
  content: string;
  date: string;
  read_time: string;
}

const CaseStudyView = () => {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const sampleCase: CaseStudy = {
      id: caseId || '1',
      title: 'Celebrity Deepfake Scam Ring Busted',
      description: 'How investigators tracked down a network creating fake celebrity endorsements',
      category: 'Investigation',
      impact: 'High',
      content: `In 2024, a sophisticated deepfake operation was uncovered that had been creating fake celebrity endorsement videos for scam products. This case represents one of the most significant deepfake fraud operations prosecuted to date.

## The Discovery

The investigation began when multiple celebrities reported seeing videos of themselves endorsing cryptocurrency schemes and weight-loss products they had never heard of. These videos were highly convincing, featuring the celebrities in familiar settings and using their typical mannerisms.

Initial reports came from:
- A-list Hollywood actors
- Popular social media influencers
- Well-known business personalities
- Political figures

## The Scale of the Operation

As investigators dug deeper, they uncovered:

- **50+ fake endorsement videos** created over 18 months
- **$12 million** in fraudulent revenue generated
- **200,000+ victims** who purchased fake products
- **International network** spanning 7 countries

## Investigation Techniques

Law enforcement used cutting-edge methods to track down the perpetrators:

### Digital Forensics
- Analysis of blockchain payment trails
- Server location tracking through IP addresses
- Metadata extraction from deepfake videos
- Social media account linking

### AI Analysis
- Deepfake detection algorithms to identify artifacts
- Pattern recognition across multiple fake videos
- Voice analysis to find generation signatures
- Facial mapping inconsistencies

### Traditional Police Work
- Financial transaction tracking
- Witness interviews with victims
- Collaboration with tech companies
- International law enforcement cooperation

## The Breakthrough

The case broke open when investigators discovered that all the fake videos shared a common characteristic: a specific compression artifact that acted as a fingerprint. This led them to:

1. A custom deepfake software platform
2. Server locations in Eastern Europe
3. Payment processing accounts
4. The core group of perpetrators

## Legal Proceedings

The prosecution represented a landmark moment in deepfake law:

### Charges Filed
- Wire fraud (50 counts)
- Identity theft (25 counts)
- Computer fraud and abuse
- Conspiracy to commit fraud
- Money laundering

### Sentencing
- **Primary defendant**: 15 years in federal prison
- **Technical operators**: 5-8 years each
- **$15 million** in restitution ordered
- Permanent ban from cryptocurrency trading

## Victim Impact

The case highlighted the devastating effects of deepfake fraud:

- Financial losses averaging $60 per victim
- Emotional distress from feeling deceived
- Loss of trust in online content
- Reputation damage to the celebrity victims

Many victims were elderly or vulnerable individuals who trusted the familiar faces they saw in the videos.

## New Precedents Set

This case established several important legal precedents:

1. **Deepfakes = Identity Theft**: Courts ruled that unauthorized use of likeness via deepfakes constitutes identity theft
2. **Platform Liability**: Social media platforms were held partially responsible for hosting the content
3. **International Cooperation**: Demonstrated effective cross-border law enforcement
4. **Sentencing Guidelines**: Established sentencing standards for deepfake crimes

## Technology Response

Following the case, several technological improvements were implemented:

### Detection Tools
- Major platforms deployed advanced deepfake detection
- Real-time scanning of uploaded video content
- Automated flagging systems for suspicious content

### Verification Systems
- Celebrity verification badges enhanced
- Content authenticity certificates introduced
- Blockchain-based content tracking

### Prevention Measures
- Watermarking of original celebrity content
- Public awareness campaigns launched
- Educational materials distributed widely

## Lessons Learned

This case taught the security community several valuable lessons:

1. **Early Detection Critical**: Faster response prevents more victims
2. **Public Reporting Essential**: Celebrity cooperation was key
3. **Multi-Agency Approach**: No single agency could have solved this alone
4. **Technology + Traditional Methods**: Both were necessary for success

## Ongoing Implications

The case continues to influence:

- Legal frameworks for deepfake crimes
- Platform policies and enforcement
- Public awareness and education
- Research into detection methods
- International cooperation protocols

## Expert Commentary

Security experts noted several key takeaways:

> "This case demonstrates that deepfake criminals can be caught and prosecuted. The technology exists to fight back." - Dr. Sarah Chen, AI Security Researcher

> "The cooperation between tech companies and law enforcement was unprecedented and necessary." - FBI Cyber Division Director

> "Victims should report immediately. Every report helps build the case." - Victim Advocacy Group

## Prevention Tips for Individuals

Based on this case, security experts recommend:

1. **Question Everything**: Be skeptical of celebrity endorsements
2. **Verify Independently**: Check official websites and channels
3. **Report Suspicious Content**: Flag potential deepfakes immediately
4. **Educate Others**: Share information about deepfake risks
5. **Use Protection Tools**: Install deepfake detection browser extensions

## The Future

As deepfake technology continues to evolve, this case serves as a blueprint for:

- Effective investigation strategies
- Legal prosecution approaches
- Victim support systems
- Public education initiatives
- Technology development priorities

The precedents set will guide future cases and help protect potential victims from similar schemes.

## Conclusion

The successful prosecution of this deepfake scam ring represents a significant victory in the fight against AI-generated fraud. It demonstrates that:

- Deepfake criminals can be identified and caught
- International cooperation is effective
- Legal frameworks are adapting to new threats
- Technology can be used to fight technology
- Public awareness is increasing

However, it also highlights the ongoing challenge: as detection improves, so do creation techniques. The arms race continues, making education and vigilance more important than ever.`,
      date: '2024-12-15',
      read_time: '8 min'
    };

    setCaseStudy(sampleCase);
  }, [caseId]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">Loading case study...</p>
        </div>
      </div>
    );
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Critical': return 'bg-red-100 text-red-600';
      case 'High': return 'bg-orange-100 text-orange-600';
      case 'Medium': return 'bg-yellow-100 text-yellow-600';
      default: return 'bg-green-100 text-green-600';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/learning')}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Learning Center
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getImpactColor(caseStudy.impact)} bg-white`}>
                {caseStudy.impact} Impact
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-semibold bg-white/20">
                {caseStudy.category}
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-4">{caseStudy.title}</h1>
            <p className="text-blue-100 text-lg mb-4">{caseStudy.description}</p>
            <div className="flex items-center gap-6 text-blue-100">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {new Date(caseStudy.date).toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {caseStudy.read_time}
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="prose max-w-none">
              {caseStudy.content.split('\n').map((line, index) => {
                if (line.startsWith('# ')) {
                  return <h1 key={index} className="text-2xl font-bold text-gray-800 mt-6 mb-4">{line.slice(2)}</h1>;
                }
                if (line.startsWith('## ')) {
                  return <h2 key={index} className="text-xl font-bold text-gray-800 mt-5 mb-3">{line.slice(3)}</h2>;
                }
                if (line.startsWith('### ')) {
                  return <h3 key={index} className="text-lg font-bold text-gray-700 mt-4 mb-2">{line.slice(4)}</h3>;
                }
                if (line.startsWith('- ')) {
                  return <li key={index} className="text-gray-700 ml-6 mb-1">{line.slice(2)}</li>;
                }
                if (line.startsWith('> ')) {
                  return (
                    <blockquote key={index} className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4">
                      {line.slice(2)}
                    </blockquote>
                  );
                }
                if (line.trim() === '') {
                  return <br key={index} />;
                }
                if (line.startsWith('**') && line.endsWith('**')) {
                  return <p key={index} className="font-bold text-gray-800 my-2">{line.slice(2, -2)}</p>;
                }
                return <p key={index} className="text-gray-700 leading-relaxed mb-3">{line}</p>;
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6">
          <h3 className="font-bold text-gray-800 mb-4">Related Case Studies</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/case-study/2')}
              className="text-left p-4 bg-white rounded-xl hover:shadow-md transition-all"
            >
              <h4 className="font-semibold text-gray-800 mb-2">Revenge Porn Deepfake Case</h4>
              <p className="text-sm text-gray-600">Legal proceedings and victim support in a landmark case</p>
            </button>
            <button
              onClick={() => navigate('/case-study/3')}
              className="text-left p-4 bg-white rounded-xl hover:shadow-md transition-all"
            >
              <h4 className="font-semibold text-gray-800 mb-2">Political Deepfake During Elections</h4>
              <p className="text-sm text-gray-600">How deepfakes were used to manipulate public opinion</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyView;
