/**
 * DATABASE SOAL TIU PASKIBRAKA 2025
 * Total: 30 Analogi + 30 Numerik + 30 Aritmatika = 90 Soal 
 * (Silakan tambahkan kategori Logika & Analitis hingga 150)
 */

const BANK_SOAL = [
    // --- KATEGORI 1: ANALOGI (30 SOAL) ---
// --- KATEGORI TWK: PILAR NEGARA (BAGIAN 1) ---
{ 
    q: "Dalam sebuah diskusi kelas, [NAMA] melihat perbedaan pendapat yang tajam mengenai budaya daerah. Sikap [NAMA] yang sesuai dengan pengamalan Sila ke-3 Pancasila adalah...", 
    a: ["Membela pendapat yang paling populer", "Menghargai perbedaan dan mencari titik temu untuk persatuan", "Meninggalkan diskusi agar tidak terjadi konflik", "Mengharuskan semua orang mengikuti pendapat satu daerah"], 
    c: 1, 
    e: "Sila ke-3 (Persatuan Indonesia) menekankan pada kerukunan dan penempatan kepentingan bangsa di atas kepentingan golongan." 
},
{ 
    q: "Rumusan Pancasila yang sah dan sistematik terdapat dalam Pembukaan UUD 1945 alinea ke-...", 
    a: ["Pertama", "Kedua", "Ketiga", "Keempat"], 
    c: 3, 
    e: "Rumusan Pancasila yang resmi tercantum dalam alinea keempat Pembukaan UUD 1945." 
},
{ 
    q: "Jika [NAMA] terpilih sebagai anggota Paskibraka, ia harus tunduk pada hukum yang berlaku di Indonesia. Hal ini sesuai dengan UUD 1945 Pasal 1 Ayat 3 yang berbunyi...", 
    a: ["Indonesia adalah negara kepulauan", "Negara Indonesia adalah negara hukum", "Kedaulatan berada di tangan rakyat", "Indonesia adalah negara republik"], 
    c: 1, 
    e: "Pasal 1 Ayat 3 UUD 1945 menegaskan bahwa Indonesia adalah Negara Hukum." 
},
{ 
    q: "Bhinneka Tunggal Ika memiliki makna meskipun berbeda-beda tetapi tetap satu. Istilah ini diambil dari kitab Sutasoma karangan...", 
    a: ["Mpu Tantular", "Mpu Prapanca", "Gajah Mada", "Hayam Wuruk"], 
    c: 0, 
    e: "Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular." 
},
{ 
    q: "Bentuk negara Indonesia adalah Kesatuan, sedangkan bentuk pemerintahannya adalah...", 
    a: ["Monarki", "Parlemen", "Republik", "Federasi"], 
    c: 2, 
    e: "Pasal 1 Ayat 1 UUD 1945 menyatakan Negara Indonesia adalah negara kesatuan yang berbentuk Republik." 
},
{ 
    q: "Setiap warga negara berhak mendapatkan pendidikan. Hal ini diatur dalam UUD 1945 pasal...", 
    a: ["Pasal 27", "Pasal 29", "Pasal 30", "Pasal 31"], 
    c: 3, 
    e: "Hak mendapatkan pendidikan diatur secara khusus dalam Pasal 31 UUD 1945." 
},
{ 
    q: "Fungsi Pancasila sebagai 'Filtering' bagi [NAMA] di era digital 2026 berarti...", 
    a: ["Menutup diri dari informasi luar", "Menyaring budaya asing agar sesuai dengan nilai luhur bangsa", "Hanya menggunakan aplikasi buatan dalam negeri", "Membatasi penggunaan internet"], 
    c: 1, 
    e: "Pancasila sebagai pandangan hidup berfungsi menyaring pengaruh luar agar jati diri bangsa tetap terjaga." 
},
{ 
    q: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar. Hal ini merupakan isi dari pasal...", 
    a: ["Pasal 1 Ayat 1", "Pasal 1 Ayat 2", "Pasal 2 Ayat 1", "Pasal 3 Ayat 1"], 
    c: 1, 
    e: "Setelah amandemen, kedaulatan rakyat diatur dalam Pasal 1 Ayat 2 UUD 1945." 
},
{ 
    q: "Sikap intoleransi terhadap suku lain di lingkungan sekolah merupakan pelanggaran terhadap Pilar Negara, yaitu...", 
    a: ["UUD 1945", "Pancasila", "Bhinneka Tunggal Ika", "Semua benar"], 
    c: 3, 
    e: "Intoleransi melanggar nilai Pancasila, prinsip Bhinneka Tunggal Ika, dan semangat NKRI yang diatur dalam UUD." 
},
{ 
    q: "Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika ditetapkan secara resmi pada tahun...", 
    a: ["1945", "1950", "1949", "1951"], 
    c: 1, 
    e: "Garuda Pancasila diresmikan sebagai lambang negara dalam Sidang Kabinet Republik Indonesia Serikat pada 11 Februari 1950." 
},
// --- KATEGORI TWK: PILAR NEGARA (LANJUTAN 43 SOAL) ---

    { q: "Setiap warga negara wajib ikut serta dalam upaya pembelaan negara. Hal ini tertuang dalam UUD 1945 Pasal...", a: ["27 Ayat 1", "27 Ayat 3", "30 Ayat 1", "30 Ayat 2"], c: 1, e: "Pasal 27 Ayat 3 mengatur kewajiban Bela Negara bagi setiap warga negara." },
    { q: "Lembaga yang berwenang menguji undang-undang terhadap Undang-Undang Dasar adalah...", a: ["Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "DPR"], c: 1, e: "Mahkamah Konstitusi (MK) memiliki kewenangan melakukan judicial review UU terhadap UUD." },
    { q: "Pancasila sebagai dasar negara berarti Pancasila menjadi...", a: ["Pandangan hidup bangsa", "Sumber dari segala sumber hukum", "Cita-cita bangsa", "Kepribadian bangsa"], c: 1, e: "Sebagai dasar negara, Pancasila adalah fondasi hukum tertinggi di Indonesia." },
    { q: "Sidang pertama BPUPKI pada 29 Mei - 1 Juni 1945 membahas tentang...", a: ["Bentuk Negara", "Dasar Negara", "Batasan Wilayah", "Rancangan UUD"], c: 1, e: "Sidang pertama BPUPKI fokus merumuskan dasar negara Indonesia." },
    { q: "Anggota MPR terdiri atas anggota...", a: ["DPR dan MK", "DPR dan DPD", "DPD dan MA", "Presiden dan Menteri"], c: 1, e: "Berdasarkan Pasal 2 Ayat 1 UUD 1945, MPR terdiri atas anggota DPR dan DPD." },
    { q: "Sila keempat Pancasila menekankan pada prinsip...", a: ["Keadilan", "Persatuan", "Musyawarah", "Kemanusiaan"], c: 2, e: "Sila ke-4 mengandung nilai kerakyatan dan hikmat kebijaksanaan dalam permusyawaratan." },
    { q: "Siapakah ketua BPUPKI?", a: ["Ir. Soekarno", "Drs. Moh. Hatta", "Dr. Radjiman Wedyodiningrat", "Mr. Muhammad Yamin"], c: 2, e: "BPUPKI diketuai oleh Dr. Radjiman Wedyodiningrat." },
    { q: "Dalam tata urutan peraturan perundang-undangan RI, posisi tertinggi ditempati oleh...", a: ["UU", "Peraturan Pemerintah", "UUD 1945", "Ketetapan MPR"], c: 2, e: "UUD 1945 adalah hukum dasar tertulis tertinggi di Indonesia." },
    { q: "Kekuasaan Presiden untuk menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain harus dengan persetujuan...", a: ["MPR", "DPR", "MA", "MK"], c: 1, e: "Sesuai Pasal 11 Ayat 1 UUD 1945, hal tersebut memerlukan persetujuan DPR." },
    { q: "Membina kerukunan hidup di antara sesama umat beragama adalah pengamalan Sila ke-...", a: ["Satu", "Dua", "Tiga", "Lima"], c: 0, e: "Kerukunan antarumat beragama adalah nilai inti Sila ke-1." },
    { q: "Amandemen UUD 1945 telah dilakukan sebanyak...", a: ["2 Kali", "3 Kali", "4 Kali", "5 Kali"], c: 2, e: "UUD 1945 telah mengalami 4 kali rangkaian amandemen dari tahun 1999-2002." },
    { q: "Warna merah pada bendera Sang Merah Putih melambangkan...", a: ["Kesucian", "Keberanian", "Kemakmuran", "Keagungan"], c: 1, e: "Merah berarti berani, Putih berarti suci." },
    { q: "Paham yang menganggap bangsa sendiri paling unggul dan merendahkan bangsa lain disebut...", a: ["Nasionalisme", "Patriotisme", "Chauvinisme", "Liberalisme"], c: 2, e: "Chauvinisme adalah rasa cinta tanah air yang berlebihan dan meremehkan bangsa lain." },
    { q: "Panitia Sembilan menghasilkan dokumen yang disebut...", a: ["Dasar Negara", "Piagam Jakarta", "UUD 1945", "Teks Proklamasi"], c: 1, e: "Panitia Sembilan merumuskan Jakarta Charter atau Piagam Jakarta pada 22 Juni 1945." },
    { q: "Menurut UUD 1945, Presiden dan Wakil Presiden dipilih oleh...", a: ["MPR", "DPR", "Rakyat melalui Pemilu", "Partai Politik"], c: 2, e: "Sejak amandemen, Presiden dipilih langsung oleh rakyat (Pasal 6A)." },
    { q: "Setiap orang berhak atas kebebasan berserikat, berkumpul, dan mengeluarkan pendapat diatur dalam pasal...", a: ["Pasal 27", "Pasal 28", "Pasal 29", "Pasal 30"], c: 1, e: "Pasal 28 UUD 1945 mengatur tentang kebebasan berpendapat dan berorganisasi." },
    { q: "[NAMA] menjunjung tinggi nilai kemanusiaan dan gemar melakukan kegiatan sosial. Hal ini sesuai Sila ke-...", a: ["Satu", "Dua", "Tiga", "Empat"], c: 1, e: "Sila ke-2 (Kemanusiaan yang Adil dan Beradab) mencakup nilai kepedulian sosial." },
    { q: "Lambang pohon beringin pada Pancasila merupakan simbol dari sila...", a: ["Kedua", "Ketiga", "Keempat", "Kelima"], c: 1, e: "Pohon beringin melambangkan Persatuan Indonesia (Sila ke-3)." },
    { q: "Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing terdapat pada...", a: ["Pasal 27", "Pasal 28", "Pasal 29", "Pasal 30"], c: 2, e: "Pasal 29 Ayat 2 menjamin kebebasan beragama." },
    { q: "Pengakuan terhadap adanya harkat dan martabat manusia berarti kita mengamalkan sila...", a: ["Pertama", "Kedua", "Ketiga", "Keempat"], c: 1, e: "Penghormatan martabat manusia adalah nilai utama Sila ke-2." },
    { q: "Lagu kebangsaan Indonesia Raya diciptakan oleh...", a: ["Ismail Marzuki", "W.R. Supratman", "Kusbini", "C. Simanjuntak"], c: 1, e: "W.R. Supratman adalah pencipta lagu Indonesia Raya." },
    { q: "Sikap cinta tanah air dan bangsa Indonesia dapat dibuktikan dengan...", a: ["Hanya mau memakai barang luar negeri", "Bangga menggunakan produk dalam negeri", "Membandingkan Indonesia dengan negara lain", "Tertutup terhadap budaya asing"], c: 1, e: "Menggunakan produk lokal adalah bentuk nyata nasionalisme." },
    { q: "Pancasila sebagai 'Leitstar Dinamis' artinya...", a: ["Bintang penuntun yang kaku", "Bintang penuntun yang bergerak mengikuti zaman", "Sumber hukum tetap", "Alat politik"], c: 1, e: "Pancasila menjadi pemandu bangsa yang relevan dengan perkembangan zaman." },
    { q: "Pemilihan umum di Indonesia dilaksanakan dengan asas Luber Jurdil. Singkatan dari 'Jurdil' adalah...", a: ["Jujur dan Adil", "Jujur dan Disiplin", "Jitu dan Adil", "Jelas dan Adil"], c: 0, e: "Asas Pemilu adalah Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil." },
    { q: "Jika [NAMA] mengikuti musyawarah dan menghargai hasil keputusan bersama, maka [NAMA] mengamalkan sila...", a: ["Kedua", "Ketiga", "Keempat", "Kelima"], c: 2, e: "Sila ke-4 mengatur tentang musyawarah dan mufakat." },
    { q: "UUD 1945 Pasal 17 mengatur tentang...", a: ["Presiden", "DPR", "Menteri Negara", "DPD"], c: 2, e: "Pasal 17 menjelaskan bahwa Presiden dibantu oleh menteri-menteri negara." },
    { q: "Jumlah bulu pada sayap burung Garuda Pancasila adalah...", a: ["8", "17", "19", "45"], c: 1, e: "Bulu sayap berjumlah 17, melambangkan tanggal kemerdekaan." },
    { q: "Komisi Yudisial berwenang mengusulkan pengangkatan...", a: ["Menteri", "Hakim Agung", "Panglima TNI", "Kapolri"], c: 1, e: "KY memiliki wewenang mengusulkan pengangkatan Hakim Agung kepada DPR." },
    { q: "Bahasa Negara ialah Bahasa Indonesia. Hal ini diatur dalam UUD 1945 pasal...", a: ["35", "36", "36A", "36B"], c: 1, e: "Pasal 36 menyatakan bahwa Bahasa Negara adalah Bahasa Indonesia." },
    { q: "Nilai keadilan sosial bagi seluruh rakyat Indonesia dilambangkan dengan...", a: ["Bintang", "Rantai", "Kepala Banteng", "Padi dan Kapas"], c: 3, e: "Padi dan Kapas adalah simbol Sila ke-5." },
    { q: "Hak DPR untuk meminta keterangan kepada pemerintah mengenai kebijakan penting disebut hak...", a: ["Interpelasi", "Angket", "Menyatakan Pendapat", "Imunitas"], c: 0, e: "Hak interpelasi adalah hak DPR meminta keterangan kebijakan pemerintah." },
    { q: "Pernyataan kemerdekaan bangsa Indonesia tercantum dalam Pembukaan UUD 1945 alinea ke...", a: ["Pertama", "Kedua", "Ketiga", "Keempat"], c: 2, e: "Alinea ke-3 memuat teks '...maka rakyat Indonesia menyatakan dengan ini kemerdekaannya'." },
    { q: "Kedudukan Pancasila sebagai pandangan hidup bangsa berfungsi sebagai...", a: ["Aturan hukum", "Pedoman berperilaku sehari-hari", "Dasar pembuatan UU", "Lambang negara"], c: 1, e: "Pandangan hidup (Way of Life) berarti pedoman moral dan tingkah laku." },
    { q: "Lembaga negara yang baru dibentuk setelah amandemen UUD 1945 adalah...", a: ["MA dan DPR", "MK dan DPD", "MPR dan BPK", "Presiden dan Wakil Presiden"], c: 1, e: "MK dan DPD adalah lembaga hasil reformasi/amandemen." },
    { q: "Gotong royong merupakan kepribadian bangsa Indonesia yang sesuai dengan sila...", a: ["Pertama", "Kedua", "Ketiga", "Kelima"], c: 3, e: "Gotong royong dan kekeluargaan adalah inti dari Sila ke-5 (dan jiwa seluruh Pancasila)." },
    { q: "Wilayah Negara NKRI adalah sebuah negara kepulauan yang berciri Nusantara. Hal ini diatur dalam pasal...", a: ["25A", "25B", "26", "27"], c: 0, e: "Pasal 25A mengatur tentang wilayah kedaulatan NKRI." },
    { q: "Maksud dari 'Bhinneka Tunggal Ika' menurut kitab Sutasoma awalnya merujuk pada kerukunan antara agama...", a: ["Islam dan Kristen", "Siwa dan Buddha", "Hindu dan Islam", "Katolik dan Protestan"], c: 1, e: "Konsep awal Bhinneka Tunggal Ika adalah kerukunan antara pemeluk Siwa (Hindu) dan Buddha." },
    { q: "BPUPKI dibubarkan pada 7 Agustus 1945 dan digantikan oleh...", a: ["KNIP", "PPKI", "MPR", "BKR"], c: 1, e: "PPKI (Panitia Persiapan Kemerdekaan Indonesia) dibentuk setelah BPUPKI bubar." },
    { q: "Menurut Pasal 14 Ayat 1 UUD 1945, Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan...", a: ["DPR", "MPR", "Mahkamah Agung", "Mahkamah Konstitusi"], c: 2, e: "Pertimbangan grasi dan rehabilitasi dilakukan bersama MA." },
    { q: "Sikap yang memaksakan kehendak kepada orang lain bertentangan dengan Pancasila sila ke-...", a: ["Satu", "Kedua", "Ketiga", "Keempat"], c: 3, e: "Sila ke-4 melarang paksaan kehendak dan mengutamakan musyawarah." },
    { q: "Mata rantai berbentuk segi empat pada lambang Sila ke-2 melambangkan...", a: ["Perempuan", "Laki-laki", "Keadilan", "Ketuhanan"], c: 1, e: "Mata rantai segi empat melambangkan laki-laki, lingkaran melambangkan perempuan." },
    { q: "Kekuasaan yudisial di Indonesia dijalankan oleh...", a: ["Presiden", "DPR", "MA dan MK", "BPK"], c: 2, e: "Kekuasaan kehakiman (yudisial) dilakukan oleh MA dan MK." },
    { q: "Hari Lahir Pancasila diperingati setiap tanggal...", a: ["17 Agustus", "1 Juni", "1 Oktober", "28 Oktober"], c: 1, e: "1 Juni dipilih karena bertepatan dengan pidato Soekarno tentang Pancasila di sidang BPUPKI." },

// --- KATEGORI TWK: NASIONALISME (30 SOAL) ---

    { q: "Apa yang dimaksud dengan Nasionalisme dalam arti luas?", a: ["Perasaan cinta yang berlebihan terhadap bangsa sendiri", "Perasaan cinta yang tinggi terhadap bangsa dengan tetap menghormati bangsa lain", "Sikap merendahkan bangsa lain demi kemajuan bangsa sendiri", "Sikap menutup diri dari pengaruh luar"], c: 1, e: "Nasionalisme luas adalah rasa cinta tanah air yang positif dan toleran terhadap bangsa lain." },
    { q: "Identitas nasional bangsa Indonesia yang berfungsi sebagai pemersatu di tengah keberagaman bahasa daerah adalah...", a: ["Bahasa Sansekerta", "Bahasa Melayu Kuno", "Bahasa Indonesia", "Bahasa Jawa"], c: 2, e: "Bahasa Indonesia merupakan bahasa persatuan sesuai Sumpah Pemuda." },
    { q: "Sikap yang lebih mengutamakan produk dalam negeri dibandingkan produk luar negeri merupakan perwujudan dari...", a: ["Patriotisme", "Nasionalisme Ekonomi", "Liberalisme", "Sosialisme"], c: 1, e: "Memilih produk lokal adalah bentuk nasionalisme di bidang ekonomi demi kedaulatan bangsa." },
    { q: "Tokoh yang dikenal sebagai 'Bapak Proklamator' Indonesia adalah...", a: ["Ir. Soekarno dan Drs. Moh. Hatta", "Mr. Muhammad Yamin", "Sutan Syahrir", "Jenderal Sudirman"], c: 0, e: "Soekarno dan Hatta adalah dwitunggal yang memproklamasikan kemerdekaan." },
    { q: "Tujuan utama dari gerakan nasionalisme pada masa sebelum kemerdekaan adalah...", a: ["Membangun gedung perkantoran", "Mencapai kemerdekaan dari penjajahan", "Meniru budaya barat", "Memperkuat militer"], c: 1, e: "Nasionalisme awal bertujuan membebaskan bangsa dari belenggu kolonialisme." },
    { q: "Jika [NAMA] merasa bangga saat melihat atlet Indonesia berprestasi di kancah internasional, maka [NAMA] memiliki sifat...", a: ["Egoisme", "Nasionalisme", "Etnosentrisme", "Individualisme"], c: 1, e: "Kebanggaan atas prestasi bangsa adalah salah satu indikator nasionalisme." },
    { q: "Organisasi pergerakan nasional pertama di Indonesia yang berdiri pada 20 Mei 1908 adalah...", a: ["Sarekat Islam", "Indische Partij", "Budi Utomo", "Muhammadiyah"], c: 2, e: "Budi Utomo dianggap sebagai pionir pergerakan nasional (Hari Kebangkitan Nasional)." },
    { q: "Lagu 'Bagimu Negeri' menggambarkan jiwa nasionalisme yang berfokus pada...", a: ["Kepentingan pribadi", "Pengabdian total kepada bangsa", "Kekayaan alam", "Keindahan pariwisata"], c: 1, e: "Lagu tersebut bermakna janji pengabdian jiwa raga untuk negeri." },
    { q: "Salah satu faktor internal yang membangkitkan nasionalisme Indonesia adalah...", a: ["Kemenangan Jepang atas Rusia", "Masuknya paham liberalisme", "Kenangan kejayaan masa lalu (Majapahit & Sriwijaya)", "Munculnya organisasi PBB"], c: 2, e: "Sejarah kejayaan masa lalu membangkitkan semangat bangsa untuk merdeka kembali." },
    { q: "Sumpah Pemuda pada 28 Oktober 1928 mencetuskan tiga ikrar, kecuali...", a: ["Satu Tanah Air", "Satu Ideologi", "Satu Bangsa", "Satu Bahasa"], c: 1, e: "Ikrar Sumpah Pemuda adalah Bertanah Air satu, Berbangsa satu, dan Berbahasa satu." },
    { q: "Nasionalisme yang menekankan pada persamaan hak dan kewajiban setiap warga negara disebut...", a: ["Nasionalisme Sipil", "Nasionalisme Etnis", "Nasionalisme Budaya", "Nasionalisme Keagamaan"], c: 0, e: "Nasionalisme sipil berdasar pada kesetaraan hukum bagi seluruh warga negara." },
    { q: "Seorang anggota Paskibraka seperti [NAMA] harus menghargai jasa pahlawan. Cara terbaik menghargainya di era sekarang adalah...", a: ["Ikut berperang di negara lain", "Belajar tekun dan berkontribusi positif bagi bangsa", "Menghafal semua nama pahlawan", "Menolak semua budaya asing"], c: 1, e: "Mengisi kemerdekaan dengan prestasi adalah cara menghargai pahlawan masa kini." },
    { q: "Batik resmi diakui sebagai Warisan Budaya Takbenda kemanusiaan oleh UNESCO pada tanggal...", a: ["17 Agustus", "1 Oktober", "2 Oktober", "28 Oktober"], c: 2, e: "2 Oktober diperingati sebagai Hari Batik Nasional setelah pengakuan UNESCO." },
    { q: "Politik luar negeri Indonesia yang bebas dan aktif artinya...", a: ["Bebas menjajah negara lain", "Tidak memihak blok manapun dan aktif menjaga perdamaian dunia", "Aktif dalam peperangan", "Bebas dari aturan internasional"], c: 1, e: "Bebas Aktif berarti tidak terikat aliansi militer dan ikut serta dalam perdamaian." },
    { q: "Semangat nasionalisme yang terlalu tinggi dan menganggap bangsa lain rendah disebut...", a: ["Patriotisme", "Chauvinisme", "Humanisme", "Internasionalisme"], c: 1, e: "Chauvinisme adalah bentuk nasionalisme sempit yang berbahaya." },
    { q: "Gotong royong merupakan cerminan nasionalisme karena mengutamakan...", a: ["Keuntungan uang", "Kebersamaan dan kepentingan umum", "Perintah atasan", "Persaingan antar warga"], c: 1, e: "Gotong royong menyatukan perbedaan demi tujuan bersama." },
    { q: "Siapakah pencipta lagu 'Garuda Pancasila'?", a: ["Sudharnoto", "Ibu Sud", "Ismail Marzuki", "W.R. Supratman"], c: 0, e: "Lagu Garuda Pancasila diciptakan oleh Sudharnoto." },
    { q: "Prinsip 'Bhinneka Tunggal Ika' sangat penting bagi nasionalisme Indonesia karena...", a: ["Menyeragamkan semua budaya", "Menghilangkan identitas daerah", "Menyatukan keberagaman dalam satu wadah bangsa", "Memisahkan suku yang berbeda"], c: 2, e: "Bhinneka Tunggal Ika adalah perekat keberagaman Indonesia." },
    { q: "Salah satu contoh sikap nasionalisme di lingkungan sekolah adalah...", a: ["Mencontek saat ujian", "Mengikuti upacara bendera dengan khidmat", "Hanya berteman dengan suku yang sama", "Merusak fasilitas sekolah"], c: 1, e: "Upacara bendera adalah bentuk penghormatan simbol negara di sekolah." },
    { q: "Pada tahun 1955, Indonesia menjadi tuan rumah konferensi yang membangkitkan nasionalisme bangsa-bangsa Asia-Afrika, yaitu...", a: ["KAA (Konferensi Asia Afrika)", "GNB (Gerakan Non-Blok)", "ASEAN", "APEC"], c: 0, e: "KAA di Bandung 1955 adalah tonggak sejarah nasionalisme lintas benua." },
    { q: "Nasionalisme dapat luntur akibat 'Global Paradox', yaitu...", a: ["Terlalu cinta budaya lokal", "Lebih bangga pada tren global dibanding identitas bangsa sendiri", "Meningkatnya ekonomi nasional", "Kerja sama antar negara"], c: 1, e: "Global Paradox membuat orang kehilangan jati diri karena arus globalisasi." },
    { q: "Cara [NAMA] menunjukkan nasionalisme saat menggunakan internet adalah...", a: ["Menyebarkan berita bohong", "Mempromosikan keindahan dan budaya Indonesia", "Menghujat negara lain", "Mematikan internet"], c: 1, e: "Menjadi 'ambassador' positif bagi bangsa di dunia maya adalah nasionalisme digital." },
    { q: "Pancasila sebagai kepribadian bangsa berarti...", a: ["Pancasila diambil dari budaya asing", "Pancasila mencerminkan ciri khas dan jati diri bangsa Indonesia", "Pancasila hanya milik pemerintah", "Pancasila adalah alat kekuasaan"], c: 1, e: "Kepribadian bangsa berarti nilai-nilai tersebut sudah ada dalam jiwa masyarakat Indonesia." },
    { q: "Bentuk nasionalisme dalam menjaga kelestarian alam Indonesia disebut...", a: ["Nasionalisme Hijau", "Eko-nasionalisme", "Patriotisme Alam", "Bela Hutan"], c: 1, e: "Eko-nasionalisme adalah kecintaan pada bangsa melalui penjagaan kekayaan alamnya." },
    { q: "Konsep 'Wawasan Nusantara' memandang wilayah Indonesia sebagai...", a: ["Terpisah-pisah oleh laut", "Satu kesatuan ideologi, politik, ekonomi, sosial budaya, dan pertahanan", "Kumpulan pulau yang tidak bersatu", "Hanya daratannya saja"], c: 1, e: "Wawasan Nusantara menyatukan seluruh elemen wilayah dalam satu kesatuan." },
    { q: "Peristiwa Rengasdengklok terjadi karena adanya perbedaan pendapat mengenai...", a: ["Waktu proklamasi", "Isi Pancasila", "Bentuk negara", "Ibu kota negara"], c: 0, e: "Rengasdengklok dipicu percepatan proklamasi oleh golongan muda." },
    { q: "Nasionalisme mendukung perdamaian dunia. Hal ini tercantum dalam Pembukaan UUD 1945 alinea ke...", a: ["Pertama", "Kedua", "Ketiga", "Keempat"], c: 3, e: "Alinea ke-4 menyebutkan tujuan ikut melaksanakan ketertiban dunia." },
    { q: "Salah satu tantangan nasionalisme di tahun 2026 adalah...", a: ["Kurangnya sumber daya alam", "Penyebaran hoaks yang memecah belah bangsa", "Terlalu banyak pahlawan", "Kurangnya hari libur nasional"], c: 1, e: "Disinformasi/hoaks adalah ancaman serius bagi persatuan di era digital." },
    { q: "Sikap mementingkan kelompok sendiri daripada kepentingan bangsa disebut...", a: ["Nasionalisme", "Primordialisme", "Patriotisme", "Kolektivisme"], c: 1, e: "Primordialisme adalah loyalitas berlebih pada kelompok kecil (suku/ras) di atas bangsa." },
    { q: "Istilah 'Nasionalisme' berasal dari bahasa Latin 'Natio' yang berarti...", a: ["Tanah air", "Bangsa yang dilahirkan", "Pemerintahan", "Negara hukum"], c: 1, e: "Natio secara harfiah merujuk pada kelahiran atau bangsa yang dilahirkan." },

// --- KATEGORI TWK: BELA NEGARA (30 SOAL) ---

    { q: "Dasar hukum kewajiban bela negara bagi setiap warga negara Indonesia diatur dalam UUD 1945 Pasal...", a: ["27 Ayat 1", "27 Ayat 3", "28", "31 Ayat 1"], c: 1, e: "Pasal 27 Ayat 3 menyatakan setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara." },
    { q: "Bela negara merupakan tekad, sikap, dan perilaku warga negara yang dijiwai oleh...", a: ["Ketakutan pada musuh", "Kecintaan kepada NKRI", "Keinginan mencari imbalan", "Perintah dari atasan"], c: 1, e: "Bela negara didasari oleh rasa cinta tanah air berdasarkan Pancasila dan UUD 1945." },
    { q: "Di era digital 2026, menjaga keamanan data pribadi dan tidak menyebarkan hoaks yang meresahkan bangsa termasuk upaya...", a: ["Bela Negara Non-Fisik", "Bela Negara Militer", "Pertahanan Fisik", "Tindakan Kriminal"], c: 0, e: "Bela negara non-fisik dilakukan melalui profesi dan pengabdian di berbagai bidang, termasuk ruang siber." },
    { q: "Unsur dasar bela negara yang pertama adalah...", a: ["Rela berkorban", "Cinta Tanah Air", "Yakin pada Pancasila", "Kesadaran berbangsa"], c: 1, e: "Cinta Tanah Air adalah fondasi utama dari kesadaran bela negara." },
    { q: "Sistem pertahanan keamanan negara Indonesia yang melibatkan seluruh warga negara dan sumber daya nasional disebut...", a: ["Sishankamrata", "Sishannas", "Hankam", "Militerisme"], c: 0, e: "Sishankamrata adalah Sistem Pertahanan Keamanan Rakyat Semesta." },
    { q: "Salah satu bentuk bela negara bagi seorang siswa seperti [NAMA] adalah...", a: ["Ikut wajib militer luar negeri", "Belajar dengan tekun dan disiplin", "Membeli senjata untuk berjaga-jaga", "Demonstrasi yang anarkis"], c: 1, e: "Belajar dan meningkatkan prestasi adalah bentuk bela negara melalui pengabdian sesuai profesi siswa." },
    { q: "Bela negara secara fisik dilakukan untuk menghadapi...", a: ["Kemiskinan", "Ancaman militer dari luar negeri", "Kebodohan", "Globalisasi"], c: 1, e: "Secara fisik (militer), bela negara dilakukan untuk memanggul senjata melawan agresi musuh." },
    { q: "Rela berkorban untuk kepentingan bangsa dan negara merupakan salah satu...", a: ["Tujuan negara", "Unsur bela negara", "Hambatan negara", "Fungsi negara"], c: 1, e: "Rela berkorban adalah satu dari lima unsur utama kesadaran bela negara." },
    { q: "Komponen utama dalam sistem pertahanan negara untuk menghadapi ancaman militer adalah...", a: ["Rakyat", "Kepolisian", "TNI", "Pemerintah"], c: 2, e: "TNI merupakan komponen utama dalam menghadapi ancaman militer." },
    { q: "Sedangkan dalam sistem pertahanan, kedudukan rakyat Indonesia adalah sebagai...", a: ["Komponen Utama", "Komponen Cadangan & Pendukung", "Penonton", "Pembuat Kebijakan"], c: 1, e: "Rakyat berfungsi sebagai komponen pendukung atau cadangan jika diperlukan." },
    { q: "Sikap patriotisme dalam bela negara artinya...", a: ["Sikap sombong pada bangsa lain", "Jiwa kepahlawanan dan pantang menyerah demi negara", "Selalu menuntut hak", "Cinta yang buta pada pemimpin"], c: 1, e: "Patriotisme adalah jiwa kepahlawanan untuk membela tanah air." },
    { q: "Keikutsertaan [NAMA] dalam organisasi Paskibraka merupakan perwujudan bela negara dalam hal...", a: ["Pendidikan Pendahuluan Bela Negara", "Wajib Militer", "Pengabdian sebagai TNI", "Pelatihan Perang"], c: 0, e: "Organisasi kepemudaan seperti Paskibraka adalah bagian dari pendidikan pendahuluan bela negara." },
    { q: "Ancaman non-militer yang dapat merusak moral generasi muda Indonesia adalah...", a: ["Invasi asing", "Peredaran narkoba dan pornografi", "Pelanggaran wilayah laut", "Spionase militer"], c: 1, e: "Narkoba dan pornografi adalah ancaman non-militer yang merusak kualitas SDM bangsa." },
    { q: "Upaya menjaga kedaulatan negara di wilayah perbatasan merupakan tanggung jawab...", a: ["Pemerintah daerah saja", "TNI saja", "Seluruh warga negara Indonesia", "Warga yang tinggal di perbatasan saja"], c: 2, e: "Sesuai prinsip Sishankamrata, bela negara adalah tanggung jawab kolektif seluruh warga." },
    { q: "Tindakan mencintai dan menggunakan produk buatan Indonesia adalah bela negara di bidang...", a: ["Politik", "Pertahanan", "Ekonomi", "Budaya"], c: 2, e: "Memperkuat ekonomi nasional dengan produk lokal membantu kedaulatan ekonomi negara." },
    { q: "Apa nama lembaga negara yang bertugas melakukan pengawasan terhadap pertahanan negara?", a: ["MA", "MK", "DPR", "KPK"], c: 2, e: "DPR melalui komisi terkait mengawasi kebijakan pertahanan dan anggaran militer." },
    { q: "Jika ada ajakan untuk bergabung dengan kelompok yang ingin mengganti ideologi Pancasila, sikap [NAMA] adalah...", a: ["Ikut karena solidaritas", "Menolak dengan tegas dan melaporkannya", "Diam saja karena tidak peduli", "Mendukung secara diam-diam"], c: 1, e: "Membela ideologi Pancasila adalah salah satu inti dari bela negara." },
    { q: "UUD 1945 Pasal 30 Ayat 1 mengatur tentang...", a: ["Kewajiban mengikuti pendidikan", "Hak dan kewajiban pertahanan keamanan negara", "Kewajiban pajak", "Kebebasan beragama"], c: 1, e: "Pasal 30 Ayat 1 berfokus pada keikutsertaan warga dalam pertahanan dan keamanan." },
    { q: "Contoh bela negara yang dilakukan secara profesi adalah...", a: ["Guru mengajar di daerah terpencil", "TNI menjaga perbatasan", "Siswa ikut olimpiade sains", "Semua jawaban benar"], c: 3, e: "Bela negara bisa dilakukan sesuai profesi dan keahlian masing-masing." },
    { q: "Kemandirian dalam hal pangan dan energi merupakan bentuk bela negara untuk menghadapi tantangan...", a: ["Invasi", "Globalisasi dan ketahanan nasional", "Terorisme", "Pemberontakan bersenjata"], c: 1, e: "Ketahanan pangan dan energi membuat negara tidak mudah ditekan oleh bangsa asing." },
    { q: "Salah satu nilai bela negara adalah 'Yakin akan Pancasila sebagai ideologi negara'. Hal ini penting karena Pancasila...", a: ["Hanya sekadar simbol", "Alat pemersatu bangsa Indonesia yang majemuk", "Mudah diganti", "Dibuat oleh bangsa asing"], c: 1, e: "Pancasila adalah perekat bangsa yang mencegah perpecahan." },
    { q: "Bela negara bukan hanya tugas TNI dan Polri, tetapi juga tugas warga negara. Hal ini menunjukkan bahwa bela negara bersifat...", a: ["Tertutup", "Opsional", "Semesta", "Eksklusif"], c: 2, e: "Bersifat semesta artinya melibatkan seluruh rakyat dan sumber daya nasional." },
    { q: "Upaya memadamkan kebakaran hutan secara sukarela oleh masyarakat disebut...", a: ["Bela negara bidang lingkungan", "Hobi", "Pekerjaan sampingan", "Pencitraan"], c: 0, e: "Menjaga kekayaan alam dan lingkungan adalah bagian dari bela negara non-fisik." },
    { q: "Dalam menghadapi ancaman siber (Cyber War), [NAMA] sebagai siswa TKJ bisa berkontribusi dengan...", a: ["Menghack web pemerintah", "Menjadi agen keamanan siber nasional", "Menyebarkan virus", "Menjual data teman"], c: 1, e: "Menggunakan keahlian teknologi untuk melindungi aset digital bangsa adalah bela negara siber." },
    { q: "Tujuan akhir dari upaya bela negara adalah...", a: ["Menang perang", "Menjaga kelangsungan hidup bangsa dan negara", "Mencari kekuasaan", "Mendapatkan pujian dunia"], c: 1, e: "Bela negara bertujuan menjamin eksistensi dan kedaulatan bangsa di masa depan." },
    { q: "Pengabdian sesuai profesi bagi anggota Paskibraka dalam bela negara adalah...", a: ["Melatih fisik saja", "Menjadi teladan kedisiplinan bagi pemuda lain", "Ikut berperang di laut", "Meninggalkan sekolah demi latihan"], c: 1, e: "Keteladanan dan kedisiplinan adalah pengabdian nyata anggota Paskibraka." },
    { q: "Hakikat pertahanan negara adalah segala upaya pertahanan yang bersifat semesta yang penyelenggaraannya didasarkan pada...", a: ["Kekuatan militer saja", "Kesadaran atas hak dan kewajiban warga negara", "Bantuan negara asing", "Jumlah penduduk yang banyak"], c: 1, e: "Pertahanan negara didasari oleh kesadaran hak dan kewajiban konstitusional warga negara." },
    { q: "Bela negara merupakan wujud rasa syukur atas kemerdekaan. Sikap syukur ini diwujudkan dengan...", a: ["Hanya merayakan lomba 17-an", "Menjaga kedaulatan dan kehormatan bangsa", "Liburan ke luar negeri", "Membiarkan negara diatur orang lain"], c: 1, e: "Menjaga kehormatan bangsa adalah wujud syukur atas kemerdekaan." },
    { q: "Organisasi pertahanan yang bersifat sipil namun memiliki kemampuan bela negara adalah...", a: ["Resimen Mahasiswa (Menwa)", "Geng Motor", "Partai Politik", "Serikat Buruh"], c: 0, e: "Menwa adalah salah satu bentuk wadah bela negara di lingkungan kampus/sipil." },
    { q: "Setiap warga negara memiliki hak yang sama dalam bela negara. Ini berarti...", a: ["Semua harus jadi tentara", "Semua boleh berkontribusi sesuai kemampuan dan aturan", "Anak kecil wajib perang", "Hanya orang dewasa yang ikut"], c: 1, e: "Bela negara terbuka bagi siapa saja sesuai dengan porsinya masing-masing." },

// --- KATEGORI TWK: INTEGRITAS (22 SOAL) ---

    { q: "Apa yang dimaksud dengan integritas bagi seorang anggota Paskibraka?", a: ["Kemampuan baris-berbaris yang sempurna", "Kesesuaian antara ucapan dan perbuatan berdasarkan nilai kebenaran", "Kepatuhan hanya saat diawasi pelatih", "Memiliki banyak teman di organisasi"], c: 1, e: "Integritas adalah keselarasan antara pikiran, perkataan, dan perbuatan sesuai norma yang berlaku." },
    { q: "Jika [NAMA] menemukan dompet berisi uang di lapangan latihan yang sepi, tindakan yang mencerminkan integritas adalah...", a: ["Mengambil uangnya dan membuang dompetnya", "Mendiamkan saja karena bukan urusannya", "Mengambilnya dan melaporkannya ke pos keamanan atau pelatih", "Membagi uangnya dengan teman tim"], c: 2, e: "Kejujuran dan tanggung jawab adalah bukti integritas meskipun tidak ada orang yang melihat." },
    { q: "Sikap teguh pada prinsip dan tidak mudah terpengaruh oleh ajakan untuk melanggar aturan disebut...", a: ["Keras kepala", "Konsisten", "Individualis", "Sentimental"], c: 1, e: "Konsistensi adalah salah satu ciri utama seseorang yang memiliki integritas tinggi." },
    { q: "Dalam organisasi Paskibraka, transparansi dalam pengelolaan kas angkatan merupakan bentuk integritas di bidang...", a: ["Kedisiplinan", "Akuntabilitas", "Loyalitas", "Keberanian"], c: 1, e: "Akuntabilitas artinya dapat dipertanggungjawabkan secara terbuka dan jujur." },
    { q: "Korupsi, Kolusi, dan Nepotisme (KKN) sangat dilarang karena bertentangan dengan nilai...", a: ["Nasionalisme", "Integritas", "Globalisasi", "Modernisasi"], c: 1, e: "KKN adalah musuh utama integritas bangsa karena merusak keadilan dan kejujuran." },
    { q: "Jika [NAMA] terlambat datang latihan karena bangun kesiangan, alasan yang berintegritas untuk diberikan kepada pelatih adalah...", a: ["Menyalahkan kemacetan jalan padahal tidak macet", "Mengatakan ban motor bocor agar tidak dihukum berat", "Mengakui sejujurnya bahwa bangun kesiangan dan siap menerima konsekuensi", "Menyalahkan orang tua yang tidak membangunkan"], c: 2, e: "Mengakui kesalahan tanpa mencari alasan palsu adalah bentuk integritas dan kedewasaan." },
    { q: "Integritas merupakan salah satu pilar dalam reformasi birokrasi di Indonesia untuk menciptakan...", a: ["Pemerintahan yang kaya", "Pemerintahan yang bersih dan berwibawa", "Pemerintahan yang ditakuti rakyat", "Pemerintahan yang selalu berganti"], c: 1, e: "Integritas bertujuan menciptakan sistem yang bersih dari penyimpangan dan korupsi." },
    { q: "Berani mengatakan 'TIDAK' pada ajakan menyontek saat ujian sekolah adalah contoh integritas sebagai...", a: ["Siswa yang pelit", "Siswa yang sombong", "Siswa yang memiliki prinsip kebenaran", "Siswa yang ingin cari perhatian"], c: 2, e: "Integritas menuntut keberanian untuk mempertahankan kebenaran meskipun tidak populer." },
    { q: "Unsur utama integritas menurut KPK (Komisi Pemberantasan Korupsi) mencakup tiga hal, yaitu...", a: ["Berani, Pintar, Kuat", "Jujur, Peduli, Mandiri", "Cepat, Sigap, Tanggap", "Kaya, Dermawan, Baik"], c: 1, e: "KPK merumuskan 9 nilai integritas, di antaranya Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, dan Adil." },
    { q: "Seorang pemimpin yang berintegritas akan memberikan teladan dengan cara...", a: ["Hanya memerintah anggota", "Melakukan apa yang ia perintahkan kepada orang lain", "Memberikan hukuman seberat-beratnya", "Meminta fasilitas mewah"], c: 1, e: "Leader leads by example (Pemimpin memimpin dengan teladan)." },
    { q: "Sifat 'Munafik' adalah lawan kata dari integritas. Orang yang munafik ditandai dengan...", a: ["Berbicara jujur", "Antara hati, ucapan, dan perbuatan tidak sama", "Selalu menepati janji", "Berani membela yang benar"], c: 1, e: "Munafik adalah ketidaksesuaian antara lahiriah dan batiniah." },
    { q: "Jika teman dekat [NAMA] melakukan pelanggaran berat dalam organisasi, sikap [NAMA] yang berintegritas adalah...", a: ["Menyembunyikan pelanggaran tersebut demi solidaritas", "Membela teman di depan pelatih meskipun salah", "Menegur teman tersebut dan menyarankannya untuk melapor jujur", "Ikut melakukan pelanggaran agar adil"], c: 2, e: "Integritas lebih tinggi nilainya daripada solidaritas yang salah tempat." },
    { q: "Tanggung jawab atas tugas yang diberikan kepada anggota Paskibraka harus dilaksanakan dengan...", a: ["Setengah hati", "Sesuai mood", "Penuh komitmen hingga tuntas", "Hanya jika dipuji"], c: 2, e: "Komitmen pada tugas adalah bagian dari tanggung jawab moral." },
    { q: "Salah satu penyebab runtuhnya integritas seseorang adalah adanya 'Conflict of Interest' atau...", a: ["Kepentingan bersama", "Konflik kepentingan pribadi dengan tugas publik", "Perbedaan pendapat dalam diskusi", "Bekerja terlalu keras"], c: 1, e: "Konflik kepentingan sering kali memicu seseorang untuk bertindak tidak jujur demi keuntungan pribadi." },
    { q: "Sikap sederhana dan tidak pamer kekayaan merupakan salah satu nilai integritas yang bertujuan untuk mencegah...", a: ["Sifat malas", "Gaya hidup konsumtif yang memicu korupsi", "Kebahagiaan orang lain", "Popularitas"], c: 1, e: "Kesederhanaan menjauhkan seseorang dari godaan memenuhi gaya hidup dengan cara ilegal." },
    { q: "Menepati janji untuk datang tepat waktu adalah bentuk integritas kecil yang melatih nilai...", a: ["Keberanian", "Kedisiplinan", "Kemandirian", "Keadilan"], c: 1, e: "Disiplin waktu adalah cerminan penghargaan terhadap diri sendiri dan orang lain." },
    { q: "Integritas nasional bangsa Indonesia akan tetap terjaga jika masyarakatnya...", a: ["Saling mencurigai", "Memegang teguh nilai kejujuran dan norma hukum", "Hanya peduli pada diri sendiri", "Selalu memprotes kebijakan"], c: 1, e: "Kepatuhan pada norma dan kejujuran kolektif adalah kunci keutuhan bangsa." },
    { q: "Prinsip 'Fatonah, Amanah, Siddiq, Tabligh' dalam kepemimpinan tradisional selaras dengan nilai integritas, di mana 'Amanah' berarti...", a: ["Cerdas", "Dapat dipercaya", "Benar dalam perkataan", "Menyampaikan pesan"], c: 1, e: "Amanah artinya memegang teguh kepercayaan yang diberikan." },
    { q: "Jika [NAMA] diberikan tugas menjaga barang rahasia organisasi, integritas [NAMA] diuji dalam hal...", a: ["Kecepatan", "Menjaga kerahasiaan dan kepercayaan (Loyalitas)", "Kekuatan fisik", "Kepintaran berbicara"], c: 1, e: "Menjaga rahasia yang dipercayakan adalah bentuk integritas moral." },
    { q: "Keadilan dalam integritas berarti...", a: ["Membagi sama rata meskipun beban kerja berbeda", "Memberikan hak kepada yang berhak secara proporsional", "Memihak kepada yang lemah meskipun salah", "Memihak kepada yang kuat"], c: 1, e: "Adil berarti menempatkan sesuatu pada tempatnya." },
    { q: "Apa dampak jangka panjang jika seorang anggota Paskibraka tidak memiliki integritas?", a: ["Hanya dihukum lari", "Kehilangan kepercayaan dari rekan dan organisasi", "Menjadi lebih populer", "Cepat lelah saat latihan"], c: 1, e: "Kehilangan kepercayaan (trust) adalah dampak paling fatal dari krisis integritas." },
    { q: "Integritas bagi seorang siswa dalam menggunakan media sosial di tahun 2026 adalah...", a: ["Membagikan semua informasi yang lewat tanpa dicek", "Hanya berkomentar kasar di akun yang tidak dikenal", "Bertanggung jawab atas setiap konten yang diunggah dan tidak menyebar fitnah", "Menggunakan akun palsu untuk menjatuhkan orang lain"], c: 2, e: "Etika digital merupakan wujud integritas di ruang siber." },

// --- KATEGORI TWK: BAHASA INDONESIA (15 SOAL) ---

    { q: "Penulisan nama dan gelar yang tepat menurut EYD adalah...", a: ["Dr. [NAMA], S.H.", "dr [NAMA] SH.", "Dokter [NAMA]. SH", "Dr. [NAMA] S,H"], c: 0, e: "Gelar akademik ditulis dengan tanda titik sebagai pemisah singkatan dan koma setelah nama." },
    { q: "Manakah kalimat di bawah ini yang merupakan kalimat efektif?", a: ["Para hadirin sekalian dimohon berdiri.", "Hadirin dimohon berdiri.", "Banyak anak-anak bermain di lapangan.", "Sangat amat luas sekali lapangan itu."], c: 1, e: "Kalimat efektif tidak menggunakan kata mubazir (seperti 'para' bertemu 'sekalian' atau 'banyak' bertemu kata ulang)." },
    { q: "Kata baku yang benar di bawah ini adalah...", a: ["Apotik", "Ijin", "Analisis", "Praktek"], c: 2, e: "Kata baku yang benar adalah Apotek, Izin, Analisis, dan Praktik." },
    { q: "Penulisan huruf kapital yang benar untuk nama geografi adalah...", a: ["[NAMA] pergi ke Selat Sunda.", "[NAMA] mandi di Sungai.", "Gunung itu sangat tinggi.", "Ibu membeli Gula Jawa."], c: 0, e: "Huruf kapital digunakan untuk nama geografi yang diikuti nama spesifiknya (Selat Sunda)." },
    { q: "Ide pokok sebuah paragraf biasanya terletak pada...", a: ["Kalimat penjelas", "Kalimat utama", "Kata penghubung", "Awal paragraf saja"], c: 1, e: "Ide pokok terkandung dalam kalimat utama, yang bisa di awal (deduktif), akhir (induktif), atau campuran." },
    { q: "Kata 'tanggung jawab' jika diberi awalan dan akhiran (me-kan) yang benar adalah...", a: ["Menanggung jawabkan", "Pertanggungjawabkan", "Menanggungjawabkan", "Mempertanggungjawabkan"], c: 3, e: "Jika kata majemuk diberi awalan dan akhiran sekaligus, maka penulisannya harus digabung." },
    { q: "Antonim (lawan kata) dari kata 'Progresif' adalah...", a: ["Maju", "Statis", "Modern", "Cepat"], c: 1, e: "Progresif berarti bergerak maju, lawan katanya adalah statis (tetap/diam)." },
    { q: "Penggunaan tanda koma (,) yang benar di bawah ini adalah...", a: ["Ibu membeli bayam, kangkung, dan sawi.", "Ibu membeli bayam kangkung dan sawi.", "Ibu membeli bayam, kangkung dan sawi", "Ibu, membeli bayam kangkung dan sawi."], c: 0, e: "Tanda koma digunakan di antara unsur-unsur dalam suatu pemerincian atau pembilangan." },
    { q: "Manakah kata serapan yang penulisannya sudah benar?", a: ["Managemen", "Kwalitas", "Sistem", "Tehnik"], c: 2, e: "Bentuk baku serapan adalah Manajemen, Kualitas, Sistem, dan Teknik." },
    { q: "Kalimat yang menggunakan kata tidak baku adalah...", a: ["[NAMA] sedang membuat jadwal latihan.", "Atlet itu memiliki risiko cedera tinggi.", "Abang sedang mengantri sembako.", "Ibu membeli obat di apotek."], c: 2, e: "Kata 'mengantri' tidak baku, yang benar adalah 'mengantre'." },
    { q: "Makna kata 'Integritas' dalam teks formal merujuk pada...", a: ["Kecerdasan", "Kekuatan", "Kejujuran dan keteguhan", "Kekayaan"], c: 2, e: "Dalam KBBI, integritas berarti mutu, sifat, atau keadaan yang menunjukkan kesatuan yang utuh sehingga memiliki potensi dan kemampuan yang memancarkan kewibawaan; kejujuran." },
    { q: "Penulisan tanggal surat yang benar adalah...", a: ["Tanjungsari, 17-08-2026", "Tanjungsari: 17 Agustus 2026", "Tanjungsari, 17 Agustus 2026", "Tanjungsari 17 Agustus 2026"], c: 2, e: "Nama tempat diikuti tanda koma, spasi, lalu tanggal, bulan (huruf kapital), dan tahun." },
    { q: "Istilah 'Hoaks' dalam Bahasa Indonesia yang baku diserap menjadi...", a: ["Hoax", "Hoks", "Berita bohong", "Hoaks"], c: 3, e: "Kata 'Hoax' telah diserap ke dalam KBBI menjadi 'Hoaks'." },
    { q: "Kalimat: '[NAMA] sedang latihan fisik agar supaya kuat.' Mengapa kalimat ini tidak efektif?", a: ["Kurang tanda baca", "Penggunaan kata 'agar supaya' mubazir", "Nama [NAMA] harus kapital", "Subjeknya tidak jelas"], c: 1, e: "Kata 'agar' dan 'supaya' memiliki arti yang sama, cukup gunakan salah satu saja." },
    { q: "Sinonim (persamaan kata) dari 'Inovasi' adalah...", a: ["Penemuan baru", "Ketinggalan", "Kebiasaan", "Tradisi"], c: 0, e: "Inovasi adalah pemasukan atau pengenalan hal-hal yang baru; pembaharuan." },

];
