// ===================================
// JansAarthi - Data Store
// All schemes, jobs, exams in one place
// ====================================

// DEMO MODE PROFILES - Hardcoded for Hackathon
const DEMO_PROFILES = {
    student: {
        name: "Priya Sharma",
        education: "B.Tech - CSE",
        year: "3rd Year",
        income: 180000,
        category: "SC",
        state: "Andhra Pradesh",
        district: "Visakhapatnam",
        interests: ["Government Scholarships", "GATE", "UPSC"],
        phone: "+91 98765 43210",
        email: "priya.sharma@example.com",
        age: 21,
        gender: "Female"
    },
    farmer: {
        name: "Ramesh Reddy",
        state: "Andhra Pradesh",
        district: "Krishna",
        village: "Vijayawada Rural",
        crop: "Paddy",
        landSize: 3,
        soilType: "Black Soil",
        phone: "+91 98765 43211",
        age: 45,
        experience: 20,
        irrigation: "Canal",
        bankAccount: "XXXX-XXXX-1234"
    },
    jobseeker: {
        name: "Ravi Kumar",
        experience: 2,
        skills: ["MS Excel", "Data Entry", "Communication"],
        education: "Intermediate",
        state: "Andhra Pradesh",
        district: "Guntur",
        phone: "+91 98765 43212",
        email: "ravi.kumar@example.com",
        age: 24,
        gender: "Male",
        preferredSector: "Government",
        languages: ["Telugu", "English", "Hindi"]
    }
};

const SCHEMES_DATA = {
    student: [
        {
            id: 1,
            name: "National Scholarship Portal",
            type: "Central Scheme",
            description: "Apply for 100+ central government scholarships",
            amount: "₹75,000",
            eligibility: "Merit-Based",
            deadline: "Mar 31, 2026",
            link: "https://scholarships.gov.in"
        },
        {
            id: 2,
            name: "PM Vidya Lakshmi",
            type: "Central Scheme",
            description: "Educational loans for meritorious students",
            amount: "Up to ₹10 Lakhs",
            eligibility: "75%+ marks",
            deadline: "Ongoing",
            link: "https://vidyalakshmi.nsdl.com"
        },
        {
            id: 3,
            name: "AICTE Scholarships",
            type: "Central Scheme",
            description: "Engineering and technical education scholarships",
            amount: "₹50,000 - ₹1 Lakh",
            eligibility: "Engineering students",
            deadline: "Jun 30, 2026",
            link: "https://www.aicte-india.org"
        },
        {
            id: 4,
            name: "UGC Merit Scholarships",
            type: "Central Scheme",
            description: "Merit-based scholarships for merit-cum-means",
            amount: "₹25,000 - ₹1 Lakh",
            eligibility: "80%+ marks",
            deadline: "May 15, 2026",
            link: "https://ugc.ac.in"
        }
    ],
    farmer: [
        {
            id: 1,
            name: "PM-KISAN",
            type: "Central Scheme",
            description: "Income support scheme providing ₹6,000 per year",
            amount: "₹6,000/year",
            eligibility: "All landholding farmers",
            link: "https://pmkisan.gov.in"
        },
        {
            id: 2,
            name: "Soil Health Card",
            type: "Central Scheme",
            description: "Free soil testing and recommendations",
            amount: "Free",
            eligibility: "All farmers",
            link: "https://soilhealth.dac.gov.in"
        },
        {
            id: 3,
            name: "Pradhan Mantri Fasal Bima Yojana",
            type: "Central Scheme",
            description: "Crop insurance for natural calamities",
            amount: "Premium subsidy",
            eligibility: "Farmer with land",
            link: "https://pmfby.gov.in"
        },
        {
            id: 4,
            name: "Paramparagat Krishi Vikas Yojana",
            type: "Central Scheme",
            description: "Organic farming promotion",
            amount: "₹50,000/hectare subsidy",
            eligibility: "Interested farmers",
            link: "https://pkvybharat.gov.in"
        }
    ],
    jobseeker: [
        {
            id: 1,
            name: "Startup India Initiative",
            type: "Central Scheme",
            description: "Support for startups with tax benefits and funding",
            amount: "Up to ₹1 Crore",
            eligibility: "Innovative business idea",
            link: "https://www.startupindia.gov.in"
        },
        {
            id: 2,
            name: "Stand-Up India Scheme",
            type: "Central Scheme",
            description: "Bank loans for SC/ST and women entrepreneurs",
            amount: "₹10 Lakh - ₹1 Crore",
            eligibility: "SC/ST, Women entrepreneurs",
            link: "https://standupmitra.in"
        },
        {
            id: 3,
            name: "PM Employment Generation Programme",
            type: "Central Scheme",
            description: "Credit-linked subsidy for micro-enterprises",
            amount: "15-35% of project cost",
            eligibility: "New micro-enterprises",
            link: "https://pmegp.gov.in"
        },
        {
            id: 4,
            name: "PMKVY - Skill Development",
            type: "Central Scheme",
            description: "Free skill training in 40+ trades",
            amount: "Free training + certificate",
            eligibility: "18-45 years",
            link: "https://pmkvy.gov.in"
        }
    ]
};

const JOBS_DATA = [
    {
        id: 1,
        title: "SSC CGL (Group B & C)",
        organization: "Staff Selection Commission",
        salary: "₹44,900 - ₹1,42,400",
        vacancies: "17,727 Posts",
        ageLimit: "18 - 32 Years",
        qualification: "12th/Graduate",
        examDate: "May 2026",
        link: "https://ssc.gov.in"
    },
    {
        id: 2,
        title: "RRB NTPC (Non-Technical)",
        organization: "Railway Recruitment Board",
        salary: "₹21,700 - ₹35,400",
        vacancies: "11,558 Posts",
        ageLimit: "18 - 33 Years",
        qualification: "12th / Graduate",
        examDate: "Jun 2026",
        link: "https://indianrailways.gov.in"
    },
    {
        id: 3,
        title: "UPSC Civil Services (IAS/IPS/IFS)",
        organization: "Union Public Service Commission",
        salary: "₹56,100 - ₹2,50,000",
        vacancies: "1000+ Posts",
        ageLimit: "21 - 32 Years",
        qualification: "Any degree",
        examDate: "May 2026",
        link: "https://upsc.gov.in"
    },
    {
        id: 4,
        title: "Banking Sector Jobs (IBPS/SBI)",
        organization: "Banking Sector",
        salary: "₹20,600 - ₹56,000",
        vacancies: "2000+ Posts",
        ageLimit: "20 - 30 Years",
        qualification: "12th/Graduate",
        examDate: "Mar 2026",
        link: "https://www.ibps.in"
    }
];

const EXAMS_DATA = [
    {
        id: 1,
        name: "JEE Main",
        fullName: "Joint Entrance Examination Main",
        description: "Engineering entrance exam for NIT/IIIT admission",
        eligibility: "12th pass",
        registrationDate: "Jan 2026",
        examDate: "Apr 2026",
        link: "https://jeemain.nta.ac.in"
    },
    {
        id: 2,
        name: "NEET",
        fullName: "National Eligibility cum Entrance Test",
        description: "Medical entrance exam for MBBS/BDS admission",
        eligibility: "12th (PCB)",
        registrationDate: "Feb 2026",
        examDate: "May 2026",
        link: "https://neet.nta.ac.in"
    },
    {
        id: 3,
        name: "CAT",
        fullName: "Common Admission Test",
        description: "MBA entrance exam for IIMs and B-schools",
        eligibility: "Bachelor's degree",
        registrationDate: "Aug 2026",
        examDate: "Nov 2026",
        link: "https://iimcat.ac.in"
    },
    {
        id: 4,
        name: "UPSC",
        fullName: "Union Public Service Commission",
        description: "IAS/IPS/IFS exam for civil services",
        eligibility: "Bachelor's degree",
        registrationDate: "Feb 2026",
        examDate: "May 2026",
        link: "https://upsc.gov.in"
    }
];

const AI_RESPONSES = {
    student: {
        keywords: {
            scholarship: {
                en: "Hey! The National Scholarship Portal is a great opportunity for you. Based on your profile, you match the eligibility for central government schemes. You could get up to ₹75,000 for your studies! Just check scholarships.gov.in and upload your mark sheet.",
                te: "నమస్కారం! నేషనల్ స్కాలర్‌షిప్ పోర్టల్ మీకు గొప్ప అవకాశం. మీ ప్రొఫైల్ ఆధారంగా, మీకు ప్రభుత్వ పథకాలకు అర్హత ఉంది. మీ చదువు కోసం మీరు ₹75,000 వరకు పొందవచ్చు! scholarships.gov.in ని తనిఖీ చేయండి.",
                hi: "नमस्ते! राष्ट्रीय छात्रवृत्ति पोर्टल आपके लिए एक शानदार अवसर है। आपकी प्रोफ़ाइल के आधार पर, आप सरकारी योजनाओं के लिए पात्र हैं। आपको अपनी पढ़ाई के लिए ₹75,000 तक मिल सकते हैं! बस scholarships.gov.in देखें।"
            },
            exam: {
                en: "Preparing for exams? I got you! Whether it's JEE, NEET, or UPSC, consistent preparation is key. I'd suggest starting with NCERT books and checking the syllabus. You can do this! Let me know which specific exam you need help with.",
                te: "పరీక్షలకు సిద్ధమవుతున్నారా? నేను మీకు సహాయం చేస్తాను! JEE, NEET లేదా UPSC ఏదైనా సరే, స్థిరమైన ప్రణాళిక ముఖ్యం. NCERT పుస్తకాలతో ప్రారంభించి సిలబస్‌ను చూడమని నేను సూచిస్తున్నాను. మీరు సాధించగలరు!",
                hi: "परीक्षा की तैयारी कर रहे हैं? मैं आपके साथ हूँ! चाहे वह JEE हो, NEET हो या UPSC, निरंतर तैयारी महत्वपूर्ण है। मेरा सुझाव है कि NCERT किताबों से शुरुआत करें। आप यह कर सकते हैं!"
            }
        },
        default: {
            en: "I'm here to help you with your studies! Do you want to know about Scholarships or Exams? Just ask me clearly, like 'Tell me about scholarships' or 'JEE exam details'.",
            te: "మీ చదువులో సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను! మీరు స్కాలర్‌షిప్‌లు లేదా పరీక్షల గురించి తెలుసుకోవాలనుకుంటున్నారా? 'స్కాలర్‌షిప్‌ల గురించి చెప్పండి' లేదా 'JEE పరీక్ష వివరాలు' అని నన్ను అడగండి.",
            hi: "मैं आपकी पढ़ाई में मदद करने के लिए यहाँ हूँ! क्या आप छात्रवृत्ति या परीक्षाओं के बारे में जानना चाहते हैं? बस मुझसे स्पष्ट रूप से पूछें, जैसे 'छात्रवृत्ति के बारे में बताएं' या 'JEE परीक्षा विवरण'।"
        }
    },
    farmer: {
        keywords: {
            subsidy: {
                en: "Namaste! The PM-KISAN scheme is here to support you. You can get ₹6,000 per year directly in your bank account for your farming needs. Please check your status on pmkisan.gov.in and make sure your e-KYC is done.",
                te: "నమస్తే! PM-KISAN పథకం మీకు అండగా ఉంది. మీ వ్యవసాయ అవసరాల కోసం సంవత్సరానికి ₹6,000 నేరుగా మీ ఖాతాలో పొందవచ్చు. దయచేసి pmkisan.gov.in లో మీ స్థితిని తనిఖీ చేయండి.",
                hi: "नमस्ते! पीएम-किसान योजना आपकी मदद के लिए है। आप अपनी खेती की जरूरतों के लिए सीधे अपने बैंक खाते में ₹6,000 प्राप्त कर सकते हैं। कृपया pmkisan.gov.in पर अपनी स्थिति जांचें।"
            },
            crop: {
                en: "Thinking about what to grow? Choosing the right crop is key. Check the weather forecast tab and choose crops like Rabi or Kharif suited for this season. I can help you with more details if you tell me your district.",
                te: "ఏం పండించాలా అని ఆలోచిస్తున్నారా? సరైన పంటను ఎంచుకోవడం ముఖ్యం. వాతావరణ ట్యాబ్‌ను తనిఖీ చేయండి మరియు ఈ సీజన్‌కు సరిపోయే రబీ లేదా ఖరీఫ్ పంటలను ఎంచుకోండి.",
                hi: "सोच रहे हैं कि क्या उगाएं? सही फसल चुनना महत्वपूर्ण है। मौसम पूर्वानुमान टैब देखें और इस मौसम के लिए उपयुक्त रबी या खरीफ जैसी फसलें चुनें।"
            }
        },
        default: {
            en: "I'm your Farmer's Friend (Kisan Mitra)! I can help you with Schemes, Crops, or Weather. Just ask me simply, like 'What crops should I grow?' or 'Tell me about subsidy'.",
            te: "నేను మీ రైతు మిత్రుడిని! పథకాలు, పంటలు లేదా వాతావరణం గురించి నేను మీకు సహాయం చేయగలను. 'నేను ఏ పంటలు పండించాలి?' లేదా 'సబ్సిడీ గురించి చెప్పండి' అని నన్ను అడగండి.",
            hi: "मैं आपका किसान मित्र हूँ! मैं योजनाओं, फसलों या मौसम में आपकी मदद कर सकता हूँ। बस मुझसे सरलता से पूछें, जैसे 'मुझे कौन सी फसल उगानी चाहिए?' या 'सब्सिडी के बारे में बताएं'।"
        }
    },
    jobseeker: {
        keywords: {
            job: {
                en: "Looking for a government job? Excellent choice! Stable career and clear benefits await you. Filter jobs by your qualification (10th, 12th, or Graduate) in the Jobs tab and apply directly. Good luck!",
                te: "ప్రభుత్వ ఉద్యోగం కోసం చూస్తున్నారా? అద్భుతమైన ఎంపిక! స్థిరమైన కెరీర్ మరియు స్పష్టమైన ప్రయోజనాలు మీ కోసం వేచి ఉన్నాయి. జాబ్స్ ట్యాబ్‌లో మీ అర్హత (10వ, 12వ, లేదా గ్రాడ్యుయేట్) ద్వారా ఉద్యోగాలను ఫిల్టర్ చేయండి మరియు నేరుగా దరఖాస్తు చేయండి. శుభాకాంక్షలు!",
                hi: "सरकारी नौकरी की तलाश है? बहुत बढ़िया विकल्प! स्थिर करियर और स्पष्ट लाभ आपका इंतजार कर रहे हैं। जॉब्स टैब में अपनी योग्यता (10वीं, 12वीं, या स्नातक) के अनुसार नौकरियों को फ़िल्टर करें और सीधे आवेदन करें। शुभकामनाएँ!"
            },
            resume: {
                en: "Need help with your resume? It's your first impression, so let's make it count! Use our Resume Builder tool—it helps you list your achievements perfectly for Applicant Tracking Systems. Give it a try!",
                te: "మీ రెజ్యూమ్‌తో సహాయం కావాలా? ఇది మీ మొదటి అభిప్రాయం, కాబట్టి దాన్ని అద్భుతంగా తయారు చేద్దాం! మా రెజ్యూమ్ బిల్డర్ సాధనాన్ని ఉపయోగించండి—ఇది అప్లికెంట్ ట్రాకింగ్ సిస్టమ్స్ కోసం మీ విజయాలను ఖచ్చితంగా జాబితా చేయడానికి సహాయపడుతుంది. ప్రయత్నించండి!",
                hi: "अपने बायोडाटा के साथ मदद चाहिए? यह आपकी पहली छाप है, तो आइए इसे शानदार बनाएं! हमारे बायोडाटा निर्माता टूल का उपयोग करें—यह आवेदक ट्रैकिंग सिस्टम के लिए आपकी उपलब्धियों को पूरी तरह से सूचीबद्ध करने में मदद करता है। कोशिश करें!"
            },
        },
        default: {
            en: "I'm your Career Coach! Whether you need Jobs, Resume help, or Skill training, I'm here to guide you. Just ask 'Find me a job' or 'How to improve skills'.",
            te: "నేను మీ కెరీర్ కోచ్‌ని! మీకు ఉద్యోగాలు, రెజ్యూమ్ సహాయం లేదా నైపుణ్య శిక్షణ ఏదైనా అవసరం అయినా, మీకు మార్గనిర్దేశం చేయడానికి నేను ఇక్కడ ఉన్నాను. 'నాకు ఉద్యోగం వెతుకు' లేదా 'నైపుణ్యాలను ఎలా పెంచుకోవాలి' అని అడగండి.",
            hi: "मैं आपका करियर कोच हूँ! चाहे आपको नौकरी, बायोडाटा सहायता, या कौशल प्रशिक्षण की आवश्यकता हो, मैं आपका मार्गदर्शन करने के लिए यहाँ हूँ। बस पूछें 'मेरे लिए नौकरी ढूंढो' या 'कौशल कैसे सुधारें'।"
        }
    }
};

// Utility Functions
function searchSchemes(role, query) {
    if (!SCHEMES_DATA[role]) return [];
    return SCHEMES_DATA[role].filter(scheme =>
        scheme.name.toLowerCase().includes(query.toLowerCase()) ||
        scheme.description.toLowerCase().includes(query.toLowerCase())
    );
}

function searchJobs(query) {
    return JOBS_DATA.filter(job =>
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.organization.toLowerCase().includes(query.toLowerCase())
    );
}

function searchExams(query) {
    return EXAMS_DATA.filter(exam =>
        exam.name.toLowerCase().includes(query.toLowerCase()) ||
        exam.fullName.toLowerCase().includes(query.toLowerCase())
    );
}

function getAIResponse(role, userQuery) {
    const roleResponses = AI_RESPONSES[role] || AI_RESPONSES.student;
    const lowerQuery = userQuery.toLowerCase();

    for (let keyword in roleResponses.keywords) {
        if (lowerQuery.includes(keyword)) {
            return roleResponses.keywords[keyword];
        }
    }

    return roleResponses.default;
}

// Attach to window for global access by modules
window.DEMO_PROFILES = DEMO_PROFILES;
window.SCHEMES_DATA = SCHEMES_DATA;
window.JOBS_DATA = JOBS_DATA;
window.EXAMS_DATA = EXAMS_DATA;
window.AI_RESPONSES = AI_RESPONSES;
window.searchSchemes = searchSchemes;
window.searchJobs = searchJobs;
window.searchExams = searchExams;
window.getAIResponse = getAIResponse;
