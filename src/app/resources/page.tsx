'use client';

import Link from 'next/link';
import { useGame } from '@/context/GameContext';

export default function ResourcesPage() {
  const { state } = useGame();
  const isHindi = state.language !== 'en';

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-400 hover:text-white mb-4 sm:mb-6 transition-colors"
      >
        ← {isHindi ? 'होम पर वापस जाएं' : 'Back to Home'}
      </Link>

      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
        {isHindi ? 'साइबर सुरक्षा संसाधन' : 'Cyber Safety Resources'}
      </h1>
      <p className="text-xs sm:text-sm text-gray-400 mb-6 sm:mb-8">
        {isHindi
          ? 'यदि आपको डिजिटल अरेस्ट स्कैम का संदेह है, तो तुरंत ये कदम उठाएं'
          : 'If you suspect a Digital Arrest scam, follow these steps immediately'}
      </p>

      {/* Emergency Contacts */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-gradient-to-br from-green-900/30 to-green-800/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-green-700/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl sm:text-2xl">📞</span>
            <h3 className="text-sm sm:text-base font-bold text-green-400">
              {isHindi ? 'आपातकालीन हेल्पलाइन' : 'Emergency Helpline'}
            </h3>
          </div>
          <p className="text-lg sm:text-xl font-black text-white mb-0.5">1930</p>
          <p className="text-[10px] sm:text-xs text-gray-400">
            {isHindi ? 'राष्ट्रीय साइबर अपराध रिपोर्टिंग हेल्पलाइन - 24/7 उपलब्ध' : 'National Cyber Crime Reporting Helpline - Available 24/7'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-blue-700/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl sm:text-2xl">🌐</span>
            <h3 className="text-sm sm:text-base font-bold text-blue-400">
              {isHindi ? 'ऑनलाइन रिपोर्टिंग पोर्टल' : 'Online Reporting Portal'}
            </h3>
          </div>
          <p className="text-sm sm:text-base font-semibold text-white mb-0.5 break-all">cybercrime.gov.in</p>
          <p className="text-[10px] sm:text-xs text-gray-400">
            {isHindi ? 'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल' : 'National Cyber Crime Reporting Portal'}
          </p>
        </div>
        <div className="bg-gradient-to-br from-red-900/30 to-red-800/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-red-700/30">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl sm:text-2xl">🚔</span>
            <h3 className="text-sm sm:text-base font-bold text-red-400">
              {isHindi ? 'स्थानीय पुलिस' : 'Local Police'}
            </h3>
          </div>
          <p className="text-lg sm:text-xl font-black text-white mb-0.5">100</p>
          <p className="text-[10px] sm:text-xs text-gray-400">
            {isHindi ? 'अपने निकटतम पुलिस स्टेशन पर जाएं या 100 पर कॉल करें' : 'Visit nearest police station or call 100'}
          </p>
        </div>
      </section>

      {/* Do's and Don'ts */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="bg-gradient-to-br from-green-900/20 to-green-800/5 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-green-700/20">
          <h3 className="text-sm sm:text-base font-bold text-green-400 mb-3 flex items-center gap-2">
            <span>✅</span> {isHindi ? 'क्या करें' : 'Do\'s'}
          </h3>
          <ul className="space-y-2">
            {[
              isHindi ? 'शांत रहें और घबराएं नहीं' : 'Stay calm and do not panic',
              isHindi ? 'आधिकारिक चैनलों के माध्यम से दावों की पुष्टि करें' : 'Verify claims through official channels',
              isHindi ? 'परिवार के सदस्य या मित्र से सलाह लें' : 'Consult a family member or friend',
              isHindi ? 'संदिग्ध कॉल की 1930 पर रिपोर्ट करें' : 'Report suspicious calls to 1930',
              isHindi ? 'सबूत सुरक्षित रखें (स्क्रीनशॉट, रिकॉर्डिंग)' : 'Save evidence (screenshots, recordings)',
            ].map((item, i) => (
              <li key={i} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                <span className="text-green-400 shrink-0 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gradient-to-br from-red-900/20 to-red-800/5 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-red-700/20">
          <h3 className="text-sm sm:text-base font-bold text-red-400 mb-3 flex items-center gap-2">
            <span>❌</span> {isHindi ? 'क्या न करें' : 'Don\'ts'}
          </h3>
          <ul className="space-y-2">
            {[
              isHindi ? 'व्यक्तिगत जानकारी साझा न करें' : 'Don\'t share personal information',
              isHindi ? 'दबाव में पैसे ट्रांसफर न करें' : 'Don\'t transfer money under pressure',
              isHindi ? 'अज्ञात ऐप इंस्टॉल न करें' : 'Don\'t install unknown apps',
              isHindi ? 'कॉल पर न रहें - कॉल काटें' : 'Don\'t stay on the call - hang up',
              isHindi ? 'urgency या डर की रणनीति के झांसे में न आएं' : 'Don\'t fall for urgency or fear tactics',
            ].map((item, i) => (
              <li key={i} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                <span className="text-red-400 shrink-0 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="bg-gradient-to-br from-purple-900/20 to-indigo-900/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-purple-700/20 mb-6 sm:mb-8">
        <h3 className="text-sm sm:text-base font-bold text-white mb-3 flex items-center gap-2">
          <span>💡</span> {isHindi ? 'सुरक्षा टिप्स' : 'Safety Tips'}
        </h3>
        <div className="space-y-2.5">
          {[
            isHindi ? 'OTP, पासवर्ड या बैंक विवरण कभी भी फोन या वीडियो कॉल पर किसी के साथ साझा न करें।' : 'Never share OTPs, passwords, or bank details with anyone over the phone or video call.',
            isHindi ? 'कोई भी सरकारी अधिकारी व्हाट्सएप, स्काइप या वीडियो कॉल के माध्यम से जांच नहीं करता।' : 'No genuine government authority conducts investigations through WhatsApp or video calls.',
            isHindi ? 'वैध अधिकारी आपसे खाते की पुष्टि या सुरक्षा उद्देश्यों के लिए पैसे ट्रांसफर करने के लिए नहीं कहेंगे।' : 'Legitimate officials will never ask you to transfer money for verification or security purposes.',
            isHindi ? 'असली पुलिस अधिकारी आपको लगातार वीडियो कॉल पर रहने या परिवार से अलग रहने के लिए नहीं कहेंगे।' : 'Real police officers will never demand you stay on continuous video call or isolate you from family.',
            isHindi ? 'AnyDesk, TeamViewer या QuickSupport जैसे रिमोट एक्सेस ऐप कभी इंस्टॉल न करें।' : 'Do not install remote access apps like AnyDesk, TeamViewer, or QuickSupport.',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <span className="text-yellow-400 shrink-0 text-xs sm:text-sm">⚠️</span>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Share Section */}
      <section className="bg-gradient-to-br from-orange-900/20 to-yellow-900/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-orange-700/20 text-center">
        <span className="text-3xl sm:text-4xl block mb-2">🤝</span>
        <h3 className="text-sm sm:text-base font-bold text-white mb-1">
          {isHindi ? 'यह जानकारी साझा करें' : 'Share This Information'}
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 mb-3">
          {isHindi
            ? 'अपने परिवार और दोस्तों को सुरक्षित रखने में मदद करने के लिए यह जानकारी साझा करें। जागरूकता साइबर अपराध के खिलाफ बचाव की पहली पंक्ति है।'
            : 'Help protect your family and friends by sharing this information. Awareness is the first line of defense against cybercrime.'}
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all"
        >
          {isHindi ? 'सीखना शुरू करें' : 'Start Learning'}
        </Link>
      </section>
    </div>
  );
}
