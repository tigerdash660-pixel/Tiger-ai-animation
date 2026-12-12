TIGER AI ANIMATION — शुरुआती Android-friendly PWA

यह ZIP एक शुरुआती ऐप प्रोटोटाइप है। इसमें कहानी लिखना, स्टाइल/भाषा/लंबाई चुनना और प्रोजेक्ट टेक्स्ट कॉपी करना काम करता है।

महत्वपूर्ण:
- अभी यह असली AI वीडियो नहीं बनाता।
- असली Text-to-Video के लिए किसी AI मॉडल को चलाने वाला बैकएंड/होस्टेड सर्वर चाहिए।
- केवल Android फोन से मॉडल को लगातार चलाना और बिना किसी सीमा के फ्री वीडियो बनाना व्यावहारिक/गारंटीड नहीं है।
- API key को सीधे index.html या app.js में न डालें; इससे key सार्वजनिक हो सकती है।

मोबाइल पर आगे का रास्ता:
1. ZIP को किसी भरोसेमंद static hosting पर HTTPS के साथ publish करें (जैसे GitHub Pages)।
2. प्रकाशित वेबसाइट को Chrome में खोलें।
3. Chrome मेन्यू (तीन डॉट) > Add to Home screen / Install app चुनें।
4. AI जनरेशन जोड़ने के लिए अलग सुरक्षित backend और उपलब्ध free/open-source inference विकल्प चुनना होगा।

यह APK नहीं है; यह installable web-app starter है।