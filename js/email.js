// EmailJS Configuration
const EmailService = {
    init() {
        emailjs.init("_q5NaTSonPF9BMsCb");
        console.log("✅ EmailJS initialized");
    },

    async sendVerificationCode(email, name, code) {
        try {
            // KIRIM KE EMAIL - TIDAK TAMPIL DI ALERT
            const response = await emailjs.send('service_96evdm8', 'template_b9dvcpp', {
                to_email: email,
                to_name: name,
                verification_code: code,
                from_name: 'MathEdu SMKN 12 Jakarta',
                reply_to: 'mbianalfiansyah5@gmail.com',
                subject: '🔐 Kode Verifikasi Guru MathEdu'
            });
            
            console.log('✅ Email terkirim ke:', email);
            
            // SIMPAN KODE DI LOCALSTORAGE UNTUK VERIFIKASI
            localStorage.setItem('pendingVerification', JSON.stringify({
                email: email,
                code: code,
                timestamp: new Date().toISOString()
            }));
            
            // TAMPILKAN NOTIF DI TENGAH - TANPA KODE
            Swal.fire({
                icon: 'success',
                title: '📧 Kode Verifikasi Terkirim!',
                html: `
                    <div class="text-center">
                        <p class="text-lg mb-4">Silakan cek email Anda</p>
                        <p class="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                            <span class="font-semibold">${email}</span>
                        </p>
                        <p class="text-xs text-gray-500 mt-4">
                            Kode verifikasi telah dikirim ke email di atas
                        </p>
                    </div>
                `,
                confirmButtonText: 'OK',
                confirmButtonColor: '#3B82F6'
            });
            
            return { success: true, code };
            
        } catch (error) {
            console.error('❌ EmailJS Error:', error);
            
            // FALLBACK - TETAP TIDAK TAMPILKAN KODE
            localStorage.setItem('pendingVerification', JSON.stringify({
                email: email,
                code: code,
                timestamp: new Date().toISOString()
            }));
            
            Swal.fire({
                icon: 'warning',
                title: '⚠️ Mode Demo',
                html: `
                    <div class="text-center">
                        <p class="text-lg mb-2">Gagal mengirim email</p>
                        <p class="text-sm text-gray-600 mb-4">Silakan gunakan akun demo</p>
                        <div class="bg-yellow-50 p-4 rounded-lg">
                            <p class="text-xs text-gray-700">Email demo: mbianalfiansyah5@gmail.com</p>
                            <p class="text-xs text-gray-700 mt-1">Kode: <span class="font-mono font-bold">123456</span></p>
                        </div>
                    </div>
                `,
                confirmButtonText: 'OK',
                confirmButtonColor: '#3B82F6'
            });
            
            return { success: false, code, demo: true };
        }
    },

    async resendVerificationCode(email) {
        const pending = JSON.parse(localStorage.getItem('pendingTeacher') || '{}');
        if (pending.email === email) {
            const newCode = Math.floor(100000 + Math.random() * 900000).toString();
            pending.verificationCode = newCode;
            localStorage.setItem('pendingTeacher', JSON.stringify(pending));
            
            // KIRIM ULANG KE EMAIL
            return await this.sendVerificationCode(email, pending.nama, newCode);
        }
        throw new Error('Email tidak ditemukan');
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