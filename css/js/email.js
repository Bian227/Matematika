// EmailJS Configuration
const EmailService = {
    init() {
        emailjs.init("_q5NaTSonPF9BMsCb");
        console.log("✅ EmailJS initialized");
    },

    async sendVerificationCode(email, name, code) {
        try {
            const response = await emailjs.send('service_96evdm8', 'template_b9dvcpp', {
                to_email: email,
                to_name: name,
                verification_code: code,
                from_name: 'MathEdu SMKN 12 Jakarta',
                reply_to: 'mbianalfiansyah5@gmail.com'
            });
            return { success: true, code };
        } catch (error) {
            console.log(`Demo Mode - Kode: ${code}`);
            localStorage.setItem('verificationCode', code);
            return { success: false, code, demo: true };
        }
    },

    generateVerificationCode() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
};

// Initialize
(function() {
    try {
        if (typeof emailjs !== 'undefined') {
            EmailService.init();
        }
    } catch (error) {
        console.error('EmailJS init error:', error);
    }
})();

window.EmailService = EmailService;
console.log('✅ Email.js loaded');