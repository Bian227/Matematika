// Authentication Module
const Auth = {
    // Get current user
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser'));
    },

    // Set current user
    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },

    // Logout
    logout() {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    },

    // Register user
    register(userData) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        if (users.some(u => u.email === userData.email)) {
            throw new Error('Email sudah terdaftar!');
        }

        const sameRole = users.filter(u => u.role === userData.role);
        const absen = sameRole.length + 1;

        const newUser = {
            id: Date.now(),
            ...userData,
            absen,
            verified: userData.role !== 'guru',
            tanggalDaftar: new Date().toISOString(),
            lastLogin: null
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        return newUser;
    },

    // Login
    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            user.lastLogin = new Date().toISOString();
            localStorage.setItem('users', JSON.stringify(users));
            this.setCurrentUser(user);
            return user;
        }
        throw new Error('Email atau password salah!');
    },

    // Verify teacher
    verifyTeacher(email, code) {
        const pending = JSON.parse(localStorage.getItem('pendingTeacher') || '{}');
        
        if (pending.email === email && pending.verificationCode === code) {
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const newTeacher = {
                id: Date.now(),
                nama: pending.nama,
                email: pending.email,
                password: pending.password,
                role: 'guru',
                verified: true,
                absen: users.filter(u => u.role === 'guru').length + 1,
                tanggalDaftar: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            };
            users.push(newTeacher);
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.removeItem('pendingTeacher');
            this.setCurrentUser(newTeacher);
            return newTeacher;
        }
        throw new Error('Kode verifikasi salah!');
    },

    // Update user
    updateUser(userId, updatedData) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const index = users.findIndex(u => u.id == userId);
        
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedData };
            localStorage.setItem('users', JSON.stringify(users));
            
            // Update current user jika sedang login
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id == userId) {
                this.setCurrentUser(users[index]);
            }
            
            return users[index];
        }
        return null;
    },

    // Delete user
    deleteUser(userId) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const filtered = users.filter(u => u.id != userId);
        localStorage.setItem('users', JSON.stringify(filtered));
        
        // Hapus juga history quest user
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        const filteredHistory = history.filter(h => h.userId != userId);
        localStorage.setItem('questHistory', JSON.stringify(filteredHistory));
        
        // Hapus dari guruData
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const filteredGuruData = guruData.filter(d => d.userId != userId);
        localStorage.setItem('guruData', JSON.stringify(filteredGuruData));
        
        return true;
    },

    // ============================================
    // ✅ FUNGSI RESET DATA (HAPUS SEMUA SISWA & GURU)
    // ============================================
    resetAllData() {
        // Hapus semua data users
        localStorage.removeItem('users');
        
        // Hapus semua data quest history
        localStorage.removeItem('questHistory');
        
        // Hapus semua data custom quests
        localStorage.removeItem('customQuests');
        
        // Hapus data guru
        localStorage.removeItem('guruData');
        
        // Hapus data diskusi
        localStorage.removeItem('chat_matematika_11');
        localStorage.removeItem('chat_messages');
        
        // Hapus data notifikasi
        localStorage.removeItem('notifications');
        localStorage.removeItem('readNotifications');
        
        // Hapus data ranking
        localStorage.removeItem('rankingData');
        
        // Hapus data pending teacher
        localStorage.removeItem('pendingTeacher');
        
        // Hapus current user
        localStorage.removeItem('currentUser');
        
        console.log('✅ Semua data siswa dan guru telah dihapus');
        
        // Tampilkan alert sukses
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'Reset Berhasil!',
                text: 'Semua data telah dihapus',
                timer: 2000,
                showConfirmButton: false
            }).then(() => {
                window.location.href = 'index.html';
            });
        } else {
            alert('Semua data telah dihapus!');
            window.location.href = 'index.html';
        }
    },

    // Fungsi untuk reset dari console
    resetFromConsole() {
        const confirmReset = confirm('⚠️ PERINGATAN: Semua data siswa dan guru akan dihapus permanen! Lanjutkan?');
        if (confirmReset) {
            this.resetAllData();
        }
    },

    // Hanya hapus data siswa (siswa & siswi)
    resetSiswaOnly() {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const guruOnly = users.filter(u => u.role === 'guru');
        
        localStorage.setItem('users', JSON.stringify(guruOnly));
        
        // Hapus history quest siswa
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        const guruHistory = history.filter(h => {
            const user = guruOnly.find(u => u.id == h.userId);
            return user;
        });
        localStorage.setItem('questHistory', JSON.stringify(guruHistory));
        
        // Hapus guruData siswa
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const guruDataFiltered = guruData.filter(d => {
            const user = guruOnly.find(u => u.id == d.userId);
            return user;
        });
        localStorage.setItem('guruData', JSON.stringify(guruDataFiltered));
        
        console.log('✅ Data siswa telah dihapus');
        
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Data siswa telah dihapus',
                timer: 1500,
                showConfirmButton: false
            });
        }
    },

    // Hanya hapus data guru
    resetGuruOnly() {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const siswaOnly = users.filter(u => u.role !== 'guru');
        
        localStorage.setItem('users', JSON.stringify(siswaOnly));
        
        console.log('✅ Data guru telah dihapus');
        
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'success',
                title: 'Berhasil!',
                text: 'Data guru telah dihapus',
                timer: 1500,
                showConfirmButton: false
            });
        }
    },

    // Lihat statistik data
    getStats() {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        const customQuests = JSON.parse(localStorage.getItem('customQuests') || '[]');
        
        return {
            totalSiswa: users.filter(u => u.role === 'siswa' || u.role === 'siswi').length,
            totalGuru: users.filter(u => u.role === 'guru').length,
            totalHistory: history.length,
            totalCustomQuests: customQuests.length,
            users: users,
            history: history
        };
    }
};

window.Auth = Auth;
console.log('✅ Auth.js loaded');