/**
 * APP ENGINE - SELEKSI TIU PASKIBRAKA 2025
 * Developer: Faiq (AI Optimized)
 */

const App = {
    // State Aplikasi
    currentIdx: 0,
    score: 0,
    userAnswers: [], 
    examData: [],    
    userName: "",

    /**
     * Memulai Ujian
     */
    start() {
        const inputName = document.getElementById('userName').value.trim();
        
        if (!inputName) {
            alert("Harap masukkan Nama Lengkap Anda sebelum memulai!");
            return;
        }

        this.userName = inputName;
        document.getElementById('final-user-name').innerText = `Peserta: ${this.userName}`;

        if (typeof BANK_SOAL === 'undefined' || BANK_SOAL.length === 0) {
            alert("Error: Database soal tidak ditemukan atau kosong!");
            return;
        }

        // 1. ACAK SOAL
        let shuffled = [...BANK_SOAL].sort(() => Math.random() - 0.5);
        let selectedRaw = shuffled.slice(0, 60); 

        // 2. GANTI [NAMA] OTOMATIS
        this.examData = selectedRaw.map(item => {
            let newQ = item.q.replace(/\[NAMA\]/g, this.userName);
            let newA = item.a.map(opt => opt.replace(/\[NAMA\]/g, this.userName));
            
            return {
                ...item,
                q: newQ,
                a: newA,
                explanation: item.e // Simpan penjelasan asli dari soal.js ke sini
            };
        });

        Security.activate();
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('quiz-page').style.display = 'block';

        this.renderQuestion();
    },

    /**
     * Menampilkan Soal ke Layar
     */
    renderQuestion() {
        this.selectedOption = null;
        const currentData = this.examData[this.currentIdx];

        const progress = ((this.currentIdx) / 60) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;
        document.getElementById('q-number').innerText = this.currentIdx + 1;

        document.getElementById('q-text').innerText = currentData.q;

        const optionsArea = document.getElementById('options-area');
        optionsArea.innerHTML = "";

        currentData.a.forEach((text, i) => {
            const optDiv = document.createElement('div');
            optDiv.className = 'option';
            optDiv.innerText = `${String.fromCharCode(65 + i)}. ${text}`; 
            
            optDiv.onclick = () => {
                document.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
                optDiv.classList.add('selected');
                this.selectedOption = i;
            };

            optionsArea.appendChild(optDiv);
        });
    },

    /**
     * Logika Tombol Lanjut (Next)
     */
    next() {
        if (this.selectedOption === null) {
            alert("Silakan pilih salah satu jawaban!");
            return;
        }

        const currentData = this.examData[this.currentIdx];
        const isCorrect = (this.selectedOption === currentData.c);

        if (isCorrect) {
            this.score += (100 / 60);
        }

        // SIMPAN DATA UNTUK HISTORI (Penting!)
        this.userAnswers.push({
            question: currentData.q,
            userAns: currentData.a[this.selectedOption],
            correctAns: currentData.a[currentData.c],
            status: isCorrect,
            explanation: currentData.explanation // Mengambil penjelasan yang sudah disimpan tadi
        });

        this.currentIdx++;

        if (this.currentIdx < 60) {
            this.renderQuestion();
        } else {
            this.showResult();
        }
    },
    
    /**
     * Menampilkan Hasil Akhir & Riwayat Jawaban
     */
    showResult() {
        Security.deactivate();

        document.getElementById('quiz-page').style.display = 'none';
        document.getElementById('result-page').style.display = 'block';

        document.getElementById('res-score').innerText = Math.round(this.score);

        // ISI TABEL RIWAYAT
        const reviewContainer = document.getElementById('review-container');
        if (reviewContainer) {
            let tableHTML = `
                <table class="review-table">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Pertanyaan</th>
                            <th>Jawaban Kamu</th>
                            <th>Kunci Jawaban</th>
                            <th>Penjelasan</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            this.userAnswers.forEach((item, index) => {
                const rowClass = item.status ? 'row-correct' : 'row-wrong';
                const statusIcon = item.status ? '✅' : '❌';

                tableHTML += `
                    <tr class="${rowClass}">
                        <td>${index + 1}</td>
                        <td>${item.question}</td>
                        <td>${statusIcon} ${item.userAns}</td>
                        <td>${item.correctAns}</td>
                        <td><small>${item.explanation || "Belajar lagi ya!"}</small></td>
                    </tr>
                `;
            });

            tableHTML += `</tbody></table>`;
            reviewContainer.innerHTML = tableHTML;
        }

        // Laporan Pelanggaran
        const report = Security.getReport();
        if (report && report.total > 0) {
            const vBox = document.getElementById('violation-report');
            const vList = document.getElementById('v-list');
            if (vBox && vList) {
                vBox.style.display = 'block';
                vList.innerHTML = "";
                report.logs.forEach(log => {
                    const li = document.createElement('li');
                    li.innerText = log;
                    vList.appendChild(li);
                });
            }
        }
    }
};
