document.addEventListener("DOMContentLoaded", () => {
    // 1. تفاعل قائمة الموبايل
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
        });
    }

    // 2. تبديل الوضع الليلي / النهاري وحفظه بأمان
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
        const storage = {
            get(key) {
                try {
                    return window.localStorage.getItem(key);
                } catch {
                    return null;
                }
            },
            set(key, value) {
                try {
                    window.localStorage.setItem(key, value);
                } catch {
                    // تجاهل الخطأ في حال القيود
                }
            }
        };

        const updateThemeLabel = () => {
            const isDark = document.body.classList.contains("dark-mode");
            themeToggle.textContent = isDark ? "☀️ نهاري" : "🌙 ليلي";
        };

        if (storage.get("cvTheme") === "dark") {
            document.body.classList.add("dark-mode");
        }
        updateThemeLabel();

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            storage.set("cvTheme", isDark ? "dark" : "light");
            updateThemeLabel();
        });
    }

    // 3. التحقق من نموذج التواصل عند الإرسال
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                formFeedback.textContent = "يرجى تعبئة جميع الحقول المطلوبة.";
                formFeedback.className = "form-feedback error";
                return;
            }

            formFeedback.textContent = "شكراً لتواصلك يا " + name + "! تم استلام رسالتك بنجاح.";
            formFeedback.className = "form-feedback success";
            contactForm.reset();
        });
    }
});



