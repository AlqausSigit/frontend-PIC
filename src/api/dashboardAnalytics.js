import { getDB, TABLES } from './mockDb';

const DAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return Math.abs(h);
}

export const dashboardAnalytics = {
  getSmartToday(overview) {
    const total = overview.totalSiswa || 173;
    const taken = overview.sudahMengambil || 0;
    const returned = overview.rantangKembali || 0;
    const pctReturn = taken > 0 ? Math.round((returned / taken) * 100) : 0;

    return {
      distribusiHariIni: taken,
      kaloriTersalurkan: taken * 620,
      foodWastePercent: Math.min(28, 8 + Math.floor(taken / 40)),
      boxDipakai: Math.min(10, Math.ceil(taken / 18) || 1),
      kelasBelumAmbil: overview.chartGizi?.filter((c) => c.belum > 0).length || 0,
      persentasePengembalian: pctReturn
    };
  },

  getWeeklyTrends() {
    const base = hashSeed(todayStr()) % 12;
    const distribusi = DAY_LABELS.map((_, i) => 45 + base + i * 7 + (i % 2) * 5);
    const pengembalian = distribusi.map((v, i) => Math.round(v * (0.72 + i * 0.02)));
    const waste = DAY_LABELS.map((_, i) => 6 + (i % 3) * 2 + (base % 4));
    const aktivitas = DAY_LABELS.map((_, i) => 12 + i * 4 + (base % 6));

    return {
      labels: DAY_LABELS,
      distribusi,
      pengembalian,
      foodWaste: waste,
      aktivitasSiswa: aktivitas
    };
  },

  getLiveClassStatus() {
    const classes = getDB(TABLES.KELAS);
    const txs = getDB(TABLES.TRANSAKSI_MBGS);
    const today = todayStr();

    return classes.map((c) => {
      const tx = txs.find((t) => t.tanggal === today && t.kelas_id === c.id);
      const total = Number(c.jumlah_siswa) || 0;
      const taken = tx ? Number(tx.jumlah_porsi) : 0;

      let status = 'belum';
      let label = '⏳ Belum';
      if (tx?.status === 'dikembalikan') {
        status = 'selesai';
        label = '✅ Selesai';
      } else if (taken >= total * 0.9 && total > 0) {
        status = 'ambil';
        label = '✅ Sudah Ambil';
      } else if (taken > 0) {
        status = 'distribusi';
        label = '🔄 Sedang Distribusi';
      }

      return {
        kelas: c.nama_kelas || c.name,
        status,
        label,
        taken,
        total,
        percent: total ? Math.round((taken / total) * 100) : 0
      };
    });
  },

  getFoodWasteHeatmap() {
    const classes = getDB(TABLES.KELAS);
    return classes
      .map((c) => ({
        kelas: c.nama_kelas || c.name,
        wastePercent: 5 + (hashSeed(c.nama_kelas) % 22),
        sisaMenu: ['Sayur', 'Lauk', 'Nasi', 'Buah'][hashSeed(c.nama_kelas) % 4]
      }))
      .sort((a, b) => b.wastePercent - a.wastePercent);
  },

  getAiAnalytics() {
    return {
      totalScan: 248 + (hashSeed(todayStr()) % 40),
      avgNutritionScore: 87,
      avgWasteScore: 14,
      menuFavorit: 'Ayam Goreng + Nasi',
      insights: [
        'Sebagian besar siswa tidak menghabiskan sayur pada hari Rabu.',
        'Menu ayam memiliki tingkat kepuasan tertinggi (4.6/5).',
        'Food waste turun 8% dibanding minggu lalu.'
      ]
    };
  },

  getSystemHealth() {
    const logs = getDB(TABLES.LOG_AKTIVITAS);
    const last = logs[0];
    const backupMsg = getDB(TABLES.NOTIFIKASI).find((n) =>
      String(n.message).toLowerCase().includes('backup')
    );

    return {
      databaseStatus: 'Online',
      apiRequestsToday: 1200 + (hashSeed(todayStr()) % 300),
      lastBackup: backupMsg?.time || 'Belum ada',
      storageUsagePercent: 42 + (hashSeed(todayStr()) % 15),
      lastActivity: last
        ? `${last.aktivitas} · ${last.waktu?.slice(0, 5) || ''}`
        : 'Tidak ada aktivitas'
    };
  },

  getOperationalWarnings(overview) {
    const warnings = [];
    const classes = getLiveClassStatusFromOverview(overview);

    classes
      .filter((c) => c.status === 'belum')
      .forEach((c) => {
        warnings.push({
          type: 'warning',
          message: `Kelas ${c.kelas} belum mengambil MBG hari ini.`
        });
      });

    if (overview.belumMengambil > 20) {
      warnings.push({
        type: 'danger',
        message: `${overview.belumMengambil} porsi belum terdistribusi — percepat pengambilan.`
      });
    }

    warnings.push({
      type: 'info',
      message: '2 box belum dikembalikan > 6 jam (simulasi monitoring).'
    });

    return warnings.slice(0, 4);
  },

  getStudentPortalSummary(nis) {
    const seed = hashSeed(nis || 'siswa');
    return {
      kaloriMinggu: 3200 + (seed % 900),
      proteinIntake: 58 + (seed % 25),
      healthScore: 78 + (seed % 18),
      menuFavorit: ['Nasi Ayam', 'Nasi Ikan', 'Nasi Campur'][seed % 3],
      history: [
        { type: 'ambil', label: 'Ambil MBG', time: '07:12', date: 'Hari ini' },
        { type: 'ai', label: 'Scan AI Kalori', time: '12:40', date: 'Hari ini' },
        { type: 'feedback', label: 'Rating menu', time: '13:05', date: 'Kemarin' },
        { type: 'kembali', label: 'Kembalikan wadah', time: '12:50', date: 'Kemarin' }
      ]
    };
  }
};

function getLiveClassStatusFromOverview(overview) {
  return (overview.chartGizi || []).map((c) => ({
    kelas: c.kelas,
    status: c.sudah >= c.total ? 'ambil' : c.sudah > 0 ? 'distribusi' : 'belum'
  }));
}

export default dashboardAnalytics;
