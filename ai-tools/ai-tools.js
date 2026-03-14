// Translations specific to this page
translations.en = Object.assign(translations.en, {
    "tools_title": "Medical AI Tools Suite",
    "tools_subtitle": "Select an AI tool below to start a specific medical analysis or chat with our automated assistant.",
    "tool_bone": "Bone Fracture Detection",
    "tool_bone_desc": "Upload an X-ray to detect potential bone fractures using AI modeling.",
    "tool_heart": "Heart Disease Detection",
    "tool_heart_desc": "Upload an ECG or heart report to screen for cardiovascular risks.",
    "tool_diabetes": "Diabetes Risk Detection",
    "tool_diabetes_desc": "Analyze blood sugar level reports to predict the likelihood of diabetes.",
    "tool_skin": "Skin Disease Detection",
    "tool_skin_desc": "Take or upload a photo of a skin lesion for preliminary dermatology check.",
    "tool_pdf": "Medical PDF Analysis",
    "tool_pdf_desc": "Upload complex lab reports and get an AI-generated readable summary.",
    "tool_chatbot": "AI Medical Chatbot",
    "tool_chatbot_desc": "Ask general medical questions to our smart assistant instantly.",
    "btn_use_tool": "Use Tool",
    "btn_chat_now": "Chat Now"
});

translations.ar = Object.assign(translations.ar, {
    "tools_title": "مجموعة أدوات الذكاء الاصطناعي الطبية",
    "tools_subtitle": "حدد أداة ذكاء اصطناعي أدناه لبدء تحليل طبي معين أو لتتحدث مع مساعدنا الآلي.",
    "tool_bone": "اكتشاف كسور العظام",
    "tool_bone_desc": "قم بتحميل صورة أشعة سينية للكشف عن الكسور المحتملة في العظام باستخدام النمذجة بالذكاء الاصطناعي.",
    "tool_heart": "اكتشاف أمراض القلب",
    "tool_heart_desc": "قم بتحميل تخطيط قلب أو تقرير قلب للفحص بحثاً عن مخاطر القلب والأوعية الدموية.",
    "tool_diabetes": "اكتشاف خطر السكري",
    "tool_diabetes_desc": "تحليل تقارير مستوى السكر في الدم للتنبؤ باحتمال الإصابة بمرض السكري.",
    "tool_skin": "اكتشاف الأمراض الجلدية",
    "tool_skin_desc": "التقط أو قم بتحميل صورة لآفة جلدية لإجراء فحص أولي للأمراض الجلدية.",
    "tool_pdf": "تحليل التقارير الطبية PDF",
    "tool_pdf_desc": "قم بتحميل تقارير المختبر المعقدة واحصل على ملخص مقروء مولد بالذكاء الاصطناعي.",
    "tool_chatbot": "روبوت محادثة طبي بالذكاء الاصطناعي",
    "tool_chatbot_desc": "اطرح أسئلة طبية عامة على مساعدنا الذكي فوراً.",
    "btn_use_tool": "استخدام الأداة",
    "btn_chat_now": "تحدث الآن"
});

document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('mediai_auth_role');
    
    // Auth Check
    if (!role) {
        window.location.href = '../login/login.html?redirect=../ai-tools/ai-tools.html';
        return;
    }

    const profileBtn = document.getElementById('navProfileBtn');
    
    if (role === 'doctor') {
        profileBtn.href = '../doctor-dashboard/doctor-dashboard.html';
    } else {
        profileBtn.href = '../patient-dashboard/patient-dashboard.html';
    }
});

function logout() {
    localStorage.removeItem('mediai_auth_role');
    window.location.href = '../login/login.html';
}
