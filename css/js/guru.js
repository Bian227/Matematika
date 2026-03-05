// Guru Module
const Guru = {
    // Get all guru
    getAllGuru() {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        return users.filter(u => u.role === 'guru')
            .sort((a, b) => (a.absen || 0) - (b.absen || 0));
    },

    // Get guru by ID
    getGuruById(id) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        return users.find(u => u.role === 'guru' && u.id === id);
    },

    // Get guru statistics
    getStatistics() {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        const siswa = users.filter(u => u.role === 'siswa').length;
        const siswi = users.filter(u => u.role === 'siswi').length;
        const guru = users.filter(u => u.role === 'guru').length;
        
        const totalQuest = guruData.length;
        const totalSkor = guruData.reduce((sum, d) => sum + d.skor, 0);
        const rataRata = totalQuest > 0 ? (totalSkor / totalQuest).toFixed(2) : 0;
        const tertinggi = totalQuest > 0 ? Math.max(...guruData.map(d => d.skor)) : 0;
        const terendah = totalQuest > 0 ? Math.min(...guruData.map(d => d.skor)) : 0;
        
        // Statistik per materi
        const meanData = guruData.filter(d => d.materi === 'mean');
        const medianData = guruData.filter(d => d.materi === 'median');
        const modusData = guruData.filter(d => d.materi === 'modus');
        
        return {
            users: { siswa, siswi, guru, total: users.length },
            quest: {
                total: totalQuest,
                rataRata,
                tertinggi,
                terendah
            },
            perMateri: {
                mean: {
                    count: meanData.length,
                    rataRata: meanData.length > 0 ? (meanData.reduce((s, d) => s + d.skor, 0) / meanData.length).toFixed(2) : 0,
                    tertinggi: meanData.length > 0 ? Math.max(...meanData.map(d => d.skor)) : 0
                },
                median: {
                    count: medianData.length,
                    rataRata: medianData.length > 0 ? (medianData.reduce((s, d) => s + d.skor, 0) / medianData.length).toFixed(2) : 0,
                    tertinggi: medianData.length > 0 ? Math.max(...medianData.map(d => d.skor)) : 0
                },
                modus: {
                    count: modusData.length,
                    rataRata: modusData.length > 0 ? (modusData.reduce((s, d) => s + d.skor, 0) / modusData.length).toFixed(2) : 0,
                    tertinggi: modusData.length > 0 ? Math.max(...modusData.map(d => d.skor)) : 0
                }
            }
        };
    },

    // Get student ranking by materi
    getRankingByMateri(materi) {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const materiData = guruData.filter(d => d.materi === materi);
        
        const ranking = {};
        materiData.forEach(d => {
            if (!ranking[d.userId] || d.skor > ranking[d.userId].skor) {
                ranking[d.userId] = {
                    userId: d.userId,
                    nama: d.userName,
                    email: d.userEmail,
                    role: d.role,
                    skor: d.skor,
                    tanggal: d.tanggal
                };
            }
        });
        
        return Object.values(ranking).sort((a, b) => b.skor - a.skor);
    },

    // Get student list with their quest results
    getStudentsWithResults() {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        
        const students = users.filter(u => u.role === 'siswa' || u.role === 'siswi');
        
        return students.map(s => {
            const studentQuests = guruData.filter(d => d.userId === s.id);
            
            const questMean = studentQuests.find(d => d.materi === 'mean');
            const questMedian = studentQuests.find(d => d.materi === 'median');
            const questModus = studentQuests.find(d => d.materi === 'modus');
            
            return {
                ...s,
                quest: {
                    mean: questMean?.skor || null,
                    median: questMedian?.skor || null,
                    modus: questModus?.skor || null,
                },
                totalQuests: studentQuests.length,
                rataRata: studentQuests.length > 0 
                    ? (studentQuests.reduce((sum, d) => sum + d.skor, 0) / studentQuests.length).toFixed(2)
                    : 0
            };
        });
    },

    // Add custom quest
    addCustomQuest(materi, soalData) {
        const customQuests = JSON.parse(localStorage.getItem('customQuests') || '[]');
        
        const newQuest = {
            id: Date.now(),
            materi,
            ...soalData,
            createdAt: new Date().toISOString(),
            createdBy: Auth.getCurrentUser()?.nama
        };
        
        customQuests.push(newQuest);
        localStorage.setItem('customQuests', JSON.stringify(customQuests));
        
        // Add to quest database
        if (Quest.soalDatabase[materi]) {
            Quest.soalDatabase[materi].push({
                id: newQuest.id,
                soal: newQuest.soal,
                pilihan: newQuest.pilihan,
                jawaban: newQuest.jawaban,
                pembahasan: newQuest.pembahasan
            });
        }
        
        return newQuest;
    },

    // Get all custom quests
    getCustomQuests() {
        return JSON.parse(localStorage.getItem('customQuests') || '[]');
    },

    // Delete custom quest
    deleteCustomQuest(questId) {
        const customQuests = JSON.parse(localStorage.getItem('customQuests') || '[]');
        const filtered = customQuests.filter(q => q.id !== questId);
        localStorage.setItem('customQuests', JSON.stringify(filtered));
        
        // Also remove from quest database
        Object.keys(Quest.soalDatabase).forEach(materi => {
            Quest.soalDatabase[materi] = Quest.soalDatabase[materi].filter(q => q.id !== questId);
        });
        
        return true;
    },

    // Export data to CSV
    exportToCSV() {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        
        let csv = 'Nama,Email,Role,Materi,Nilai,Benar,Salah,Tanggal\n';
        
        guruData.forEach(d => {
            csv += `"${d.userName}",${d.userEmail},${d.role},${d.materi},${d.skor},${d.benar || 0},${d.salah || 0},${d.tanggal}\n`;
        });
        
        return csv;
    },

    // Download CSV
    downloadCSV() {
        const csv = this.exportToCSV();
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nilai_siswa_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    },

    // Reset student's quest
    resetStudentQuest(userId, materi) {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const filtered = guruData.filter(d => !(d.userId === userId && d.materi === materi));
        localStorage.setItem('guruData', JSON.stringify(filtered));
        
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        const filteredHistory = history.filter(h => !(h.userId === userId && h.materi === materi));
        localStorage.setItem('questHistory', JSON.stringify(filteredHistory));
        
        return true;
    }
};

window.Guru = Guru;