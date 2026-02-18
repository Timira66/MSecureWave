const translations = {
    en: {
        nav_home: "Home",
        nav_how: "How to Use",
        nav_features: "Features",
        nav_contact: "Contact",
        hero_badge: "Next Generation Security",
        hero_title: "Fast. Secure. Unlimited Internet Freedom.",
        hero_desc: "The world's most advanced VPN with military-grade encryption and ultra-fast servers worldwide.",
        hero_btn: "Get Secured Now",
        sec_configs: "Available Configurations",
        sec_configs_desc: "Download the latest high-speed .ehi files for your favorite platforms.",
        how_title: "How to Use",
        how_step1_title: "Method 1: Import from File",
        how_step1_desc: "1. Download .ehi file\n2. Open HTTP Injector\n3. Tap 3 dots (⋮)\n4. Tap Import Config\n5. Choose Import From Storage\n6. Select .ehi file\n7. Enter password\n8. Tap CONNECT",
        feature_title: "Premium Features",
        feature_1_title: "Ultra Fast Servers",
        feature_1_desc: "Experience speeds up to 10Gbps with our low-latency global network.",
        feature_2_title: "Military Grade Encryption",
        feature_2_desc: "AES-256 bit encryption keeps your data safe from prying eyes.",
        feature_3_title: "No Logs Policy",
        feature_3_desc: "We never track, collect, or share your private data. Ever.",
        pricing_title: "Flexible Plans",
        pricing_free: "Free",
        pricing_pro: "Pro",
        pricing_ultra: "Ultra",
        contact_title: "Get in Touch",
        copyright: "© 2026 SecureWave VPN. All rights reserved."
    },
    si: {
        nav_home: "මුල් පිටුව",
        nav_how: "භාවිතා කරන ආකාරය",
        nav_features: "විශේෂාංග",
        nav_contact: "සම්බන්ධ වන්න",
        hero_badge: "ඊළඟ පරම්පරාවේ ආරක්ෂාව",
        hero_title: "වේගවත්. ආරක්ෂිත. සීමාවෙන් තොර අන්තර්ජාල නිදහස.",
        hero_desc: "මිලිටරි මට්ටමේ සංකේතනය සහ ලොව පුරා ඉතා වේගවත් සේවාදායකයන් සහිත ලොව දියුණුම VPN එක.",
        hero_btn: "දැන්ම සම්බන්ධ වන්න",
        sec_configs: "පවතින සැකසුම් (Configurations)",
        sec_configs_desc: "ඔබගේ ප්‍රියතම වේදිකාවන් සඳහා නවතම අධිවේගී .ehi ගොනු බාගත කරන්න.",
        how_title: "භාවිතා කරන ආකාරය",
        how_step1_title: "ක්‍රමය 1: ගොනුවෙන් ආනයනය කරන්න",
        how_step1_desc: "1. .ehi ගොනුව බාගන්න\n2. HTTP Injector විවෘත කරන්න\n3. තිත් 3 (⋮) තට්ටු කරන්න\n4. Import Config තට්ටු කරන්න\n5. Import From Storage තෝරන්න\n6. .ehi ගොනුව තෝරන්න\n7. මුරපදය ඇතුළත් කරන්න\n8. CONNECT තට්ටු කරන්න",
        feature_title: "ප්‍රධාන විශේෂාංග",
        feature_1_title: "අති වේගවත් සේවාදායකයන්",
        feature_1_desc: "අපගේ ගෝලීය ජාලය සමඟ 10Gbps දක්වා වේගයක් අත්විඳින්න.",
        feature_2_title: "මිලිටරි මට්ටමේ සංකේතනය",
        feature_2_desc: "AES-256 bit සංකේතනය ඔබගේ දත්ත රහසිගතව තබා ගනී.",
        feature_3_title: "දත්ත සටහන් නොකිරීමේ ප්‍රතිපත්තිය",
        feature_3_desc: "අපි කිසිවිටෙකත් ඔබගේ පෞද්ගලික දත්ත නිරීක්ෂණය හෝ බෙදා නොගනිමු.",
        pricing_title: "පැකේජ",
        pricing_free: "නොමිලේ",
        pricing_pro: "ප්‍රෝ",
        pricing_ultra: "අල්ට්‍රා",
        contact_title: "සම්බන්ධ වන්න",
        copyright: "© 2026 SecureWave VPN. සියලුම හිමිකම් ඇවිරිණි."
    }
};

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'si' : 'en';
    updateContent();
    document.querySelector('.lang-toggle').innerText = currentLang === 'en' ? 'EN | SI' : 'SI | EN';
    localStorage.setItem('preferredLang', currentLang);
}

function updateContent() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[currentLang][key];
            } else {
                el.innerText = translations[currentLang][key];
            }
        }
    });
}

// Animation observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Load config files (In a real app, this would be an API call)
    const ehiFiles = [
        { name: 'facebook.com.ehi', icon: '🌐' },
        { name: 'whatsapp.net.ehi', icon: '💬' },
        { name: 'youtube.com.ehi', icon: '🎬' },
        { name: 'zoom.us.ehi', icon: '📹' }
    ];

    const configGrid = document.getElementById('configGrid');
    if (configGrid) {
        ehiFiles.forEach(file => {
            const card = document.createElement('div');
            card.className = 'glass config-card';
            card.innerHTML = `
                <div class="config-info">
                    <div class="config-icon">${file.icon}</div>
                    <div class="config-name">${file.name}</div>
                </div>
                <a href="${file.name}" download class="download-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </a>
            `;
            configGrid.appendChild(card);
        });
    }

    // Initialize animations
    const animatedElements = document.querySelectorAll('[data-anime]');
    animatedElements.forEach(el => observer.observe(el));

    // Handle initial language
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang) {
        currentLang = savedLang;
        updateContent();
        document.querySelector('.lang-toggle').innerText = currentLang === 'en' ? 'EN | SI' : 'SI | EN';
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
