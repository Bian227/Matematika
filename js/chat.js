// Chat Module untuk Grup Diskusi
class ChatGroup {
    constructor(groupId, user) {
        this.groupId = groupId;
        this.user = user;
        this.messages = JSON.parse(localStorage.getItem(`chat_${groupId}`) || '[]');
        this.pinnedMessages = JSON.parse(localStorage.getItem(`pinned_${groupId}`) || '[]');
        this.voiceNotes = JSON.parse(localStorage.getItem(`voice_${groupId}`) || '[]');
    }

    // Kirim pesan teks
    sendMessage(text) {
        // Cek apakah di-mute
        if (localStorage.getItem('chatMuted') === 'true' && this.user.role !== 'guru') {
            Swal.fire({
                icon: 'warning',
                title: 'Grup Di-mute',
                text: 'Saat ini hanya guru yang dapat mengirim pesan',
                timer: 2000,
                showConfirmButton: false
            });
            return false;
        }

        const message = {
            id: Date.now(),
            userId: this.user.id,
            userName: this.user.nama,
            userRole: this.user.role,
            text: text,
            timestamp: new Date().toISOString(),
            type: 'text',
            pinned: false
        };

        this.messages.push(message);
        this.saveMessages();
        this.renderMessages();
        return true;
    }

    // Kirim voice note
    sendVoiceNote(audioBlob) {
        if (localStorage.getItem('chatMuted') === 'true' && this.user.role !== 'guru') {
            Swal.fire({
                icon: 'warning',
                title: 'Grup Di-mute',
                text: 'Saat ini hanya guru yang dapat mengirim pesan',
                timer: 2000,
                showConfirmButton: false
            });
            return false;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const message = {
                id: Date.now(),
                userId: this.user.id,
                userName: this.user.nama,
                userRole: this.user.role,
                audioData: reader.result,
                timestamp: new Date().toISOString(),
                type: 'voice',
                duration: '0:05',
                pinned: false
            };

            this.messages.push(message);
            this.saveMessages();
            this.renderMessages();
        };
        reader.readAsDataURL(audioBlob);
        return true;
    }

    // Sematkan pesan (hanya guru)
    pinMessage(messageId) {
        if (this.user.role !== 'guru') {
            Swal.fire({
                icon: 'error',
                title: 'Akses Ditolak',
                text: 'Hanya guru yang dapat menyematkan pesan'
            });
            return false;
        }

        const message = this.messages.find(m => m.id === messageId);
        if (message) {
            message.pinned = true;
            
            // Tambahkan ke pinned messages
            if (!this.pinnedMessages.find(p => p.id === messageId)) {
                this.pinnedMessages.push(message);
            }
            
            localStorage.setItem(`pinned_${this.groupId}`, JSON.stringify(this.pinnedMessages));
            this.saveMessages();
            this.renderPinnedMessages();
            
            Swal.fire({
                icon: 'success',
                title: 'Pesan Disematkan',
                text: 'Pesan berhasil disematkan',
                timer: 1500,
                showConfirmButton: false
            });
        }
        return true;
    }

    // Hapus sematan
    unpinMessage(messageId) {
        if (this.user.role !== 'guru') return false;
        
        this.pinnedMessages = this.pinnedMessages.filter(p => p.id !== messageId);
        localStorage.setItem(`pinned_${this.groupId}`, JSON.stringify(this.pinnedMessages));
        
        const message = this.messages.find(m => m.id === messageId);
        if (message) {
            message.pinned = false;
        }
        
        this.saveMessages();
        this.renderPinnedMessages();
        return true;
    }

    // Simpan pesan
    saveMessages() {
        localStorage.setItem(`chat_${this.groupId}`, JSON.stringify(this.messages));
    }

    // Render pesan
    renderMessages() {
        const container = document.getElementById('chatMessages');
        if (!container) return;

        const isMuted = localStorage.getItem('chatMuted') === 'true';

        container.innerHTML = this.messages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
            .map(msg => {
                const isMe = msg.userId === this.user.id;
                const time = new Date(msg.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
                
                if (msg.type === 'voice') {
                    return this.renderVoiceMessage(msg, isMe, time);
                } else {
                    return this.renderTextMessage(msg, isMe, time);
                }
            }).join('');
        
        // Scroll ke bawah
        container.scrollTop = container.scrollHeight;
    }

    // Render pesan teks
    renderTextMessage(msg, isMe, time) {
        const isPinned = msg.pinned;
        const pinButton = this.user.role === 'guru' ? `
            <button onclick="pinMessage(${msg.id})" class="text-gray-400 hover:text-yellow-600 ml-2" title="Sematkan">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                </svg>
            </button>
        ` : '';

        return `
            <div class="flex ${isMe ? 'justify-end' : 'justify-start'} mb-4">
                <div class="flex ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end max-w-[70%]">
                    ${!isMe ? `
                        <div class="flex-shrink-0 w-8 h-8 rounded-full ${msg.userRole === 'guru' ? 'bg-purple-500' : msg.userRole === 'siswa' ? 'bg-blue-500' : 'bg-pink-500'} text-white flex items-center justify-center mr-2">
                            ${msg.userName.charAt(0).toUpperCase()}
                        </div>
                    ` : ''}
                    <div class="relative group">
                        <div class="px-4 py-2 rounded-2xl ${isMe ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'} ${isPinned ? 'border-2 border-yellow-400' : ''} message-bubble">
                            <p class="text-sm font-semibold mb-1 ${isMe ? 'text-blue-100' : 'text-gray-700'}">
                                ${msg.userName} ${msg.userRole === 'guru' ? '👨‍🏫' : msg.userRole === 'siswa' ? '🧑' : '👩'}
                            </p>
                            <p class="text-sm">${msg.text}</p>
                            <p class="text-xs ${isMe ? 'text-blue-200' : 'text-gray-500'} text-right mt-1">
                                ${time}
                                ${isPinned ? ' 📌' : ''}
                            </p>
                        </div>
                        <div class="absolute ${isMe ? 'left-0 -translate-x-full' : 'right-0 translate-x-full'} top-1/2 -translate-y-1/2 hidden group-hover:flex items-center space-x-1">
                            ${pinButton}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Render voice note
    renderVoiceMessage(msg, isMe, time) {
        return `
            <div class="flex ${isMe ? 'justify-end' : 'justify-start'} mb-4">
                <div class="flex ${isMe ? 'flex-row-reverse' : 'flex-row'} items-end max-w-[70%]">
                    ${!isMe ? `
                        <div class="flex-shrink-0 w-8 h-8 rounded-full ${msg.userRole === 'guru' ? 'bg-purple-500' : msg.userRole === 'siswa' ? 'bg-blue-500' : 'bg-pink-500'} text-white flex items-center justify-center mr-2">
                            ${msg.userName.charAt(0).toUpperCase()}
                        </div>
                    ` : ''}
                    <div class="bg-gray-100 rounded-2xl p-3">
                        <div class="flex items-center space-x-3">
                            <button onclick="playVoiceNote('${msg.audioData}')" class="text-blue-600 hover:text-blue-700">
                                <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z"/>
                                </svg>
                            </button>
                            <div class="flex-1">
                                <div class="w-32 h-1 bg-gray-300 rounded-full">
                                    <div class="w-0 h-1 bg-blue-600 rounded-full"></div>
                                </div>
                                <p class="text-xs text-gray-500 mt-1">${msg.duration || '0:05'}</p>
                            </div>
                            <span class="text-xs text-gray-500">${time}</span>
                        </div>
                        <p class="text-xs text-gray-600 mt-1">${msg.userName} • Voice note</p>
                    </div>
                </div>
            </div>
        `;
    }

    // Render pesan sematan
    renderPinnedMessages() {
        const container = document.getElementById('pinnedMessages');
        const mainContainer = document.getElementById('pinnedMessagesContainer');
        
        if (!container) return;

        if (this.pinnedMessages.length > 0) {
            mainContainer.classList.remove('hidden');
            container.innerHTML = this.pinnedMessages.map(msg => `
                <div class="flex items-start justify-between bg-white p-3 rounded-lg shadow-sm pinned-message">
                    <div class="flex-1">
                        <p class="text-xs font-semibold text-gray-700">
                            ${msg.userName} • ${new Date(msg.timestamp).toLocaleTimeString('id-ID')}
                        </p>
                        <p class="text-sm text-gray-600 mt-1">${msg.text || '[Voice Note]'}</p>
                    </div>
                    ${this.user.role === 'guru' ? `
                        <button onclick="unpinMessage(${msg.id})" class="text-red-500 hover:text-red-700 ml-2">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    ` : ''}
                </div>
            `).join('');
        } else {
            mainContainer.classList.add('hidden');
        }
    }

    // Update jumlah anggota online
    updateMemberCount() {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const students = users.filter(u => u.role === 'siswa' || u.role === 'siswi').length;
        const teachers = users.filter(u => u.role === 'guru').length;
        
        const countElement = document.getElementById('memberCount');
        if (countElement) {
            countElement.innerHTML = `${students} siswa • ${teachers} guru online`;
        }
    }

    // Load chat
    loadMessages() {
        this.renderMessages();
        this.renderPinnedMessages();
    }
}

// Fungsi global untuk play voice note
window.playVoiceNote = function(audioData) {
    const audio = new Audio(audioData);
    audio.play();
};

window.pinMessage = function(messageId) {
    if (window.chat) {
        window.chat.pinMessage(messageId);
    }
};

window.unpinMessage = function(messageId) {
    if (window.chat) {
        window.chat.unpinMessage(messageId);
    }
};

// Export
window.ChatGroup = ChatGroup;