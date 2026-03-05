// Notification Module
const Notification = {
    // Get all notifications
    getAll() {
        return JSON.parse(localStorage.getItem('notifications') || '[]');
    },

    // Get notifications for user
    getUserNotifications(user) {
        const notifications = this.getAll();
        const readNotif = JSON.parse(localStorage.getItem('readNotifications') || '[]');
        
        return notifications
            .filter(n => 
                n.target === 'all' || 
                n.target === user.role ||
                (user.role.includes('siswa') && n.target === 'siswa') ||
                (user.role.includes('siswi') && n.target === 'siswi')
            )
            .map(n => ({
                ...n,
                isRead: readNotif.includes(n.id)
            }))
            .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    },

    // Get unread count
    getUnreadCount(user) {
        const notifications = this.getUserNotifications(user);
        return notifications.filter(n => !n.isRead).length;
    },

    // Add notification
    add(judul, pesan, target) {
        const notifications = this.getAll();
        
        const newNotif = {
            id: Date.now(),
            judul,
            pesan,
            target,
            tanggal: new Date().toISOString(),
            pengirim: Auth.getCurrentUser()?.nama || 'System'
        };
        
        notifications.push(newNotif);
        localStorage.setItem('notifications', JSON.stringify(notifications));
        
        return newNotif;
    },

    // Mark as read
    markAsRead(notifId) {
        const readNotif = JSON.parse(localStorage.getItem('readNotifications') || '[]');
        
        if (!readNotif.includes(notifId)) {
            readNotif.push(notifId);
            localStorage.setItem('readNotifications', JSON.stringify(readNotif));
        }
        
        return true;
    },

    // Mark all as read
    markAllAsRead(user) {
        const notifications = this.getUserNotifications(user);
        const readNotif = JSON.parse(localStorage.getItem('readNotifications') || '[]');
        
        notifications.forEach(n => {
            if (!readNotif.includes(n.id)) {
                readNotif.push(n.id);
            }
        });
        
        localStorage.setItem('readNotifications', JSON.stringify(readNotif));
        
        return true;
    },

    // Delete notification
    delete(notifId) {
        const notifications = this.getAll();
        const filtered = notifications.filter(n => n.id !== notifId);
        localStorage.setItem('notifications', JSON.stringify(filtered));
        
        // Also remove from read list
        const readNotif = JSON.parse(localStorage.getItem('readNotifications') || '[]');
        const filteredRead = readNotif.filter(id => id !== notifId);
        localStorage.setItem('readNotifications', JSON.stringify(filteredRead));
        
        return true;
    },

    // Clear all notifications
    clearAll() {
        localStorage.setItem('notifications', '[]');
        localStorage.setItem('readNotifications', '[]');
        return true;
    },

    // Render notification dropdown
    renderDropdown(user) {
        const notifications = this.getUserNotifications(user);
        const unreadCount = this.getUnreadCount(user);
        
        let html = '';
        
        if (notifications.length === 0) {
            html = '<p class="text-gray-500 text-center py-4">Tidak ada notifikasi</p>';
        } else {
            html = notifications.slice(0, 5).map(n => `
                <div class="p-3 hover:bg-gray-50 rounded-lg cursor-pointer ${!n.isRead ? 'bg-blue-50' : ''}" 
                     onclick="Notification.markAsReadAndClick(${n.id})">
                    <p class="font-semibold text-sm ${!n.isRead ? 'text-blue-800' : 'text-gray-800'}">
                        ${n.judul}
                    </p>
                    <p class="text-xs text-gray-600 mt-1">${n.pesan}</p>
                    <div class="flex justify-between items-center mt-2">
                        <span class="text-xs text-gray-400">
                            ${new Date(n.tanggal).toLocaleTimeString('id-ID')}
                        </span>
                        ${!n.isRead ? '<span class="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">Baru</span>' : ''}
                    </div>
                </div>
            `).join('');
            
            if (notifications.length > 5) {
                html += `
                    <div class="p-3 text-center border-t">
                        <a href="history.html" class="text-sm text-blue-600 hover:text-blue-700">
                            Lihat semua (${notifications.length})
                        </a>
                    </div>
                `;
            }
        }
        
        return { html, unreadCount };
    },

    // Mark as read and open link
    markAsReadAndClick(notifId) {
        this.markAsRead(notifId);
        // Refresh notification badge
        if (window.updateNotificationBadge) {
            window.updateNotificationBadge();
        }
    },

    // Send notification to all students
    sendToAllStudents(judul, pesan) {
        return this.add(judul, pesan, 'all');
    },

    // Send notification to male students
    sendToSiswa(judul, pesan) {
        return this.add(judul, pesan, 'siswa');
    },

    // Send notification to female students
    sendToSiswi(judul, pesan) {
        return this.add(judul, pesan, 'siswi');
    }
};

window.Notification = Notification;