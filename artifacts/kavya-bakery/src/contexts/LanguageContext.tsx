import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "hi";

export const translations = {
  en: {
    // Navbar
    nav_home: "Home",
    nav_menu: "Menu",
    nav_contact: "Contact",
    nav_order: "Order Inquiry",

    // Home - Hero
    hero_badge: "Serving Sujangarh since years",
    hero_h1a: "Freshly Baked Every Day",
    hero_h1b: "Wholesale & Retail",
    hero_sub: "Proudly serving Sujangarh with premium quality breads, buns, and pizza bases. From your neighbourhood kitchen to your plate — fresh, every morning.",
    hero_btn_menu: "View Full Menu",
    hero_btn_order: "Order Inquiry",

    // Home - Features
    feat1_title: "Freshly Baked Daily",
    feat1_desc: "Every product is baked fresh each morning using traditional recipes and premium ingredients.",
    feat2_title: "FSSAI Certified",
    feat2_desc: "State Licensed under FSSAI (12225028000768), ensuring the highest food safety standards.",
    feat3_title: "Wholesale Friendly",
    feat3_desc: "Special wholesale pricing available for restaurants, hotels, and bulk buyers. Contact us today.",

    // Home - Categories
    categories_title: "Our Featured Categories",
    categories_sub: "From fluffy buns to crispy pizza bases — find the perfect baked goods for your needs.",
    cat1_title: "Premium Pizza Bases",
    cat1_desc: "Perfectly thin or thick crusts, available in 7\" to 12\" sizes for every pizza need.",
    cat1_badge: '7" – 12"',
    cat2_title: "Fresh Burger Buns",
    cat2_desc: "Soft, airy buns in 4-piece and 6-piece packs — ideal for quick service restaurants and street food vendors.",
    cat2_badge: "4 & 6 Piece Packs",
    cat3_title: "Sandwich Breads",
    cat3_desc: "Square loaves in 4×4 and 5×5 sizes for sandwiches, toast, and cafe applications.",
    cat3_badge: "4×4 & 5×5",
    cat_see_pricing: "See pricing",

    // Home - Bulk CTA
    bulk_title: "Looking for Bulk Orders?",
    bulk_sub: "We offer special wholesale pricing for restaurants, hotels, canteens, and bulk buyers. Get in touch and we'll work out the best deal for you.",
    bulk_btn: "Request Bulk Quote",

    // Home - Find Us
    find_title: "Find Us",
    find_address_label: "Our Address",
    find_call_label: "Call Us",
    find_cert_label: "Certifications",

    // Menu
    menu_title: "Our Menu",
    menu_sub: "All items are baked fresh daily. Wholesale pricing available for bulk and regular orders.",
    menu_call: "For orders, call",
    menu_retail: "Retail",
    menu_wholesale: "Wholesale",
    menu_bulk_btn: "Request Bulk Order",
    menu_note: "Wholesale pricing applies on minimum order quantities. Contact us for more details.",
    menu_custom_title: "Need a Custom Bulk Order?",
    menu_custom_sub: "Running a restaurant, hotel, or canteen? We can fulfill large recurring orders with competitive wholesale pricing. Reach out and let's discuss.",
    menu_custom_btn: "Send Inquiry",

    // Menu categories
    cat_breads_title: "Breads & Pavs",
    cat_breads_desc: "Soft, freshly baked pavs and burger buns for everyday use and bulk catering.",
    cat_sandwich_title: "Sandwich Breads",
    cat_sandwich_desc: "Square loaves available in two sizes — perfect for sandwiches, toast, and catering.",
    cat_pizza_title: "Fresh Pizza Bases",
    cat_pizza_desc: "Hand-stretched pizza bases from 7\" to 12\" — restaurant quality at wholesale prices.",

    // Menu items
    item_pav: "Pav",
    item_vada_pav: "Vada Pav",
    item_bun4: "Burger Bun (4 piece)",
    item_bun6: "Burger Bun (6 piece)",
    item_bread_4x4: "Sandwich Bread (4×4)",
    item_bread_5x5: "Sandwich Bread (5×5)",
    item_pizza7: "Pizza Base 7 inch",
    item_pizza8: "Pizza Base 8 inch",
    item_pizza9: "Pizza Base 9 inch",
    item_pizza10: "Pizza Base 10 inch",
    item_pizza12: "Pizza Base 12 inch",

    // Contact
    contact_title: "Contact & Order Inquiry",
    contact_sub: "Whether you're a home customer or a business buyer, fill in the form below and we'll get back to you promptly.",
    contact_reach_title: "Reach Us Directly",
    contact_phone_label: "Phone",
    contact_addr_label: "Address",
    contact_b2b_title: "For B2B / Wholesale",
    contact_b2b_hint: "Mention your business name and estimated monthly requirements in the form. We'll prepare a customized quote for you.",
    contact_cert_title: "Our Certifications",
    contact_form_title: "Send an Inquiry",
    field_name: "Full Name",
    field_name_ph: "Your full name",
    field_phone: "Phone Number",
    field_phone_ph: "10-digit mobile number",
    field_business: "Business Name",
    field_business_hint: "(Optional — for wholesale)",
    field_business_ph: "Restaurant, hotel, shop name...",
    field_order: "Order Details / Quantities",
    field_order_ph: "E.g. 50 burger buns (6 pc), 30 pizza bases (10 inch), 20 pav packs daily...",
    btn_submit: "Submit Inquiry",
    btn_submitting: "Sending...",
    form_footer: "We'll call you back at",
    form_footer2: "within a few hours.",
    err_name: "Name is required.",
    err_phone_req: "Phone number is required.",
    err_phone_invalid: "Please enter a valid 10-digit Indian mobile number.",
    err_order: "Please describe your order or requirements.",

    // Success
    success_title: "Thank You!",
    success_msg: "We have received your inquiry and will call you at",
    success_msg2: "shortly.",
    success_detail: "Our team will get in touch with you regarding your order details and pricing.",
    success_btn: "Submit Another Inquiry",

    // Certifications section
    cert_section_title: "Certified Quality You Can Trust",
    cert_section_sub: "Kavya Bakery operates with full transparency and government compliance. Our production follows strict hygiene protocols, and we are proud to be recognised under national food safety and MSME standards.",
    cert_fssai_label: "FSSAI State License",
    cert_fssai_num: "License No: 12225028000768",
    cert_fssai_desc: "Issued by the Food Safety and Standards Authority of India — guaranteeing safe, hygienic, and standards-compliant food production.",
    cert_udyam_label: "Udyam MSME Registration",
    cert_udyam_num: "UDYAM-RJ-11-0002141",
    cert_udyam_desc: "Registered under the Ministry of MSME, Government of India — validating Kavya Bakery as a verified small-scale manufacturer.",
    cert_btn_fssai: "View FSSAI State License",
    cert_btn_udyam: "View Udyam Registration",

    // Footer
    footer_tagline: "Freshly baked every day. Premium quality breads, buns, and pizza bases for retail and wholesale customers in Sujangarh.",
    footer_address_title: "Address & Contact",
    footer_reg_title: "Registrations",
    footer_rights: "© 2025 Kavya Bakery. All rights reserved.",

    // Shared
    item_col: "Item",
    retail_col: "Retail Price",
    wholesale_col: "Wholesale Price",
  },
  hi: {
    // Navbar
    nav_home: "होम",
    nav_menu: "मेनू",
    nav_contact: "संपर्क",
    nav_order: "ऑर्डर पूछताछ",

    // Home - Hero
    hero_badge: "सुजानगढ़ की सेवा में वर्षों से",
    hero_h1a: "हर दिन ताज़ा बेक किया हुआ",
    hero_h1b: "थोक और खुदरा",
    hero_sub: "सुजानगढ़ में उच्च गुणवत्ता वाले ब्रेड, बन और पिज़्ज़ा बेस के साथ गर्व से सेवा करते हैं। आपके पड़ोस की रसोई से आपकी थाली तक — हर सुबह ताज़ा।",
    hero_btn_menu: "पूरा मेनू देखें",
    hero_btn_order: "ऑर्डर पूछताछ",

    // Home - Features
    feat1_title: "हर दिन ताज़ा बेक",
    feat1_desc: "हर उत्पाद हर सुबह पारंपरिक व्यंजनों और प्रीमियम सामग्री का उपयोग करके ताज़ा बेक किया जाता है।",
    feat2_title: "FSSAI प्रमाणित",
    feat2_desc: "FSSAI (12225028000768) के तहत राज्य लाइसेंस प्राप्त, उच्चतम खाद्य सुरक्षा मानक सुनिश्चित करते हैं।",
    feat3_title: "थोक के लिए अनुकूल",
    feat3_desc: "रेस्तरां, होटल और थोक खरीदारों के लिए विशेष थोक मूल्य उपलब्ध। आज ही संपर्क करें।",

    // Home - Categories
    categories_title: "हमारी प्रमुख श्रेणियाँ",
    categories_sub: "फूले हुए बन से लेकर कुरकुरे पिज़्ज़ा बेस तक — अपनी ज़रूरत के लिए सही बेकरी उत्पाद खोजें।",
    cat1_title: "प्रीमियम पिज़्ज़ा बेस",
    cat1_desc: "7\" से 12\" आकार में उपलब्ध, हर पिज़्ज़ा की ज़रूरत के लिए एकदम पतले या मोटे क्रस्ट।",
    cat1_badge: '7" – 12"',
    cat2_title: "ताज़े बर्गर बन",
    cat2_desc: "4 और 6 पीस के पैक में नरम, हवादार बन — क्विक सर्विस रेस्तरां और स्ट्रीट फूड विक्रेताओं के लिए आदर्श।",
    cat2_badge: "4 और 6 पीस पैक",
    cat3_title: "सैंडविच ब्रेड",
    cat3_desc: "4×4 और 5×5 साइज़ में चौकोर लोफ — सैंडविच, टोस्ट और कैफे उपयोग के लिए एकदम सही।",
    cat3_badge: "4×4 और 5×5",
    cat_see_pricing: "मूल्य देखें",

    // Home - Bulk CTA
    bulk_title: "थोक ऑर्डर चाहिए?",
    bulk_sub: "हम रेस्तरां, होटल, कैंटीन और थोक खरीदारों के लिए विशेष थोक मूल्य प्रदान करते हैं। संपर्क करें और हम आपके लिए सबसे अच्छा सौदा तैयार करेंगे।",
    bulk_btn: "थोक कोटेशन माँगें",

    // Home - Find Us
    find_title: "हमें खोजें",
    find_address_label: "हमारा पता",
    find_call_label: "हमें कॉल करें",
    find_cert_label: "प्रमाणपत्र",

    // Menu
    menu_title: "हमारा मेनू",
    menu_sub: "सभी वस्तुएँ प्रतिदिन ताज़ी बेक की जाती हैं। थोक और नियमित ऑर्डर के लिए थोक मूल्य उपलब्ध।",
    menu_call: "ऑर्डर के लिए कॉल करें",
    menu_retail: "खुदरा",
    menu_wholesale: "थोक",
    menu_bulk_btn: "थोक ऑर्डर माँगें",
    menu_note: "थोक मूल्य न्यूनतम ऑर्डर मात्रा पर लागू होते हैं। अधिक जानकारी के लिए संपर्क करें।",
    menu_custom_title: "कस्टम थोक ऑर्डर चाहिए?",
    menu_custom_sub: "रेस्तरां, होटल या कैंटीन चला रहे हैं? हम प्रतिस्पर्धी थोक मूल्य पर बड़े नियमित ऑर्डर पूरे कर सकते हैं। संपर्क करें और बात करें।",
    menu_custom_btn: "पूछताछ भेजें",

    // Menu categories
    cat_breads_title: "ब्रेड और पाव",
    cat_breads_desc: "रोज़मर्रा के उपयोग और थोक खानपान के लिए नरम, ताज़े बेक किए हुए पाव और बर्गर बन।",
    cat_sandwich_title: "सैंडविच ब्रेड",
    cat_sandwich_desc: "दो आकारों में चौकोर लोफ — सैंडविच, टोस्ट और कैटरिंग के लिए एकदम सही।",
    cat_pizza_title: "ताज़े पिज़्ज़ा बेस",
    cat_pizza_desc: "7\" से 12\" तक हाथ से खिंचे पिज़्ज़ा बेस — थोक मूल्य पर रेस्तरां गुणवत्ता।",

    // Menu items
    item_pav: "पाव",
    item_vada_pav: "वड़ा पाव",
    item_bun4: "बर्गर बन (4 पीस)",
    item_bun6: "बर्गर बन (6 पीस)",
    item_bread_4x4: "सैंडविच ब्रेड (4×4)",
    item_bread_5x5: "सैंडविच ब्रेड (5×5)",
    item_pizza7: "पिज़्ज़ा बेस 7 इंच",
    item_pizza8: "पिज़्ज़ा बेस 8 इंच",
    item_pizza9: "पिज़्ज़ा बेस 9 इंच",
    item_pizza10: "पिज़्ज़ा बेस 10 इंच",
    item_pizza12: "पिज़्ज़ा बेस 12 इंच",

    // Contact
    contact_title: "संपर्क और ऑर्डर पूछताछ",
    contact_sub: "चाहे आप घरेलू ग्राहक हों या व्यावसायिक खरीदार, नीचे फ़ॉर्म भरें और हम जल्द ही संपर्क करेंगे।",
    contact_reach_title: "सीधे संपर्क करें",
    contact_phone_label: "फ़ोन",
    contact_addr_label: "पता",
    contact_b2b_title: "B2B / थोक के लिए",
    contact_b2b_hint: "फ़ॉर्म में अपना व्यवसाय का नाम और अनुमानित मासिक आवश्यकताएँ बताएं। हम आपके लिए कस्टम कोटेशन तैयार करेंगे।",
    contact_cert_title: "हमारे प्रमाणपत्र",
    contact_form_title: "पूछताछ भेजें",
    field_name: "पूरा नाम",
    field_name_ph: "आपका पूरा नाम",
    field_phone: "फ़ोन नंबर",
    field_phone_ph: "10 अंकों का मोबाइल नंबर",
    field_business: "व्यवसाय का नाम",
    field_business_hint: "(वैकल्पिक — थोक के लिए)",
    field_business_ph: "रेस्तरां, होटल, दुकान का नाम...",
    field_order: "ऑर्डर विवरण / मात्रा",
    field_order_ph: "जैसे: 50 बर्गर बन (6 पीस), 30 पिज़्ज़ा बेस (10 इंच), 20 पाव पैक रोज़...",
    btn_submit: "पूछताछ जमा करें",
    btn_submitting: "भेजा जा रहा है...",
    form_footer: "हम",
    form_footer2: "पर कुछ घंटों में वापस कॉल करेंगे।",
    err_name: "नाम आवश्यक है।",
    err_phone_req: "फ़ोन नंबर आवश्यक है।",
    err_phone_invalid: "कृपया एक वैध 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
    err_order: "कृपया अपने ऑर्डर या आवश्यकताओं का वर्णन करें।",

    // Success
    success_title: "धन्यवाद!",
    success_msg: "हमें आपकी पूछताछ मिल गई है और हम आपको",
    success_msg2: "पर जल्द ही कॉल करेंगे।",
    success_detail: "हमारी टीम आपके ऑर्डर विवरण और मूल्य के बारे में आपसे संपर्क करेगी।",
    success_btn: "एक और पूछताछ जमा करें",

    // Certifications section
    cert_section_title: "प्रमाणित गुणवत्ता जिस पर आप भरोसा कर सकते हैं",
    cert_section_sub: "काव्या बेकरी पूर्ण पारदर्शिता और सरकारी मानकों के अनुपालन के साथ कार्य करती है। हमारा उत्पादन कड़े स्वच्छता प्रोटोकॉल का पालन करता है और हमें राष्ट्रीय खाद्य सुरक्षा एवं MSME मानकों के अंतर्गत मान्यता प्राप्त होने पर गर्व है।",
    cert_fssai_label: "FSSAI राज्य लाइसेंस",
    cert_fssai_num: "लाइसेंस नं: 12225028000768",
    cert_fssai_desc: "भारतीय खाद्य सुरक्षा और मानक प्राधिकरण द्वारा जारी — सुरक्षित, स्वच्छ और मानक-अनुपालित खाद्य उत्पादन की गारंटी देता है।",
    cert_udyam_label: "उद्यम MSME पंजीकरण",
    cert_udyam_num: "UDYAM-RJ-11-0002141",
    cert_udyam_desc: "भारत सरकार के MSME मंत्रालय के अंतर्गत पंजीकृत — काव्या बेकरी को एक सत्यापित लघु उद्योग निर्माता के रूप में मान्यता देता है।",
    cert_btn_fssai: "FSSAI राज्य लाइसेंस देखें",
    cert_btn_udyam: "उद्यम पंजीकरण देखें",

    // Footer
    footer_tagline: "हर दिन ताज़ा बेक किया हुआ। सुजानगढ़ में खुदरा और थोक ग्राहकों के लिए उच्च गुणवत्ता वाले ब्रेड, बन और पिज़्ज़ा बेस।",
    footer_address_title: "पता और संपर्क",
    footer_reg_title: "पंजीकरण",
    footer_rights: "© 2025 काव्या बेकरी। सर्वाधिकार सुरक्षित।",

    // Shared
    item_col: "वस्तु",
    retail_col: "खुदरा मूल्य",
    wholesale_col: "थोक मूल्य",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  function t(key: TranslationKey): string {
    return translations[lang][key];
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
