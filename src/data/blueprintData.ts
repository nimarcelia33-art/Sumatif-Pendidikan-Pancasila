import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase B (Kelas IV) Mata Pelajaran Pendidikan Pancasila
 * Lingkup Materi: Mengenal Lingkungan Sekitar & Aku Anak Disiplin
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Kurikulum Merdeka Pendidikan Pancasila Kelas IV
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan pernyataan mengenai ciri khas budaya suatu daerah, peserta didik dapat menentukan pengertian identitas masyarakat dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan ilustrasi tradisi gotong royong ngayah di lingkungan banjar, peserta didik dapat mengidentifikasi daerah asal tradisi tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan daftar pasangan suku bangsa dan asal daerah, peserta didik dapat menentukan pasangan identitas suku bangsa yang sesuai dengan daerah asalnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan studi kasus kedatangan tetangga baru dengan logat bicara berbeda, peserta didik dapat menentukan sikap menghargai perbedaan identitas dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Disajikan ilustrasi kegiatan festival budaya di kecamatan, peserta didik dapat menganalisis manfaat sikap saling menghargai perbedaan budaya antarwarga.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bhinneka Tunggal Ika',
    tujuanPembelajaran:
      'Mengidentifikasi keragaman identitas masyarakat dan menunjukkan sikap menghargai perbedaan di lingkungan tempat tinggal.',
    indikatorSoal:
      'Peserta didik dapat menyebutkan semboyan negara Indonesia yang menjadi pedoman persatuan dalam keberagaman identitas serta istilah sikap menghormati perbedaan (toleransi).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi sebutan wilayah administratif di tingkat kabupaten yang dipimpin oleh Kepala Desa.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat membedakan status kepegawaian pemimpin wilayah kelurahan (Lurah) yang diangkat oleh Bupati/Wali Kota.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan deskripsi tugas administrasi surat-menyurat dan kearsipan desa, peserta didik dapat menentukan nama perangkat desa yang menjalankan tugas tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan ilustrasi pengurusan surat keterangan domisili warga, peserta didik dapat menentukan urutan lembaga kemasyarakatan tingkat paling bawah yang harus dihubungi terlebih dahulu.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat menganalisis perbedaan antara pemerintahan Desa dan pemerintahan Kelurahan ditinjau dari pemimpin dan status kepegawaian, serta mengenal pemimpin kecamatan dan dusun.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan pengamatan lingkungan tempat tinggal, peserta didik dapat mengelompokkan contoh kenampakan alam di lingkungan sekitar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi jenis kenampakan buatan di lingkungan sekitar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan beberapa contoh fasilitas umum di desa/kelurahan, peserta didik dapat menentukan sikap bertanggung jawab serta alasan pentingnya menjaga kelestarian fasilitas umum tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Negara Kesatuan Republik Indonesia',
    tujuanPembelajaran:
      'Mengenal struktur perangkat pemerintahan desa/kelurahan serta mengamati kenampakan dan fasilitas umum di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan definisi gambar sederhana letak jalan dan bangunan penting di lingkungan sekitar, peserta didik dapat menentukan istilah yang tepat (denah).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Disajikan pengertian ketentuan tingkah laku untuk menciptakan ketertiban masyarakat, peserta didik dapat menentukan istilah aturan dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat membedakan dan memilih contoh aturan tertulis yang berlaku di lingkungan permukiman warga.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Disajikan empat pernyataan perilaku sehari-hari, peserta didik dapat mengklasifikasikan contoh aturan yang berlaku di lingkungan rumah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Disajikan ilustrasi pembuatan kesepakatan kelas bersama wali kelas, peserta didik dapat menganalisis tujuan pelibatan siswa dalam pembuatan aturan kelas.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menentukan langkah awal yang tepat dalam merumuskan aturan bersama di lingkungan kelas atau masyarakat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menentukan pihak yang wajib mematuhi aturan yang telah disepakati bersama di sekolah maupun masyarakat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat menganalisis dampak negatif apabila warga tidak mematuhi aturan membuang sampah pada tempatnya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Mengidentifikasi ragam aturan, proses pembuatan aturan bersama, serta dampak kepatuhan terhadap aturan.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi norma tidak tertulis dalam pergaulan sehari-hari, cara membuat aturan bersama (musyawarah), serta konsekuensi pelanggaran aturan (sanksi).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan definisi sesuatu yang mutlak diterima setiap orang sejak lahir sesuai aturan, peserta didik dapat menentukan istilah hak dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan pernyataan mengenai hak siswa meminjam buku di perpustakaan sekolah, peserta didik dapat menentukan kewajiban yang menyertai hak tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan daftar aktivitas anak di rumah dan di sekolah, peserta didik dapat mengklasifikasikan aktivitas yang termasuk contoh kewajiban anak.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan situasi rapat warga di masyarakat, peserta didik dapat menentukan kewajiban peserta rapat agar hak menyampaikan pendapat berjalan tertib.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Peserta didik dapat menganalisis kondisi kehidupan bermasyarakat apabila warga mendahulukan pelaksanaan kewajiban sebelum menuntut hak.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Disajikan studi kasus keinginan tokoh Dayu memperoleh lingkungan bersih bebas nyamuk demam berdarah, peserta didik dapat menentukan kewajiban yang harus dilakukan di rumah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    tujuanPembelajaran:
      'Membedakan konsep hak dan kewajiban serta menerapkannya secara seimbang di rumah, sekolah, dan masyarakat.',
    indikatorSoal:
      'Peserta didik dapat mengidentifikasi prinsip keseimbangan dalam pelaksanaan hak dan kewajiban serta contoh penerapannya di rumah dan di sekolah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / C1-C2)';
    case 'L2':
      return 'L2 (Aplikasi / C3)';
    case 'L3':
      return 'L3 (Penalaran / C4-C6 HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} dalam kehidupan sehari-hari.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan konteks permasalahan tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('identitas') || t.includes('perbedaan') || t.includes('bhinneka') || t.includes('suku') || t.includes('budaya')) {
    return 'Bhinneka Tunggal Ika';
  }
  if (t.includes('desa') || t.includes('kelurahan') || t.includes('menjelajah') || t.includes('kenampakan') || t.includes('denah') || t.includes('fasilitas')) {
    return 'Negara Kesatuan Republik Indonesia';
  }
  if (t.includes('aturan') || t.includes('hak') || t.includes('kewajiban') || t.includes('disiplin') || t.includes('norma')) {
    return 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945';
  }
  return 'Pancasila';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG - Opsi A, B, C, D)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    ...(typeCountMap.pgk > 0
      ? [
          {
            type: 'pgk',
            label: 'Pilihan Ganda Kompleks (PGK)',
            count: typeCountMap.pgk,
            percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
          },
        ]
      : []),
    ...(typeCountMap.pgk_kategori > 0
      ? [
          {
            type: 'pgk_kategori',
            label: 'Benar / Salah (PGK Kategori)',
            count: typeCountMap.pgk_kategori,
            percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
          },
        ]
      : []),
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
