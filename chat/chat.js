translations.en = Object.assign(translations.en, {
    "chat_contacts": "Contacts",
    "chat_online": "Online",
    "chat_offline": "Offline",
    "ph_type_msg": "Type your message...",
    "chat_ai_greeting": "Hello! I am your MediAI Assistant. How can I help you today?"
});

translations.ar = Object.assign(translations.ar, {
    "chat_contacts": "جهات الاتصال",
    "chat_online": "متصل",
    "chat_offline": "غير متصل",
    "ph_type_msg": "اكتب رسالتك...",
    "chat_ai_greeting": "مرحباً! أنا المساعد الذكي الخاص بك من MediAI. كيف يمكنني مساعدتك اليوم؟"
});

// Mock Contacts
const contacts = [
    { id: 'bot', name: 'MediAI Assistant', type: 'bot', online: true },
    { id: 1, name: 'Dr. Sarah Johnson', type: 'doctor', online: true, spec: 'Cardiologist' },
    { id: 2, name: 'Dr. Ahmed Ali', type: 'doctor', online: false, spec: 'Orthopedist' }
];

let currentChatId = 'bot';

document.addEventListener('DOMContentLoaded', () => {
    const profileBtn = document.getElementById('navProfileBtn');
    
    if (role && profileBtn) {
        if (role === 'doctor') {
            profileBtn.href = '../doctor-dashboard/doctor-dashboard.html';
        } else {
            profileBtn.href = '../patient-dashboard/patient-dashboard.html';
        }
    }

    renderContacts();
    setupChatFromUrl();
});

function logout() {
    localStorage.removeItem('mediai_auth_role');
    window.location.href = '../login/login.html';
}

function renderContacts() {
    const list = document.getElementById('contactsList');
    list.innerHTML = '';
    
    contacts.forEach(c => {
        const isActive = c.id == currentChatId;
        const onlineClass = c.online ? 'bg-success' : 'bg-secondary';
        const docSpec = c.spec ? `<small class="text-muted d-block">${c.spec}</small>` : '';

        list.innerHTML += `
            <a href="#" class="list-group-item py-3 px-3 d-flex align-items-center gap-3 ${isActive ? 'bg-light border-start border-primary border-4' : 'border-0'}" onclick="switchChat('${c.id}')">
                <div class="position-relative">
                    <div class="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                        ${c.type === 'bot' ? '🤖' : '👨‍⚕️'}
                    </div>
                    <span class="position-absolute bottom-0 end-0 p-1 ${onlineClass} border border-white rounded-circle"></span>
                </div>
                <div>
                    <h6 class="mb-0 fw-bold text-dark">${c.name}</h6>
                    ${docSpec}
                </div>
            </a>
        `;
    });
}

function setupChatFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const docId = urlParams.get('doc');
    const isBot = urlParams.get('bot');
    
    if (docId) switchChat(docId);
    if (isBot) switchChat('bot');
}

function switchChat(id) {
    currentChatId = id;
    renderContacts();
    const contact = contacts.find(c => c.id == id);
    if(contact) {
        document.getElementById('chatHeaderName').textContent = contact.name;
        document.getElementById('chatHeaderStatus').textContent = contact.online 
            ? (document.documentElement.lang === 'ar' ? 'متصل' : 'Online')
            : (document.documentElement.lang === 'ar' ? 'غير متصل' : 'Offline');
        document.getElementById('onlineStatusIndicator').className = `position-absolute bottom-0 end-0 p-1 border border-light rounded-circle ${contact.online ? 'bg-success' : 'bg-secondary'}`;
        
        // Reset chat box
        const chatBox = document.getElementById('chatBox');
        chatBox.innerHTML = '';
        
        if(contact.type === 'bot') {
            chatBox.innerHTML = `
            <div class="chat-message received mb-3 d-flex flex-column align-items-start">
                <div class="message-bubble bg-white border text-dark p-3 rounded-4 shadow-sm" style="max-width: 75%;">
                    <p class="mb-0" data-lang="chat_ai_greeting">${translations[document.documentElement.lang || 'en']['chat_ai_greeting']}</p>
                </div>
                <span class="small text-muted mt-1 px-1">Just now</span>
            </div>`;
        }
    }
}

// Websocket / Messaging Mock
document.getElementById('chatForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if(!message) return;

    // Auth Check on Action
    const role = localStorage.getItem('mediai_auth_role');
    if (!role) {
        window.location.href = `../login/login.html?redirect=../chat/chat.html${currentChatId !== 'bot' ? '?doc=' + currentChatId : ''}`;
        return;
    }

    appendMessage('sent', message);
    input.value = '';

    // Mock Websocket reply
    if (currentChatId === 'bot') {
        showTyping();
        await new Promise(r => setTimeout(r, 1500));
        removeTyping();
        appendMessage('received', "I am the AI assistant. I've received your query: '" + message + "'. Please consult with a doctor for serious concerns.");
    } else {
        const contact = contacts.find(c => c.id == currentChatId);
        if(contact.online) {
            showTyping();
            await new Promise(r => setTimeout(r, 2000));
            removeTyping();
            appendMessage('received', `Hello, this is ${contact.name}. I will review your request shortly.`);
        }
    }
});

function appendMessage(type, text) {
    const chatBox = document.getElementById('chatBox');
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    const alignClass = type === 'sent' ? 'align-items-end' : 'align-items-start';
    const bgClass = type === 'sent' ? 'bg-primary text-white' : 'bg-white border text-dark';
    const marginClass = type === 'sent' ? 'ms-auto' : 'me-auto';
    
    // In RTL, end/start alignment needs special care, but bootstrap handles flex align mostly based on direction.
    
    chatBox.innerHTML += `
        <div class="chat-message ${type} mb-3 d-flex flex-column ${alignClass} ${marginClass}">
            <div class="message-bubble ${bgClass} p-3 rounded-4 shadow-sm" style="max-width: 75%;">
                <p class="mb-0">${text}</p>
            </div>
            <span class="small text-muted mt-1 px-1">${time}</span>
        </div>
    `;
    scrollToBottom();
}

function showTyping() {
    const chatBox = document.getElementById('chatBox');
    chatBox.innerHTML += `
        <div class="chat-message received typing-indicator-container mb-3 d-flex flex-column align-items-start" id="typingIndicatorBox">
            <div class="message-bubble bg-white border text-dark p-3 rounded-4 shadow-sm">
                <div class="typing-indicator"><span></span><span></span><span></span></div>
            </div>
        </div>
    `;
    scrollToBottom();
}

function removeTyping() {
    const typingBox = document.getElementById('typingIndicatorBox');
    if(typingBox) typingBox.remove();
}

function scrollToBottom() {
    const chatBox = document.getElementById('chatBox');
    chatBox.scrollTop = chatBox.scrollHeight;
}
