import { Question } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  // ============================================================================
  // LINGKUP MATERI 1: MENGENAL LINGKUNGAN SEKITAR
  // A. Identitas Masyarakat & Menghargai Perbedaan (Elemen: Bhinneka Tunggal Ika)
  // ============================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Identitas Masyarakat di Lingkungan Tempat Tinggalku',
    elemen: 'Bhinneka Tunggal Ika',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan pernyataan mengenai ciri khas budaya suatu daerah, peserta didik dapat menentukan pengertian identitas masyarakat dengan tepat.',
    text: 'Setiap daerah di Indonesia memiliki bahasa daerah, pakaian adat, rumah adat, tarian tradisional, dan makanan khas yang membedakannya dengan daerah lain. Ciri khas yang dimiliki oleh sekelompok warga di suatu daerah tersebut dinamakan...',
    options: [
      { id: 'A', text: 'Identitas masyarakat' },
      { id: 'B', text: 'Peraturan daerah' },
      { id: 'C', text: 'Kewajiban warga' },
      { id: 'D', text: 'Fasilitas umum' },
    ],
    correctAnswer: 'A',
    explanation:
      'Identitas masyarakat adalah ciri khas atau jati diri yang dimiliki oleh sekelompok masyarakat di suatu daerah, seperti suku bangsa, bahasa, adat istiadat, kesenian, dan kebiasaan lokal.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Identitas Masyarakat di Lingkungan Tempat Tinggalku',
    elemen: 'Bhinneka Tunggal Ika',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan ilustrasi tradisi gotong royong ngayah di lingkungan banjar, peserta didik dapat mengidentifikasi daerah asal tradisi tersebut.',
    text: 'Pada hari Minggu pagi, warga di lingkungan banjar bergotong royong membersihkan balai pertemuan dan mempersiapkan upacara adat secara sukarela tanpa mengharapkan imbalan. Tradisi kerja sama sukarela yang disebut "ngayah" tersebut berasal dari provinsi...',
    options: [
      { id: 'A', text: 'Jawa Tengah' },
      { id: 'B', text: 'Bali' },
      { id: 'C', text: 'Sumatera Barat' },
      { id: 'D', text: 'Sulawesi Selatan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ngayah adalah tradisi gotong royong dan pengabdian tulus ikhlas yang dilakukan bersama-sama oleh masyarakat di lingkungan banjar atau desa adat di Provinsi Bali.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Identitas Masyarakat di Lingkungan Tempat Tinggalku',
    elemen: 'Bhinneka Tunggal Ika',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan daftar pasangan suku bangsa dan asal daerah, peserta didik dapat menentukan pasangan identitas suku bangsa yang sesuai dengan daerah asalnya.',
    text: 'Perhatikan pasangan suku bangsa dan daerah asalnya berikut!\n1. Suku Sasak — Nusa Tenggara Barat\n2. Suku Minangkabau — Kalimantan Timur\n3. Suku Asmat — Papua\n4. Suku Bugis — Jawa Barat\nPasangan suku bangsa dan daerah asal yang tepat ditunjukkan oleh nomor...',
    options: [
      { id: 'A', text: '1 dan 2' },
      { id: 'B', text: '1 dan 3' },
      { id: 'C', text: '2 dan 4' },
      { id: 'D', text: '3 dan 4' },
    ],
    correctAnswer: 'B',
    explanation:
      'Suku Sasak berasal dari Nusa Tenggara Barat (Lombok) dan Suku Asmat berasal dari Papua (tepat). Sedangkan Suku Minangkabau berasal dari Sumatera Barat dan Suku Bugis berasal dari Sulawesi Selatan.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Menghargai Perbedaan Identitas Masyarakat',
    elemen: 'Bhinneka Tunggal Ika',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan studi kasus kedatangan tetangga baru dengan logat bicara berbeda, peserta didik dapat menentukan sikap menghargai perbedaan identitas dengan tepat.',
    text: 'Keluarga Pak Rudi baru saja pindah ke sebelah rumah Komang. Ketika berbicara dengan tetangga, keluarga Pak Rudi menggunakan logat bahasa daerah yang terdengar berbeda dari warga sekitar. Sikap yang sebaiknya ditunjukkan Komang untuk menghargai perbedaan tersebut adalah...',
    options: [
      { id: 'A', text: 'Menirukan logat bicara mereka sebagai bahan candaan agar suasana akrab' },
      { id: 'B', text: 'Menghindari berbicara dengan mereka karena takut tidak mengerti bahasanya' },
      { id: 'C', text: 'Menyambut dengan ramah dan berbicara menggunakan bahasa Indonesia yang santun' },
      { id: 'D', text: 'Meminta keluarga Pak Rudi segera mengubah logat bicaranya seperti warga asli' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sikap menghargai perbedaan logat dan bahasa daerah ditunjukkan dengan tetap bersikap ramah, tidak mengejek, serta berkomunikasi menggunakan bahasa Indonesia sebagai bahasa pemersatu.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Menghargai Perbedaan Identitas Masyarakat',
    elemen: 'Bhinneka Tunggal Ika',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan ilustrasi kegiatan festival budaya di kecamatan, peserta didik dapat menganalisis manfaat sikap saling menghargai perbedaan budaya antarwarga.',
    text: 'Kecamatan tempat tinggal Made mengadakan Festival Budaya Nusantara yang menampilkan tarian daerah, pakaian adat, dan kuliner tradisional dari berbagai desa. Warga dari beragam suku dan agama turut menyaksikan serta membantu kelancaran acara tersebut. Manfaat utama dari sikap saling menghargai budaya dalam kegiatan tersebut adalah...',
    options: [
      { id: 'A', text: 'Menghilangkan budaya asli daerah sendiri agar digantikan budaya luar' },
      { id: 'B', text: 'Menimbulkan persaingan antarkelompok untuk membuktikan budayanya paling unggul' },
      { id: 'C', text: 'Mempererat persatuan, menumbuhkan kerukunan, dan memperkaya wawasan budaya warga' },
      { id: 'D', text: 'Membatasi pergaulan warga agar hanya berinteraksi dengan suku yang sama saja' },
    ],
    correctAnswer: 'C',
    explanation:
      'Saling menghargai keberagaman budaya di lingkungan masyarakat bermanfaat untuk mempererat persatuan dan kesatuan, menjaga kerukunan antarwarga, mencegah perpecahan, serta menambah pengetahuan tentang kekayaan budaya bangsa.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Menghargai Perbedaan Identitas Masyarakat',
    elemen: 'Bhinneka Tunggal Ika',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Peserta didik dapat menentukan semboyan negara Indonesia, istilah sikap menghormati perbedaan, serta contoh penerapan cara menghargai keberagaman di lingkungan sekitar.',
    text: 'Semboyan negara Indonesia yang menjadi pedoman persatuan dalam keberagaman suku, bahasa, dan agama adalah "Bhinneka Tunggal Ika". Sikap saling menghormati dan menghargai perbedaan antarumat beragama maupun antarbudaya disebut juga dengan istilah...',
    options: [
      { id: 'A', text: 'Toleransi' },
      { id: 'B', text: 'Kompetisi' },
      { id: 'C', text: 'Individualisme' },
      { id: 'D', text: 'Diskriminasi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Toleransi adalah sikap saling menghormati, menghargai, dan menerima perbedaan suku, agama, ras, maupun budaya agar tercipta kehidupan yang rukun sesuai semboyan Bhinneka Tunggal Ika.',
  },

  // ============================================================================
  // LINGKUP MATERI 1: MENGENAL LINGKUNGAN SEKITAR
  // B. Perangkat Desa/Kelurahan & Menjelajah Lingkungan (Elemen: NKRI)
  // ============================================================================
  {
    id: 7,
    type: 'pg',
    topic: 'Perangkat Desa dan Kelurahan',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi sebutan wilayah administratif di tingkat kabupaten yang dipimpin oleh Kepala Desa.',
    text: 'Dalam susunan wilayah Negara Kesatuan Republik Indonesia, wilayah administratif setingkat di bawah kecamatan yang berada di daerah kabupaten dan dipimpin oleh seorang Kepala Desa disebut...',
    options: [
      { id: 'A', text: 'Kelurahan' },
      { id: 'B', text: 'Desa' },
      { id: 'C', text: 'Rukun Warga' },
      { id: 'D', text: 'Kabupaten' },
    ],
    correctAnswer: 'B',
    explanation:
      'Desa adalah wilayah administratif setingkat di bawah kecamatan (dalam wilayah kabupaten) yang dipimpin oleh Kepala Desa (Perbekel/Kades) yang dipilih langsung oleh masyarakat desa.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Perangkat Desa dan Kelurahan',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L1',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat membedakan status kepegawaian pemimpin wilayah kelurahan (Lurah) yang diangkat oleh Bupati/Wali Kota.',
    text: 'Berbeda dengan Kepala Desa yang dipilih langsung melalui pemilihan warga desa, seorang Lurah diangkat oleh Bupati atau Wali Kota. Berdasarkan status kepegawaiannya, Lurah merupakan...',
    options: [
      { id: 'A', text: 'Pegawai Negeri Sipil (ASN)' },
      { id: 'B', text: 'Relawan masyarakat' },
      { id: 'C', text: 'Pengurus karang taruna' },
      { id: 'D', text: 'Anggota perwakilan warga' },
    ],
    correctAnswer: 'A',
    explanation:
      'Lurah adalah pimpinan wilayah kelurahan yang berstatus sebagai Pegawai Negeri Sipil (PNS/ASN) dan diangkat oleh Bupati/Wali Kota atas usul Camat.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Perangkat Desa dan Kelurahan',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan deskripsi tugas administrasi surat-menyurat dan kearsipan desa, peserta didik dapat menentukan nama perangkat desa yang menjalankan tugas tersebut.',
    text: 'Di kantor desa, terdapat perangkat desa yang bertugas membantu Kepala Desa dalam urusan administrasi pemerintahan, penyusunan surat-menyurat resmi, serta pengelolaan arsip dan data penduduk desa. Perangkat desa yang menjalankan tugas tersebut adalah...',
    options: [
      { id: 'A', text: 'Kepala Dusun' },
      { id: 'B', text: 'Sekretaris Desa' },
      { id: 'C', text: 'Ketua RT' },
      { id: 'D', text: 'Linmas Desa' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sekretaris Desa (Sekdes) bertugas memimpin sekretariat desa dan membantu Kepala Desa dalam bidang administrasi, surat-menyurat, kearsipan, dan pelaporan.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Perangkat Desa dan Kelurahan',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan ilustrasi pengurusan surat keterangan domisili warga, peserta didik dapat menentukan urutan lembaga kemasyarakatan tingkat paling bawah yang harus dihubungi terlebih dahulu.',
    text: 'Keluarga Putu membutuhkan surat pengantar keterangan domisili untuk keperluan pendaftaran sekolah. Sebelum menuju ke kantor RW atau kantor desa/kelurahan, lembaga kemasyarakatan tingkat paling bawah yang harus dihubungi pertama kali adalah...',
    options: [
      { id: 'A', text: 'Camat' },
      { id: 'B', text: 'Ketua RT' },
      { id: 'C', text: 'Bupati' },
      { id: 'D', text: 'Lurah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dalam alur pelayanan administrasi warga, lembaga kemasyarakatan tingkat paling bawah yang paling dekat dengan warga adalah Rukun Tetangga (Ketua RT), kemudian ke Ketua RW, dan diteruskan ke Kantor Desa/Kelurahan.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Perangkat Desa dan Kelurahan',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat menganalisis perbedaan pemerintahan Desa dan Kelurahan serta mengenal pemimpin wilayah kecamatan (Camat) dan dusun (Kepala Dusun).',
    text: 'Kecamatan terdiri atas beberapa desa atau kelurahan yang dipimpin oleh seorang Camat, sedangkan wilayah desa terbagi lagi menjadi beberapa dusun yang dipimpin Kepala Dusun. Pernyataan berikut yang paling tepat membedakan pemerintahan Desa dan Kelurahan adalah...',
    options: [
      { id: 'A', text: 'Desa dipimpin oleh Lurah yang dipilih warga, sedangkan Kelurahan dipimpin oleh Kepala Desa' },
      { id: 'B', text: 'Desa dipimpin Kepala Desa yang dipilih rakyat, sedangkan Kelurahan dipimpin Lurah berstatus PNS/ASN' },
      { id: 'C', text: 'Desa berada di wilayah perkotaan besar, sedangkan Kelurahan hanya terdapat di daerah pedalaman' },
      { id: 'D', text: 'Desa tidak memiliki perangkat pemerintahan, sedangkan Kelurahan hanya memiliki Ketua RT' },
    ],
    correctAnswer: 'B',
    explanation:
      'Perbedaan mendasar Desa dan Kelurahan: Desa dipimpin oleh Kepala Desa yang dipilih langsung oleh warga desa dan berhak mengatur rumah tangga desanya, sedangkan Kelurahan dipimpin oleh Lurah yang berstatus PNS/ASN dan diangkat oleh Bupati/Wali Kota.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Menjelajah Lingkungan Tempat Tinggalku',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan pengamatan lingkungan tempat tinggal, peserta didik dapat mengelompokkan contoh kenampakan alam di lingkungan sekitar.',
    text: 'Saat melakukan pengamatan lingkungan di sekitar tempat tinggal, siswa mencatat berbagai objek berikut:\n(1) Sungai\n(2) Jembatan\n(3) Pantai\n(4) Waduk\n(5) Perbukitan\nObjek yang termasuk kelompok kenampakan alam ciptaan Tuhan ditunjukkan oleh nomor...',
    options: [
      { id: 'A', text: '(1), (2), dan (3)' },
      { id: 'B', text: '(1), (3), dan (5)' },
      { id: 'C', text: '(2), (3), dan (4)' },
      { id: 'D', text: '(2), (4), dan (5)' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kenampakan alam adalah bentuk permukaan bumi yang terbentuk secara alami tanpa campur tangan manusia, seperti sungai, pantai, gunung, perbukitan, dan danau alami. Jembatan dan waduk adalah kenampakan buatan.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Menjelajah Lingkungan Tempat Tinggalku',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi jenis kenampakan buatan di lingkungan sekitar.',
    text: 'Untuk memenuhi kebutuhan pengairan sawah dan mempermudah transportasi warga menyeberangi sungai besar, pemerintah membangun bendungan dan jembatan. Bendungan dan jembatan termasuk dalam kelompok...',
    options: [
      { id: 'A', text: 'Kenampakan alam' },
      { id: 'B', text: 'Kenampakan buatan' },
      { id: 'C', text: 'Sumber daya laut' },
      { id: 'D', text: 'Batas wilayah negara' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kenampakan buatan adalah lingkungan atau bangunan yang sengaja dibuat oleh manusia untuk memudahkan kehidupan masyarakat, contohnya bendungan/waduk, jembatan, jalan raya, pelabuhan, dan pemukiman.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Menjelajah Lingkungan Tempat Tinggalku',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan beberapa contoh fasilitas umum di desa/kelurahan, peserta didik dapat menentukan sikap bertanggung jawab dan alasan pentingnya menjaga kelestarian fasilitas umum.',
    text: 'Di desa terdapat berbagai fasilitas umum seperti taman bermain, posyandu, halte, dan perpustakaan desa. Mengapa seluruh warga harus bertanggung jawab menjaga kelestarian fasilitas umum tersebut dan bagaimana cara menjaganya?',
    options: [
      { id: 'A', text: 'Agar tetap awet dan nyaman dipakai bersama dengan tidak mencoret-coret serta membuang sampah pada tempatnya' },
      { id: 'B', text: 'Karena fasilitas umum hanya boleh dipakai oleh perangkat desa saja sehingga warga tidak perlu merawatnya' },
      { id: 'C', text: 'Supaya cepat rusak dan pemerintah segera menggantinya dengan bangunan yang jauh lebih mahal' },
      { id: 'D', text: 'Agar anak-anak bebas mencabut tanaman hias di taman desa untuk dibawa pulang ke rumah masing-masing' },
    ],
    correctAnswer: 'A',
    explanation:
      'Fasilitas umum dibangun untuk kepentingan dan kenyamanan bersama. Menjaganya dengan cara tidak merusak, tidak melakukan vandalisme, dan menjaga kebersihan memastikan fasilitas tersebut awet dan dapat dimanfaatkan seluruh warga.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Menjelajah Lingkungan Tempat Tinggalku',
    elemen: 'Negara Kesatuan Republik Indonesia',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan definisi gambar sederhana letak jalan dan bangunan penting di lingkungan sekitar, peserta didik dapat menentukan istilah yang tepat (denah).',
    text: 'Sebelum berangkat kerja bakti menuju balai desa yang baru, Ayu menggambar petunjuk sederhana yang menunjukkan letak jalan, pertigaan, sekolah, masjid, dan pura di sekitar desanya. Gambar sederhana yang menunjukkan letak suatu tempat beserta bangunan penting di sekitarnya disebut...',
    options: [
      { id: 'A', text: 'Globe' },
      { id: 'B', text: 'Denah' },
      { id: 'C', text: 'Poster' },
      { id: 'D', text: 'Jadwal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Denah adalah gambar sederhana yang menunjukkan letak kota, jalan, atau bangunan penting pada suatu lingkungan sempit sehingga memudahkan orang menemukan lokasi tujuan.',
  },

  // ============================================================================
  // LINGKUP MATERI 2: AKU ANAK DISIPLIN
  // A. Aturan di Lingkungan Sekitar & Membuat/Melaksanakan Aturan (Elemen: UUD 1945)
  // ============================================================================
  {
    id: 16,
    type: 'pg',
    topic: 'Aturan di Lingkungan Sekitar',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Disajikan pengertian ketentuan tingkah laku untuk menciptakan ketertiban masyarakat, peserta didik dapat menentukan istilah aturan dengan tepat.',
    text: 'Ketentuan yang dibuat untuk mengatur tingkah laku manusia agar tercipta kehidupan yang tertib, aman, nyaman, dan teratur di lingkungan rumah, sekolah, maupun masyarakat disebut...',
    options: [
      { id: 'A', text: 'Aturan' },
      { id: 'B', text: 'Kebebasan' },
      { id: 'C', text: 'Keinginan' },
      { id: 'D', text: 'Hadiah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Aturan adalah ketentuan atau tata tertib yang disepakati untuk mengatur perilaku masyarakat agar tercipta ketertiban, keamanan, dan keharmonisan bersama.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Aturan di Lingkungan Sekitar',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat membedakan dan memilih contoh aturan tertulis yang berlaku di lingkungan permukiman warga.',
    text: 'Di lingkungan permukiman warga terdapat aturan tertulis maupun aturan tidak tertulis. Berikut ini yang merupakan contoh aturan tertulis yang biasanya dipasang pada papan pengumuman di lingkungan permukiman warga adalah...',
    options: [
      { id: 'A', text: 'Tamu yang menginap lebih dari 1×24 jam wajib melapor kepada Ketua RT' },
      { id: 'B', text: 'Membungkukkan badan sedikit saat berjalan melewati orang yang lebih tua' },
      { id: 'C', text: 'Mengucapkan permisi atau salam ketika hendak bertamu ke rumah tetangga' },
      { id: 'D', text: 'Berbicara dengan suara lembut dan sopan kepada tetangga di jalan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Aturan tertulis dibuat secara resmi dan terdokumentasi/terpampang di tempat umum, misalnya ketentuan wajib lapor 1×24 jam bagi tamu yang menginap di lingkungan RT/desa. Pilihan B, C, dan D adalah contoh aturan/norma kesopanan tidak tertulis.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Aturan di Lingkungan Sekitar',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Disajikan empat pernyataan perilaku sehari-hari, peserta didik dapat mengklasifikasikan contoh aturan yang berlaku di lingkungan rumah.',
    text: 'Perhatikan pernyataan perilaku berikut ini:\n1. Memakai seragam sekolah lengkap dan rapi setiap hari Senin.\n2. Merapikan tempat tidur sendiri setelah bangun pagi dan berpamitan sebelum pergi sekolah.\n3. Menyeberang jalan raya melalui zebra cross saat lampu lalu lintas berwarna merah.\n4. Menjaga ketenangan dan merapikan buku kembali saat berada di perpustakaan sekolah.\nPernyataan yang merupakan contoh aturan di lingkungan rumah ditunjukkan oleh nomor...',
    options: [
      { id: 'A', text: '1' },
      { id: 'B', text: '2' },
      { id: 'C', text: '3' },
      { id: 'D', text: '4' },
    ],
    correctAnswer: 'B',
    explanation:
      'Merapikan tempat tidur setelah bangun pagi dan berpamitan kepada orang tua sebelum berangkat sekolah merupakan contoh aturan yang berlaku di lingkungan rumah/keluarga.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Membuat dan Melaksanakan Aturan',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Disajikan ilustrasi pembuatan kesepakatan kelas bersama wali kelas, peserta didik dapat menganalisis tujuan pelibatan siswa dalam pembuatan aturan kelas.',
    text: 'Pada awal semester, Ibu Guru mengajak seluruh siswa kelas IV berdiskusi untuk menyusun kesepakatan kelas. Setiap siswa diberi kesempatan mengusulkan aturan piket, ketertiban belajar, dan cara saling menghargai di kelas. Tujuan utama melibatkan siswa dalam pembuatan kesepakatan kelas tersebut adalah...',
    options: [
      { id: 'A', text: 'Agar siswa dapat menghindari hukuman apabila melanggar tata tertib sekolah' },
      { id: 'B', text: 'Supaya wali kelas tidak perlu ikut mengawasi kedisiplinan siswa di kelas' },
      { id: 'C', text: 'Menumbuhkan rasa memiliki, keadilan, dan tanggung jawab penuh untuk menaatinya' },
      { id: 'D', text: 'Agar setiap siswa boleh membuat aturan berbeda hanya untuk dirinya sendiri' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ketika siswa dilibatkan dalam merumuskan kesepakatan kelas melalui musyawarah, siswa merasa aturan tersebut adil dan merupakan keputusan bersama sehingga tumbuh kesadaran serta tanggung jawab untuk mematuhinya.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Membuat dan Melaksanakan Aturan',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menentukan langkah awal yang tepat dalam merumuskan aturan bersama di lingkungan kelas atau masyarakat.',
    text: 'Sebelum menyepakati aturan jadwal ronda dan kebersihan lingkungan di balai banjar atau di ruang kelas, langkah awal yang paling tepat dilakukan dalam merumuskan aturan bersama adalah...',
    options: [
      { id: 'A', text: 'Menentukan sanksi denda uang yang paling berat bagi warga yang melanggar' },
      { id: 'B', text: 'Mengadakan musyawarah untuk mengenali masalah dan menampung usulan bersama' },
      { id: 'C', text: 'Meminta satu orang ketua saja menentukan seluruh aturan tanpa bertanya ke anggota' },
      { id: 'D', text: 'Langsung mencetak papan aturan sebelum dibahas oleh seluruh anggota' },
    ],
    correctAnswer: 'B',
    explanation:
      'Langkah awal dalam merumuskan aturan bersama adalah berkumpul untuk bermusyawarah, mengidentifikasi kebutuhan atau masalah bersama, serta menampung berbagai pendapat dari seluruh anggota.',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Membuat dan Melaksanakan Aturan',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menentukan pihak yang wajib mematuhi aturan yang telah disepakati bersama di sekolah maupun masyarakat.',
    text: 'Apabila tata tertib kelas telah disepakati bersama melalui musyawarah antara guru dan seluruh siswa, maka pihak yang wajib mematuhi dan melaksanakan aturan tersebut adalah...',
    options: [
      { id: 'A', text: 'Ketua kelas dan pengurus kelas saja' },
      { id: 'B', text: 'Siswa yang sering terlambat masuk kelas saja' },
      { id: 'C', text: 'Seluruh warga kelas tanpa terkecuali, termasuk ketua kelas' },
      { id: 'D', text: 'Siswa yang bertugas piket kebersihan pada hari itu saja' },
    ],
    correctAnswer: 'C',
    explanation:
      'Aturan yang telah disepakati bersama berlaku mengikat bagi seluruh warga sekolah/kelas atau seluruh warga masyarakat tanpa membeda-bedakan jabatan maupun kedudukan.',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Membuat dan Melaksanakan Aturan',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menganalisis dampak negatif apabila warga tidak mematuhi aturan membuang sampah pada tempatnya.',
    text: 'Di sebuah permukiman, warga telah menyepakati aturan dilarang membuang sampah ke selokan. Namun, masih ada beberapa warga yang diam-diam membuang sampah plastik ke selokan saat malam hari. Dampak negatif yang paling mungkin terjadi akibat pelanggaran aturan tersebut adalah...',
    options: [
      { id: 'A', text: 'Aliran air di selokan menjadi semakin lancar dan lingkungan bebas dari bau' },
      { id: 'B', text: 'Selokan menjadi tersumbat, menimbulkan bau tidak sedap, sarang penyakit, dan rawan banjir' },
      { id: 'C', text: 'Petugas kebersihan menjadi tidak perlu lagi bekerja membersihkan lingkungan desa' },
      { id: 'D', text: 'Sampah plastik akan langsung berubah menjadi pupuk penyubur tanaman warga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Melanggar aturan membuang sampah menyebabkan penumpukan sampah yang menyumbat saluran air, memicu genangan/banjir saat hujan, menimbulkan bau tak sedap, dan menjadi sarang nyamuk serta sumber penyakit.',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Aturan & Membuat Aturan',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan jenis norma tidak tertulis dalam pergaulan sehari-hari, cara membuat aturan bersama (musyawarah), serta konsekuensi pelanggaran aturan (sanksi).',
    text: 'Dalam pergaulan sehari-hari kita mengenal norma kesopanan yang bersifat tidak tertulis, seperti menghormati orang yang lebih tua. Sementara itu, apabila aturan yang disepakati bersama melalui musyawarah dilanggar oleh seseorang, maka ia akan menerima konsekuensi berupa...',
    options: [
      { id: 'A', text: 'Piagam penghargaan' },
      { id: 'B', text: 'Sanksi atau teguran' },
      { id: 'C', text: 'Hak istimewa' },
      { id: 'D', text: 'Hadiah tambahan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sanksi adalah konsekuensi atau akibat yang diterima oleh seseorang yang melanggar aturan/norma yang berlaku, misalnya teguran, peringatan, atau kewajiban memperbaiki kesalahan agar menjadi jera dan tertib kembali.',
  },

  // ============================================================================
  // LINGKUP MATERI 2: AKU ANAK DISIPLIN
  // B. Mendapatkan Hak dan Melakukan Kewajiban (Elemen: UUD 1945)
  // ============================================================================
  {
    id: 24,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan definisi sesuatu yang mutlak diterima setiap orang sejak lahir sesuai aturan, peserta didik dapat menentukan istilah hak dengan tepat.',
    text: 'Sesuatu yang mutlak menjadi milik kita dan berhak kita terima sejak lahir sesuai dengan ketentuan aturan yang berlaku—seperti memperoleh kasih sayang orang tua dan mendapatkan pendidikan—disebut...',
    options: [
      { id: 'A', text: 'Kewajiban' },
      { id: 'B', text: 'Hak' },
      { id: 'C', text: 'Tata tertib' },
      { id: 'D', text: 'Sanksi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Hak adalah segala sesuatu yang semestinya dan mutlak diterima atau dimiliki oleh seseorang sejak lahir sesuai dengan peraturan dan norma yang berlaku.',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan pernyataan mengenai hak siswa meminjam buku di perpustakaan sekolah, peserta didik dapat menentukan kewajiban yang menyertai hak tersebut.',
    text: 'Setiap siswa memiliki hak untuk membaca dan meminjam buku cerita maupun buku pelajaran di perpustakaan sekolah. Kewajiban yang harus dilaksanakan siswa agar hak tersebut tetap terjaga untuk teman lainnya adalah...',
    options: [
      { id: 'A', text: 'Menyimpan buku pinjaman di rumah selamanya tanpa dikembalikan' },
      { id: 'B', text: 'Merawat buku agar tidak sobek atau kotor dan mengembalikannya tepat waktu' },
      { id: 'C', text: 'Mencoret-coret halaman buku sebagai tanda sudah selesai dibaca' },
      { id: 'D', text: 'Membawa makanan dan minuman manis saat membaca di ruang perpustakaan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pelaksanaan hak meminjam buku di perpustakaan harus diimbangi dengan kewajiban merawat buku dengan baik, menjaga ketenangan perpustakaan, serta mengembalikan buku sesuai batas waktu peminjaman.',
  },
  {
    id: 26,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan daftar aktivitas anak di rumah dan di sekolah, peserta didik dapat mengklasifikasikan aktivitas yang termasuk contoh kewajiban anak.',
    text: 'Perhatikan daftar aktivitas anak berikut!\n1. Mendapatkan bimbingan dan penjelasan materi pelajaran dari guru.\n2. Melaksanakan tugas piket kebersihan kelas sesuai jadwal.\n3. Memperoleh makanan bergizi dan perlindungan dari orang tua.\n4. Membantu orang tua merapikan meja makan setelah selesai makan.\nAktivitas yang termasuk contoh kewajiban anak di rumah dan di sekolah ditunjukkan oleh nomor...',
    options: [
      { id: 'A', text: '1 dan 2' },
      { id: 'B', text: '1 dan 3' },
      { id: 'C', text: '2 dan 4' },
      { id: 'D', text: '3 dan 4' },
    ],
    correctAnswer: 'C',
    explanation:
      'Nomor 2 (melaksanakan piket kelas) adalah kewajiban di sekolah dan nomor 4 (membantu orang tua merapikan meja makan) adalah kewajiban di rumah. Sedangkan nomor 1 dan 3 merupakan hak anak.',
  },
  {
    id: 27,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan situasi rapat warga di masyarakat, peserta didik dapat menentukan kewajiban peserta rapat agar hak menyampaikan pendapat berjalan tertib.',
    text: 'Dalam rapat warga membahas pembangunan pos kamling, setiap warga berhak menyampaikan pendapat atau usulannya. Agar pelaksanaan hak berpendapat tersebut berjalan tertib dan tidak menimbulkan keributan, kewajiban setiap peserta rapat adalah...',
    options: [
      { id: 'A', text: 'Berbicara bersamaan dengan suara paling keras agar usulannya didengar' },
      { id: 'B', text: 'Mendengarkan dengan tenang saat orang lain berbicara dan tidak memotong pembicaraan' },
      { id: 'C', text: 'Meninggalkan ruangan rapat apabila pendapatnya tidak langsung disetujui' },
      { id: 'D', text: 'Menolak seluruh pendapat dari warga yang baru pindah ke lingkungan tersebut' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dalam musyawarah atau rapat, setiap peserta berkewajiban mendengarkan pendapat orang lain dengan penuh rasa hormat, mengacungkan tangan sebelum berbicara, dan tidak memotong pembicaraan orang lain.',
  },
  {
    id: 28,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Peserta didik dapat menganalisis kondisi kehidupan bermasyarakat apabila warga mendahulukan pelaksanaan kewajiban sebelum menuntut hak.',
    text: 'Pak Wayan selalu mengingatkan anak-anaknya agar mendahulukan pelaksanaan kewajiban dengan penuh tanggung jawab sebelum menuntut hak. Apabila seluruh warga masyarakat membiasakan diri mendahulukan kewajiban sebelum menuntut hak, kondisi kehidupan yang akan tercipta adalah...',
    options: [
      { id: 'A', text: 'Kehidupan masyarakat menjadi rukun, tertib, dan hak setiap warga otomatis terpenuhi' },
      { id: 'B', text: 'Warga menjadi saling berebut hak sehingga sering terjadi pertengkaran antarwarga' },
      { id: 'C', text: 'Kegiatan gotong royong di lingkungan desa menjadi terhenti karena semua sibuk menuntut hak' },
      { id: 'D', text: 'Aturan lingkungan menjadi tidak berguna karena tidak ada lagi yang mau bekerja bakti' },
    ],
    correctAnswer: 'A',
    explanation:
      'Jika setiap orang menunaikan kewajibannya terlebih dahulu (misalnya menjaga kebersihan, menaati aturan, menghormati sesama), maka hak semua warga (lingkungan bersih, aman, nyaman) akan terpenuhi secara otomatis dan tercipta kerukunan.',
  },
  {
    id: 29,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan studi kasus keinginan tokoh Dayu memperoleh lingkungan bersih bebas nyamuk demam berdarah, peserta didik dapat menentukan kewajiban yang harus dilakukan di rumah.',
    text: 'Dayu ingin keluarganya memperoleh hak berupa lingkungan rumah yang bersih, sehat, dan terbebas dari nyamuk demam berdarah. Kewajiban yang harus dilakukan Dayu bersama keluarganya di rumah untuk mewujudkan keinginan tersebut adalah...',
    options: [
      { id: 'A', text: 'Menunggu petugas kesehatan datang membersihkan halaman rumah setiap pagi' },
      { id: 'B', text: 'Membiarkan kaleng bekas dan botol plastik menampung air hujan di kebun' },
      { id: 'C', text: 'Rutin menguras bak mandi, menutup tempat penampungan air, dan membersihkan selokan' },
      { id: 'D', text: 'Menumpuk sampah rumah tangga di depan pagar agar terlihat oleh tetangga' },
    ],
    correctAnswer: 'C',
    explanation:
      'Untuk memperoleh hak lingkungan sehat bebas nyamuk demam berdarah, kewajiban di rumah adalah menerapkan gerakan 3M (Menguras bak mandi secara rutin, Menutup rapat tempat penampungan air, dan Mengubur/mendaur ulang barang bekas).',
  },
  {
    id: 30,
    type: 'pg',
    topic: 'Mendapatkan Hak dan Melakukan Kewajiban',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi prinsip keseimbangan dalam pelaksanaan hak dan kewajiban serta contoh penerapan di rumah dan di sekolah.',
    text: 'Pelaksanaan hak dan kewajiban di rumah maupun di sekolah harus dijalankan secara seimbang. Makna dari prinsip keseimbangan antara hak dan kewajiban adalah...',
    options: [
      { id: 'A', text: 'Menuntut hak sebanyak-banyaknya dan melaksanakan kewajiban jika sempat saja' },
      { id: 'B', text: 'Melaksanakan kewajiban dengan penuh tanggung jawab beriringan dengan penerimaan hak' },
      { id: 'C', text: 'Hanya melaksanakan kewajiban di sekolah dan menuntut hak saja saat berada di rumah' },
      { id: 'D', text: 'Menyerahkan seluruh kewajiban di rumah kepada orang tua karena anak masih kecil' },
    ],
    correctAnswer: 'B',
    explanation:
      'Prinsip keseimbangan hak dan kewajiban berarti hak dan kewajiban berjalan beriringan: setiap hak yang kita terima selalu disertai kewajiban yang harus dilaksanakan dengan penuh tanggung jawab.',
  },
];
