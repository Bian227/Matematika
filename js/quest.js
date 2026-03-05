// Quest Module
const Quest = {
    // Database soal lengkap
    soalDatabase: {
        mean: [
            {
                id: 1,
                soal: "Nilai ulangan Andi: 85, 90, 78, 92, 88. Berapakah mean dari data tersebut?",
                pilihan: ["86.2", "86.6", "87.0", "87.4"],
                jawaban: 1,
                pembahasan: "Mean = (85+90+78+92+88)/5 = 433/5 = 86.6"
            },
            {
                id: 2,
                soal: "Data: 75, 80, 85, 90, 95. Berapa nilai rata-ratanya?",
                pilihan: ["80", "83", "85", "88"],
                jawaban: 2,
                pembahasan: "Mean = (75+80+85+90+95)/5 = 425/5 = 85"
            },
            {
                id: 3,
                soal: "Berat badan 5 siswa: 45, 48, 50, 52, 55 kg. Rata-rata berat badan adalah...",
                pilihan: ["48 kg", "49 kg", "50 kg", "51 kg"],
                jawaban: 2,
                pembahasan: "Mean = (45+48+50+52+55)/5 = 250/5 = 50 kg"
            },
            {
                id: 4,
                soal: "Nilai matematika: 7,8,6,9,7,8,10,6,5. Mean dari data tersebut adalah...",
                pilihan: ["7.1", "7.3", "7.5", "7.7"],
                jawaban: 1,
                pembahasan: "Mean = (7+8+6+9+7+8+10+6+5)/9 = 66/9 = 7.3"
            },
            {
                id: 5,
                soal: "Data tinggi badan: 160, 165, 170, 175, 180 cm. Rata-rata tinggi adalah...",
                pilihan: ["165 cm", "168 cm", "170 cm", "172 cm"],
                jawaban: 2,
                pembahasan: "Mean = (160+165+170+175+180)/5 = 850/5 = 170 cm"
            },
            {
                id: 6,
                soal: "Hasil panen (kg): 50, 55, 60, 65, 70. Rata-rata hasil panen adalah...",
                pilihan: ["55 kg", "60 kg", "65 kg", "70 kg"],
                jawaban: 1,
                pembahasan: "Mean = (50+55+60+65+70)/5 = 300/5 = 60 kg"
            },
            {
                id: 7,
                soal: "Nilai ulangan: 80,85,90,75,70,95. Berapa mean-nya?",
                pilihan: ["80.5", "82.5", "85.5", "87.5"],
                jawaban: 1,
                pembahasan: "Mean = (80+85+90+75+70+95)/6 = 495/6 = 82.5"
            },
            {
                id: 8,
                soal: "Suhu ruangan (°C): 25,26,27,28,29,30. Rata-rata suhu adalah...",
                pilihan: ["27°C", "27.5°C", "28°C", "28.5°C"],
                jawaban: 1,
                pembahasan: "Mean = (25+26+27+28+29+30)/6 = 165/6 = 27.5°C"
            },
            {
                id: 9,
                soal: "Data: 10,20,30,40,50. Mean dari data tersebut adalah...",
                pilihan: ["25", "30", "35", "40"],
                jawaban: 1,
                pembahasan: "Mean = (10+20+30+40+50)/5 = 150/5 = 30"
            },
            {
                id: 10,
                soal: "Berat apel (gram): 100,150,200,250,300. Rata-rata berat apel adalah...",
                pilihan: ["180 g", "200 g", "220 g", "250 g"],
                jawaban: 1,
                pembahasan: "Mean = (100+150+200+250+300)/5 = 1000/5 = 200 g"
            }
        ],
        median: [
            {
                id: 1,
                soal: "Data: 5,6,6,7,7,8,8,9,10. Median dari data tersebut adalah...",
                pilihan: ["6", "7", "8", "9"],
                jawaban: 1,
                pembahasan: "Data ganjil (n=9), median data ke-5 = 7"
            },
            {
                id: 2,
                soal: "Data: 2,4,6,8,10,12. Berapakah mediannya?",
                pilihan: ["6", "7", "8", "9"],
                jawaban: 1,
                pembahasan: "Data genap, median = (6+8)/2 = 7"
            },
            {
                id: 3,
                soal: "Nilai ulangan: 70,75,80,85,90,95. Median dari data tersebut...",
                pilihan: ["80", "82.5", "85", "87.5"],
                jawaban: 1,
                pembahasan: "Median = (80+85)/2 = 82.5"
            },
            {
                id: 4,
                soal: "Data: 15,18,20,22,25,27,30. Median adalah...",
                pilihan: ["20", "22", "25", "27"],
                jawaban: 1,
                pembahasan: "Data ganjil (n=7), median data ke-4 = 22"
            },
            {
                id: 5,
                soal: "Berat badan: 50,52,55,58,60,62,65 kg. Median berat badan...",
                pilihan: ["55 kg", "58 kg", "60 kg", "62 kg"],
                jawaban: 1,
                pembahasan: "Median = data ke-4 = 58 kg"
            },
            {
                id: 6,
                soal: "Data: 3,4,5,5,6,7,8,8,9. Tentukan median!",
                pilihan: ["5", "6", "7", "8"],
                jawaban: 1,
                pembahasan: "Data ganjil (n=9), median data ke-5 = 6"
            },
            {
                id: 7,
                soal: "Nilai: 60,65,70,75,80,85. Median nilai adalah...",
                pilihan: ["70", "72.5", "75", "77.5"],
                jawaban: 1,
                pembahasan: "Median = (70+75)/2 = 72.5"
            },
            {
                id: 8,
                soal: "Data: 100,200,300,400,500,600. Median adalah...",
                pilihan: ["300", "350", "400", "450"],
                jawaban: 1,
                pembahasan: "Median = (300+400)/2 = 350"
            },
            {
                id: 9,
                soal: "Tinggi badan: 150,155,160,165,170,175,180 cm. Median...",
                pilihan: ["160 cm", "165 cm", "170 cm", "175 cm"],
                jawaban: 1,
                pembahasan: "Median = data ke-4 = 165 cm"
            },
            {
                id: 10,
                soal: "Data: 1,2,3,4,5,6,7,8,9,10. Tentukan median!",
                pilihan: ["5", "5.5", "6", "6.5"],
                jawaban: 1,
                pembahasan: "Median = (5+6)/2 = 5.5"
            }
        ],
        modus: [
            {
                id: 1,
                soal: "Data: 4,5,6,6,7,7,7,8,9. Modus dari data tersebut adalah...",
                pilihan: ["6", "7", "8", "9"],
                jawaban: 1,
                pembahasan: "Nilai 7 muncul 3 kali (tertinggi)"
            },
            {
                id: 2,
                soal: "Data: 2,2,3,4,4,4,5,5,6. Modus data adalah...",
                pilihan: ["2", "3", "4", "5"],
                jawaban: 2,
                pembahasan: "Nilai 4 muncul 3 kali"
            },
            {
                id: 3,
                soal: "Data: merah, biru, merah, hijau, merah, biru, kuning. Modus warna...",
                pilihan: ["Merah", "Biru", "Hijau", "Kuning"],
                jawaban: 0,
                pembahasan: "Merah muncul 3 kali"
            },
            {
                id: 4,
                soal: "Nilai: 80,85,85,90,90,90,95. Modus nilai...",
                pilihan: ["85", "90", "95", "80"],
                jawaban: 1,
                pembahasan: "Nilai 90 muncul 3 kali"
            },
            {
                id: 5,
                soal: "Data: 1,1,2,3,3,4,5,5,5,6. Modus...",
                pilihan: ["1", "3", "5", "6"],
                jawaban: 2,
                pembahasan: "Nilai 5 muncul 3 kali"
            },
            {
                id: 6,
                soal: "Data: A,A,B,B,B,C,C,C,C,D. Modus adalah...",
                pilihan: ["A", "B", "C", "D"],
                jawaban: 2,
                pembahasan: "C muncul 4 kali"
            },
            {
                id: 7,
                soal: "Nilai: 70,75,75,80,80,80,85,85,90. Modus...",
                pilihan: ["75", "80", "85", "90"],
                jawaban: 1,
                pembahasan: "80 muncul 3 kali"
            },
            {
                id: 8,
                soal: "Data: 10,12,12,14,14,14,16,16,18,20. Modus...",
                pilihan: ["12", "14", "16", "18"],
                jawaban: 1,
                pembahasan: "14 muncul 3 kali"
            },
            {
                id: 9,
                soal: "Warna mobil: hitam, putih, hitam, silver, putih, hitam, merah. Modus...",
                pilihan: ["Hitam", "Putih", "Silver", "Merah"],
                jawaban: 0,
                pembahasan: "Hitam muncul 3 kali"
            },
            {
                id: 10,
                soal: "Data: 3,3,5,5,7,7,9,9. Modus data adalah...",
                pilihan: ["3 dan 5", "5 dan 7", "7 dan 9", "Tidak ada"],
                jawaban: 3,
                pembahasan: "Semua nilai muncul 2 kali, tidak ada modus"
            }
        ]
    },

    // Audio elements
    correctSound: null,
    wrongSound: null,

    // Initialize audio
    initAudio() {
        this.correctSound = new Audio('audio/correct.mp3');
        this.wrongSound = new Audio('audio/wrong.mp3');
        
        // Fallback jika file tidak ada
        this.correctSound.onerror = () => {
            this.correctSound = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
        };
        this.wrongSound.onerror = () => {
            this.wrongSound = new Audio('https://www.soundjay.com/misc/sounds/buzzer-3.mp3');
        };
    },

    // Play sound
    playSound(type) {
        try {
            if (type === 'correct' && this.correctSound) {
                this.correctSound.play();
            } else if (type === 'wrong' && this.wrongSound) {
                this.wrongSound.play();
            }
        } catch (e) {
            console.log('Audio playback failed:', e);
        }
    },

    // Check if user has completed quest
    hasCompletedQuest(userId, materi) {
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        return history.some(h => h.userId == userId && h.materi === materi);
    },

    // Get user's quest result
    getUserQuestResult(userId, materi) {
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        return history.find(h => h.userId == userId && h.materi === materi);
    },

    // Save quest result
    saveQuestResult(userId, userName, userEmail, role, materi, jawaban, skor, benarCount, isCustom = false) {
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        
        // Cek apakah sudah pernah mengerjakan
        const existingIndex = history.findIndex(h => 
            h.userId == userId && h.materi === materi && h.isCustom === isCustom
        );

        const newEntry = {
            id: Date.now(),
            userId,
            userName,
            userEmail,
            role,
            materi: isCustom ? `custom_${materi}` : materi,
            isCustom: isCustom,
            skor: Math.round(skor),
            jawaban: [...jawaban],
            benar: benarCount,
            salah: (isCustom ? jawaban.length : 10) - benarCount,
            totalSoal: isCustom ? jawaban.length : 10,
            tanggal: new Date().toISOString(),
            waktuPengerjaan: new Date().toLocaleString('id-ID')
        };

        if (existingIndex !== -1) {
            // Update nilai yang sudah ada
            history[existingIndex] = newEntry;
        } else {
            history.push(newEntry);
        }

        localStorage.setItem('questHistory', JSON.stringify(history));

        // Simpan ke guruData
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const guruExistingIndex = guruData.findIndex(d => 
            d.userId == userId && d.materi === newEntry.materi
        );

        if (guruExistingIndex !== -1) {
            guruData[guruExistingIndex] = newEntry;
        } else {
            guruData.push(newEntry);
        }

        localStorage.setItem('guruData', JSON.stringify(guruData));

        return newEntry;
    },

    // Get user's history
    getUserHistory(userId) {
        const history = JSON.parse(localStorage.getItem('questHistory') || '[]');
        return history.filter(h => h.userId == userId).sort((a, b) => 
            new Date(b.tanggal) - new Date(a.tanggal)
        );
    },

    // Get statistics per materi
    getStatisticsByMateri(userId) {
        const history = this.getUserHistory(userId);
        
        const stats = {
            mean: { total: 0, count: 0, tertinggi: 0, terendah: 100 },
            median: { total: 0, count: 0, tertinggi: 0, terendah: 100 },
            modus: { total: 0, count: 0, tertinggi: 0, terendah: 100 },
            custom: { total: 0, count: 0, tertinggi: 0, terendah: 100 }
        };

        history.forEach(h => {
            const key = h.isCustom ? 'custom' : h.materi;
            if (stats[key]) {
                stats[key].total += h.skor || 0;
                stats[key].count++;
                stats[key].tertinggi = Math.max(stats[key].tertinggi, h.skor || 0);
                stats[key].terendah = Math.min(stats[key].terendah, h.skor || 0);
            }
        });

        // Hitung rata-rata
        Object.keys(stats).forEach(key => {
            stats[key].rataRata = stats[key].count > 0 
                ? (stats[key].total / stats[key].count).toFixed(2) 
                : 0;
        });

        return stats;
    },

    // Get all quest data for guru
    getAllQuestData(filterMateri = 'all') {
        let guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        
        if (filterMateri !== 'all') {
            guruData = guruData.filter(d => d.materi === filterMateri);
        }
        
        return guruData;
    },

    // Get custom quest data
    getCustomQuestData(materi) {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        return guruData.filter(d => d.isCustom === true && d.materi === `custom_${materi}`);
    },

    // Add new quest (by guru)
    addQuest(materi, soal, pilihan, jawaban, pembahasan) {
        const questBank = JSON.parse(localStorage.getItem('questBank') || '{}');
        
        if (!questBank[materi]) {
            questBank[materi] = [];
        }
        
        const newQuest = {
            id: Date.now(),
            soal,
            pilihan,
            jawaban,
            pembahasan,
            createdAt: new Date().toISOString(),
            createdBy: Auth.getCurrentUser()?.nama
        };
        
        questBank[materi].push(newQuest);
        localStorage.setItem('questBank', JSON.stringify(questBank));
        
        // Update database soal
        if (this.soalDatabase[materi]) {
            this.soalDatabase[materi].push(newQuest);
        }
        
        return newQuest;
    },

    // Delete quest
    deleteQuest(materi, questId) {
        const questBank = JSON.parse(localStorage.getItem('questBank') || '{}');
        
        if (questBank[materi]) {
            questBank[materi] = questBank[materi].filter(q => q.id != questId);
            localStorage.setItem('questBank', JSON.stringify(questBank));
            
            // Update database soal
            if (this.soalDatabase[materi]) {
                this.soalDatabase[materi] = this.soalDatabase[materi].filter(q => q.id != questId);
            }
        }
        
        return true;
    },

    // Get ranking
    getRanking(limit = 10) {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const ranking = {};
        
        guruData.forEach(d => {
            if (!ranking[d.userId] || (d.skor || 0) > (ranking[d.userId].skor || 0)) {
                ranking[d.userId] = {
                    userId: d.userId,
                    nama: d.userName,
                    email: d.userEmail,
                    role: d.role,
                    skor: d.skor || 0,
                    materi: d.materi,
                    tanggal: d.tanggal
                };
            }
        });
        
        return Object.values(ranking)
            .sort((a, b) => (b.skor || 0) - (a.skor || 0))
            .slice(0, limit);
    },

    // Get ranking by materi
    getRankingByMateri(materi, limit = 10) {
        const guruData = JSON.parse(localStorage.getItem('guruData') || '[]');
        const materiData = guruData.filter(d => d.materi === materi);
        const ranking = {};
        
        materiData.forEach(d => {
            if (!ranking[d.userId] || (d.skor || 0) > (ranking[d.userId].skor || 0)) {
                ranking[d.userId] = {
                    userId: d.userId,
                    nama: d.userName,
                    email: d.userEmail,
                    role: d.role,
                    skor: d.skor || 0,
                    tanggal: d.tanggal
                };
            }
        });
        
        return Object.values(ranking)
            .sort((a, b) => (b.skor || 0) - (a.skor || 0))
            .slice(0, limit);
    }
};

// Initialize audio when loaded
document.addEventListener('DOMContentLoaded', () => {
    Quest.initAudio();
});

window.Quest = Quest;
console.log('✅ Quest.js loaded');