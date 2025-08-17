export interface Translation {
  // Navigation
  dashboard: string;
  cropRecommendation: string;
  diseaseDetection: string;
  weatherAdvisory: string;
  marketPrices: string;
  
  // Common
  loading: string;
  error: string;
  getStarted: string;
  refresh: string;
  analyze: string;
  search: string;
  currentLocation: string;
  
  // Dashboard
  welcomeTitle: string;
  welcomeSubtitle: string;
  cropRecommendationDesc: string;
  diseaseDetectionDesc: string;
  weatherAdvisoryDesc: string;
  marketPricesDesc: string;
  keyStatistics: string;
  cropVarietiesSupported: string;
  diseaseDetectionAccuracy: string;
  weatherMonitoring: string;
  
  // Crop Recommendation
  cropRecommendationTitle: string;
  cropRecommendationSubtitle: string;
  soilClimateData: string;
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  phLevel: string;
  rainfall: string;
  temperature: string;
  humidity: string;
  getRecommendations: string;
  analyzing: string;
  recommendedCrops: string;
  reasons: string;
  match: string;
  
  // Disease Detection
  diseaseDetectionTitle: string;
  diseaseDetectionSubtitle: string;
  uploadPlantImage: string;
  uploadImageDesc: string;
  supportedFormats: string;
  analyzeImage: string;
  sampleAnalysisResult: string;
  disease: string;
  confidence: string;
  treatment: string;
  severity: string;
  recommendation: string;
  
  // Weather Advisory
  weatherAdvisoryTitle: string;
  weatherAdvisorySubtitle: string;
  currentWeatherConditions: string;
  weatherAlerts: string;
  advisory: string;
  tip: string;
  recommendedFarmActivities: string;
  morning: string;
  afternoon: string;
  evening: string;
  searchLocation: string;
  useCurrentLocation: string;
  
  // Market Prices
  marketPricesTitle: string;
  marketPricesSubtitle: string;
  marketSummary: string;
  lastUpdated: string;
  perQuintal: string;
  trend: string;
  rising: string;
  falling: string;
  stable: string;
  marketTips: string;
  bestTimeToSell: string;
  storageStrategy: string;
  
  // Weather conditions
  sunny: string;
  partlyCloudy: string;
  cloudy: string;
  rainy: string;
  
  // Crops
  rice: string;
  wheat: string;
  cotton: string;
  sugarcane: string;
  maize: string;
  
  // Units
  celsius: string;
  percentage: string;
  millimeters: string;
  kmPerHour: string;
  kgPerHa: string;
}

export const translations: Record<string, Translation> = {
  en: {
    // Navigation
    dashboard: "Dashboard",
    cropRecommendation: "Crop Recommendation",
    diseaseDetection: "Disease Detection",
    weatherAdvisory: "Weather Advisory",
    marketPrices: "Market Prices",
    
    // Common
    loading: "Loading...",
    error: "Error",
    getStarted: "Get Started",
    refresh: "Refresh",
    analyze: "Analyze",
    search: "Search",
    currentLocation: "Current Location",
    
    // Dashboard
    welcomeTitle: "Welcome to AgriAdvisor",
    welcomeSubtitle: "Empowering Indian farmers with AI-powered agricultural insights",
    cropRecommendationDesc: "Get AI-powered crop suggestions based on your soil and climate conditions",
    diseaseDetectionDesc: "Upload plant images to detect diseases and get treatment recommendations",
    weatherAdvisoryDesc: "Receive weather-based farming recommendations and alerts",
    marketPricesDesc: "Stay updated with current crop prices and market trends",
    keyStatistics: "Key Statistics",
    cropVarietiesSupported: "Crop Varieties Supported",
    diseaseDetectionAccuracy: "Disease Detection Accuracy",
    weatherMonitoring: "Weather Monitoring",
    
    // Crop Recommendation
    cropRecommendationTitle: "Crop Recommendation System",
    cropRecommendationSubtitle: "Enter your soil and climate conditions to get AI-powered crop recommendations",
    soilClimateData: "Soil & Climate Data",
    nitrogen: "Nitrogen",
    phosphorus: "Phosphorus",
    potassium: "Potassium",
    phLevel: "pH Level",
    rainfall: "Rainfall",
    temperature: "Temperature",
    humidity: "Humidity",
    getRecommendations: "Get Recommendations",
    analyzing: "Analyzing...",
    recommendedCrops: "Recommended Crops",
    reasons: "Reasons",
    match: "Match",
    
    // Disease Detection
    diseaseDetectionTitle: "Plant Disease Detection",
    diseaseDetectionSubtitle: "Upload a photo of your plant to detect diseases and get treatment recommendations",
    uploadPlantImage: "Upload Plant Image",
    uploadImageDesc: "Click to upload or drag and drop your plant image here",
    supportedFormats: "Supported formats: JPG, PNG, JPEG",
    analyzeImage: "Analyze Image",
    sampleAnalysisResult: "Sample Analysis Result",
    disease: "Disease",
    confidence: "Confidence",
    treatment: "Treatment",
    severity: "Severity",
    recommendation: "Recommendation",
    
    // Weather Advisory
    weatherAdvisoryTitle: "Weather Advisory",
    weatherAdvisorySubtitle: "Get real-time weather-based farming recommendations for your location",
    currentWeatherConditions: "Current Weather Conditions",
    weatherAlerts: "Weather Alerts & Advisories",
    advisory: "Advisory",
    tip: "Tip",
    recommendedFarmActivities: "Recommended Farm Activities",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    searchLocation: "Search Location",
    useCurrentLocation: "Use Current Location",
    
    // Market Prices
    marketPricesTitle: "Market Prices",
    marketPricesSubtitle: "Stay updated with current crop prices and market trends",
    marketSummary: "Market Summary",
    lastUpdated: "Last updated",
    perQuintal: "per quintal",
    trend: "Trend",
    rising: "Rising",
    falling: "Falling",
    stable: "Stable",
    marketTips: "Market Tips & Insights",
    bestTimeToSell: "Best Time to Sell",
    storageStrategy: "Storage Strategy",
    
    // Weather conditions
    sunny: "Sunny",
    partlyCloudy: "Partly Cloudy",
    cloudy: "Cloudy",
    rainy: "Rainy",
    
    // Crops
    rice: "Rice",
    wheat: "Wheat",
    cotton: "Cotton",
    sugarcane: "Sugarcane",
    maize: "Maize",
    
    // Units
    celsius: "°C",
    percentage: "%",
    millimeters: "mm",
    kmPerHour: "km/h",
    kgPerHa: "kg/ha"
  },
  
  hi: {
    // Navigation
    dashboard: "डैशबोर्ड",
    cropRecommendation: "फसल सुझाव",
    diseaseDetection: "रोग पहचान",
    weatherAdvisory: "मौसम सलाह",
    marketPrices: "बाजार भाव",
    
    // Common
    loading: "लोड हो रहा है...",
    error: "त्रुटि",
    getStarted: "शुरू करें",
    refresh: "रीफ्रेश करें",
    analyze: "विश्लेषण करें",
    search: "खोजें",
    currentLocation: "वर्तमान स्थान",
    
    // Dashboard
    welcomeTitle: "एग्रीएडवाइजर में आपका स्वागत है",
    welcomeSubtitle: "AI-संचालित कृषि अंतर्दृष्टि के साथ भारतीय किसानों को सशक्त बनाना",
    cropRecommendationDesc: "अपनी मिट्टी और जलवायु की स्थिति के आधार पर AI-संचालित फसल सुझाव प्राप्त करें",
    diseaseDetectionDesc: "रोग पहचान और उपचार सुझाव के लिए पौधों की तस्वीरें अपलोड करें",
    weatherAdvisoryDesc: "मौसम-आधारित खेती की सिफारिशें और अलर्ट प्राप्त करें",
    marketPricesDesc: "वर्तमान फसल की कीमतों और बाजार के रुझान के साथ अपडेट रहें",
    keyStatistics: "मुख्य आंकड़े",
    cropVarietiesSupported: "समर्थित फसल किस्में",
    diseaseDetectionAccuracy: "रोग पहचान सटीकता",
    weatherMonitoring: "मौसम निगरानी",
    
    // Crop Recommendation
    cropRecommendationTitle: "फसल सुझाव प्रणाली",
    cropRecommendationSubtitle: "AI-संचालित फसल सुझाव प्राप्त करने के लिए अपनी मिट्टी और जलवायु की स्थिति दर्ज करें",
    soilClimateData: "मिट्टी और जलवायु डेटा",
    nitrogen: "नाइट्रोजन",
    phosphorus: "फास्फोरस",
    potassium: "पोटेशियम",
    phLevel: "pH स्तर",
    rainfall: "वर्षा",
    temperature: "तापमान",
    humidity: "आर्द्रता",
    getRecommendations: "सुझाव प्राप्त करें",
    analyzing: "विश्लेषण कर रहे हैं...",
    recommendedCrops: "सुझाई गई फसलें",
    reasons: "कारण",
    match: "मैच",
    
    // Disease Detection
    diseaseDetectionTitle: "पौधे की बीमारी की पहचान",
    diseaseDetectionSubtitle: "रोग पहचान और उपचार सुझाव के लिए अपने पौधे की तस्वीर अपलोड करें",
    uploadPlantImage: "पौधे की तस्वीर अपलोड करें",
    uploadImageDesc: "अपने पौधे की तस्वीर अपलोड करने के लिए क्लिक करें या यहाँ खींचें और छोड़ें",
    supportedFormats: "समर्थित प्रारूप: JPG, PNG, JPEG",
    analyzeImage: "तस्वीर का विश्लेषण करें",
    sampleAnalysisResult: "नमूना विश्लेषण परिणाम",
    disease: "रोग",
    confidence: "विश्वास",
    treatment: "उपचार",
    severity: "गंभीरता",
    recommendation: "सिफारिश",
    
    // Weather Advisory
    weatherAdvisoryTitle: "मौसम सलाह",
    weatherAdvisorySubtitle: "अपने स्थान के लिए वास्तविक समय मौसम-आधारित खेती की सिफारिशें प्राप्त करें",
    currentWeatherConditions: "वर्तमान मौसम स्थितियां",
    weatherAlerts: "मौसम चेतावनी और सलाह",
    advisory: "सलाह",
    tip: "सुझाव",
    recommendedFarmActivities: "सुझाई गई खेती गतिविधियां",
    morning: "सुबह",
    afternoon: "दोपहर",
    evening: "शाम",
    searchLocation: "स्थान खोजें",
    useCurrentLocation: "वर्तमान स्थान का उपयोग करें",
    
    // Market Prices
    marketPricesTitle: "बाजार भाव",
    marketPricesSubtitle: "वर्तमान फसल की कीमतों और बाजार के रुझान के साथ अपडेट रहें",
    marketSummary: "बाजार सारांश",
    lastUpdated: "अंतिम अपडेट",
    perQuintal: "प्रति क्विंटल",
    trend: "रुझान",
    rising: "बढ़ रहा",
    falling: "गिर रहा",
    stable: "स्थिर",
    marketTips: "बाजार सुझाव और अंतर्दृष्टि",
    bestTimeToSell: "बेचने का सबसे अच्छा समय",
    storageStrategy: "भंडारण रणनीति",
    
    // Weather conditions
    sunny: "धूप",
    partlyCloudy: "आंशिक बादल",
    cloudy: "बादल",
    rainy: "बारिश",
    
    // Crops
    rice: "चावल",
    wheat: "गेहूं",
    cotton: "कपास",
    sugarcane: "गन्ना",
    maize: "मक्का",
    
    // Units
    celsius: "°से",
    percentage: "%",
    millimeters: "मिमी",
    kmPerHour: "किमी/घंटा",
    kgPerHa: "किग्रा/हेक्टेयर"
  },
  
  ta: {
    // Navigation
    dashboard: "டாஷ்போர்டு",
    cropRecommendation: "பயிர் பரிந்துரை",
    diseaseDetection: "நோய் கண்டறிதல்",
    weatherAdvisory: "வானிலை ஆலோசனை",
    marketPrices: "சந்தை விலைகள்",
    
    // Common
    loading: "ஏற்றுகிறது...",
    error: "பிழை",
    getStarted: "தொடங்கு",
    refresh: "புதுப்பிக்கவும்",
    analyze: "பகுப்பாய்வு",
    search: "தேடு",
    currentLocation: "தற்போதைய இடம்",
    
    // Dashboard
    welcomeTitle: "AgriAdvisor-க்கு வரவேற்கிறோம்",
    welcomeSubtitle: "AI-இயங்கும் விவசாய நுண்ணறிவுகளுடன் இந்திய விவசாயிகளை வலுப்படுத்துதல்",
    cropRecommendationDesc: "உங்கள் மண் மற்றும் காலநிலை நிலைமைகளின் அடிப்படையில் AI-இயங்கும் பயிர் பரிந்துரைகளைப் பெறுங்கள்",
    diseaseDetectionDesc: "நோய் கண்டறிதல் மற்றும் சிகிச்சை பரிந்துரைகளுக்கு தாவர படங்களை பதிவேற்றவும்",
    weatherAdvisoryDesc: "வானிலை அடிப்படையிலான விவசாய பரிந்துரைகள் மற்றும் எச்சரிக்கைகளைப் பெறுங்கள்",
    marketPricesDesc: "தற்போதைய பயிர் விலைகள் மற்றும் சந்தை போக்குகளுடன் புதுப்பித்த நிலையில் இருங்கள்",
    keyStatistics: "முக்கிய புள்ளிவிவரங்கள்",
    cropVarietiesSupported: "ஆதரிக்கப்படும் பயிர் வகைகள்",
    diseaseDetectionAccuracy: "நோய் கண்டறிதல் துல்லியம்",
    weatherMonitoring: "வானிலை கண்காணிப்பு",
    
    // Crop Recommendation
    cropRecommendationTitle: "பயிர் பரிந்துரை அமைப்பு",
    cropRecommendationSubtitle: "AI-இயங்கும் பயிர் பரிந்துரைகளைப் பெற உங்கள் மண் மற்றும் காலநிலை நிலைமைகளை உள்ளிடவும்",
    soilClimateData: "மண் மற்றும் காலநிலை தரவு",
    nitrogen: "நைட்ரஜன்",
    phosphorus: "பாஸ்பரஸ்",
    potassium: "பொட்டாசியம்",
    phLevel: "pH அளவு",
    rainfall: "மழைப்பொழிவு",
    temperature: "வெப்பநிலை",
    humidity: "ஈரப்பதம்",
    getRecommendations: "பரிந்துரைகளைப் பெறுங்கள்",
    analyzing: "பகுப்பாய்வு செய்கிறது...",
    recommendedCrops: "பரிந்துரைக்கப்பட்ட பயிர்கள்",
    reasons: "காரணங்கள்",
    match: "பொருத்தம்",
    
    // Disease Detection
    diseaseDetectionTitle: "தாவர நோய் கண்டறிதல்",
    diseaseDetectionSubtitle: "நோய் கண்டறிதல் மற்றும் சிகிச்சை பரிந்துரைகளுக்கு உங்கள் தாவரத்தின் புகைப்படத்தை பதிவேற்றவும்",
    uploadPlantImage: "தாவர படத்தை பதிவேற்றவும்",
    uploadImageDesc: "உங்கள் தாவர படத்தை பதிவேற்ற கிளிக் செய்யவும் அல்லது இங்கே இழுத்து விடவும்",
    supportedFormats: "ஆதரிக்கப்படும் வடிவங்கள்: JPG, PNG, JPEG",
    analyzeImage: "படத்தை பகுப்பாய்வு செய்யவும்",
    sampleAnalysisResult: "மாதிரி பகுப்பாய்வு முடிவு",
    disease: "நோய்",
    confidence: "நம்பிக்கை",
    treatment: "சிகிச்சை",
    severity: "தீவிரம்",
    recommendation: "பரிந்துரை",
    
    // Weather Advisory
    weatherAdvisoryTitle: "வானிலை ஆலோசனை",
    weatherAdvisorySubtitle: "உங்கள் இடத்திற்கான நிகழ்நேர வானிலை அடிப்படையிலான விவசாய பரிந்துரைகளைப் பெறுங்கள்",
    currentWeatherConditions: "தற்போதைய வானிலை நிலைமைகள்",
    weatherAlerts: "வானிலை எச்சரிக்கைகள் மற்றும் ஆலோசனைகள்",
    advisory: "ஆலோசனை",
    tip: "குறிப்பு",
    recommendedFarmActivities: "பரிந்துரைக்கப்பட்ட பண்ணை நடவடிக்கைகள்",
    morning: "காலை",
    afternoon: "மதியம்",
    evening: "மாலை",
    searchLocation: "இடத்தைத் தேடு",
    useCurrentLocation: "தற்போதைய இடத்தைப் பயன்படுத்து",
    
    // Market Prices
    marketPricesTitle: "சந்தை விலைகள்",
    marketPricesSubtitle: "தற்போதைய பயிர் விலைகள் மற்றும் சந்தை போக்குகளுடன் புதுப்பித்த நிலையில் இருங்கள்",
    marketSummary: "சந்தை சுருக்கம்",
    lastUpdated: "கடைசியாக புதுப்பிக்கப்பட்டது",
    perQuintal: "ஒரு குவிண்டலுக்கு",
    trend: "போக்கு",
    rising: "உயர்ந்து வருகிறது",
    falling: "குறைந்து வருகிறது",
    stable: "நிலையானது",
    marketTips: "சந்தை குறிப்புகள் மற்றும் நுண்ணறிவுகள்",
    bestTimeToSell: "விற்க சிறந்த நேரம்",
    storageStrategy: "சேமிப்பு உத்தி",
    
    // Weather conditions
    sunny: "வெயில்",
    partlyCloudy: "பகுதி மேகமூட்டம்",
    cloudy: "மேகமூட்டம்",
    rainy: "மழை",
    
    // Crops
    rice: "அரிசி",
    wheat: "கோதுமை",
    cotton: "பருத்தி",
    sugarcane: "கரும்பு",
    maize: "சோளம்",
    
    // Units
    celsius: "°செ",
    percentage: "%",
    millimeters: "மிமீ",
    kmPerHour: "கிமீ/மணி",
    kgPerHa: "கிகி/ஹெக்டேர்"
  },
  
  te: {
    // Navigation
    dashboard: "డాష్‌బోర్డ్",
    cropRecommendation: "పంట సిఫార్సు",
    diseaseDetection: "వ్యాధి గుర్తింపు",
    weatherAdvisory: "వాతావరణ సలహా",
    marketPrices: "మార్కెట్ ధరలు",
    
    // Common
    loading: "లోడ్ అవుతోంది...",
    error: "లోపం",
    getStarted: "ప్రారంభించండి",
    refresh: "రిఫ్రెష్ చేయండి",
    analyze: "విశ్లేషించండి",
    search: "వెతకండి",
    currentLocation: "ప్రస్తుత స్థానం",
    
    // Dashboard
    welcomeTitle: "AgriAdvisor కు స్వాగతం",
    welcomeSubtitle: "AI-శక్తితో కూడిన వ్యవసాయ అంతర్దృష్టులతో భారతీయ రైతులను శక్తివంతం చేయడం",
    cropRecommendationDesc: "మీ మట్టి మరియు వాతావరణ పరిస్థితుల ఆధారంగా AI-శక్తితో కూడిన పంట సిఫార్సులను పొందండి",
    diseaseDetectionDesc: "వ్యాధి గుర్తింపు మరియు చికిత్సా సిఫార్సుల కోసం మొక్కల చిత్రాలను అప్‌లోడ్ చేయండి",
    weatherAdvisoryDesc: "వాతావరణ ఆధారిత వ్యవసాయ సిఫార్సులు మరియు హెచ్చరికలను పొందండి",
    marketPricesDesc: "ప్రస్తుత పంట ధరలు మరియు మార్కెట్ ట్రెండ్‌లతో అప్‌డేట్‌గా ఉండండి",
    keyStatistics: "ముఖ్య గణాంకాలు",
    cropVarietiesSupported: "మద్దతు ఉన్న పంట రకాలు",
    diseaseDetectionAccuracy: "వ్యాధి గుర్తింపు ఖచ్చితత్వం",
    weatherMonitoring: "వాతావరణ పర్యవేక్షణ",
    
    // Crop Recommendation
    cropRecommendationTitle: "పంట సిఫార్సు వ్యవస్థ",
    cropRecommendationSubtitle: "AI-శక్తితో కూడిన పంట సిఫార్సులను పొందడానికి మీ మట్టి మరియు వాతావరణ పరిస్థితులను నమోదు చేయండి",
    soilClimateData: "మట్టి మరియు వాతావరణ డేటా",
    nitrogen: "నైట్రోజన్",
    phosphorus: "ఫాస్పరస్",
    potassium: "పొటాషియం",
    phLevel: "pH స్థాయి",
    rainfall: "వర్షపాతం",
    temperature: "ఉష్ణోగ్రత",
    humidity: "తేమ",
    getRecommendations: "సిఫార్సులను పొందండి",
    analyzing: "విశ్లేషిస్తోంది...",
    recommendedCrops: "సిఫార్సు చేయబడిన పంటలు",
    reasons: "కారణాలు",
    match: "మ్యాచ్",
    
    // Disease Detection
    diseaseDetectionTitle: "మొక్కల వ్యాధి గుర్తింపు",
    diseaseDetectionSubtitle: "వ్యాధి గుర్తింపు మరియు చికిత్సా సిఫార్సుల కోసం మీ మొక్క యొక్క ఫోటోను అప్‌లోడ్ చేయండి",
    uploadPlantImage: "మొక్క చిత్రాన్ని అప్‌లోడ్ చేయండి",
    uploadImageDesc: "మీ మొక్క చిత్రాన్ని అప్‌లోడ్ చేయడానికి క్లిక్ చేయండి లేదా ఇక్కడ లాగి వదలండి",
    supportedFormats: "మద్దతు ఉన్న ఫార్మాట్‌లు: JPG, PNG, JPEG",
    analyzeImage: "చిత్రాన్ని విశ్లేషించండి",
    sampleAnalysisResult: "నమూనా విశ్లేషణ ఫలితం",
    disease: "వ్యాధి",
    confidence: "విశ్వాసం",
    treatment: "చికిత్స",
    severity: "తీవ్రత",
    recommendation: "సిఫార్సు",
    
    // Weather Advisory
    weatherAdvisoryTitle: "వాతావరణ సలహా",
    weatherAdvisorySubtitle: "మీ స్థానం కోసం రియల్-టైమ్ వాతావరణ ఆధారిత వ్యవసాయ సిఫార్సులను పొందండి",
    currentWeatherConditions: "ప్రస్తుత వాతావరణ పరిస్థితులు",
    weatherAlerts: "వాతావరణ హెచ్చరికలు మరియు సలహాలు",
    advisory: "సలహా",
    tip: "చిట్కా",
    recommendedFarmActivities: "సిఫార్సు చేయబడిన వ్యవసాయ కార్యకలాపాలు",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    evening: "సాయంత్రం",
    searchLocation: "స్థానాన్ని వెతకండి",
    useCurrentLocation: "ప్రస్తుత స్థానాన్ని ఉపయోగించండి",
    
    // Market Prices
    marketPricesTitle: "మార్కెట్ ధరలు",
    marketPricesSubtitle: "ప్రస్తుత పంట ధరలు మరియు మార్కెట్ ట్రెండ్‌లతో అప్‌డేట్‌గా ఉండండి",
    marketSummary: "మార్కెట్ సారాంశం",
    lastUpdated: "చివరిగా అప్‌డేట్ చేయబడింది",
    perQuintal: "ప్రతి క్వింటల్‌కు",
    trend: "ట్రెండ్",
    rising: "పెరుగుతోంది",
    falling: "తగ్గుతోంది",
    stable: "స్థిరంగా",
    marketTips: "మార్కెట్ చిట్కాలు మరియు అంతర్దృష్టులు",
    bestTimeToSell: "అమ్మడానికి ఉత్తమ సమయం",
    storageStrategy: "నిల్వ వ్యూహం",
    
    // Weather conditions
    sunny: "ఎండ",
    partlyCloudy: "పాక్షిక మేఘావృతం",
    cloudy: "మేఘావృతం",
    rainy: "వర్షం",
    
    // Crops
    rice: "వరి",
    wheat: "గోధుమ",
    cotton: "పత్తి",
    sugarcane: "చెరకు",
    maize: "మొక్కజొన్న",
    
    // Units
    celsius: "°సె",
    percentage: "%",
    millimeters: "మిమీ",
    kmPerHour: "కిమీ/గంట",
    kgPerHa: "కిగ్రా/హెక్టేర్"
  }
}