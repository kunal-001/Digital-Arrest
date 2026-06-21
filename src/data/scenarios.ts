import { Scenario } from '@/types';
import { personas } from './personas';

export const scenarios: Scenario[] = [
  {
    id: 'suspicious-parcel',
    title: 'Suspicious Parcel Scam',
    titleHi: 'संदिग्ध पार्सल स्कैम',
    description: 'A fake customs officer calls claiming an illegal parcel has been seized in your name containing drugs and passports.',
    descriptionHi: 'एक नकली सीमा शुल्क अधिकारी कॉल करके दावा करता है कि आपके नाम पर ड्रग्स और पासपोर्ट वाला एक अवैध पार्सल जब्त किया गया है।',
    difficulty: 'easy',
    icon: '📦',
    color: 'from-red-500 to-orange-500',
    persona: personas.customs_officer,
    initialMessage: "Hello, this is Senior Customs Officer Sanjay Verma from the Customs Department. We have seized a parcel addressed to you containing 500 grams of drugs and 3 fake passports. This is a very serious matter.",
    initialMessageHi: "नमस्ते, यह सीमा शुल्क विभाग से वरिष्ठ सीमा शुल्क अधिकारी संजय वर्मा बोल रहा हूं। हमने आपके नाम पर 500 ग्राम ड्रग्स और 3 नकली पासपोर्ट वाला एक पार्सल जब्त किया है। यह बहुत गंभीर मामला है।",
    steps: [
      {
        id: 'parcel_1',
        officerMessage: "This is Senior Customs Officer Sanjay Verma. We have intercepted a parcel sent from Mumbai to Delhi in your name. Inside we found 500 grams of illegal substances and three forged passports. Do you understand the seriousness of this situation?",
        officerMessageHi: "यह वरिष्ठ सीमा शुल्क अधिकारी संजय वर्मा है। हमने आपके नाम पर मुंबई से दिल्ली भेजे गए एक पार्सल को रोका है। अंदर हमें 500 ग्राम अवैध पदार्थ और तीन जाली पासपोर्ट मिले हैं। क्या आप इस स्थिति की गंभीरता समझते हैं?",
        redFlags: [
          "Customs officials do not call individuals about seized parcels - they send official notices",
          "No legitimate authority initiates contact via video call for legal matters",
          "Creating immediate fear and urgency is a common scam tactic"
        ],
        redFlagsHi: [
          "सीमा शुल्क अधिकारी जब्त पार्सल के बारे में व्यक्तियों को कॉल नहीं करते - वे आधिकारिक नोटिस भेजते हैं",
          "कोई भी वैध प्राधिकरण कानूनी मामलों के लिए वीडियो कॉल के माध्यम से संपर्क शुरू नहीं करता",
          "तत्काल भय और urgency पैदा करना एक सामान्य स्कैम रणनीति है"
        ],
        learningTip: "Genuine government departments always communicate through official channels - registered post, email from official domains, or in-person visits with proper identification. They will never call you on WhatsApp or video call to discuss legal cases.",
        learningTipHi: "वास्तविक सरकारी विभाग हमेशा आधिकारिक चैनलों के माध्यम से संवाद करते हैं - रजिस्टर्ड पोस्ट, आधिकारिक डोमेन से ईमेल, या उचित पहचान के साथ व्यक्तिगत मुलाकात। वे कानूनी मामलों पर चर्चा करने के लिए आपको व्हाट्सएप या वीडियो कॉल कभी नहीं करेंगे।",
        emotionalState: 'panicked',
        decisions: [
          {
            id: 'p_choice_1',
            text: "Oh no! I had no idea. Tell me what to do, sir. Please help me, I don't want to get arrested!",
            textHi: "अरे नहीं! मुझे कुछ पता नहीं था। मुझे बताएं क्या करना है सर। कृपया मेरी मदद करें, मैं गिरफ्तार नहीं होना चाहता!",
            nextStepId: 'parcel_2_panic',
            isCorrect: false,
            explanation: "Scammers rely on panic to override your rational thinking. They want you to be scared so you follow their instructions without questioning.",
            emotionalImpact: 'panicked',
            correctAction: "Stay calm. No legitimate authority will threaten immediate arrest without proper investigation and notice."
          },
          {
            id: 'p_choice_2',
            text: "I haven't sent any parcel. Can you give me your official ID and case reference number? I want to verify this.",
            textHi: "मैंने कोई पार्सल नहीं भेजा है। क्या आप मुझे अपना आधिकारिक आईडी और केस रेफरेंस नंबर दे सकते हैं? मैं इसकी पुष्टि करना चाहता हूं।",
            nextStepId: 'parcel_2_verify',
            isCorrect: true,
            explanation: "Asking for verification details is the right approach. However, remember that real officials will provide proper documentation through official channels, not video calls.",
            emotionalImpact: 'calm',
            correctAction: "Always ask for official case reference numbers and verify through independent government channels."
          },
          {
            id: 'p_choice_3',
            text: "I'm going to call the police right now and report this call!",
            textHi: "मैं अभी पुलिस को कॉल करके इस कॉल की रिपोर्ट करने जा रहा हूं!",
            nextStepId: 'parcel_2_report',
            isCorrect: true,
            explanation: "Reporting suspicious calls to authorities is excellent. However, you don't need to warn the scammer - just hang up and report to 1930.",
            emotionalImpact: 'calm',
            correctAction: "Hang up immediately and report to 1930 or cybercrime.gov.in without engaging with the scammer."
          },
        ],
      },
      {
        id: 'parcel_2_panic',
        officerMessage: "Listen carefully. This is a very serious crime. If we file a case, you will be arrested immediately. But I am giving you a chance to cooperate. You need to pay a security deposit of ₹50,000 for verification. Once your name is cleared, the money will be refunded.",
        officerMessageHi: "ध्यान से सुनें। यह बहुत गंभीर अपराध है। अगर हम केस दर्ज करते हैं, तो आपको तुरंत गिरफ्तार कर लिया जाएगा। लेकिन मैं आपको सहयोग करने का मौका दे रहा हूं। आपको सत्यापन के लिए ₹50,000 की सुरक्षा जमा राशि देनी होगी। एक बार आपका नाम साफ हो जाने पर, पैसे वापस कर दिए जाएंगे।",
        redFlags: [
          "Real government agencies never demand money as 'security deposit' or 'verification fee'",
          "Threatening immediate arrest to create panic is a classic scam tactic",
          "No legitimate investigation requires you to pay money to prove your innocence"
        ],
        redFlagsHi: [
          "वास्तविक सरकारी एजेंसियां कभी भी 'सुरक्षा जमा' या 'सत्यापन शुल्क' के रूप में पैसे नहीं मांगतीं",
          "तत्काल गिरफ्तारी की धमकी देना एक क्लासिक स्कैम रणनीति है",
          "कोई भी वैध जांच आपको अपनी बेगुनाही साबित करने के लिए पैसे देने की मांग नहीं करती"
        ],
        learningTip: "In India, legal processes never require you to pay money to prove your innocence. If someone claims you need to pay a 'security deposit' or 'verification fee' to avoid arrest, it is 100% a scam. Genuine investigations follow the CrPC process with proper documentation.",
        learningTipHi: "भारत में, कानूनी प्रक्रियाओं में आपको अपनी बेगुनाही साबित करने के लिए पैसे देने की आवश्यकता नहीं होती। अगर कोई दावा करता है कि आपको गिरफ्तारी से बचने के लिए 'सुरक्षा जमा' या 'सत्यापन शुल्क' देना होगा, तो यह 100% स्कैम है।",
        decisions: [
          {
            id: 'p_panic_1',
            text: "Okay sir, please don't arrest me. I'll pay whatever you need. Just tell me where to send the money.",
            textHi: "ठीक है सर, कृपया मुझे गिरफ्तार न करें। मैं जो भी चाहेंगे भुगतान करूंगा। बस मुझे बताएं पैसे कहां भेजने हैं।",
            nextStepId: 'parcel_3_bad',
            isCorrect: false,
            explanation: "Paying the scammer confirms that you are a vulnerable target. They will continue to demand more money until you have nothing left.",
            emotionalImpact: 'panicked',
            correctAction: "Never transfer money under any circumstances. Hang up immediately."
          },
          {
            id: 'p_panic_2',
            text: "I need time to arrange the money. Can I call you back after talking to my family?",
            textHi: "मुझे पैसे जुटाने के लिए समय चाहिए। क्या मैं अपने परिवार से बात करने के बाद आपको कॉल कर सकता हूं?",
            nextStepId: 'parcel_3_escape',
            isCorrect: true,
            explanation: "Buying time and consulting family is a good way to break the scammer's control. In real life, once you consult someone else, the scam often falls apart.",
            emotionalImpact: 'confused',
            correctAction: "Always consult a family member or friend before making any decision under pressure."
          },
        ],
      },
      {
        id: 'parcel_2_verify',
        officerMessage: "I am a senior officer! How dare you question my authority? Do you know how serious this is? I can have you arrested right now! Your Aadhaar card has been linked to this crime. If you don't cooperate, you will be in jail tonight!",
        officerMessageHi: "मैं एक वरिष्ठ अधिकारी हूं! आप मेरे अधिकार पर सवाल उठाने की हिम्मत कैसे करते हैं? क्या आप जानते हैं यह कितना गंभीर है? मैं आपको अभी गिरफ्तार करवा सकता हूं! आपका आधार कार्ड इस अपराध से जुड़ गया है। अगर आप सहयोग नहीं करते, तो आप आज रात जेल में होंगे!",
        redFlags: [
          "Threatening arrest for asking verification is a sign of a scam - real officials expect verification",
          "No government agency can have you arrested immediately without proper legal procedure",
          "Scammers use Aadhaar linkage claims to create false sense of evidence against you"
        ],
        redFlagsHi: [
          "सत्यापन मांगने पर गिरफ्तारी की धमकी देना स्कैम का संकेत है - असली अधिकारी सत्यापन की उम्मीद करते हैं",
          "कोई सरकारी एजेंसी उचित कानूनी प्रक्रिया के बिना आपको तुरंत गिरफ्तार नहीं कर सकती",
          "स्कैमर आपके खिलाफ झूठे सबूत बनाने के लिए आधार लिंकिंग के दावों का उपयोग करते हैं"
        ],
        learningTip: "Genuine government officials welcome verification of their identity. They have official ID cards, case numbers, and proper channels for verification. Aggressive refusal to provide verification details is a major red flag.",
        learningTipHi: "वास्तविक सरकारी अधिकारी अपनी पहचान के सत्यापन का स्वागत करते हैं। उनके पास आधिकारिक आईडी कार्ड, केस नंबर और सत्यापन के लिए उचित चैनल होते हैं। सत्यापन विवरण प्रदान करने से आक्रामक इनकार एक बड़ा रेड फ्लैग है।",
        decisions: [
          {
            id: 'p_verify_1',
            text: "I'm sorry sir, I didn't mean to offend you. Please tell me what I need to do to clear my name.",
            textHi: "माफ करें सर, मेरा आपको ठेस पहुंचाने का इरादा नहीं था। कृपया मुझे बताएं अपना नाम साफ करने के लिए मुझे क्या करना होगा।",
            nextStepId: 'parcel_3_bad',
            isCorrect: false,
            explanation: "Apologizing to scammers encourages them. They interpret your apology as submission and will increase their demands.",
            emotionalImpact: 'scared',
            correctAction: "Do not apologize. Simply hang up and report the number."
          },
          {
            id: 'p_verify_2',
            text: "I will verify this by calling the Customs Department helpline. If you are genuine, you won't mind me verifying.",
            textHi: "मैं कस्टम विभाग की हेल्पलाइन पर कॉल करके इसकी पुष्टि करूंगा। अगर आप वास्तविक हैं, तो आपको मेरे सत्यापन पर कोई आपत्ति नहीं होगी।",
            nextStepId: 'parcel_3_good',
            isCorrect: true,
            explanation: "Excellent critical thinking! Verifying through independent channels is the most effective way to expose scams. The scammer will likely become aggressive or hang up.",
            emotionalImpact: 'calm',
            correctAction: "Always verify through independent official channels. Look up the official number yourself - never use a number the caller provides."
          },
        ],
      },
      {
        id: 'parcel_2_report',
        officerMessage: "Ha ha, call whoever you want. The police are already involved. In fact, I can transfer your call to the investigating officer right now. But if you involve others, the case will go to court and you will be arrested. Your choice.",
        officerMessageHi: "हा हा, जिसे चाहिए बुलाओ। पुलिस पहले से ही शामिल है। वास्तव में, मैं आपकी कॉल अभी जांच अधिकारी को ट्रांसफर कर सकता हूं। लेकिन अगर आप दूसरों को शामिल करते हैं, तो केस कोर्ट में जाएगा और आपको गिरफ्तार कर लिया जाएगा। आपकी पसंद।",
        redFlags: [
          "Scammers try to isolate victims by threatening that involving others will make things worse",
          "Isolating the victim is a key step in the scam process - it prevents the victim from getting rational advice",
          "No legitimate investigation would punish you for involving family or legal counsel"
        ],
        redFlagsHi: [
          "स्कैमर पीड़ितों को अलग करने की कोशिश करते हैं यह धमकी देकर कि दूसरों को शामिल करने से चीजें और खराब हो जाएंगी",
          "पीड़ित को अलग करना स्कैम प्रक्रिया में एक महत्वपूर्ण कदम है - यह पीड़ित को तर्कसंगत सलाह लेने से रोकता है",
          "कोई भी वैध जांच आपको परिवार या कानूनी सलाहकार को शामिल करने के लिए दंडित नहीं करेगी"
        ],
        learningTip: "Isolation is a scammer's most powerful weapon. They want you alone, scared, and away from anyone who might give you sound advice. Real investigations encourage you to have legal representation.",
        learningTipHi: "अलगाव स्कैमर का सबसे शक्तिशाली हथियार है। वे आपको अकेला, डरा हुआ, और किसी ऐसे व्यक्ति से दूर चाहते हैं जो आपको अच्छी सलाह दे सके। वास्तविक जांच आपको कानूनी प्रतिनिधित्व रखने के लिए प्रोत्साहित करती है।",
        decisions: [
          {
            id: 'p_report_1',
            text: "Alright, I'll handle this myself. Tell me what to do.",
            textHi: "ठीक है, मैं इसे खुद संभाल लूंगा। मुझे बताएं क्या करना है।",
            nextStepId: 'parcel_3_bad',
            isCorrect: false,
            explanation: "Agreeing to handle it alone is exactly what the scammer wants. You should have hung up immediately.",
            emotionalImpact: 'scared',
            correctAction: "End the call and report to 1930 immediately."
          },
          {
            id: 'p_report_2',
            text: "Actually, I am already recording this call. I have your name and number. I'm going to hang up and report you to the cyber crime department right now.",
            textHi: "असल में, मैं पहले से ही इस कॉल को रिकॉर्ड कर रहा हूं। मेरे पास आपका नाम और नंबर है। मैं अभी कॉल काटकर साइबर क्राइम विभाग में आपकी रिपोर्ट करने जा रहा हूं।",
            nextStepId: 'parcel_3_good',
            isCorrect: true,
            explanation: "Perfect response! Maintaining evidence and reporting to authorities is exactly what citizens should do. The scammer will likely hang up once they know you're recording.",
            emotionalImpact: 'calm',
            correctAction: "Save evidence (recordings, screenshots) and report to 1930 or cybercrime.gov.in."
          },
        ],
      },
      {
        id: 'parcel_3_bad',
        officerMessage: "Good decision. Now, to clear your name, you need to transfer ₹50,000 as a security deposit. I am sending you a link. Click on it and transfer the money. Once the verification is complete, you will get your money back within 24 hours. Do not tell anyone about this - it is a confidential investigation.",
        officerMessageHi: "अच्छा निर्णय। अब, अपना नाम साफ करने के लिए, आपको ₹50,000 सुरक्षा जमा के रूप में ट्रांसफर करने होंगे। मैं आपको एक लिंक भेज रहा हूं। उस पर क्लिक करें और पैसे ट्रांसफर करें। एक बार सत्यापन पूरा हो जाने पर, आपको 24 घंटे के भीतर आपके पैसे वापस मिल जाएंगे। किसी को इस बारे में न बताएं - यह एक गोपनीय जांच है।",
        redFlags: [
          "Money demand via a link is 100% a scam",
          "Confidential investigation claims are used to isolate you from family and friends",
          "No legitimate authority asks for money through links sent on chat or messaging apps",
          "The promise of quick refund is a classic tactic to make victims comply"
        ],
        redFlagsHi: [
          "लिंक के माध्यम से पैसे की मांग 100% स्कैम है",
          "गोपनीय जांच के दावे आपको परिवार और दोस्तों से अलग करने के लिए उपयोग किए जाते हैं",
          "कोई भी वैध प्राधिकरण चैट या मैसेजिंग ऐप पर भेजे गए लिंक के माध्यम से पैसे नहीं मांगता",
          "त्वरित रिफंड का वादा पीड़ितों को अनुपालन कराने की एक क्लासिक रणनीति है"
        ],
        learningTip: "This is the final stage of the scam. The scammer will ask you to transfer money through UPI, bank transfer, or by sharing OTP. Once you pay, they will either disappear or invent new fees. Real investigations never require money transfers. If you reach this stage, STOP immediately and call 1930.",
        learningTipHi: "यह स्कैम का अंतिम चरण है। स्कैमर आपसे UPI, बैंक ट्रांसफर या OTP साझा करके पैसे ट्रांसफर करने के लिए कहेगा। एक बार जब आप भुगतान कर देते हैं, तो वे या तो गायब हो जाएंगे या नई फीस बनाएंगे। वास्तविक जांच में कभी पैसे ट्रांसफर की आवश्यकता नहीं होती।",
        decisions: [
          {
            id: 'p_end_bad_1',
            text: "Okay sir, I'm transferring the money now. Please don't arrest me.",
            textHi: "ठीक है सर, मैं अभी पैसे ट्रांसफर कर रहा हूं। कृपया मुझे गिरफ्तार न करें।",
            nextStepId: 'end_bad',
            isCorrect: false,
            explanation: "This is the worst possible outcome. You have just been scammed. Remember: No government agency will ever ask for money transfer via phone or video call.",
            emotionalImpact: 'panicked',
            correctAction: "NEVER transfer money. Hang up immediately and report to 1930."
          },
          {
            id: 'p_end_bad_2',
            text: "Wait, this doesn't feel right. I'm not going to transfer any money. I'm hanging up now and calling 1930.",
            textHi: "रुको, यह सही नहीं लग रहा। मैं कोई पैसे ट्रांसफर नहीं करूंगा। मैं अभी कॉल काट रहा हूं और 1930 पर कॉल कर रहा हूं।",
            nextStepId: 'end_good',
            isCorrect: true,
            explanation: "Excellent recovery! Recognizing the scam at any stage is better than never. You saved yourself from financial loss by trusting your instincts.",
            emotionalImpact: 'calm',
            correctAction: "Always trust your instincts. Hang up and report to 1930."
          },
        ],
      },
      {
        id: 'parcel_3_escape',
        officerMessage: "No! You cannot involve anyone. This is a confidential investigation. If you tell anyone, you will be arrested immediately. You need to handle this alone. Just transfer the money and it will be over.",
        officerMessageHi: "नहीं! आप किसी को शामिल नहीं कर सकते। यह एक गोपनीय जांच है। अगर आप किसी को बताते हैं, तो आपको तुरंत गिरफ्तार कर लिया जाएगा। आपको इसे अकेले संभालना होगा। बस पैसे ट्रांसफर करें और यह खत्म हो जाएगा।",
        redFlags: [
          "Insistence on secrecy is a major red flag - legitimate investigations don't require complete secrecy from family",
          "The 'confidential investigation' excuse is designed to isolate and control victims",
          "Real authorities have legal procedures, not demands for immediate compliance"
        ],
        redFlagsHi: [
          "गोपनीयता पर जोर देना एक बड़ा रेड फ्लैग है - वैध जांच परिवार से पूर्ण गोपनीयता की मांग नहीं करतीं",
          "'गोपनीय जांच' बहाना पीड़ितों को अलग करने और नियंत्रित करने के लिए डिज़ाइन किया गया है",
          "वास्तविक अधिकारियों के पास कानूनी प्रक्रियाएं होती हैं, तत्काल अनुपालन की मांग नहीं"
        ],
        learningTip: "The scammer is desperate to keep you isolated because they know that if you talk to a family member or friend, their scam will be exposed. This urgent demand for secrecy is itself a huge red flag.",
        learningTipHi: "स्कैमर आपको अलग रखने के लिए बेताब है क्योंकि वे जानते हैं कि अगर आप परिवार के सदस्य या दोस्त से बात करते हैं, तो उनका स्कैम उजागर हो जाएगा। गोपनीयता की यह तत्काल मांग अपने आप में एक बड़ा रेड फ्लैग है।",
        decisions: [
          {
            id: 'p_escape_1',
            text: "I understand. Let me just transfer a small amount first to check.",
            textHi: "मैं समझ गया। मुझे पहले जांचने के लिए थोड़ी राशि ट्रांसफर करने दें।",
            nextStepId: 'end_bad',
            isCorrect: false,
            explanation: "Even a small payment confirms you are a target. Scammers will keep asking for more. Never pay anything.",
            emotionalImpact: 'scared',
            correctAction: "Do not pay anything. End the call and report to 1930."
          },
          {
            id: 'p_escape_2',
            text: "I don't care what you say. I'm going to call 1930 right now. Don't call me again.",
            textHi: "मुझे इससे कोई फर्क नहीं पड़ता आप क्या कहते हैं। मैं अभी 1930 पर कॉल करने जा रहा हूं। मुझे दोबारा कॉल न करें।",
            nextStepId: 'end_good',
            isCorrect: true,
            explanation: "Perfect response! Assertively ending the call and reporting to authorities is exactly the right action. You recognized the scam and took action.",
            emotionalImpact: 'calm',
            correctAction: "Report immediately to 1930 or cybercrime.gov.in."
          },
        ],
      },
      {
        id: 'parcel_3_good',
        officerMessage: "You are making a big mistake! If you verify through other channels, they will arrest you immediately! I am trying to help you! If you involve anyone else, I will issue a warrant for your arrest!",
        officerMessageHi: "आप बड़ी गलती कर रहे हैं! अगर आप दूसरे चैनलों के माध्यम से सत्यापन करते हैं, तो वे आपको तुरंत गिरफ्तार कर लेंगे! मैं आपकी मदद करने की कोशिश कर रहा हूं! अगर आप किसी और को शामिल करते हैं, तो मैं आपकी गिरफ्तारी का वारंट जारी कर दूंगा!",
        redFlags: [
          "Threatening arrest for independent verification is a sure sign of a scam",
          "Real officers encourage verification through official channels",
          "Escalating threats when challenged is classic scammer behavior"
        ],
        redFlagsHi: [
          "स्वतंत्र सत्यापन के लिए गिरफ्तारी की धमकी देना स्कैम का पक्का संकेत है",
          "असली अधिकारी आधिकारिक चैनलों के माध्यम से सत्यापन को प्रोत्साहित करते हैं",
          "चुनौती देने पर धमकियां बढ़ाना क्लासिक स्कैमर व्यवहार है"
        ],
        learningTip: "A genuine officer will never threaten you for verifying their identity. In fact, they will appreciate your caution. If someone becomes aggressive when you ask to verify, end the conversation immediately.",
        learningTipHi: "एक वास्तविक अधिकारी आपको उनकी पहचान सत्यापित करने के लिए कभी धमकी नहीं देगा। वास्तव में, वे आपकी सावधानी की सराहना करेंगे। अगर कोई सत्यापन मांगने पर आक्रामक हो जाता है, तो बातचीत तुरंत समाप्त करें।",
        decisions: [
          {
            id: 'p_good_1',
            text: "I've already called 1930 and they confirmed this is a scam. You are a fraudster. I'm reporting your number to the cyber crime department.",
            textHi: "मैंने पहले ही 1930 पर कॉल कर लिया है और उन्होंने पुष्टि की है कि यह स्कैम है। आप एक धोखेबाज हैं। मैं आपका नंबर साइबर क्राइम विभाग को रिपोर्ट कर रहा हूं।",
            nextStepId: 'end_good',
            isCorrect: true,
            explanation: "Outstanding response! You verified through official channels, identified the scam, and took action. This is exactly what every citizen should do.",
            emotionalImpact: 'calm',
            correctAction: "Always verify through independent official channels like 1930."
          },
          {
            id: 'p_good_2',
            text: "Maybe I was too hasty. Okay, tell me what to do.",
            textHi: "शायद मैंने जल्दबाजी कर दी। ठीक है, मुझे बताएं क्या करना है।",
            nextStepId: 'parcel_3_bad',
            isCorrect: false,
            explanation: "The scammer's aggression made you doubt yourself. Always trust the facts and official verification, not the caller's emotional manipulation.",
            emotionalImpact: 'scared',
            correctAction: "Trust official verification over emotional manipulation. Stay firm in your decision."
          },
        ],
      },
      {
        id: 'end_bad',
        officerMessage: "Good. You have made the right choice. Transfer the money now and this will all be over. Remember, do not tell anyone. I will call you back in 30 minutes to confirm the payment. If the payment is not made, a case will be registered against you.",
        officerMessageHi: "अच्छा। आपने सही चुनाव किया है। अब पैसे ट्रांसफर करें और यह सब खत्म हो जाएगा। याद रखें, किसी को न बताएं। मैं भुगतान की पुष्टि करने के लिए 30 मिनट में आपको वापस कॉल करूंगा। अगर भुगतान नहीं किया गया, तो आपके खिलाफ केस दर्ज किया जाएगा।",
        redFlags: [
          "Follow-up calls to ensure payment is a common scam tactic to pressure victims",
          "The 30-minute deadline creates false urgency to prevent you from thinking clearly",
          "Real government processes never operate on such short deadlines"
        ],
        redFlagsHi: [
          "भुगतान सुनिश्चित करने के लिए फॉलो-अप कॉल एक सामान्य स्कैम रणनीति है",
          "30 मिनट की समय सीमा आपको स्पष्ट रूप से सोचने से रोकने के लिए झूठी urgency पैदा करती है",
          "वास्तविक सरकारी प्रक्रियाएं इतनी कम समय सीमा पर कभी काम नहीं करतीं"
        ],
        learningTip: "If you have reached this stage, STOP immediately. Do not transfer any money. Call 1930 right now and report this incident. The cyber crime helpline is available 24/7 and they will guide you on what to do next.",
        learningTipHi: "यदि आप इस चरण पर पहुंच गए हैं, तो तुरंत रुकें। कोई पैसे ट्रांसफर न करें। अभी 1930 पर कॉल करें और इस घटना की रिपोर्ट करें। साइबर अपराध हेल्पलाइन 24/7 उपलब्ध है और वे आपको आगे क्या करना है, इस पर मार्गदर्शन करेंगे।",
        decisions: [
          {
            id: 'end_bad_final',
            text: "Thank you sir. I will transfer the money immediately.",
            textHi: "धन्यवाद सर। मैं तुरंत पैसे ट्रांसफर करूंगा।",
            nextStepId: '__END__',
            isCorrect: false,
            explanation: "This scenario ended with you falling victim to the scam. But don't be discouraged - that's why you're using this simulator! Review the red flags and try again.",
            emotionalImpact: 'panicked',
            correctAction: "In real life, call 1930 immediately if you have transferred money to a scammer."
          },
        ],
      },
      {
        id: 'end_good',
        officerMessage: "I see you understand how to identify a scam. This was an educational simulation. Remember: No government agency contacts citizens through video calls for legal matters. Stay safe!",
        officerMessageHi: "मैं देख रहा हूं कि आप समझ गए हैं कि स्कैम की पहचान कैसे करें। यह एक शैक्षिक सिमुलेशन था। याद रखें: कोई सरकारी एजेंसी कानूनी मामलों के लिए वीडियो कॉल के माध्यम से नागरिकों से संपर्क नहीं करती। सुरक्षित रहें!",
        redFlags: [],
        learningTip: "Congratulations! You successfully identified and avoided a Digital Arrest scam. Remember these lessons and share them with your family and friends. Awareness saves lives and money.",
        learningTipHi: "बधाई हो! आपने सफलतापूर्वक एक डिजिटल अरेस्ट स्कैम की पहचान की और उससे बच गए। इन पाठों को याद रखें और अपने परिवार और दोस्तों के साथ साझा करें। जागरूकता जीवन और पैसे बचाती है।",
        decisions: [
          {
            id: 'end_good_final',
            text: "Thank you for this valuable lesson! I will share this with my family and friends.",
            textHi: "इस मूल्यवान सबक के लिए धन्यवाद! मैं इसे अपने परिवार और दोस्तों के साथ साझा करूंगा।",
            nextStepId: '__END__',
            isCorrect: true,
            explanation: "Perfect! You not only protected yourself but you're also helping protect others by spreading awareness.",
            emotionalImpact: 'calm',
            correctAction: "Share this knowledge with family and friends to help protect them too."
          },
        ],
      },
    ],
  },
  {
    id: 'money-laundering',
    title: 'Money Laundering Allegation',
    titleHi: 'मनी लॉन्ड्रिंग आरोप',
    description: 'A fake CBI officer accuses you of money laundering and demands immediate video verification.',
    descriptionHi: 'एक नकली सीबीआई अधिकारी आप पर मनी लॉन्ड्रिंग का आरोप लगाता है और तत्काल वीडियो सत्यापन की मांग करता है।',
    difficulty: 'medium',
    icon: '💰',
    color: 'from-yellow-500 to-red-500',
    persona: personas.cbi_officer,
    initialMessage: "I am Vikram Rathore, Joint Director, CBI. We have detected a money laundering operation linked to your bank account. This is a high-priority national security investigation.",
    initialMessageHi: "मैं विक्रम राठौर, संयुक्त निदेशक, सीबीआई हूं। हमने आपके बैंक खाते से जुड़ा एक मनी लॉन्ड्रिंग ऑपरेशन का पता लगाया है। यह एक उच्च प्राथमिकता वाली राष्ट्रीय सुरक्षा जांच है।",
    steps: [
      {
        id: 'ml_1',
        officerMessage: "This is Joint Director Vikram Rathore from CBI. Your bank account has been flagged for suspicious transactions totaling ₹2.3 crore. This is a money laundering case under the Prevention of Money Laundering Act. Do you understand the gravity?",
        officerMessageHi: "यह सीबीआई से संयुक्त निदेशक विक्रम राठौर है। आपके बैंक खाते में कुल ₹2.3 करोड़ के संदिग्ध लेनदेन के लिए फ्लैग किया गया है। यह मनी लॉन्ड्रिंग एक्ट के तहत मनी लॉन्ड्रिंग का मामला है। क्या आप गंभीरता समझते हैं?",
        redFlags: [
          "CBI conducts investigations through formal letters and visits, not unsolicited video calls",
          "No investigation starts by informing the suspect via a direct call",
          "The Prevention of Money Laundering Act has specific legal procedures that don't involve video calls"
        ],
        redFlagsHi: [
          "सीबीआई औपचारिक पत्रों और यात्राओं के माध्यम से जांच करती है, अनचाही वीडियो कॉल से नहीं",
          "कोई जांच संदिग्ध को सीधे कॉल करके सूचित करने से शुरू नहीं होती",
          "मनी लॉन्ड्रिंग एक्ट में विशिष्ट कानूनी प्रक्रियाएं हैं जिनमें वीडियो कॉल शामिल नहीं हैं"
        ],
        learningTip: "CBI and other premier investigating agencies in India follow strict protocols. They never initiate contact through phone calls or video calls for investigations. If they need to question you, they will send a formal notice through proper channels.",
        learningTipHi: "भारत में सीबीआई और अन्य प्रमुख जांच एजेंसियां सख्त प्रोटोकॉल का पालन करती हैं। वे जांच के लिए फोन कॉल या वीडियो कॉल के माध्यम से कभी संपर्क शुरू नहीं करतीं।",
        decisions: [
          {
            id: 'ml_1_a',
            text: "Oh my god! ₹2.3 crore?! I have nothing to do with this. Please help me, sir!",
            textHi: "हे भगवान! ₹2.3 करोड़?! मेरा इससे कोई लेना-देना नहीं है। कृपया मेरी मदद करें सर!",
            nextStepId: 'ml_2_panic',
            isCorrect: false,
            explanation: "Panicking plays into the scammer's hands. They want you to be fearful and irrational so you'll comply with their demands.",
            emotionalImpact: 'panicked',
            correctAction: "Stay calm. Take a deep breath. Scammers rely on panic to bypass your logical thinking."
          },
          {
            id: 'ml_1_b',
            text: "I don't know anything about this. Can you provide your official credentials and a case reference number so I can verify?",
            textHi: "मुझे इसके बारे में कुछ नहीं पता। क्या आप अपने आधिकारिक प्रमाण और केस रेफरेंस नंबर प्रदान कर सकते हैं ताकि मैं सत्यापित कर सकूं?",
            nextStepId: 'ml_2_verify',
            isCorrect: true,
            explanation: "Excellent! Asking for official credentials and case numbers is exactly what you should do. A real CBI officer will have all of this readily available through official channels.",
            emotionalImpact: 'calm',
            correctAction: "Always verify through official CBI website or helpline. Never use contact details provided by the caller."
          },
          {
            id: 'ml_1_c',
            text: "Let me call my lawyer first. I'm not answering any questions without legal representation.",
            textHi: "मुझे पहले अपने वकील को कॉल करने दें। मैं कानूनी प्रतिनिधित्व के बिना किसी भी सवाल का जवाब नहीं दूंगा।",
            nextStepId: 'ml_2_lawyer',
            isCorrect: true,
            explanation: "Perfect! Involving a lawyer is your legal right. Scammers will panic when you mention legal representation because they know their fraud will be exposed.",
            emotionalImpact: 'calm',
            correctAction: "You have the right to legal representation. No genuine investigation will deny you this right."
          },
        ],
      },
      {
        id: 'ml_2_panic',
        officerMessage: "Listen carefully. This is a national security matter. Your account is being used by terrorists to launder money. If we file a charge sheet, you will be arrested and your family will be disgraced. But I am willing to help you if you cooperate fully. First, you need to install this app for 'digital verification' so we can verify your identity.",
        officerMessageHi: "ध्यान से सुनें। यह राष्ट्रीय सुरक्षा का मामला है। आपका खाता आतंकवादियों द्वारा पैसे लॉन्ड्र करने के लिए उपयोग किया जा रहा है। अगर हम चार्जशीट दाखिल करते हैं, तो आपको गिरफ्तार कर लिया जाएगा और आपका परिवार बदनाम होगा। लेकिन मैं आपकी मदद करने को तैयार हूं अगर आप पूरी तरह से सहयोग करें। पहले, आपको 'डिजिटल वेरिफिकेशन' के लिए यह ऐप इंस्टॉल करना होगा ताकि हम आपकी पहचान सत्यापित कर सकें।",
        redFlags: [
          "Asking you to install an app for 'verification' is a common tactic to gain remote access to your phone",
          "National security claims are designed to create extreme fear and compliance",
          "Family disgrace threats are emotional manipulation tactics",
          "No government agency uses third-party apps for identity verification"
        ],
        redFlagsHi: [
          "'सत्यापन' के लिए ऐप इंस्टॉल करने के लिए कहना आपके फोन तक रिमोट एक्सेस पाने की एक सामान्य रणनीति है",
          "राष्ट्रीय सुरक्षा के दावे अत्यधिक भय और अनुपालन बनाने के लिए डिज़ाइन किए गए हैं",
          "परिवार की बदनामी की धमकियां भावनात्मक हेरफेर की रणनीतियां हैं",
          "कोई सरकारी एजेंसी पहचान सत्यापन के लिए तीसरे पक्ष के ऐप का उपयोग नहीं करती"
        ],
        learningTip: "Scammers often ask you to install remote access apps like AnyDesk, TeamViewer, or QuickSupport. These apps give them complete control over your phone, including access to your bank OTPs, passwords, and accounts. NEVER install such apps at the request of someone who calls you.",
        learningTipHi: "स्कैमर अक्सर आपको AnyDesk, TeamViewer या QuickSupport जैसे रिमोट एक्सेस ऐप इंस्टॉल करने के लिए कहते हैं। ये ऐप उन्हें आपके फोन पर पूर्ण नियंत्रण देते हैं।",
        decisions: [
          {
            id: 'ml_panic_1',
            text: "Okay sir, tell me which app to install. I don't want my family to be affected.",
            textHi: "ठीक है सर, बताएं कौन सा ऐप इंस्टॉल करना है। मैं नहीं चाहता मेरे परिवार पर कोई असर पड़े।",
            nextStepId: 'ml_3_compromised',
            isCorrect: false,
            explanation: "Installing remote access apps gives scammers complete control over your phone. They can see your passwords, OTPs, and bank details.",
            emotionalImpact: 'scared',
            correctAction: "Never install any app requested by an unknown caller. Genuine authorities never ask for this."
          },
          {
            id: 'ml_panic_2',
            text: "I'm not installing any app. I want to verify your identity first. Give me your official CBI email ID.",
            textHi: "मैं कोई ऐप इंस्टॉल नहीं कर रहा। मैं पहले आपकी पहचान सत्यापित करना चाहता हूं। मुझे अपनी आधिकारिक CBI ईमेल आईडी दें।",
            nextStepId: 'ml_3_recovery',
            isCorrect: true,
            explanation: "Good recovery! Refusing to install unknown apps and insisting on verification through official channels is the right approach.",
            emotionalImpact: 'confused',
            correctAction: "Demand official communication through proper channels. CBI emails end with @cbi.gov.in"
          },
        ],
      },
      {
        id: 'ml_2_verify',
        officerMessage: "How dare you question a CBI joint director! Your lack of cooperation is suspicious. This confirms your involvement in the crime. I will issue a non-bailable warrant for your arrest immediately! Unless you prove your innocence by cooperating right now.",
        officerMessageHi: "आप एक सीबीआई संयुक्त निदेशक पर सवाल उठाने की हिम्मत कैसे करते हैं! आपका सहयोग की कमी संदिग्ध है। यह अपराध में आपकी संलिप्तता की पुष्टि करता है। मैं आपकी गिरफ्तारी के लिए तुरंत गैर-जमानती वारंट जारी करूंगा! जब तक आप अभी सहयोग करके अपनी बेगुनाही साबित नहीं करते।",
        redFlags: [
          "Aggressive intimidation when asked for verification is a clear scam indicator",
          "Genuine CBI officers have official credentials and will provide them properly",
          "Threatening a non-bailable warrant over the phone is legally impossible"
        ],
        redFlagsHi: [
          "सत्यापन मांगने पर आक्रामक धमकी देना एक स्पष्ट स्कैम संकेतक है",
          "वास्तविक सीबीआई अधिकारियों के पास आधिकारिक क्रेडेंशियल होते हैं और वे उन्हें उचित रूप से प्रदान करेंगे",
          "फोन पर गैर-जमानती वारंट की धमकी देना कानूनी रूप से असंभव है"
        ],
        learningTip: "In India, a non-bailable warrant cannot be issued over a phone call. It must go through a judicial process involving a court. Scammers use legal-sounding terms to intimidate you, but their threats have no legal basis.",
        learningTipHi: "भारत में, फोन कॉल पर गैर-जमानती वारंट जारी नहीं किया जा सकता। इसे अदालत से जुड़ी एक न्यायिक प्रक्रिया से गुजरना होगा।",
        decisions: [
          {
            id: 'ml_verify_1',
            text: "Okay, I'm sorry. Please don't issue a warrant. Tell me what to do.",
            textHi: "ठीक है, मुझे माफ करें। कृपया वारंट जारी न करें। मुझे बताएं क्या करना है।",
            nextStepId: 'ml_3_compromised',
            isCorrect: false,
            explanation: "Apologizing and submitting to their demands is exactly what scammers want. They use intimidation to break your resistance.",
            emotionalImpact: 'scared',
            correctAction: "Do not apologize. You have done nothing wrong by asking for verification."
          },
          {
            id: 'ml_verify_2',
            text: "I know my rights. You cannot issue a warrant over a phone call. I'm going to verify this with the official CBI office. Goodbye.",
            textHi: "मैं अपने अधिकार जानता हूं। आप फोन कॉल पर वारंट जारी नहीं कर सकते। मैं आधिकारिक CBI कार्यालय से इसकी पुष्टि करूंगा। नमस्ते।",
            nextStepId: 'ml_3_win',
            isCorrect: true,
            explanation: "Excellent knowledge of your rights! Knowing that warrants require proper legal procedures is key to identifying this scam.",
            emotionalImpact: 'calm',
            correctAction: "Know your legal rights. No warrant can be issued over the phone."
          },
        ],
      },
      {
        id: 'ml_2_lawyer',
        officerMessage: "No lawyers! This is a confidential national security investigation. If you involve a lawyer, I will have you charged with obstruction of justice. You need to cooperate immediately. I need you to share your screen so I can verify your bank account details.",
        officerMessageHi: "वकील नहीं! यह एक गोपनीय राष्ट्रीय सुरक्षा जांच है। अगर आप वकील को शामिल करते हैं, तो मैं आपको न्याय में बाधा डालने के आरोप में चार्ज करूंगा। आपको तुरंत सहयोग करना होगा। मुझे आपको अपनी स्क्रीन शेयर करनी होगी ताकि मैं आपके बैंक खाते के विवरण सत्यापित कर सकूं।",
        redFlags: [
          "Denying you legal representation is illegal in India",
          "Screen sharing requests are a common tactic to steal your banking information",
          "No legitimate investigation denies you the right to legal counsel",
          "National security is used as an excuse to bypass normal legal procedures"
        ],
        redFlagsHi: [
          "आपको कानूनी प्रतिनिधित्व से वंचित करना भारत में अवैध है",
          "स्क्रीन शेयरिंग अनुरोध आपकी बैंकिंग जानकारी चुराने की एक सामान्य रणनीति है",
          "कोई भी वैध जांच आपको कानूनी सलाहकार के अधिकार से वंचित नहीं करती",
          "राष्ट्रीय सुरक्षा का उपयोग सामान्य कानूनी प्रक्रियाओं को दरकिनार करने के बहाने के रूप में किया जाता है"
        ],
        learningTip: "Article 22 of the Indian Constitution guarantees the right to consult a lawyer. No investigation, regardless of how sensitive, can deny you this right. If someone tries to prevent you from speaking to a lawyer, it is a major red flag.",
        learningTipHi: "भारतीय संविधान का अनुच्छेद 22 वकील से परामर्श करने के अधिकार की गारंटी देता है। कोई भी जांच, चाहे कितनी भी संवेदनशील क्यों न हो, आपको इस अधिकार से वंचित नहीं कर सकती।",
        decisions: [
          {
            id: 'ml_lawyer_1',
            text: "Fine, I'll share my screen. Just tell me what to do.",
            textHi: "ठीक है, मैं अपनी स्क्रीन शेयर करूंगा। बस मुझे बताएं क्या करना है।",
            nextStepId: 'ml_3_compromised',
            isCorrect: false,
            explanation: "Screen sharing gives scammers direct access to your banking details, passwords, and personal information. Never share your screen with an unknown caller.",
            emotionalImpact: 'scared',
            correctAction: "Never share your screen with anyone who calls you unsolicited."
          },
          {
            id: 'ml_lawyer_2',
            text: "I have the right to legal representation under Article 22 of the Indian Constitution. I'm not doing anything until I speak to my lawyer. You can contact my lawyer through official channels.",
            textHi: "मुझे भारतीय संविधान के अनुच्छेद 22 के तहत कानूनी प्रतिनिधित्व का अधिकार है। जब तक मैं अपने वकील से बात नहीं करता, मैं कुछ नहीं करूंगा। आप आधिकारिक चैनलों के माध्यम से मेरे वकील से संपर्क कर सकते हैं।",
            nextStepId: 'ml_3_win',
            isCorrect: true,
            explanation: "Outstanding! Knowing your constitutional rights is the best defense against scammers. They cannot legally proceed with any action without following proper procedures.",
            emotionalImpact: 'calm',
            correctAction: "Always exercise your right to legal counsel. It is protected by the Constitution."
          },
        ],
      },
      {
        id: 'ml_3_compromised',
        officerMessage: "Good. Now, for 'digital verification', I need you to install the QuickSupport app from the Play Store. Once installed, share the 9-digit ID that appears. This is for the court's digital verification process. After that, I need you to transfer all your money to a 'safe account' provided by the RBI for investigation purposes. This is temporary and will be refunded.",
        officerMessageHi: "अच्छा। अब, 'डिजिटल सत्यापन' के लिए, मुझे आपको Play Store से QuickSupport ऐप इंस्टॉल करना होगा। एक बार इंस्टॉल हो जाने पर, दिखाई देने वाली 9 अंकों की ID साझा करें। यह अदालत की डिजिटल सत्यापन प्रक्रिया के लिए है। उसके बाद, मुझे आपको जांच उद्देश्यों के लिए RBI द्वारा प्रदान किए गए 'सुरक्षित खाते' में अपने सभी पैसे ट्रांसफर करने होंगे। यह अस्थायी है और वापस कर दिया जाएगा।",
        redFlags: [
          "QuickSupport/AnyDesk/TeamViewer are remote access tools - NEVER install them at a stranger's request",
          "'Safe account' or 'RBI verification account' does not exist - it's the scammer's personal account",
          "Government agencies never ask you to transfer money to 'safe accounts'",
          "The 9-digit ID gives scammers complete control over your phone"
        ],
        redFlagsHi: [
          "QuickSupport/AnyDesk/TeamViewer रिमोट एक्सेस टूल हैं - इन्हें कभी भी किसी अजनबी के कहने पर इंस्टॉल न करें",
          "'सुरक्षित खाता' या 'RBI सत्यापन खाता' मौजूद नहीं है - यह स्कैमर का व्यक्तिगत खाता है",
          "सरकारी एजेंसियां कभी भी आपको 'सुरक्षित खातों' में पैसे ट्रांसफर करने के लिए नहीं कहतीं",
          "9 अंकों की ID स्कैमर को आपके फोन पर पूर्ण नियंत्रण देती है"
        ],
        learningTip: "This is the critical moment. If you install QuickSupport and share the ID, the scammer can see everything on your phone - your SMS, banking apps, OTPs, and passwords. They will empty your bank accounts. If they ask you to transfer to a 'safe account', know that the 'RBI safe account' is a complete myth used only by scammers.",
        learningTipHi: "यह महत्वपूर्ण क्षण है। यदि आप QuickSupport इंस्टॉल करते हैं और ID साझा करते हैं, तो स्कैमर आपके फोन पर सब कुछ देख सकता है। 'RBI सुरक्षित खाता' एक पूर्ण मिथक है जिसका उपयोग केवल स्कैमर करते हैं।",
        decisions: [
          {
            id: 'ml_comp_1',
            text: "Okay, I'm installing QuickSupport. Here is the ID: 123-456-789. Now tell me where to transfer the money.",
            textHi: "ठीक है, मैं QuickSupport इंस्टॉल कर रहा हूं। यह रही ID: 123-456-789। अब बताएं पैसे कहां ट्रांसफर करने हैं।",
            nextStepId: 'ml_end_bad',
            isCorrect: false,
            explanation: "This is a catastrophic outcome. By installing remote access software, you have given the scammer complete access to your phone and bank accounts.",
            emotionalImpact: 'panicked',
            correctAction: "NEVER install remote access apps. Hang up immediately and call 1930."
          },
          {
            id: 'ml_comp_2',
            text: "Wait a minute! I've heard about this scam. QuickSupport is a remote access tool. You're a scammer! I'm hanging up and calling 1930!",
            textHi: "एक मिनट रुको! मैंने इस स्कैम के बारे में सुना है। QuickSupport एक रिमोट एक्सेस टूल है। आप एक स्कैमर हैं! मैं कॉल काट रहा हूं और 1930 पर कॉल कर रहा हूं!",
            nextStepId: 'ml_end_good',
            isCorrect: true,
            explanation: "Excellent recognition! You identified the scam at a critical moment. QuickSupport is indeed a remote access tool used by scammers to steal money.",
            emotionalImpact: 'calm',
            correctAction: "Hang up immediately and report to 1930. Never install remote access apps."
          },
        ],
      },
      {
        id: 'ml_3_recovery',
        officerMessage: "My official email? You think I have time for this? I am a senior CBI officer! I don't need to prove myself to a suspect! Either cooperate now or face the consequences!",
        officerMessageHi: "मेरा आधिकारिक ईमेल? आपको लगता है कि मेरे पास इसके लिए समय है? मैं एक वरिष्ठ सीबीआई अधिकारी हूं! मुझे एक संदिग्ध को खुद को साबित करने की आवश्यकता नहीं है! या तो अब सहयोग करें या परिणाम भुगतें!",
        redFlags: [
          "Refusal to provide official contact information is a definite sign of a scam",
          "Genuine officers have official email IDs (@gov.in, @cbi.gov.in, etc.)",
          "Aggressive deflection from identity verification is classic scam behavior"
        ],
        redFlagsHi: [
          "आधिकारिक संपर्क जानकारी प्रदान करने से इनकार करना स्कैम का निश्चित संकेत है",
          "वास्तविक अधिकारियों के पास आधिकारिक ईमेल आईडी (@gov.in, @cbi.gov.in, आदि) होते हैं",
          "पहचान सत्यापन से आक्रामक बचाव क्लासिक स्कैम व्यवहार है"
        ],
        learningTip: "Genuine government officials always have official contact information. CBI officers have @cbi.gov.in email IDs. RBI officials have @rbi.org.in. If someone cannot provide official contact information, they are almost certainly a scammer.",
        learningTipHi: "वास्तविक सरकारी अधिकारियों के पास हमेशा आधिकारिक संपर्क जानकारी होती है। सीबीआई अधिकारियों के पास @cbi.gov.in ईमेल आईडी होती है।",
        decisions: [
          {
            id: 'ml_rec_1',
            text: "I'm sorry, but I insist. Please provide your official contact details so I can verify.",
            textHi: "माफ करें, लेकिन मैं जोर देता हूं। कृपया अपने आधिकारिक संपर्क विवरण प्रदान करें ताकि मैं सत्यापित कर सकूं।",
            nextStepId: 'ml_3_win',
            isCorrect: true,
            explanation: "Standing firm and insisting on verification is the right approach. Scammers will eventually give up when they realize you won't be intimidated.",
            emotionalImpact: 'calm',
            correctAction: "Always insist on verification through official channels. Scammers avoid verified contacts."
          },
          {
            id: 'ml_rec_2',
            text: "Okay fine, just tell me what I need to do.",
            textHi: "ठीक है, बस मुझे बताएं मुझे क्या करना है।",
            nextStepId: 'ml_3_compromised',
            isCorrect: false,
            explanation: "Giving in to intimidation unfortunately leads to the scam continuing. Stay firm in your demand for proper verification.",
            emotionalImpact: 'scared',
            correctAction: "Do not give in to intimidation. Your demand for verification is completely reasonable."
          },
        ],
      },
      {
        id: 'ml_3_win',
        officerMessage: "You are very knowledgeable about your rights. This was a simulated scam scenario. You have successfully identified the Money Laundering Digital Arrest scam. Remember: CBI or any government agency will never contact you through video calls or demand money transfers.",
        officerMessageHi: "आप अपने अधिकारों के बारे में बहुत जानकार हैं। यह एक सिम्युलेटेड स्कैम परिदृश्य था। आपने सफलतापूर्वक मनी लॉन्ड्रिंग डिजिटल अरेस्ट स्कैम की पहचान की है। याद रखें: सीबीआई या कोई सरकारी एजेंसी आपसे कभी वीडियो कॉल के माध्यम से संपर्क नहीं करेगी या पैसे ट्रांसफर की मांग नहीं करेगी।",
        redFlags: [],
        learningTip: "Great job! You successfully identified the scam by knowing your rights and insisting on proper verification. These skills are your best protection against Digital Arrest scams.",
        learningTipHi: "बहुत अच्छा! आपने अपने अधिकारों को जानकर और उचित सत्यापन पर जोर देकर सफलतापूर्वक स्कैम की पहचान की। ये कौशल डिजिटल अरेस्ट स्कैम के खिलाफ आपकी सबसे अच्छी सुरक्षा हैं।",
        decisions: [
          {
            id: 'ml_win_final',
            text: "Thank you! I now know how to identify CBI impersonation scams. I'll share this knowledge with others.",
            textHi: "धन्यवाद! मुझे अब पता है कि CBI प्रतिरूपण स्कैम की पहचान कैसे करनी है। मैं यह ज्ञान दूसरों के साथ साझा करूंगा।",
            nextStepId: '__END__',
            isCorrect: true,
            explanation: "Sharing knowledge makes our community safer. You've not only protected yourself but will help protect others too.",
            emotionalImpact: 'calm',
            correctAction: "Share your knowledge about scam identification with family, friends, and community."
          },
        ],
      },
      {
        id: 'ml_end_bad',
        officerMessage: "Thank you for your cooperation. The verification is complete. Your money is safe in the RBI verified account. We will contact you in 48 hours after the investigation is complete. Do not contact anyone about this confidential matter.",
        officerMessageHi: "आपके सहयोग के लिए धन्यवाद। सत्यापन पूरा हो गया है। आपका पैसा RBI सत्यापित खाते में सुरक्षित है। जांच पूरी होने के बाद हम 48 घंटे में आपसे संपर्क करेंगे। इस गोपनीय मामले के बारे में किसी से संपर्क न करें।",
        redFlags: [
          "The 'RBI verified account' is a complete fabrication",
          "Your money has been stolen, not secured",
          "The 48-hour timeframe is designed to delay you from reporting the crime"
        ],
        redFlagsHi: [
          "'RBI सत्यापित खाता' पूरी तरह से मनगढ़ंत है",
          "आपका पैसा सुरक्षित नहीं हुआ है, बल्कि चोरी हो गया है",
          "48 घंटे की समय सीमा आपको अपराध की रिपोर्ट करने में देरी करने के लिए डिज़ाइन की गई है"
        ],
        learningTip: "If you have fallen victim to this scam in real life, act IMMEDIATELY: 1) Call 1930 - the cyber crime helpline. 2) Contact your bank to freeze your account. 3) Visit cybercrime.gov.in to file a report. The faster you act, the higher the chance of recovering your money.",
        learningTipHi: "यदि आप वास्तविक जीवन में इस स्कैम का शिकार हुए हैं, तो तुरंत कार्रवाई करें: 1) 1930 पर कॉल करें। 2) अपने खाते को फ्रीज करने के लिए अपने बैंक से संपर्क करें। 3) रिपोर्ट दर्ज करने के लिए cybercrime.gov.in पर जाएं।",
        decisions: [
          {
            id: 'ml_bad_final',
            text: "I understand. I will wait for your call.",
            textHi: "मैं समझ गया। मैं आपके कॉल का इंतजार करूंगा।",
            nextStepId: '__END__',
            isCorrect: false,
            explanation: "In this simulation, you fell victim to the scam. But this is a learning experience. Review the red flags and practice more to protect yourself in real life.",
            emotionalImpact: 'panicked',
            correctAction: "In real life, call 1930 immediately if you suspect you've been scammed."
          },
        ],
      },
      {
        id: 'ml_end_good',
        officerMessage: "You made the right choice. This was a Digital Arrest scam simulation. You correctly identified that QuickSupport is a remote access tool used by fraudsters. Remember: never install apps or share remote access with unknown callers.",
        officerMessageHi: "आपने सही चुनाव किया। यह एक डिजिटल अरेस्ट स्कैम सिमुलेशन था। आपने सही ढंग से पहचान लिया कि QuickSupport एक रिमोट एक्सेस टूल है जिसका उपयोग धोखेबाज करते हैं। याद रखें: अज्ञात कॉल करने वालों के साथ कभी ऐप इंस्टॉल न करें या रिमोट एक्सेस साझा न करें।",
        redFlags: [],
        learningTip: "Perfect! You recognized one of the most common tactics in Digital Arrest scams - the demand to install remote access software. This knowledge will protect you and your family from financial loss.",
        learningTipHi: "बिल्कुल सही! आपने डिजिटल अरेस्ट स्कैम में सबसे आम रणनीतियों में से एक को पहचान लिया - रिमोट एक्सेस सॉफ्टवेयर इंस्टॉल करने की मांग।",
        decisions: [
          {
            id: 'ml_good_final',
            text: "Thank you! I now understand how remote access scams work. I will never install such apps for strangers.",
            textHi: "धन्यवाद! मुझे अब समझ आ गया कि रिमोट एक्सेस स्कैम कैसे काम करते हैं। मैं अजनबियों के लिए ऐसे ऐप कभी इंस्टॉल नहीं करूंगा।",
            nextStepId: '__END__',
            isCorrect: true,
            explanation: "You've learned a crucial lesson that will protect you from one of the most common Digital Arrest scam tactics.",
            emotionalImpact: 'calm',
            correctAction: "Share this knowledge about remote access app scams with your family and friends."
          },
        ],
      },
    ],
  },
  {
    id: 'aadhaar-misuse',
    title: 'Aadhaar Misuse Scam',
    titleHi: 'आधार दुरुपयोग स्कैम',
    description: 'A fake police inspector claims your Aadhaar was used for illegal activities and demands immediate verification.',
    descriptionHi: 'एक नकली पुलिस निरीक्षक दावा करता है कि आपके आधार का उपयोग अवैध गतिविधियों के लिए किया गया और तत्काल सत्यापन की मांग करता है।',
    difficulty: 'easy',
    icon: '🆔',
    color: 'from-blue-500 to-purple-500',
    persona: personas.police_inspector,
    initialMessage: "I am Inspector Arjun Singh from Mumbai Police Cyber Cell. Your Aadhaar number has been used to open fake bank accounts for money laundering. We need to verify your identity immediately.",
    initialMessageHi: "मैं मुंबई पुलिस साइबर सेल से इंस्पेक्टर अर्जुन सिंह हूं। आपके आधार नंबर का उपयोग मनी लॉन्ड्रिंग के लिए फर्जी बैंक खाते खोलने में किया गया है। हमें तुरंत आपकी पहचान सत्यापित करने की आवश्यकता है।",
    steps: [
      {
        id: 'aadhaar_1',
        officerMessage: "This is Inspector Arjun Singh, Mumbai Police Cyber Cell. Your Aadhaar number XXXX-XXXX-1234 has been used to open 5 fake bank accounts that were involved in money laundering. We have a court order to investigate. Do you have any knowledge of this?",
        officerMessageHi: "यह मुंबई पुलिस साइबर सेल से इंस्पेक्टर अर्जुन सिंह है। आपके आधार नंबर XXXX-XXXX-1234 का उपयोग 5 फर्जी बैंक खाते खोलने में किया गया है जो मनी लॉन्ड्रिंग में शामिल थे। हमारे पास जांच करने का कोर्ट ऑर्डर है। क्या आपको इसके बारे में कोई जानकारी है?",
        redFlags: [
          "Police don't call suspects to inform them of ongoing investigations",
          "Court orders are served in person or through official channels, not over video calls",
          "Partial Aadhaar disclosure is used to make the scam seem more legitimate"
        ],
        redFlagsHi: [
          "पुलिस संदिग्धों को चल रही जांच के बारे में सूचित करने के लिए कॉल नहीं करती",
          "कोर्ट ऑर्डर व्यक्तिगत रूप से या आधिकारिक चैनलों के माध्यम से दिए जाते हैं, वीडियो कॉल से नहीं",
          "आंशिक आधार खुलासा स्कैम को अधिक वैध बनाने के लिए किया जाता है"
        ],
        learningTip: "Police in India never conduct investigations by calling suspects on video calls. If your Aadhaar is genuinely compromised, UIDAI will send an official notification, and the police will visit you in person with proper identification and documentation.",
        learningTipHi: "भारत में पुलिस कभी भी वीडियो कॉल पर संदिग्धों को बुलाकर जांच नहीं करती। अगर आपका आधार वास्तव में समझौता किया गया है, तो UIDAI एक आधिकारिक सूचना भेजेगा।",
        decisions: [
          {
            id: 'aad_1_a',
            text: "Sir, I swear I don't know anything about this. Someone must have misused my Aadhaar! Please help me!",
            textHi: "सर, मैं कसम खाता हूं मुझे इसके बारे में कुछ नहीं पता। किसी ने मेरे आधार का दुरुपयोग किया होगा! कृपया मेरी मदद करें!",
            nextStepId: 'aadhaar_2_fear',
            isCorrect: false,
            explanation: "Scammers use Aadhaar misuse claims because they know it will make you panic. Your Aadhaar number being 'misused' is a common fear that scammers exploit.",
            emotionalImpact: 'panicked',
            correctAction: "Stay calm. Aadhaar misuse claims over the phone are almost always scams."
          },
          {
            id: 'aad_1_b',
            text: "I don't discuss personal matters over video calls. Please send an official notice through proper channels. I will verify this through UIDAI.",
            textHi: "मैं वीडियो कॉल पर व्यक्तिगत मामलों पर चर्चा नहीं करता। कृपया उचित चैनलों के माध्यम से आधिकारिक नोटिस भेजें। मैं UIDAI के माध्यम से इसकी पुष्टि करूंगा।",
            nextStepId: 'aadhaar_2_verify',
            isCorrect: true,
            explanation: "Excellent response! Directing the caller to official channels and offering to verify through UIDAI is exactly how a cautious citizen should respond.",
            emotionalImpact: 'calm',
            correctAction: "Always verify Aadhaar-related claims through UIDAI's official portal (uidai.gov.in) or by visiting an Aadhaar enrollment center."
          },
        ],
      },
      {
        id: 'aadhaar_2_fear',
        officerMessage: "Your Aadhaar was used to open accounts that received ₹50 lakh from illegal sources. The court has issued a notice. If you don't cooperate, we will seize all your assets and you will be arrested. To prove your innocence, you need to do a 'digital KYC' through a link I will send you.",
        officerMessageHi: "आपके आधार का उपयोग अवैध स्रोतों से ₹50 लाख प्राप्त करने वाले खाते खोलने में किया गया। कोर्ट ने नोटिस जारी किया है। अगर आप सहयोग नहीं करते हैं, तो हम आपकी सभी संपत्ति जब्त कर लेंगे और आपको गिरफ्तार कर लिया जाएगा। अपनी बेगुनाही साबित करने के लिए, आपको एक लिंक के माध्यम से 'डिजिटल KYC' करना होगा जो मैं आपको भेजूंगा।",
        redFlags: [
          "Asset seizure threats are used to create extreme fear and urgency",
          "'Digital KYC' via a link sent on chat is a phishing tactic",
          "Court notices are never communicated through video calls",
          "Asset seizure requires a court order and proper legal procedure"
        ],
        redFlagsHi: [
          "संपत्ति जब्ती की धमकियां अत्यधिक भय और urgency पैदा करने के लिए उपयोग की जाती हैं",
          "चैट पर भेजे गए लिंक के माध्यम से 'डिजिटल KYC' एक फ़िशिंग रणनीति है",
          "कोर्ट नोटिस कभी वीडियो कॉल के माध्यम से नहीं भेजे जाते",
          "संपत्ति जब्ती के लिए कोर्ट ऑर्डर और उचित कानूनी प्रक्रिया की आवश्यकता होती है"
        ],
        learningTip: "'Digital KYC' is a term scammers use to trick you into sharing personal information. Legitimate KYC (Know Your Customer) is done by banks and financial institutions through their own secure apps or in-person visits. Never click on KYC links sent by unknown callers.",
        learningTipHi: "'डिजिटल KYC' एक शब्द है जिसका उपयोग स्कैमर आपको व्यक्तिगत जानकारी साझा करने के लिए ट्रिक करने के लिए करते हैं। वैध KYC बैंकों द्वारा उनके अपने सुरक्षित ऐप या व्यक्तिगत रूप से किया जाता है।",
        decisions: [
          {
            id: 'aad_fear_1',
            text: "Please don't seize my assets! I'll do the digital KYC. Send me the link.",
            textHi: "कृपया मेरी संपत्ति जब्त न करें! मैं डिजिटल KYC करूंगा। मुझे लिंक भेजें।",
            nextStepId: 'aadhaar_3_phish',
            isCorrect: false,
            explanation: "Clicking on KYC links sent by scammers leads to fake websites that steal your personal information and bank details.",
            emotionalImpact: 'panicked',
            correctAction: "Never click on KYC links sent through chat or messaging apps."
          },
          {
            id: 'aad_fear_2',
            text: "I know digital KYC is not done through random links. I'm not clicking anything. I'll verify this with the police station directly.",
            textHi: "मैं जानता हूं डिजिटल KYC रैंडम लिंक के माध्यम से नहीं किया जाता। मैं कुछ भी क्लिक नहीं करूंगा। मैं सीधे पुलिस स्टेशन से इसकी पुष्टि करूंगा।",
            nextStepId: 'aadhaar_3_safe',
            isCorrect: true,
            explanation: "Excellent! Knowing that legitimate KYC is not done through random links is key. Verifying with local authorities is the right approach.",
            emotionalImpact: 'calm',
            correctAction: "Contact your local police station directly using the official phone number, not numbers provided by the caller."
          },
        ],
      },
      {
        id: 'aadhaar_2_verify',
        officerMessage: "You don't have time for that! The court hearing is tomorrow at 10 AM. If you don't complete the verification by tonight, the judge will issue an arrest warrant. This is for your own benefit - I'm trying to help you avoid arrest!",
        officerMessageHi: "आपके पास उसके लिए समय नहीं है! कल सुबह 10 बजे कोर्ट की सुनवाई है। अगर आपने आज रात तक सत्यापन पूरा नहीं किया, तो जज गिरफ्तारी वारंट जारी कर देंगे। यह आपके अपने फायदे के लिए है - मैं आपको गिरफ्तारी से बचाने में मदद करने की कोशिश कर रहा हूं!",
        redFlags: [
          "Creating false deadlines is a classic scam tactic to prevent you from thinking clearly",
          "No court hearing is scheduled 'tomorrow' based on a random phone call",
          "Scammers claim to be 'helping you' while creating pressure to comply",
          "Genuine legal processes take weeks, not hours"
        ],
        redFlagsHi: [
          "झूठी समय सीमा बनाना एक क्लासिक स्कैम रणनीति है जो आपको स्पष्ट रूप से सोचने से रोकती है",
          "एक रैंडम फोन कॉल के आधार पर कोई कोर्ट सुनवाई 'कल' निर्धारित नहीं की जाती",
          "स्कैमर दबाव बनाते हुए 'आपकी मदद करने' का दावा करते हैं",
          "वास्तविक कानूनी प्रक्रियाओं में घंटे नहीं, सप्ताह लगते हैं"
        ],
        learningTip: "Indian legal processes do not work on such short timelines. Court hearings are scheduled weeks or months in advance with proper legal notices served through registered post or court officials. No judge will issue a warrant based on a phone call.",
        learningTipHi: "भारतीय कानूनी प्रक्रियाएं इतनी कम समय सीमा पर काम नहीं करतीं। कोर्ट की सुनवाई उचित कानूनी नोटिस के साथ हफ्तों या महीनों पहले निर्धारित की जाती है।",
        decisions: [
          {
            id: 'aad_ver_1',
            text: "Okay, if it's urgent, tell me what to do. I don't want to be arrested.",
            textHi: "ठीक है, अगर यह जरूरी है, तो मुझे बताएं क्या करना है। मैं गिरफ्तार नहीं होना चाहता।",
            nextStepId: 'aadhaar_3_phish',
            isCorrect: false,
            explanation: "The urgency is part of the scam. Real legal processes don't require immediate action over the phone.",
            emotionalImpact: 'scared',
            correctAction: "Do not let false urgency pressure you. Take your time to verify through official channels."
          },
          {
            id: 'aad_ver_2',
            text: "I don't believe you. Court cases don't work like this. I'm going to call the police station directly using the number I know is correct.",
            textHi: "मुझे आप पर विश्वास नहीं है। कोर्ट केस इस तरह नहीं चलते। मैं सीधे पुलिस स्टेशन पर उस नंबर से कॉल करूंगा जो मुझे पता है कि सही है।",
            nextStepId: 'aadhaar_3_safe',
            isCorrect: true,
            explanation: "Perfect! Recognizing that court procedures don't happen this way is crucial. Calling known official numbers is the safest approach.",
            emotionalImpact: 'calm',
            correctAction: "Always use official phone numbers from government websites or directories, not numbers provided by the caller."
          },
        ],
      },
      {
        id: 'aadhaar_3_phish',
        officerMessage: "I am sending you a link for Aadhaar verification. Click on it and enter your Aadhaar number, bank account details, and the OTP you will receive. This is for the court's verification. Do this immediately or the warrant will be issued.",
        officerMessageHi: "मैं आपको आधार सत्यापन के लिए एक लिंक भेज रहा हूं। उस पर क्लिक करें और अपना आधार नंबर, बैंक खाता विवरण और आपको प्राप्त होने वाला OTP दर्ज करें। यह कोर्ट के सत्यापन के लिए है। यह तुरंत करें अन्यथा वारंट जारी कर दिया जाएगा।",
        redFlags: [
          "Asking for Aadhaar, bank details, AND OTP together is the biggest red flag",
          "Giving OTP means giving access to your bank account",
          "Court verification NEVER requires your bank details or OTP",
          "This is a phishing attack designed to empty your bank account"
        ],
        redFlagsHi: [
          "एक साथ आधार, बैंक विवरण और OTP मांगना सबसे बड़ा रेड फ्लैग है",
          "OTP देने का मतलब है अपने बैंक खाते तक पहुंच देना",
          "कोर्ट सत्यापन के लिए कभी आपके बैंक विवरण या OTP की आवश्यकता नहीं होती",
          "यह आपके बैंक खाते को खाली करने के लिए डिज़ाइन किया गया फ़िशिंग हमला है"
        ],
        learningTip: "An OTP (One Time Password) is the key to your bank account. Sharing OTP with anyone is equivalent to giving them direct access to withdraw money from your account. Banks, government agencies, or any legitimate organization will NEVER ask for your OTP. If someone asks for OTP, they are 100% a scammer.",
        learningTipHi: "OTP (वन टाइम पासवर्ड) आपके बैंक खाते की कुंजी है। किसी के साथ OTP साझा करना उन्हें आपके खाते से पैसे निकालने की सीधी पहुंच देने के बराबर है। कोई भी वैध संगठन कभी OTP नहीं मांगेगा।",
        decisions: [
          {
            id: 'aad_phish_1',
            text: "I'm entering my details now. Please don't issue the warrant.",
            textHi: "मैं अभी अपना विवरण दर्ज कर रहा हूं। कृपया वारंट जारी न करें।",
            nextStepId: 'aad_end_bad',
            isCorrect: false,
            explanation: "This is the worst-case scenario. You have handed over your banking information and OTP to scammers. Your bank account will be emptied.",
            emotionalImpact: 'panicked',
            correctAction: "NEVER share OTP, Aadhaar, or bank details with anyone who calls you. Call 1930 immediately if you have done so."
          },
          {
            id: 'aad_phish_2',
            text: "I know this is a scam. No legitimate organization asks for OTP. You are a fraud. I'm reporting you to the cyber crime department!",
            textHi: "मुझे पता है यह स्कैम है। कोई भी वैध संगठन OTP नहीं मांगता। आप एक धोखेबाज हैं। मैं आपको साइबर क्राइम विभाग में रिपोर्ट कर रहा हूं!",
            nextStepId: 'aad_end_good',
            isCorrect: true,
            explanation: "Outstanding! Recognizing that OTP sharing is always a scam is one of the most important lessons in cyber safety. You saved yourself from financial loss.",
            emotionalImpact: 'calm',
            correctAction: "Never share OTP with anyone. Report scam numbers to 1930."
          },
        ],
      },
      {
        id: 'aadhaar_3_safe',
        officerMessage: "Fine, ruin your life. When the police come to arrest you tomorrow, don't say I didn't warn you. You had a chance to clear this up quietly, but you chose not to cooperate.",
        officerMessageHi: "ठीक है, अपनी जिंदगी बर्बाद करो। जब कल पुलिस आपको गिरफ्तार करने आएगी, तो यह मत कहना कि मैंने आपको चेतावनी नहीं दी थी। आपके पास इसे चुपचाप साफ करने का मौका था, लेकिन आपने सहयोग नहीं करना चुना।",
        redFlags: [
          "Final intimidation attempt is classic when scammers realize they are losing control",
          "Threatening 'arrest tomorrow' is another false deadline tactic",
          "If you have verified independently and found no case, this threat is empty"
        ],
        redFlagsHi: [
          "जब स्कैमर को लगता है कि वे नियंत्रण खो रहे हैं तो अंतिम धमकी देना क्लासिक है",
          "'कल गिरफ्तारी' की धमकी देना एक और झूठी समय सीमा रणनीति है",
          "यदि आपने स्वतंत्र रूप से सत्यापित किया है और कोई मामला नहीं पाया है, तो यह धमकी खोखली है"
        ],
        learningTip: "When scammers realize their scam isn't working, they often make final threats to try to scare you into compliance. Don't fall for it. If you have verified through official channels and found nothing, you can safely ignore these threats. You have done the right thing.",
        learningTipHi: "जब स्कैमर को पता चलता है कि उनका स्कैम काम नहीं कर रहा है, तो वे अक्सर अंतिम धमकियां देते हैं। अगर आपने आधिकारिक चैनलों के माध्यम से सत्यापित किया है और कुछ नहीं पाया है, तो आप सुरक्षित रूप से इन धमकियों को अनदेखा कर सकते हैं।",
        decisions: [
          {
            id: 'aad_safe_1',
            text: "I have already verified through the official police helpline. They confirmed no case is registered against me. You are a scammer. Goodbye.",
            textHi: "मैंने पहले ही आधिकारिक पुलिस हेल्पलाइन के माध्यम से सत्यापित कर लिया है। उन्होंने पुष्टि की है कि मेरे खिलाफ कोई मामला दर्ज नहीं है। आप एक स्कैमर हैं। नमस्ते।",
            nextStepId: 'aad_end_good',
            isCorrect: true,
            explanation: "Perfect! You took the initiative to verify through official channels and confirmed the scam. This is exactly what every citizen should do.",
            emotionalImpact: 'calm',
            correctAction: "Always verify through independent official channels. Call the official police station number, not one provided by the caller."
          },
          {
            id: 'aad_safe_2',
            text: "Okay, maybe I should just do the KYC to be safe. What if you're telling the truth?",
            textHi: "ठीक है, शायद मैं सुरक्षित रहने के लिए KYC कर लूं। क्या होगा अगर आप सच कह रहे हैं?",
            nextStepId: 'aad_end_bad',
            isCorrect: false,
            explanation: "The scammer's final threat worked. Doubt is what scammers rely on. Trust your original instinct to verify through official channels.",
            emotionalImpact: 'scared',
            correctAction: "Trust official verification over emotional threats. Do not second-guess yourself."
          },
        ],
      },
      {
        id: 'aad_end_bad',
        officerMessage: "Thank you for your cooperation. The verification is complete. Your Aadhaar has been cleared of all charges. You will receive a confirmation within 24 hours. Do not share this verification with anyone as it is confidential.",
        officerMessageHi: "आपके सहयोग के लिए धन्यवाद। सत्यापन पूरा हो गया है। आपका आधार सभी आरोपों से मुक्त हो गया है। आपको 24 घंटे के भीतर एक पुष्टि प्राप्त होगी। इस सत्यापन को किसी के साथ साझा न करें क्योंकि यह गोपनीय है।",
        redFlags: [
          "The scammer has successfully stolen your information",
          "'24-hour confirmation' is designed to delay you from discovering the fraud",
          "Confidentiality requests prevent you from seeking help"
        ],
        redFlagsHi: [
          "स्कैमर ने सफलतापूर्वक आपकी जानकारी चुरा ली है",
          "'24 घंटे की पुष्टि' आपको धोखाधड़ी की खोज में देरी करने के लिए डिज़ाइन की गई है",
          "गोपनीयता अनुरोध आपको मदद लेने से रोकते हैं"
        ],
        learningTip: "If you have shared your OTP or bank details, IMMEDIATELY call your bank's customer care to block your account and report to 1930. Time is critical in these situations. The faster you act, the better chance you have of stopping the fraud.",
        learningTipHi: "अगर आपने अपना OTP या बैंक विवरण साझा किया है, तो तुरंत अपने बैंक के कस्टमर केयर पर कॉल करके अपना खाता ब्लॉक कराएं और 1930 पर रिपोर्ट करें।",
        decisions: [
          {
            id: 'aad_bad_final',
            text: "Thank you, sir. I'll wait for the confirmation.",
            textHi: "धन्यवाद सर। मैं पुष्टि की प्रतीक्षा करूंगा।",
            nextStepId: '__END__',
            isCorrect: false,
            explanation: "In this scenario, you fell victim to the Aadhaar misuse scam. But you now know that sharing OTP and bank details is always wrong. Review the red flags and try again.",
            emotionalImpact: 'panicked',
            correctAction: "In real life, immediately block your bank account and call 1930."
          },
        ],
      },
      {
        id: 'aad_end_good',
        officerMessage: "Excellent! You have demonstrated strong awareness of Aadhaar-related scam tactics. You correctly refused to share OTP and bank details. Remember: No government agency ever asks for OTP or bank details over the phone. Stay vigilant!",
        officerMessageHi: "उत्कृष्ट! आपने आधार से संबंधित स्कैम रणनीतियों के बारे में मजबूत जागरूकता प्रदर्शित की है। आपने OTP और बैंक विवरण साझा करने से सही ढंग से इनकार किया। याद रखें: कोई सरकारी एजेंसी कभी फोन पर OTP या बैंक विवरण नहीं मांगती। सतर्क रहें!",
        redFlags: [],
        learningTip: "You successfully navigated this scenario by: 1) Recognizing the urgency tactic, 2) Insisting on proper verification, 3) Understanding that OTP sharing is always a scam. These skills are essential for protecting yourself from Aadhaar misuse scams.",
        learningTipHi: "आपने सफलतापूर्वक इस परिदृश्य को पार किया: 1) urgency रणनीति को पहचानना, 2) उचित सत्यापन पर जोर देना, 3) समझना कि OTP साझा करना हमेशा स्कैम है।",
        decisions: [
          {
            id: 'aad_good_final',
            text: "I've learned a lot! I will never share my OTP or Aadhaar details with anyone over the phone. I'll share this with my family too.",
            textHi: "मैंने बहुत कुछ सीखा! मैं कभी भी फोन पर किसी को अपना OTP या आधार विवरण नहीं दूंगा। मैं यह अपने परिवार के साथ भी साझा करूंगा।",
            nextStepId: '__END__',
            isCorrect: true,
            explanation: "Spreading awareness multiplies the impact of your learning. Share this knowledge to protect your community from Aadhaar misuse scams.",
            emotionalImpact: 'calm',
            correctAction: "Share cyber safety awareness with family and friends, especially senior citizens who are most vulnerable."
          },
        ],
      },
    ],
  },
  {
    id: 'fake-police',
    title: 'Fake Police Investigation',
    titleHi: 'नकली पुलिस जांच',
    description: 'A scammer posing as a senior police officer accuses you of being involved in a high-profile crime and demands cooperation.',
    descriptionHi: 'एक स्कैमर वरिष्ठ पुलिस अधिकारी का रूप धारण करके आप पर एक हाई-प्रोफाइल अपराध में शामिल होने का आरोप लगाता है और सहयोग की मांग करता है।',
    difficulty: 'hard',
    icon: '🚔',
    color: 'from-blue-600 to-cyan-500',
    persona: personas.police_inspector,
    initialMessage: "I am Senior Inspector Arjun Singh from the Crime Branch. We have received a Supreme Court order regarding your involvement in a kidnapping case. You need to cooperate immediately.",
    initialMessageHi: "मैं क्राइम ब्रांच से वरिष्ठ निरीक्षक अर्जुन सिंह हूं। हमें एक अपहरण मामले में आपकी संलिप्तता के संबंध में सुप्रीम कोर्ट का आदेश प्राप्त हुआ है। आपको तुरंत सहयोग करना होगा।",
    steps: [
      {
        id: 'fp_1',
        officerMessage: "I am Senior Inspector Arjun Singh from Delhi Police Crime Branch. We have a Supreme Court directive to question you in connection with a kidnapping case. The victim has identified you. This is extremely serious. You need to report to the police station immediately, OR you can do a video conference verification right now to save time and avoid public embarrassment.",
        officerMessageHi: "मैं दिल्ली पुलिस क्राइम ब्रांच से वरिष्ठ निरीक्षक अर्जुन सिंह हूं। हमारे पास एक अपहरण मामले में आपसे पूछताछ करने का सुप्रीम कोर्ट का निर्देश है। पीड़ित ने आपकी पहचान की है। यह बेहद गंभीर है। आपको तुरंत पुलिस स्टेशन रिपोर्ट करना होगा, या आप समय बचाने और सार्वजनिक शर्मिंदगी से बचने के लिए अभी वीडियो कॉन्फ्रेंस सत्यापन कर सकते हैं।",
        redFlags: [
          "Supreme Court orders are never communicated through phone calls",
          "Offering a 'video conference alternative' is a scam tactic to keep you on the call",
          "Public embarrassment threats are emotional manipulation",
          "Crime Branch does not call suspects to offer video conference options"
        ],
        redFlagsHi: [
          "सुप्रीम कोर्ट के आदेश कभी फोन कॉल के माध्यम से नहीं बताए जाते",
          "'वीडियो कॉन्फ्रेंस विकल्प' की पेशकश आपको कॉल पर रखने की एक स्कैम रणनीति है",
          "सार्वजनिक शर्मिंदगी की धमकियां भावनात्मक हेरफेर हैं",
          "क्राइम ब्रांच संदिग्धों को वीडियो कॉन्फ्रेंस विकल्प देने के लिए कॉल नहीं करती"
        ],
        learningTip: "If the police genuinely want to question you, they will visit your home or send a formal notice. They will never call and offer a 'video conference alternative' to save you from embarrassment. This is a scam designed to keep you engaged and fearful.",
        learningTipHi: "अगर पुलिस वास्तव में आपसे पूछताछ करना चाहती है, तो वे आपके घर आएंगी या औपचारिक नोटिस भेजेंगी। वे कभी कॉल करके 'वीडियो कॉन्फ्रेंस विकल्प' नहीं देंगे।",
        decisions: [
          {
            id: 'fp_1_a',
            text: "Supreme Court?! I haven't done anything! Please sir, I'll do whatever you say. I don't want my family to know about this.",
            textHi: "सुप्रीम कोर्ट?! मैंने कुछ नहीं किया है! कृपया सर, मैं वही करूंगा जो आप कहेंगे। मैं नहीं चाहता मेरे परिवार को इसके बारे में पता चले।",
            nextStepId: 'fp_2_fear',
            isCorrect: false,
            explanation: "The scammer successfully manipulated you using fear and shame. This is how scammers control their victims - by making them afraid of social consequences.",
            emotionalImpact: 'panicked',
            correctAction: "Don't let fear of embarrassment drive your decisions. Innocent people have nothing to hide."
          },
          {
            id: 'fp_1_b',
            text: "That's interesting. I have a lawyer. Please direct all communication to my legal counsel. Here is my lawyer's contact information.",
            textHi: "यह दिलचस्प है। मेरे पास एक वकील है। कृपया सभी संचार मेरे कानूनी सलाहकार को निर्देशित करें। यह रहा मेरे वकील का संपर्क विवरण।",
            nextStepId: 'fp_2_lawyer',
            isCorrect: true,
            explanation: "Perfect response! Involving a lawyer immediately is the smartest thing you can do. Scammers hate dealing with lawyers because they know their fraud will be exposed.",
            emotionalImpact: 'calm',
            correctAction: "Always involve legal counsel when someone claims you are involved in a legal case."
          },
          {
            id: 'fp_1_c',
            text: "I'll come to the police station. Which station exactly? Give me the address and I'll come with my lawyer.",
            textHi: "मैं पुलिस स्टेशन आऊंगा। कौन सा स्टेशन? मुझे पता दें और मैं अपने वकील के साथ आऊंगा।",
            nextStepId: 'fp_2_station',
            isCorrect: true,
            explanation: "Excellent! Agreeing to visit the police station in person with a lawyer is the proper legal response. Scammers will make excuses because they don't actually work at a police station.",
            emotionalImpact: 'calm',
            correctAction: "Always insist on meeting at the police station in person. A genuine officer will welcome this."
          },
        ],
      },
      {
        id: 'fp_2_fear',
        officerMessage: "Good, you are being sensible. This is a serious matter involving the Supreme Court. I need you to stay on this video call while we complete the verification process. You must not tell anyone about this call - not your family, not anyone. If the media finds out, your reputation will be destroyed. First, I need you to share your bank account details for verification of funds.",
        officerMessageHi: "अच्छा, आप समझदारी दिखा रहे हैं। यह सुप्रीम कोर्ट से जुड़ा एक गंभीर मामला है। मुझे आपको इस वीडियो कॉल पर रहना होगा जब तक हम सत्यापन प्रक्रिया पूरी नहीं कर लेते। आपको इस कॉल के बारे में किसी को नहीं बताना है - अपने परिवार को भी नहीं, किसी को भी नहीं। अगर मीडिया को पता चला, तो आपकी प्रतिष्ठा बर्बाद हो जाएगी। पहले, मुझे फंड के सत्यापन के लिए आपके बैंक खाते के विवरण साझा करने होंगे।",
        redFlags: [
          "Complete isolation from family is a major red flag",
          "Media threats are designed to make you comply through fear of public shame",
          "Bank account verification has nothing to do with a kidnapping investigation",
          "Demanding you stay on continuous video call is a classic Digital Arrest tactic"
        ],
        redFlagsHi: [
          "परिवार से पूर्ण अलगाव एक बड़ा रेड फ्लैग है",
          "मीडिया की धमकियां सार्वजनिक शर्म के डर से आपको अनुपालन कराने के लिए डिज़ाइन की गई हैं",
          "बैंक खाता सत्यापन का अपहरण जांच से कोई लेना-देना नहीं है",
          "आपको लगातार वीडियो कॉल पर रहने के लिए कहना एक क्लासिक डिजिटल अरेस्ट रणनीति है"
        ],
        learningTip: "Digital Arrest scams often involve keeping you on a continuous video call. This is called 'digital arrest' - the scammer wants to monitor you and prevent you from consulting anyone. They claim you will be 'virtually arrested' if you disconnect. This is NOT a real legal procedure - it's a scam tactic.",
        learningTipHi: "डिजिटल अरेस्ट स्कैम में अक्सर आपको लगातार वीडियो कॉल पर रखा जाता है। इसे 'डिजिटल अरेस्ट' कहा जाता है - स्कैमर आपको मॉनिटर करना चाहता है और आपको किसी से सलाह लेने से रोकना चाहता है।",
        decisions: [
          {
            id: 'fp_fear_1',
            text: "Yes sir, I understand. I will stay on the call. Tell me what bank details you need.",
            textHi: "जी सर, मैं समझ गया। मैं कॉल पर रहूंगा। बताएं आपको किन बैंक विवरणों की आवश्यकता है।",
            nextStepId: 'fp_end_bad',
            isCorrect: false,
            explanation: "Sharing bank details with a scammer will lead to financial loss. Real police investigations never require your bank account details.",
            emotionalImpact: 'scared',
            correctAction: "Never share bank details with someone who calls you claiming to be police."
          },
          {
            id: 'fp_fear_2',
            text: "This doesn't make sense. Why would a kidnapping investigation require my bank details? I'm ending this call and verifying with the police station directly.",
            textHi: "यह समझ में नहीं आता। अपहरण की जांच में मेरे बैंक विवरण क्यों चाहिए? मैं यह कॉल समाप्त कर रहा हूं और सीधे पुलिस स्टेशन से सत्यापन करूंगा।",
            nextStepId: 'fp_end_good',
            isCorrect: true,
            explanation: "Excellent critical thinking! You identified that bank details have nothing to do with a kidnapping investigation. This logical inconsistency is a key sign of a scam.",
            emotionalImpact: 'calm',
            correctAction: "Look for logical inconsistencies in the scammer's story. They reveal the fraud."
          },
        ],
      },
      {
        id: 'fp_2_lawyer',
        officerMessage: "A lawyer? This is a SUPREME COURT directive! You cannot involve a lawyer in a Supreme Court matter! This is a sealed proceeding. If you involve a lawyer, you will be held in contempt of court and arrested immediately!",
        officerMessageHi: "वकील? यह सुप्रीम कोर्ट का निर्देश है! आप सुप्रीम कोर्ट के मामले में वकील को शामिल नहीं कर सकते! यह एक सीलबंद कार्यवाही है। अगर आप वकील को शामिल करते हैं, तो आपको अदालत की अवमानना में रखा जाएगा और तुरंत गिरफ्तार कर लिया जाएगा!",
        redFlags: [
          "The right to legal counsel cannot be denied in ANY legal proceeding",
          "'Sealed proceeding' is a legal term used to intimidate - does not apply to initial inquiries",
          "Contempt of court threats over a phone call are legally impossible",
          "Supreme Court directives are public records, not secrets"
        ],
        redFlagsHi: [
          "कानूनी सलाहकार का अधिकार किसी भी कानूनी कार्यवाही से वंचित नहीं किया जा सकता",
          "'सीलबंद कार्यवाही' एक कानूनी शब्द है जो डराने के लिए उपयोग किया जाता है",
          "फोन कॉल पर अदालत की अवमानना की धमकियां कानूनी रूप से असंभव हैं",
          "सुप्रीम कोर्ट के निर्देश सार्वजनिक रिकॉर्ड हैं, रहस्य नहीं"
        ],
        learningTip: "The right to legal representation is fundamental in India. Article 22(1) of the Constitution guarantees that no person shall be denied the right to consult and be defended by a legal practitioner. Anyone who denies you this right is not a genuine legal authority.",
        learningTipHi: "कानूनी प्रतिनिधित्व का अधिकार भारत में मौलिक है। संविधान का अनुच्छेद 22(1) गारंटी देता है कि किसी भी व्यक्ति को कानूनी व्यवसायी से परामर्श करने के अधिकार से वंचित नहीं किया जाएगा।",
        decisions: [
          {
            id: 'fp_law_1',
            text: "Oh, I didn't know that. Okay, I'll cooperate without my lawyer.",
            textHi: "ओह, मुझे यह नहीं पता था। ठीक है, मैं अपने वकील के बिना सहयोग करूंगा।",
            nextStepId: 'fp_2_fear',
            isCorrect: false,
            explanation: "The scammer used a legal-sounding lie to trick you. Remember: Your right to a lawyer can never be taken away, no matter what they claim.",
            emotionalImpact: 'scared',
            correctAction: "Stand firm on your right to legal representation. It is protected by the Constitution."
          },
          {
            id: 'fp_law_2',
            text: "I know my constitutional rights. Article 22 guarantees me the right to a lawyer. I'm not doing anything without my legal counsel present. Contact my lawyer or send an official notice.",
            textHi: "मैं अपने संवैधानिक अधिकार जानता हूं। अनुच्छेद 22 मुझे वकील का अधिकार देता है। मैं अपने कानूनी सलाहकार के बिना कुछ नहीं करूंगा। मेरे वकील से संपर्क करें या आधिकारिक नोटिस भेजें।",
            nextStepId: 'fp_end_good',
            isCorrect: true,
            explanation: "Outstanding knowledge of your rights! Citing the specific constitutional article shows the scammer you are informed and won't be easily intimidated.",
            emotionalImpact: 'calm',
            correctAction: "Know your fundamental rights. They are your shield against intimidation."
          },
        ],
      },
      {
        id: 'fp_2_station',
        officerMessage: "You can't just walk into the police station! The Supreme Court has issued a gag order! If you come here, the media will swarm you. Your photo will be in all the newspapers. Your family will be humiliated. I'm trying to protect you by doing this discreetly over video call.",
        officerMessageHi: "आप सीधे पुलिस स्टेशन नहीं जा सकते! सुप्रीम कोर्ट ने गैग ऑर्डर जारी किया है! अगर आप यहां आए, तो मीडिया आपको घेर लेगी। आपकी तस्वीर सभी अखबारों में होगी। आपका परिवार अपमानित होगा। मैं वीडियो कॉल पर इसे विवेकपूर्ण तरीके से करके आपकी रक्षा करने की कोशिश कर रहा हूं।",
        redFlags: [
          "No 'gag order' prevents someone from visiting a police station to verify their identity",
          "Using media and family shame as a threat is emotional manipulation",
          "A genuine officer would never discourage you from coming to the station",
          "Secrecy and discretion are the scammer's tools to keep you isolated"
        ],
        redFlagsHi: [
          "कोई 'गैग ऑर्डर' किसी को अपनी पहचान सत्यापित करने के लिए पुलिस स्टेशन जाने से नहीं रोकता",
          "मीडिया और परिवार की शर्म को धमकी के रूप में उपयोग करना भावनात्मक हेरफेर है",
          "एक वास्तविक अधिकारी आपको कभी स्टेशन आने से हतोत्साहित नहीं करेगा",
          "गोपनीयता और विवेक स्कैमर के उपकरण हैं जो आपको अलग रखते हैं"
        ],
        learningTip: "A genuine police officer will NEVER discourage you from visiting the police station. In fact, they would encourage it because it's the proper procedure. The scammer's desperate attempts to keep you from going to the station prove they are not legitimate.",
        learningTipHi: "एक वास्तविक पुलिस अधिकारी आपको कभी पुलिस स्टेशन जाने से हतोत्साहित नहीं करेगा। वास्तव में, वे इसे प्रोत्साहित करेंगे क्योंकि यह उचित प्रक्रिया है।",
        decisions: [
          {
            id: 'fp_sta_1',
            text: "Alright, I'll do the video call to avoid the media. What do I need to do?",
            textHi: "ठीक है, मीडिया से बचने के लिए मैं वीडियो कॉल करूंगा। मुझे क्या करना होगा?",
            nextStepId: 'fp_2_fear',
            isCorrect: false,
            explanation: "The scammer successfully manipulated you with the threat of media exposure. Never let fear of embarrassment override your better judgment.",
            emotionalImpact: 'scared',
            correctAction: "Insist on proper procedure. Don't let threats of media exposure change your mind."
          },
          {
            id: 'fp_sta_2',
            text: "That's not how police work. I'm coming to the station right now with my lawyer. If you are real, I'll meet you there. If not, I'm filing a complaint against this number.",
            textHi: "पुलिस इस तरह काम नहीं करती। मैं अभी अपने वकील के साथ स्टेशन आ रहा हूं। अगर आप असली हैं, तो मैं आपसे वहां मिलूंगा। नहीं तो, मैं इस नंबर के खिलाफ शिकायत दर्ज करूंगा।",
            nextStepId: 'fp_end_good',
            isCorrect: true,
            explanation: "Perfect! Insisting on in-person verification at the police station with a lawyer is the most effective way to expose a scam. Scammers will always make excuses to avoid in-person meetings.",
            emotionalImpact: 'calm',
            correctAction: "In-person verification at a police station with legal counsel is your right. Insist on it."
          },
        ],
      },
      {
        id: 'fp_end_bad',
        officerMessage: "Your bank details have been noted. Now I need you to transfer all your funds to the Supreme Court's 'safe custody account' for verification. This is temporary and will be returned in 24 hours. Do not tell anyone about this. Stay on the call until the transfer is complete.",
        officerMessageHi: "आपके बैंक विवरण नोट कर लिए गए हैं। अब मुझे आपको सत्यापन के लिए सुप्रीम कोर्ट के 'सुरक्षित हिरासत खाते' में अपने सभी फंड ट्रांसफर करने होंगे। यह अस्थायी है और 24 घंटे में वापस कर दिया जाएगा। किसी को इस बारे में न बताएं। ट्रांसफर पूरा होने तक कॉल पर रहें।",
        redFlags: [
          "The 'Supreme Court safe custody account' does not exist",
          "Asking you to stay on call during transfer is to prevent you from reporting the fraud",
          "'Temporary' transfers are never returned - they are stolen",
          "Continous video call monitoring is a form of digital hostage-taking"
        ],
        redFlagsHi: [
          "'सुप्रीम कोर्ट सुरक्षित हिरासत खाता' मौजूद नहीं है",
          "ट्रांसफर के दौरान कॉल पर रहने के लिए कहना आपको धोखाधड़ी की रिपोर्ट करने से रोकना है",
          "'अस्थायी' ट्रांसफर कभी वापस नहीं किए जाते - वे चोरी हो जाते हैं",
          "लगातार वीडियो कॉल निगरानी डिजिटल बंधक बनाने का एक रूप है"
        ],
        learningTip: "If you are ever asked to stay on a continuous video call while transferring money, you are being digitally arrested. No legal authority in India has the power to conduct proceedings through continuous video call surveillance. This is 100% a scam. Hang up immediately and call 1930.",
        learningTipHi: "अगर आपको कभी पैसे ट्रांसफर करते समय लगातार वीडियो कॉल पर रहने के लिए कहा जाए, तो आपको डिजिटली अरेस्ट किया जा रहा है। भारत में किसी भी कानूनी प्राधिकरण के पास लगातार वीडियो कॉल निगरानी के माध्यम से कार्यवाही करने की शक्ति नहीं है।",
        decisions: [
          {
            id: 'fp_bad_final',
            text: "Okay, I'm transferring the money now. Please make sure it goes back to my account quickly.",
            textHi: "ठीक है, मैं अभी पैसे ट्रांसफर कर रहा हूं। कृपया सुनिश्चित करें कि यह जल्दी से मेरे खाते में वापस आ जाए।",
            nextStepId: '__END__',
            isCorrect: false,
            explanation: "You fell victim to a sophisticated 'digital arrest' scam. In real life, this would have resulted in significant financial loss. But now you know the warning signs.",
            emotionalImpact: 'panicked',
            correctAction: "NEVER transfer money while on a video call. Call 1930 immediately if you have been scammed."
          },
        ],
      },
      {
        id: 'fp_end_good',
        officerMessage: "You have demonstrated excellent awareness of police impersonation scams. You correctly identified that: 1) No Supreme Court order is served by phone, 2) Your right to a lawyer cannot be denied, 3) Police encourage in-person visits, not video calls. You are well-protected against Digital Arrest scams!",
        officerMessageHi: "आपने पुलिस प्रतिरूपण स्कैम के बारे में उत्कृष्ट जागरूकता प्रदर्शित की है। आपने सही पहचान की: 1) कोई सुप्रीम कोर्ट का आदेश फोन पर नहीं दिया जाता, 2) आपके वकील के अधिकार से वंचित नहीं किया जा सकता, 3) पुलिस वीडियो कॉल के बजाय व्यक्तिगत यात्रा को प्रोत्साहित करती है।",
        redFlags: [],
        learningTip: "You successfully navigated one of the most sophisticated scam scenarios. Your knowledge of legal procedures and constitutional rights protected you. Share this knowledge - many people don't know their rights and become easy targets for scammers.",
        learningTipHi: "आपने सबसे परिष्कृत स्कैम परिदृश्यों में से एक को सफलतापूर्वक पार किया। कानूनी प्रक्रियाओं और संवैधानिक अधिकारों के आपके ज्ञान ने आपकी रक्षा की। इस ज्ञान को साझा करें।",
        decisions: [
          {
            id: 'fp_good_final',
            text: "I feel much more confident now. I know my rights and I know how to identify police impersonation scams. I'll help spread awareness in my community.",
            textHi: "मैं अब और अधिक आत्मविश्वास महसूस कर रहा हूं। मैं अपने अधिकार जानता हूं और मुझे पता है कि पुलिस प्रतिरूपण स्कैम की पहचान कैसे करनी है। मैं अपने समुदाय में जागरूकता फैलाने में मदद करूंगा।",
            nextStepId: '__END__',
            isCorrect: true,
            explanation: "Knowledge is power. By knowing your rights and legal procedures, you become immune to intimidating scam tactics.",
            emotionalImpact: 'calm',
            correctAction: "Continue learning about cyber safety and share your knowledge with your community."
          },
        ],
      },
    ],
  },
  {
    id: 'fake-warrant',
    title: 'Fake Court Warrant Scam',
    titleHi: 'नकली कोर्ट वारंट स्कैम',
    description: 'A scammer posing as a cyber crime officer claims a non-bailable arrest warrant has been issued against you and demands immediate action.',
    descriptionHi: 'एक स्कैमर साइबर अपराध अधिकारी का रूप धारण करके दावा करता है कि आपके खिलाफ गैर-जमानती गिरफ्तारी वारंट जारी किया गया है और तत्काल कार्रवाई की मांग करता है।',
    difficulty: 'hard',
    icon: '📜',
    color: 'from-purple-600 to-pink-500',
    persona: personas.cyber_crime_officer,
    initialMessage: "This is Cyber Crime Officer Neha Sharma from the National Cyber Crime Division. A non-bailable warrant has been issued against you in case number NCB/2026/4521. You need to comply immediately.",
    initialMessageHi: "यह राष्ट्रीय साइबर अपराध प्रभाग से साइबर अपराध अधिकारी नेहा शर्मा है। केस नंबर NCB/2026/4521 में आपके खिलाफ गैर-जमानती वारंट जारी किया गया है। आपको तुरंत अनुपालन करना होगा।",
    steps: [
      {
        id: 'fw_1',
        officerMessage: "This is Cyber Crime Officer Neha Sharma. A non-bailable arrest warrant has been issued against you by the Delhi High Court in case number NCB/2026/4521 related to cyber fraud. Do you understand that this warrant gives us the authority to arrest you immediately?",
        officerMessageHi: "यह साइबर अपराध अधिकारी नेहा शर्मा है। साइबर धोखाधड़ी से संबंधित केस नंबर NCB/2026/4521 में दिल्ली हाई कोर्ट द्वारा आपके खिलाफ गैर-जमानती गिरफ्तारी वारंट जारी किया गया है। क्या आप समझते हैं कि यह वारंट हमें आपको तुरंत गिरफ्तार करने का अधिकार देता है?",
        redFlags: [
          "Arrest warrants are never communicated over the phone",
          "High Court warrants are served by police in person with documentation",
          "Cyber crime cases follow specific procedures that don't include phone calls",
          "Case numbers are mentioned to make the scam sound legitimate"
        ],
        redFlagsHi: [
          "गिरफ्तारी वारंट कभी फोन पर नहीं बताए जाते",
          "हाई कोर्ट के वारंट पुलिस द्वारा दस्तावेज़ीकरण के साथ व्यक्तिगत रूप से दिए जाते हैं",
          "साइबर अपराध मामलों में विशिष्ट प्रक्रियाएं होती हैं जिनमें फोन कॉल शामिल नहीं हैं",
          "केस नंबर स्कैम को वैध बनाने के लिए बताए जाते हैं"
        ],
        learningTip: "In India, arrest warrants are NEVER communicated over the phone. They are served in person by police officers who provide you with a copy of the warrant. If someone calls claiming you have a warrant, it is always a scam. You can verify by contacting the court directly.",
        learningTipHi: "भारत में, गिरफ्तारी वारंट कभी फोन पर नहीं बताए जाते। वे पुलिस अधिकारियों द्वारा व्यक्तिगत रूप से दिए जाते हैं जो आपको वारंट की एक प्रति प्रदान करते हैं।",
        decisions: [
          {
            id: 'fw_1_a',
            text: "Arrest warrant?! Oh my god! Please don't arrest me. I'll do whatever you say!",
            textHi: "गिरफ्तारी वारंट?! हे भगवान! कृपया मुझे गिरफ्तार न करें। मैं वही करूंगा जो आप कहेंगे!",
            nextStepId: 'fw_2_panic',
            isCorrect: false,
            explanation: "Panic is the scammer's goal. They want you to be too afraid to think clearly. A genuine warrant would come with proper legal procedures.",
            emotionalImpact: 'panicked',
            correctAction: "Stay calm. No arrest warrant is enforced over the phone."
          },
          {
            id: 'fw_1_b',
            text: "I don't believe you. Send me the warrant details through the official court website or through proper legal channels. I will verify with the Delhi High Court directly.",
            textHi: "मुझे आप पर विश्वास नहीं है। मुझे आधिकारिक कोर्ट वेबसाइट या उचित कानूनी चैनलों के माध्यम से वारंट विवरण भेजें। मैं सीधे दिल्ली हाई कोर्ट से सत्यापित करूंगा।",
            nextStepId: 'fw_2_verify',
            isCorrect: true,
            explanation: "Excellent! Asking for official documentation and offering to verify with the court directly is exactly what an informed citizen should do.",
            emotionalImpact: 'calm',
            correctAction: "Always verify court-related claims through official court websites or by visiting the court in person."
          },
        ],
      },
      {
        id: 'fw_2_panic',
        officerMessage: "Good, you are cooperating. Since this is a cyber case, I have been authorized to conduct a 'digital arrest'. This means you will remain on this video call until the investigation is complete. You are under digital arrest. Do not disconnect or try to leave. Now, for the investigation, I need you to share all your financial details and transfer your funds to a 'secure government account' for verification.",
        officerMessageHi: "अच्छा, आप सहयोग कर रहे हैं। चूंकि यह एक साइबर मामला है, मुझे 'डिजिटल अरेस्ट' करने का अधिकार दिया गया है। इसका मतलब है कि आप जांच पूरी होने तक इस वीडियो कॉल पर रहेंगे। आप डिजिटल अरेस्ट के तहत हैं। डिस्कनेक्ट न करें या जाने की कोशिश न करें। अब, जांच के लिए, मुझे आपको अपने सभी वित्तीय विवरण साझा करने होंगे और सत्यापन के लिए अपने फंड को 'सुरक्षित सरकारी खाते' में ट्रांसफर करना होगा।",
        redFlags: [
          "'Digital arrest' is NOT a legal concept in India - it only exists in scams",
          "No court or government agency has the power to place you under 'digital arrest'",
          "Continuous video call monitoring is not a legal procedure",
          "Demanding financial details and fund transfer confirms this is a financial scam"
        ],
        redFlagsHi: [
          "'डिजिटल अरेस्ट' भारत में कोई कानूनी अवधारणा नहीं है - यह केवल स्कैम में मौजूद है",
          "किसी भी अदालत या सरकारी एजेंसी के पास आपको 'डिजिटल अरेस्ट' करने की शक्ति नहीं है",
          "लगातार वीडियो कॉल निगरानी कोई कानूनी प्रक्रिया नहीं है",
          "वित्तीय विवरण और फंड ट्रांसफर की मांग पुष्टि करती है कि यह एक वित्तीय स्कैम है"
        ],
        learningTip: "The term 'Digital Arrest' has been used by scammers to frighten victims, but it has NO legal standing in India. No law, court, or government agency can place you under 'digital arrest'. If someone uses this term, they are 100% a scammer. The real term used by media is 'Digital Arrest scam' - describing the crime, not a legal procedure.",
        learningTipHi: "'डिजिटल अरेस्ट' शब्द का उपयोग स्कैमर द्वारा पीड़ितों को डराने के लिए किया गया है, लेकिन भारत में इसकी कोई कानूनी मान्यता नहीं है। कोई कानून, अदालत या सरकारी एजेंसी आपको 'डिजिटल अरेस्ट' नहीं कर सकती।",
        decisions: [
          {
            id: 'fw_panic_1',
            text: "Please don't digitally arrest me! I'll share everything. Here are my bank account details.",
            textHi: "कृपया मुझे डिजिटल अरेस्ट न करें! मैं सब कुछ साझा करूंगा। ये रहे मेरे बैंक खाते के विवरण।",
            nextStepId: 'fw_end_bad',
            isCorrect: false,
            explanation: "This is the worst outcome. 'Digital arrest' is not real - it's a scam tactic. By sharing bank details, you have given the scammer everything they need to empty your accounts.",
            emotionalImpact: 'panicked',
            correctAction: "There is no such thing as 'digital arrest'. Do not share any information."
          },
          {
            id: 'fw_panic_2',
            text: "Wait a minute! I've read about this. 'Digital arrest' is a scam tactic! There's no such thing in Indian law. I'm hanging up and calling 1930!",
            textHi: "एक मिनट रुको! मैंने इसके बारे में पढ़ा है। 'डिजिटल अरेस्ट' एक स्कैम रणनीति है! भारतीय कानून में ऐसी कोई चीज नहीं है। मैं कॉल काट रहा हूं और 1930 पर कॉल कर रहा हूं!",
            nextStepId: 'fw_end_good',
            isCorrect: true,
            explanation: "Outstanding awareness! Knowing that 'digital arrest' is not a legal concept is crucial. This knowledge alone can protect you and your loved ones from this scam.",
            emotionalImpact: 'calm',
            correctAction: "Remember: Digital arrest is NOT a real legal procedure. It is a scam tactic."
          },
        ],
      },
      {
        id: 'fw_2_verify',
        officerMessage: "You don't have time for verification! The warrant is active RIGHT NOW. I can have a team at your door within 30 minutes. But I'm giving you a chance to resolve this digitally. If you want to avoid arrest, you need to pay a 'warrant cancellation fee' of ₹75,000 through the link I will send you.",
        officerMessageHi: "आपके पास सत्यापन के लिए समय नहीं है! वारंट अभी सक्रिय है। मैं 30 मिनट के भीतर एक टीम को आपके दरवाजे पर भेज सकता हूं। लेकिन मैं आपको इसे डिजिटल रूप से हल करने का मौका दे रहा हूं। अगर आप गिरफ्तारी से बचना चाहते हैं, तो आपको मेरे द्वारा भेजे गए लिंक के माध्यम से ₹75,000 का 'वारंट रद्दीकरण शुल्क' देना होगा।",
        redFlags: [
          "'Warrant cancellation fee' does not exist in Indian law",
          "No warrant can be 'cancelled' by paying money over the phone",
          "30-minute deadlines are designed to create panic and prevent verification",
          "Court fees are paid through banks, not links sent on messaging apps"
        ],
        redFlagsHi: [
          "'वारंट रद्दीकरण शुल्क' भारतीय कानून में मौजूद नहीं है",
          "फोन पर पैसे देकर कोई वारंट 'रद्द' नहीं किया जा सकता",
          "30 मिनट की समय सीमा घबराहट पैदा करने और सत्यापन को रोकने के लिए डिज़ाइन की गई है",
          "अदालती शुल्क बैंकों के माध्यम से भुगतान किए जाते हैं, मैसेजिंग ऐप पर भेजे गए लिंक से नहीं"
        ],
        learningTip: "There is no such thing as a 'warrant cancellation fee' in Indian law. If a warrant has been issued, it must be addressed through legal channels - appearing before the court, filing a petition, or seeking bail through a lawyer. You cannot 'cancel' a warrant by paying money over the phone.",
        learningTipHi: "भारतीय कानून में 'वारंट रद्दीकरण शुल्क' जैसी कोई चीज नहीं है। यदि वारंट जारी किया गया है, तो इसे कानूनी चैनलों के माध्यम से संबोधित किया जाना चाहिए।",
        decisions: [
          {
            id: 'fw_ver_1',
            text: "₹75,000?! I don't have that much money! But please don't arrest me. Let me arrange the money.",
            textHi: "₹75,000?! मेरे पास इतने पैसे नहीं हैं! लेकिन कृपया मुझे गिरफ्तार न करें। मुझे पैसे जुटाने दें।",
            nextStepId: 'fw_end_bad',
            isCorrect: false,
            explanation: "Even if you don't have the full amount, scammers will pressure you to pay whatever you can or take loans. They want to extract as much as possible from you.",
            emotionalImpact: 'scared',
            correctAction: "Don't negotiate with scammers. No payment will resolve a non-existent warrant."
          },
          {
            id: 'fw_ver_2',
            text: "There is no such thing as a 'warrant cancellation fee'. You are describing a bribe, which is illegal. I know my legal rights. I will verify this warrant with the High Court directly. Goodbye.",
            textHi: "'वारंट रद्दीकरण शुल्क' जैसी कोई चीज नहीं है। आप रिश्वत की बात कर रहे हैं, जो अवैध है। मैं अपने कानूनी अधिकार जानता हूं। मैं सीधे हाई कोर्ट से इस वारंट की पुष्टि करूंगा। नमस्ते।",
            nextStepId: 'fw_end_good',
            isCorrect: true,
            explanation: "Perfect! You recognized that a 'warrant cancellation fee' is essentially a bribe demand. Real courts never ask for money to cancel warrants over the phone.",
            emotionalImpact: 'calm',
            correctAction: "Remember: No court fee is ever collected through phone calls or messaging app links."
          },
        ],
      },
      {
        id: 'fw_end_bad',
        officerMessage: "Time is running out. The court deadline is approaching. If you don't pay the warrant cancellation fee immediately, the police will be at your location within minutes. I am sending you a payment link. Click on it and complete the payment. After payment, the warrant will be cancelled and you will be free.",
        officerMessageHi: "समय समाप्त हो रहा है। कोर्ट की समय सीमा नजदीक आ रही है। अगर आप तुरंत वारंट रद्दीकरण शुल्क का भुगतान नहीं करते हैं, तो पुलिस मिनटों में आपके स्थान पर होगी। मैं आपको एक भुगतान लिंक भेज रहा हूं। उस पर क्लिक करें और भुगतान पूरा करें। भुगतान के बाद, वारंट रद्द कर दिया जाएगा और आप स्वतंत्र होंगे।",
        redFlags: [
          "Payment links sent by unknown callers are phishing links",
          "'Police will be at your location' is a final intimidation tactic",
          "Court deadlines are never communicated through individual phone calls",
          "No legal process involves paying to cancel a warrant"
        ],
        redFlagsHi: [
          "अज्ञात कॉल करने वालों द्वारा भेजे गए भुगतान लिंक फ़िशिंग लिंक हैं",
          "'पुलिस आपके स्थान पर होगी' एक अंतिम धमकी रणनीति है",
          "कोर्ट की समय सीमा कभी व्यक्तिगत फोन कॉल के माध्यम से नहीं बताई जाती",
          "कोई भी कानूनी प्रक्रिया वारंट रद्द करने के लिए भुगतान शामिल नहीं करती"
        ],
        learningTip: "Payment links sent through messaging apps are dangerous. They often lead to fake websites designed to steal your card details or UPI credentials. If you click and enter your information, scammers will empty your account. Always verify through official channels before making any payment.",
        learningTipHi: "मैसेजिंग ऐप के माध्यम से भेजे गए भुगतान लिंक खतरनाक होते हैं। वे अक्सर आपके कार्ड विवरण या UPI क्रेडेंशियल चुराने के लिए डिज़ाइन की गई फर्जी वेबसाइटों पर ले जाते हैं।",
        decisions: [
          {
            id: 'fw_bad_final',
            text: "I'm clicking the link and paying. Please cancel the warrant.",
            textHi: "मैं लिंक पर क्लिक कर रहा हूं और भुगतान कर रहा हूं। कृपया वारंट रद्द करें।",
            nextStepId: '__END__',
            isCorrect: false,
            explanation: "You have fallen victim to a fake warrant scam. In real life, this would have resulted in stolen money. But now you know: warrants are never served by phone, and there's no such thing as a warrant cancellation fee.",
            emotionalImpact: 'panicked',
            correctAction: "Call 1930 immediately if you have paid a scammer. Your bank might be able to reverse the transaction."
          },
        ],
      },
      {
        id: 'fw_end_good',
        officerMessage: "You have successfully identified a Fake Court Warrant scam. You recognized that: 1) Arrest warrants are served in person, not by phone, 2) 'Digital arrest' has no legal basis, 3) 'Warrant cancellation fees' don't exist. You are well-prepared to protect yourself from similar scams!",
        officerMessageHi: "आपने सफलतापूर्वक एक फर्जी कोर्ट वारंट स्कैम की पहचान की है। आपने पहचाना: 1) गिरफ्तारी वारंट फोन पर नहीं, बल्कि व्यक्तिगत रूप से दिए जाते हैं, 2) 'डिजिटल अरेस्ट' का कोई कानूनी आधार नहीं है, 3) 'वारंट रद्दीकरण शुल्क' मौजूद नहीं है।",
        redFlags: [],
        learningTip: "You have demonstrated strong awareness of court-related scam tactics. The key takeaways: 1) All legal documents are served in person, 2) 'Digital arrest' is not a real legal concept, 3) Court fees are never collected through phone calls or messaging links. Share this knowledge to protect vulnerable people in your community.",
        learningTipHi: "आपने अदालत से संबंधित स्कैम रणनीतियों के बारे में मजबूत जागरूकता प्रदर्शित की है। मुख्य बातें: 1) सभी कानूनी दस्तावेज व्यक्तिगत रूप से दिए जाते हैं, 2) 'डिजिटल अरेस्ट' कोई वास्तविक कानूनी अवधारणा नहीं है।",
        decisions: [
          {
            id: 'fw_good_final',
            text: "I now understand that court warrants are never served over the phone. I will share this important information with my family and friends, especially the elderly who might be more vulnerable.",
            textHi: "मैं अब समझ गया हूं कि कोर्ट के वारंट कभी फोन पर नहीं दिए जाते। मैं यह महत्वपूर्ण जानकारी अपने परिवार और दोस्तों के साथ साझा करूंगा, खासकर बुजुर्गों के साथ जो अधिक संवेदनशील हो सकते हैं।",
            nextStepId: '__END__',
            isCorrect: true,
            explanation: "By understanding how legal processes actually work, you've made yourself immune to warrant-related scams. Sharing this knowledge multiplies its impact.",
            emotionalImpact: 'calm',
            correctAction: "Help protect vulnerable community members by sharing your knowledge about court scam tactics."
          },
        ],
      },
    ],
  },
];

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find(s => s.id === id);
}
