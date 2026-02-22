// ============================================
// وظائف التفاعل الأساسية
// ============================================

// 1. وظيفة الهمبرجر مينو
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
const navLinks = navMenu.querySelectorAll('a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 2. زر الاستدعاء للعمل (CTA Button)
const ctaButton = document.getElementById('ctaButton');
ctaButton.addEventListener('click', () => {
    showAlert('مرحباً بك في ضباء!\nشكراً لاهتمامك بمدينتنا الجميلة.');
});

// 3. زر الرسالة التفاعلية
const messageButton = document.getElementById('messageButton');
const messageDisplay = document.getElementById('messageDisplay');

messageButton.addEventListener('click', () => {
    displayMessage();
});

// دالة عرض الرسالة
function displayMessage() {
    const messages = [
        'ضباء تتمتع بموقع استراتيجي مهم على ساحل البحر الأحمر',
        'المدينة تشهد نهضة تنموية سريعة وحديثة',
        'كورنيش ضباء الجديد يعتبر من أجمل الواجهات البحرية',
        'ضباء هي البوابة الرسمية إلى مشروع نيوم الضخم',
        'تاريخ ضباء العريق يعكس عبق الماضي والحاضر المزدهر'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    messageDisplay.innerHTML = `<strong>💫 رسالة خاصة:</strong><br><br>${randomMessage}`;
    messageDisplay.classList.add('show');
    
    // إضافة تأثير بصري
    messageDisplay.style.animation = 'none';
    setTimeout(() => {
        messageDisplay.style.animation = 'slideIn 0.3s ease';
    }, 10);
}

// دالة عرض التنبيهات
function showAlert(message) {
    // استخدام alert بسيط أو يمكن إنشاء modal مخصص
    alert(message);
}

// ============================================
// تحسينات تجربة المستخدم
// ============================================

// 4. تأثير التمرير السلس (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 5. تأثير الظهور عند التمرير (Scroll Animation)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// تطبيق التأثير على عناصر معينة
document.querySelectorAll('.news-card, .contact-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ============================================
// تحسين محركات البحث (SEO)
// ============================================

// 6. إضافة معلومات SEO ديناميكية
function initSEO() {
    // العنوان موجود بالفعل في HTML
    // Meta description موجود بالفعل في HTML
    
    // يمكن إضافة structured data إذا لزم الأمر
    const schemaData = {
        "@context": "https://schema.org",
        "@type": "City",
        "name": "ضباء",
        "alternateName": "Duba",
        "description": "مدينة ساحلية حديثة في المملكة العربية السعودية",
        "location": {
            "@type": "Place",
            "address": {
                "@type": "PostalAddress",
                "addressCountry": "SA",
                "addressRegion": "Tabuk"
            }
        }
    };
    
    console.log('SEO Data:', schemaData);
}

// استدعاء دالة SEO عند تحميل الصفحة
window.addEventListener('load', initSEO);

// ============================================
// وظائف إضافية للتحسين
// ============================================

// 7. تتبع الأداء والتحليلات
function trackPageLoad() {
    const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
    console.log(`وقت تحميل الصفحة: ${loadTime}ms`);
}

window.addEventListener('load', trackPageLoad);

// 8. معالج الأخطاء
window.addEventListener('error', (event) => {
    console.error('خطأ:', event.error);
});

// ============================================
// تحسينات الأداء
// ============================================

// 9. تأخير تحميل الصور (Lazy Loading)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// معالج الاستجابة على تغيير حجم النافذة
// ============================================

// 10. إعادة ضبط القائمة عند تغيير حجم الشاشة
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// رسالة ترحيب في وحدة التحكم
// ============================================

console.log('%c🌊 مرحباً بك في مدينة ضباء 🌊', 'color: #0066cc; font-size: 16px; font-weight: bold;');
console.log('%cلؤلؤة البحر الأحمر', 'color: #00a8e8; font-size: 14px; font-style: italic;');
console.log('تم تطوير هذه الصفحة بعناية لتقديم أفضل تجربة للزوار');
