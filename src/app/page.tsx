'use client';

import { useRouter } from 'next/navigation';
import { useGame } from '@/context/GameContext';
import ScenarioCard from '@/components/ScenarioCard';
import { scenarios } from '@/data/scenarios';

export default function HomePage() {
  const router = useRouter();
  const { state } = useGame();
  const isHindi = state.language !== 'en';

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
      {/* Hero Section */}
      <section className="text-center mb-8 sm:mb-12">
        <div className="inline-block mb-4">
          <span className="text-5xl sm:text-6xl md:text-7xl block">🛡️</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 sm:mb-4 leading-tight">
          {isHindi ? 'क्या आप डिजिटल अरेस्ट स्कैम को पहचानने के लिए तैयार हैं?' : 'Are You Ready to Spot a Digital Arrest Scam?'}
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-5 sm:mb-6 px-2 leading-relaxed">
          {isHindi
            ? 'एक सुरक्षित वातावरण में यथार्थवादी स्कैम परिदृश्यों का अनुभव करें और सीखें कि अपने और अपने परिवार को कैसे सुरक्षित रखें।'
            : 'Experience realistic scam scenarios in a safe environment and learn how to protect yourself and your family.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            onClick={() => router.push('/scenario/suspicious-parcel')}
            className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-bold transition-all shadow-lg shadow-blue-600/25 cursor-pointer"
          >
            {isHindi ? 'सीखना शुरू करें' : 'Start Learning'}
          </button>
          <a
            href="/resources"
            className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm sm:text-base font-semibold transition-all border border-gray-700/50"
          >
            {isHindi ? 'साइबर सुरक्षा संसाधन' : 'Cyber Safety Resources'}
          </a>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12">
        <div className="bg-gradient-to-br from-red-900/30 to-red-800/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-red-700/30 text-center">
          <p className="text-xl sm:text-2xl font-black text-red-400 mb-0.5">₹1,000+ करोड़</p>
          <p className="text-[10px] sm:text-xs text-gray-400">
            {isHindi ? 'भारत में प्रतिवर्ष साइबर धोखाधड़ी में हानि' : 'Lost to cyber fraud in India annually'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-yellow-900/30 to-yellow-800/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-yellow-700/30 text-center">
          <p className="text-xl sm:text-2xl font-black text-yellow-400 mb-0.5">60%+</p>
          <p className="text-[10px] sm:text-xs text-gray-400">
            {isHindi ? 'पीड़ित वरिष्ठ नागरिक और पहली बार स्मार्टफोन उपयोगकर्ता हैं' : 'Victims are senior citizens and first-time users'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-green-900/30 to-green-800/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-green-700/30 text-center">
          <p className="text-xl sm:text-2xl font-black text-green-400 mb-0.5">1930</p>
          <p className="text-[10px] sm:text-xs text-gray-400">
            {isHindi ? 'राष्ट्रीय साइबर अपराध हेल्पलाइन' : 'National Cyber Crime Helpline'}
          </p>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-blue-700/20 mb-8 sm:mb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">⚠️</span>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            {isHindi ? 'यह क्यों महत्वपूर्ण है' : 'Why This Matters'}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          {isHindi
            ? 'डिजिटल अरेस्ट स्कैम भारत में सबसे तेज़ी से बढ़ने वाले साइबर अपराधों में से एक है। धोखेबाज पुलिस, सीबीआई, आरबीआई और अन्य अधिकारियों का रूप धारण करके लोगों से पैसे ऐंठते हैं। यह सिम्युलेटर आपको देर होने से पहले चेतावनी के संकेतों को पहचानने में मदद करता है। इस ज्ञान को अपने परिवार और दोस्तों के साथ साझा करें।'
            : 'Digital Arrest scams are one of the fastest-growing cybercrimes in India. Fraudsters impersonate police, CBI, RBI, and other authorities to extort money. This simulator helps you recognize the warning signs before it is too late. Share this knowledge with your family and friends - especially senior citizens who are most vulnerable to these scams.'}
        </p>
      </section>

      {/* Learning Path */}
      <section className="mb-8 sm:mb-12">
        <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-700/50">
          <h2 className="text-sm sm:text-base font-bold text-white mb-3 flex items-center gap-2">
            <span>📈</span>
            {isHindi ? 'अनुशंसित सीखने का क्रम' : 'Recommended Learning Path'}
          </h2>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            {[
              { icon: '🌱', label: isHindi ? 'शुरुआत करें' : 'Start Here', diff: 'easy', color: 'border-green-600/50 bg-green-900/20', id: 'suspicious-parcel' },
              { icon: '📘', label: isHindi ? 'अगला चरण' : 'Next Step', diff: 'medium', color: 'border-yellow-600/50 bg-yellow-900/20', id: 'money-laundering' },
              { icon: '🎯', label: isHindi ? 'चुनौती लें' : 'Take Challenge', diff: 'hard', color: 'border-red-600/50 bg-red-900/20', id: 'fake-police' },
            ].map((step, i) => (
              <button
                key={i}
                onClick={() => router.push(`/scenario/${step.id}`)}
                className={`flex-1 text-left p-3 sm:p-4 rounded-xl border ${step.color} hover:scale-[1.02] transition-all cursor-pointer`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg sm:text-xl">{step.icon}</span>
                  <span className="text-xs sm:text-sm font-semibold text-white">{step.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] sm:text-xs font-medium px-1.5 py-0.5 rounded-full ${
                    step.diff === 'easy' ? 'text-green-400 bg-green-600/20' :
                    step.diff === 'medium' ? 'text-yellow-400 bg-yellow-600/20' :
                    'text-red-400 bg-red-600/20'
                  }`}>
                    {step.diff === 'easy' ? (isHindi ? 'आसान' : 'Easy') :
                     step.diff === 'medium' ? (isHindi ? 'मध्यम' : 'Medium') :
                     (isHindi ? 'कठिन' : 'Hard')}
                  </span>
                  {i < 2 && (
                    <span className="text-gray-600 text-xs hidden sm:inline">→</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Scenarios Grid */}
      <section id="scenarios">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">
          {isHindi ? 'शुरू करने के लिए एक परिदृश्य चुनें' : 'Choose a Scenario to Begin'}
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
          {isHindi
            ? 'प्रत्येक परिदृश्य एक अलग प्रकार के डिजिटल अरेस्ट स्कैम का अनुकरण करता है।'
            : 'Each scenario simulates a different type of Digital Arrest scam.'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {scenarios.map(scenario => (
            <ScenarioCard key={scenario.id} scenario={scenario} />
          ))}
        </div>
      </section>
    </div>
  );
}
