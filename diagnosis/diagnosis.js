// ═══════════════════════════════════════
//  DIAGNOSIS PAGE — Translations & Logic
// ═══════════════════════════════════════

// Extend global translations
translations.en = Object.assign(translations.en, {
    "diag_badge": "Smart Analysis",
    "diag_title": "New AI Diagnosis",
    "diag_subtitle": "Upload your medical scans or reports for an instant, preliminary AI analysis powered by deep learning.",
    "diag_type_label": "Select Examination Type",
    "diag_type_placeholder": "Choose an option...",
    "type_xray": "X-Ray (Bone Fracture)",
    "type_skin": "Skin Image (Dermatology)",
    "type_ecg": "ECG / Heart Report",
    "type_blood": "Blood Sugar (Diabetes)",
    "type_pdf": "General Medical Report (PDF)",
    "diag_info_text": "Our AI models are specifically trained for these types of medical data.",
    "diag_upload_label": "Upload File",
    "drag_drop": "Drag and drop file here",
    "or_browse": "or click to browse from your device",
    "btn_browse": "Browse Files",
    "btn_analyze": "Analyze with AI",
    "ai_analyzing": "AI is analyzing your data...",
    "ai_analyzing_sub": "Detecting anomalies and patterns using our neural network.",
    "diag_result_title": "Analysis Results",
    "btn_book_specialist": "Book Consultation",
    "recommended": "Recommended Action",
    "detection_success": "Detection Successful",
    "upload_error": "Please upload a file first.",
    "type_error": "Please select examination type."
});

translations.ar = Object.assign(translations.ar, {
    "diag_badge": "تحليل ذكي",
    "diag_title": "تشخيص جديد بالذكاء الاصطناعي",
    "diag_subtitle": "قم بتحميل الأشعة أو التقارير الطبية للحصول على تحليل فوري ومبدئي مدعوم بالتعلم العميق.",
    "diag_type_label": "اختر نوع الفحص",
    "diag_type_placeholder": "اختر خياراً...",
    "type_xray": "أشعة سينية (كسور العظام)",
    "type_skin": "صورة جلدية (جلدية)",
    "type_ecg": "تخطيط القلب / تقرير القلب",
    "type_blood": "سكر الدم (سكري)",
    "type_pdf": "تقرير طبي عام (PDF)",
    "diag_info_text": "نماذج الذكاء الاصطناعي مخصصة لهذه الأنواع فقط من البيانات الطبية.",
    "diag_upload_label": "تحميل الملف",
    "drag_drop": "اسحب وأفلت الملف هنا",
    "or_browse": "أو انقر للتصفح من جهازك",
    "btn_browse": "تصفح الملفات",
    "btn_analyze": "ابدأ التحليل",
    "ai_analyzing": "جاري تحليل البيانات...",
    "ai_analyzing_sub": "الكشف عن الأنماط والحالات الشاذة باستخدام شبكتنا العصبية.",
    "diag_result_title": "نتائج التحليل",
    "btn_book_specialist": "حجز موعد استشارة",
    "recommended": "الإجراء الموصى به",
    "detection_success": "تم التحليل بنجاح",
    "upload_error": "يرجى تحميل ملف أولاً.",
    "type_error": "يرجى اختيار نوع الفحص."
});

// Intersection Observer for reveal animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

function initReveals() {
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });
}

// ═══════════════════════
//  Interactive Logic
// ═══════════════════════

const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const previewArea = document.getElementById('previewArea');
const previewMedia = document.getElementById('previewMedia');
const fileNameDisplay = document.getElementById('fileNameDisplay');
let selectedFile = null;

// File Handling
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(e => {
    dropzone.addEventListener(e, (evt) => {
        evt.preventDefault();
        evt.stopPropagation();
    });
});

dropzone.addEventListener('dragover', () => dropzone.classList.add('dragover'));
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
    dropzone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

function handleFiles(files) {
    if (files.length > 0) {
        selectedFile = files[0];
        displayPreview(selectedFile);
    }
}

function displayPreview(file) {
    fileNameDisplay.textContent = file.name;
    previewArea.classList.remove('d-none');
    previewMedia.innerHTML = '';
    
    if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        const reader = new FileReader();
        reader.onload = (e) => img.src = e.target.result;
        reader.readAsDataURL(file);
        previewMedia.appendChild(img);
    } else if (file.type === 'application/pdf') {
        const iframe = document.createElement('iframe');
        iframe.src = URL.createObjectURL(file);
        previewMedia.appendChild(iframe);
    }
}

window.clearPreview = function() {
    selectedFile = null;
    fileInput.value = '';
    previewArea.classList.add('d-none');
    document.getElementById('resultArea').classList.add('d-none');
};

// ═══════════════════════
//  Analysis Logic
// ═══════════════════════

document.getElementById('diagnosisForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const scanType = document.getElementById('scanType').value;
    const lang = localStorage.getItem('mediai_lang') || 'en';

    if (!scanType) return alert(translations[lang].type_error);
    if (!selectedFile) return alert(translations[lang].upload_error);

    const analyzeBtn = document.getElementById('analyzeBtn');
    const analysisLoader = document.getElementById('analysisLoader');
    const progress = document.getElementById('analysisProgress');
    const resultArea = document.getElementById('resultArea');

    // Auth Check on Action
    const role = localStorage.getItem('mediai_auth_role');
    if (!role) {
        window.location.href = '../login/login.html?redirect=../diagnosis/diagnosis.html';
        return;
    }

    // UI Loading State
    analyzeBtn.classList.add('d-none');
    analysisLoader.classList.remove('d-none');
    resultArea.classList.add('d-none');

    // Progress bar simulation
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) clearInterval(interval);
        else {
            width += (Math.random() * 15);
            if (width > 100) width = 100;
            progress.style.width = width + '%';
        }
    }, 400);

    try {
        // Simulate network/processing delay
        await new Promise(resolve => setTimeout(resolve, 3500));
        
        // Mock results
        const mockResults = {
            'xray_bone': {
                name: lang === 'ar' ? 'كسر شعري (قصبة الساق)' : 'Hairline Fracture (Tibia)',
                confidence: 94,
                details: lang === 'ar' ? 'اكتشف النموذج كسرًا بسيطًا في الثلث السفلي من الساق. يُنصح بالتثبيت الفوري.' : 'AI model detected a minor fracture on the lower third of the tibia. Immediate cast or brace is recommended.',
                rec: lang === 'ar' ? 'طبيب عظام' : 'Orthopedic Surgeon'
            },
            'skin_lesion': {
                name: lang === 'ar' ? 'شامة حميدة' : 'Benign Nevus',
                confidence: 98,
                details: lang === 'ar' ? 'الآفة تظهر كشامة حميدة طبيعية ولا توجد علامات فورية للخطر. يُنصح بالمراقبة الروتينية.' : 'The lesion appears to be a benign mole. No immediate signs of concern. Routine monitoring is suggested.',
                rec: lang === 'ar' ? 'طبيب جلدية' : 'Dermatologist'
            },
            'ecg_heart': {
                name: lang === 'ar' ? 'نظم جيبي طبيعي' : 'Normal Sinus Rhythm',
                confidence: 91,
                details: lang === 'ar' ? 'يشير تخطيط القلب إلى نبضات قلب طبيعية ومستقرة دون وجود مشكلات واضحة.' : 'ECG indicates a normal and stable heart rhythm with no apparent issues.',
                rec: lang === 'ar' ? 'طبيب قلب' : 'Cardiologist'
            },
            'blood_sugar': {
                name: lang === 'ar' ? 'المستويات في النطاق الطبيعي' : 'Normal Glucose Levels',
                confidence: 89,
                details: lang === 'ar' ? 'تحليل تقرير سكر الدم يظهر مستويات ضمن النطاق الصحي الموصى به.' : 'Analysis shows blood sugar levels within the recommended healthy range.',
                rec: lang === 'ar' ? 'طبيب باطني' : 'Specialist Internist'
            },
            'pdf_general': {
                name: lang === 'ar' ? 'تحليل التقرير العام' : 'General Report Analysis',
                confidence: 85,
                details: lang === 'ar' ? 'بناءً على التقرير المرفق، تبدو جميع المؤشرات الحيوية مستقرة مع نقص طفيف في فيتامين د.' : 'Based on the report, all major vitals appear stable. Some slight vitamin D deficiency noted.',
                rec: lang === 'ar' ? 'ممارس عام' : 'General Practitioner'
            }
        };

        const result = mockResults[scanType] || mockResults['pdf_general'];

        // Display results
        document.getElementById('detectedCondition').textContent = result.name;
        document.getElementById('medicalExplanation').textContent = result.details;
        document.getElementById('recommendedSpecialist').textContent = result.rec;
        
        // Confidence Ring Animation
        const levelText = document.getElementById('confidenceLevel');
        const stroke = document.getElementById('confidenceStroke');
        
        let counter = 0;
        const ringTimer = setInterval(() => {
            if (counter >= result.confidence) {
                clearInterval(ringTimer);
            } else {
                counter++;
                levelText.textContent = counter + '%';
                stroke.setAttribute('stroke-dasharray', `${counter}, 100`);
            }
        }, 15);

        // Switch UI to result area
        analysisLoader.classList.add('d-none');
        analyzeBtn.classList.remove('d-none');
        resultArea.classList.remove('d-none');
        
        resultArea.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Analysis error:', error);
        alert('Analysis error occurred.');
    } finally {
        progress.style.width = '0%';
    }
});

// Auth Guard Check
document.addEventListener('DOMContentLoaded', () => {
    initReveals();
});
