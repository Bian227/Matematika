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

    deleteUser(userId) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const filtered = users.filter(u => u.id !== userId);
        localStorage.setItem('users', JSON.stringify(filtered));
        return true;
    }
};

window.Auth = Auth;
console.log('✅ Auth.js loaded');