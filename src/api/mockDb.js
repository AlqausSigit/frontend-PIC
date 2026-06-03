// ATLAS Mock Database Service via localStorage (Aligned with MySQL schema)

import { INITIAL_GURU } from '@/data/initialGuru';

export const CONFIG_KEY = 'atlas_config';
export const DB_INITIALIZED_KEY = 'atlas_db_initialized';

export const TABLES = {
  USERS: 'atlas_users',
  KELAS: 'atlas_kelas',
  BOX_WADAH: 'atlas_box_wadah',
  TRANSAKSI_MBGS: 'atlas_transaksi_mbgs',
  LOG_AKTIVITAS: 'atlas_log_aktivitas',
  REKAP: 'atlas_rekap',
  NOTIFIKASI: 'atlas_notifikasi',
  JADWAL: 'atlas_jadwal',
  SISWA: 'atlas_siswa', // Auxiliary table to support student view components
  GURU: 'atlas_guru'
};

const INITIAL_USERS = [
  { id: 1, nama: 'Administrator', username: 'admin123', password: 'password123', email: 'admin@smkthpati.sch.id', role: 'admin' },
  { id: 2, nama: 'Petugas Distribusi', username: 'petugas123', password: 'password123', email: 'petugas@smkthpati.sch.id', role: 'petugas' },
  { id: 3, nama: 'atlas mbg', username: 'owner', password: 'password123', email: 'owner@smkthpati.sch.id', role: 'admin' }
];

const INITIAL_KELAS = [
  { id: 1, nama_kelas: 'XI TJKT 1', jurusan: 'TJKT', jumlah_siswa: 40, waliKelas: 'Ayunda Setia Rini S.Pd' },
  { id: 2, nama_kelas: 'XI TJKT 2', jurusan: 'TJKT', jumlah_siswa: 40, waliKelas: 'Luhur Korprianto, S.Pd.' },
  { id: 3, nama_kelas: 'XI TJKT 3', jurusan: 'TJKT', jumlah_siswa: 40, waliKelas: 'Andi Okta Soli S.Pd' },
  { id: 4, nama_kelas: 'XI TJKT 4', jurusan: 'TJKT', jumlah_siswa: 39, waliKelas: 'Abdylla Adhiyasa Nugroho, S.Pd.' }
];

const INITIAL_BOX_WADAH = [
  { id: 1, kode_unik: 'BOX-7AF0B01', jumlah_box: 30, status_box: 'tersedia' },
  { id: 2, kode_unik: 'BOX-7BA4002', jumlah_box: 33, status_box: 'tersedia' },
  { id: 3, kode_unik: 'BOX-7C0D003', jumlah_box: 30, status_box: 'tersedia' },
  { id: 4, kode_unik: 'BOX-7C74004', jumlah_box: 31, status_box: 'tersedia' },
  { id: 5, kode_unik: 'BOX-7CDE005', jumlah_box: 36, status_box: 'tersedia' },
  { id: 6, kode_unik: 'BOX-7D4E106', jumlah_box: 34, status_box: 'tersedia' },
  { id: 7, kode_unik: 'BOX-7DA7107', jumlah_box: 40, status_box: 'tersedia' },
  { id: 8, kode_unik: 'BOX-7E22C08', jumlah_box: 33, status_box: 'tersedia' },
  { id: 9, kode_unik: 'BOX-7E9E009', jumlah_box: 38, status_box: 'tersedia' },
  { id: 10, kode_unik: 'BOX-7F07F10', jumlah_box: 35, status_box: 'tersedia' }
];

const INITIAL_TRANSAKSI_MBGS = [
  { 
    id: 1, 
    user_id: 2, 
    kelas_id: 1, 
    box_id: 1, 
    jumlah_porsi: 25, 
    tanggal: new Date().toISOString().slice(0, 10), 
    jam_ambil: '07:15:00', 
    jam_kembali: null, 
    status: 'diambil' 
  },
  { 
    id: 2, 
    user_id: 2, 
    kelas_id: 2, 
    box_id: 2, 
    jumlah_porsi: 28, 
    tanggal: new Date().toISOString().slice(0, 10), 
    jam_ambil: '07:20:00', 
    jam_kembali: '12:15:00', 
    status: 'dikembalikan' 
  }
];

const INITIAL_LOG_AKTIVITAS = [
  { id: 1, user_id: 2, aktivitas: 'Melakukan login ke sistem', tanggal: new Date().toISOString().slice(0, 10), waktu: '07:10:00' },
  { id: 2, user_id: 2, aktivitas: 'Mengambil box wadah untuk kelas XI TJKT 1', tanggal: new Date().toISOString().slice(0, 10), waktu: '07:15:00' },
  { id: 3, user_id: 2, aktivitas: 'Mengembalikan box wadah untuk kelas XI TJKT 2', tanggal: new Date().toISOString().slice(0, 10), waktu: '12:15:00' }
];

const INITIAL_REKAP = [
  { id: 1, tanggal: new Date().toISOString().slice(0, 10), total_porsi: 53, total_kelas: 2 }
];

const INITIAL_NOTIFIKASI = [
  { id: '1', type: 'warning', message: '2 kelas belum mengambil porsi makanan hari ini.', time: 'Hari Ini' },
  { id: '2', type: 'info', message: 'Backup sistem terakhir: 23 Mei 2026', time: '1 hari yang lalu' }
];

const INITIAL_JADWAL = [
  { id: '1', date: new Date().toISOString().slice(0, 10), menu: 'Nasi Kuning, Ayam Goreng, Capcay, Pisang', kalori: '650 kkal', wasteLimit: '5%' }
];

const INITIAL_SISWA = [
  // XI TJKT 1
  { id: '20427', nis: '20427', name: 'ABID TAQIYUDIN', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000427', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20428', nis: '20428', name: 'ADILLA NAZHRIL AHMAD', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000428', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20430', nis: '20430', name: 'AHMAD KHAMIM', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000430', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20437', nis: '20437', name: 'ALFATHIR BREVY MICAE LOIS', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000437', status: 'Belum Mengambil', wadah: '' },
  { id: '20456', nis: '20456', name: 'ARJUNA SATRIA PRADA MERKURO', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000456', status: 'Belum Mengambil', wadah: '' },
  { id: '20457', nis: '20457', name: 'ARUM SETIA AYU', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000457', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20462', nis: '20462', name: 'AZZULA SYAKIRA', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000462', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20468', nis: '20468', name: 'CHRISTIAN YUSUF ALFRED', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000468', status: 'Belum Mengambil', wadah: '' },
  { id: '20469', nis: '20469', name: 'DARREL DAFA NUGRAHA', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000469', status: 'Belum Mengambil', wadah: '' },
  { id: '20473', nis: '20473', name: 'DESWITA NURUL ANGGERENI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000473', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20474', nis: '20474', name: 'DIANITA AIRA DIYASTUTI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000474', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20476', nis: '20476', name: 'ELFIRA ZAHROTUS SALMA', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000476', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20480', nis: '20480', name: 'FADHIL AHMAD QOMARUDIN', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000480', status: 'Belum Mengambil', wadah: '' },
  { id: '20487', nis: '20487', name: 'GALUH SILA LUHUR', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000487', status: 'Belum Mengambil', wadah: '' },
  { id: '20488', nis: '20488', name: 'HAIDAR MUHAMMAD', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000488', status: 'Belum Mengambil', wadah: '' },
  { id: '20490', nis: '20490', name: 'HANY NUR RISTIAWATI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000490', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20491', nis: '20491', name: 'HANYFA AIRA ANGGRAINI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000491', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20496', nis: '20496', name: 'INDRI DWI JULIYANTI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000496', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20500', nis: '20500', name: 'ISMI ELVITA KHAIRUNNISA', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000500', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20501', nis: '20501', name: 'JESICA CHERLLY MARCELLINA', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000501', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20503', nis: '20503', name: 'KAMARUL ARIFIN MUZAFFAR', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000503', status: 'Belum Mengambil', wadah: '' },
  { id: '20504', nis: '20504', name: 'KAYLA', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000504', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20510', nis: '20510', name: 'M. YUSUF SHAFI\'UDIN FATHURROHMAN', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000510', status: 'Belum Mengambil', wadah: '' },
  { id: '20511', nis: '20511', name: 'MAFAZA ALFIANDRA SAPUTRA', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000511', status: 'Belum Mengambil', wadah: '' },
  { id: '20516', nis: '20516', name: 'MOHAMMAD ALI RIDHO', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000516', status: 'Belum Mengambil', wadah: '' },
  { id: '20518', nis: '20518', name: 'MUHAMMAD ALQAUS SIGIT WIDODO', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000518', status: 'Belum Mengambil', wadah: '' },
  { id: '20522', nis: '20522', name: 'MUHAMMAD FAUZAN HABIBUL ADHA', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000522', status: 'Belum Mengambil', wadah: '' },
  { id: '20523', nis: '20523', name: 'MUHAMMAD HAFIEDZ LABIB ZULHILMI', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000523', status: 'Belum Mengambil', wadah: '' },
  { id: '20527', nis: '20527', name: 'MUHAMMAD ROID FALIH', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000527', status: 'Belum Mengambil', wadah: '' },
  { id: '20529', nis: '20529', name: 'MUTIARA ENDAH GUSTI AYU', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000529', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20531', nis: '20531', name: 'NABILA AUFA BILQIS ARDIYANI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000531', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20537', nis: '20537', name: 'NIKEN AYU LARASATI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000537', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20550', nis: '20550', name: 'RAKA ILHAM NARENDRATAMA', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000550', status: 'Belum Mengambil', wadah: '' },
  { id: '20555', nis: '20555', name: 'RERE SULISTYO', kelas: 'XI TJKT 1', gender: 'Laki-laki', phone: '08123000555', status: 'Belum Mengambil', wadah: '' },
  { id: '20566', nis: '20566', name: 'SEKAR DWI WULANDARI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000566', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20568', nis: '20568', name: 'SHAZA NURMALAK', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000568', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20569', nis: '20569', name: 'SHERIL ANAYA KIRANIA', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000569', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20579', nis: '20579', name: 'VITANINGSIH RAHMAWATI', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000579', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20585', nis: '20585', name: 'ZAHRA SYAILA HIDAYAT', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000585', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },
  { id: '20586', nis: '20586', name: 'ZAIRA NUR ROJABIYAH', kelas: 'XI TJKT 1', gender: 'Perempuan', phone: '08123000586', status: 'Sudah Mengambil', wadah: 'BOX-7AF0B01' },

  // XI TJKT 2
  { id: '20431', nis: '20431', name: 'AHMAD KHOIRUL ANAM NUZULA', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000431', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20432', nis: '20432', name: 'AHMAD NUR FALAHUL MUTTAQIN', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000432', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20434', nis: '20434', name: 'AHMAD REYHAN RAHMATULLAH', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000434', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20438', nis: '20438', name: 'ALICIA VERAWATI DWI PERMATASARI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000438', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20441', nis: '20441', name: 'ALVIA AGUSTIN', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000441', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20442', nis: '20442', name: 'AMANDA MAWAR ZAHRO MAHDHALENA', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000442', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20443', nis: '20443', name: 'AMANDA NURITA APRILIA', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000443', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20450', nis: '20450', name: 'ANDRIYAN GALIH SAMUDRA', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000450', status: 'Belum Mengambil', wadah: '' },
  { id: '20454', nis: '20454', name: 'ARGA HARIYANTO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000454', status: 'Belum Mengambil', wadah: '' },
  { id: '20459', nis: '20459', name: 'ASKHABA JANNATIN FIRDAUS', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000459', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20460', nis: '20460', name: 'ASYFA CHOSA MARENTINA', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000460', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20477', nis: '20477', name: 'ELIZA NUR AZIZAH', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000477', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20478', nis: '20478', name: 'ELYA DANITA AFYAH', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000478', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20483', nis: '20483', name: 'FEBRIYANA VITA WAYUNINGSIH', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000483', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20484', nis: '20484', name: 'FIKI DWI APRILLIO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000484', status: 'Belum Mengambil', wadah: '' },
  { id: '20485', nis: '20485', name: 'FRISKA AULIA DAMAYANTI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000485', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20486', nis: '20486', name: 'GALIH PANJI SAPUTRA', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000486', status: 'Belum Mengambil', wadah: '' },
  { id: '20493', nis: '20493', name: 'ILHAM MAULANA NANDHOLY', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000493', status: 'Belum Mengambil', wadah: '' },
  { id: '20494', nis: '20494', name: 'IMEL FEBRIANA RENGGANIS', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000494', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20498', nis: '20498', name: 'INDRI NAJWA ARILLIA', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000498', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20502', nis: '20502', name: 'JESSICA AYUDYA NAYSHA PUTRI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000502', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20506', nis: '20506', name: 'KHALIDATUL KHASANAH', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000506', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20509', nis: '20509', name: 'M. DIMAS RESTU ANGGORO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000509', status: 'Belum Mengambil', wadah: '' },
  { id: '20512', nis: '20512', name: 'MARIA NAHID MAYAZA', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000512', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20517', nis: '20517', name: 'MUHAMAD ANGGA ARIDO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000517', status: 'Belum Mengambil', wadah: '' },
  { id: '20532', nis: '20532', name: 'NABILA RAHMA AYU SYIFA', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000532', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20534', nis: '20534', name: 'NAUFAL RAFA WIDIYANTO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000534', status: 'Belum Mengambil', wadah: '' },
  { id: '20538', nis: '20538', name: 'NILUH AGUSTINA RAMADHANI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000538', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20539', nis: '20539', name: 'NINA SEPTIANI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000539', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20542', nis: '20542', name: 'NOVAL TAUFIQ ARJUNANTA', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000542', status: 'Belum Mengambil', wadah: '' },
  { id: '20544', nis: '20544', name: 'PARWIRA MANDALA DEWA PRASETYA', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000544', status: 'Belum Mengambil', wadah: '' },
  { id: '20551', nis: '20551', name: 'RAYES PURWANTO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000551', status: 'Belum Mengambil', wadah: '' },
  { id: '20557', nis: '20557', name: 'RINO HADI KUSUMA', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000557', status: 'Belum Mengambil', wadah: '' },
  { id: '20558', nis: '20558', name: 'RISKA AYU APRILIANI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000558', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20563', nis: '20563', name: 'SATRIO NUR PANJI', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000563', status: 'Belum Mengambil', wadah: '' },
  { id: '20571', nis: '20571', name: 'SHILA MULYANI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000571', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20572', nis: '20572', name: 'SILA WULAN SARI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000572', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20576', nis: '20576', name: 'SYAMSIR IBRAHIM', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000576', status: 'Belum Mengambil', wadah: '' },
  { id: '20577', nis: '20577', name: 'TRI ANDINI', kelas: 'XI TJKT 2', gender: 'Perempuan', phone: '08123000577', status: 'Sudah Mengambil', wadah: 'BOX-7BA4002' },
  { id: '20580', nis: '20580', name: 'WAHYU DWI NUGROHO', kelas: 'XI TJKT 2', gender: 'Laki-laki', phone: '08123000580', status: 'Belum Mengambil', wadah: '' },

  // XI TJKT 3
  { id: '20435', nis: '20435', name: 'AHMAD SYEHI BUDIN', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000435', status: 'Belum Mengambil', wadah: '' },
  { id: '20439', nis: '20439', name: 'ALISA RENA DWIJAYANTI', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000439', status: 'Belum Mengambil', wadah: '' },
  { id: '20440', nis: '20440', name: 'ALMIRA MEYTA ANISA KIRANA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000440', status: 'Belum Mengambil', wadah: '' },
  { id: '20444', nis: '20444', name: 'AMIR FAISAL ANNAFI', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000444', status: 'Belum Mengambil', wadah: '' },
  { id: '20445', nis: '20445', name: 'AMMAR ABDUL JABBAR AL FATIY', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000445', status: 'Belum Mengambil', wadah: '' },
  { id: '20446', nis: '20446', name: 'ANDAYANI HAYUNING TYAS', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000446', status: 'Belum Mengambil', wadah: '' },
  { id: '20447', nis: '20447', name: 'ANDHIKA RIZKY MAULANA PUTRA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000447', status: 'Belum Mengambil', wadah: '' },
  { id: '20453', nis: '20453', name: 'ARDI SETIAWAN', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000453', status: 'Belum Mengambil', wadah: '' },
  { id: '20455', nis: '20455', name: 'ARIN AYUNING TYAS', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000455', status: 'Belum Mengambil', wadah: '' },
  { id: '20458', nis: '20458', name: 'ARWA NICKY FAHRA NABBIYA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000458', status: 'Belum Mengambil', wadah: '' },
  { id: '20461', nis: '20461', name: 'ASYILA PUTRI OKTAVIANA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000461', status: 'Belum Mengambil', wadah: '' },
  { id: '20463', nis: '20463', name: 'BAGUS ARYA LAKSANA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000463', status: 'Belum Mengambil', wadah: '' },
  { id: '20465', nis: '20465', name: 'BINTANG ANGGARA KUSUMA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000465', status: 'Belum Mengambil', wadah: '' },
  { id: '20466', nis: '20466', name: 'CANDRAKA DEWI PUSPITA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000466', status: 'Belum Mengambil', wadah: '' },
  { id: '20479', nis: '20479', name: 'EVANA NURUL PERMATA HATI', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000479', status: 'Belum Mengambil', wadah: '' },
  { id: '20499', nis: '20499', name: 'INEZ AYU AGUSTIN', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000499', status: 'Belum Mengambil', wadah: '' },
  { id: '20505', nis: '20505', name: 'KEEFA YOURA PAMBUDI', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000505', status: 'Belum Mengambil', wadah: '' },
  { id: '20508', nis: '20508', name: 'LUCKY FRANZACKY', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000508', status: 'Belum Mengambil', wadah: '' },
  { id: '20513', nis: '20513', name: 'MEIVITA BUNGA CANTIKA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000513', status: 'Belum Mengambil', wadah: '' },
  { id: '20514', nis: '20514', name: 'MERLINDA ZAHROTUS NUR SITA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000514', status: 'Belum Mengambil', wadah: '' },
  { id: '20515', nis: '20515', name: 'MIFROCHATUN NI\'MAH', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000515', status: 'Belum Mengambil', wadah: '' },
  { id: '20521', nis: '20521', name: 'MUHAMMAD FARID AL KAFI', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000521', status: 'Belum Mengambil', wadah: '' },
  { id: '20525', nis: '20525', name: 'MUHAMMAD RAFIANSYAH AUFA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000525', status: 'Belum Mengambil', wadah: '' },
  { id: '20528', nis: '20528', name: 'MUHAMMAD YUSRIL ANWAR', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000528', status: 'Belum Mengambil', wadah: '' },
  { id: '20533', nis: '20533', name: 'NADIV PRIAYUNINDHA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000533', status: 'Belum Mengambil', wadah: '' },
  { id: '20535', nis: '20535', name: 'NAUFAL ZAINU ROFIQUL A\'LA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000535', status: 'Belum Mengambil', wadah: '' },
  { id: '20536', nis: '20536', name: 'NAYSILLA RAHMADHANI', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000536', status: 'Belum Mengambil', wadah: '' },
  { id: '20543', nis: '20543', name: 'NOVITA AMELLYA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000543', status: 'Belum Mengambil', wadah: '' },
  { id: '20546', nis: '20546', name: 'RAFKA NURISA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000546', status: 'Belum Mengambil', wadah: '' },
  { id: '20547', nis: '20547', name: 'RAHLIL ALVARO ABIYYU PUTRA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000547', status: 'Belum Mengambil', wadah: '' },
  { id: '20549', nis: '20549', name: 'RAIHAN ATYA DITHA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000549', status: 'Belum Mengambil', wadah: '' },
  { id: '20553', nis: '20553', name: 'RENDY MARGO UTOMO', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000553', status: 'Belum Mengambil', wadah: '' },
  { id: '20559', nis: '20559', name: 'RISKA DEWI SEKAR NINGRUM', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000559', status: 'Belum Mengambil', wadah: '' },
  { id: '20560', nis: '20560', name: 'SAIDATUL NURUL AFIZA', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000560', status: 'Belum Mengambil', wadah: '' },
  { id: '20561', nis: '20561', name: 'SALNA BILAYUKA HARITAMA', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000561', status: 'Belum Mengambil', wadah: '' },
  { id: '20564', nis: '20564', name: 'SAYADIN ALANA RIFERN', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000564', status: 'Belum Mengambil', wadah: '' },
  { id: '20567', nis: '20567', name: 'SELFI NIKMATUL KHOIROH', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000567', status: 'Belum Mengambil', wadah: '' },
  { id: '20573', nis: '20573', name: 'SITI BAROKAH', kelas: 'XI TJKT 3', gender: 'Perempuan', phone: '08123000573', status: 'Belum Mengambil', wadah: '' },
  { id: '20581', nis: '20581', name: 'YOGI JULPRATAMA KAGESYAMAN', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000581', status: 'Belum Mengambil', wadah: '' },
  { id: '20584', nis: '20584', name: 'YULISTYA WAHYUDIN', kelas: 'XI TJKT 3', gender: 'Laki-laki', phone: '08123000584', status: 'Belum Mengambil', wadah: '' },

  // XI TJKT 4
  { id: '20429', nis: '20429', name: 'AGNES KHILWA KHUMAIRO', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000429', status: 'Belum Mengambil', wadah: '' },
  { id: '20433', nis: '20433', name: 'AHMAD PRIA SETYA GALIH', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000433', status: 'Belum Mengambil', wadah: '' },
  { id: '20436', nis: '20436', name: 'AKMAL AZHARIA ZALFA', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000436', status: 'Belum Mengambil', wadah: '' },
  { id: '20448', nis: '20448', name: 'ANDHINI MAYANG SARI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000448', status: 'Belum Mengambil', wadah: '' },
  { id: '20449', nis: '20449', name: 'ANDREAN ARKA FEBRIYANTO', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000449', status: 'Belum Mengambil', wadah: '' },
  { id: '20451', nis: '20451', name: 'ANINDYA ARIN RAHMADHANI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000451', status: 'Belum Mengambil', wadah: '' },
  { id: '20452', nis: '20452', name: 'ANNISA AMELIA NURUSSYIFA', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000452', status: 'Belum Mengambil', wadah: '' },
  { id: '20464', nis: '20464', name: 'BIANCO ALEXANDRO BATISTUTA', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000464', status: 'Belum Mengambil', wadah: '' },
  { id: '20467', nis: '20467', name: 'CELIN CHIQUITITA CANDY CAROLINE', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000467', status: 'Belum Mengambil', wadah: '' },
  { id: '20470', nis: '20470', name: 'DERIL FASANDY', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000470', status: 'Belum Mengambil', wadah: '' },
  { id: '20471', nis: '20471', name: 'DESI WULAN DARI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000471', status: 'Belum Mengambil', wadah: '' },
  { id: '20472', nis: '20472', name: 'DESVITA SRI SETIAWATI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000472', status: 'Belum Mengambil', wadah: '' },
  { id: '20475', nis: '20475', name: 'DIYAH PUTRI KUMALA SARI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000475', status: 'Belum Mengambil', wadah: '' },
  { id: '20481', nis: '20481', name: 'FARAHDYA NUR NATASYA', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000481', status: 'Belum Mengambil', wadah: '' },
  { id: '20482', nis: '20482', name: 'FATIMAH ALMUSYARROFAH SYIDDIQOH', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000482', status: 'Belum Mengambil', wadah: '' },
  { id: '20489', nis: '20489', name: 'HANDIKA GALANG WICAKSONO', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000489', status: 'Belum Mengambil', wadah: '' },
  { id: '20492', nis: '20492', name: 'HAYDAR JAFRAN MULTAZAM', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000492', status: 'Belum Mengambil', wadah: '' },
  { id: '20495', nis: '20495', name: 'INDA FIRNANDA', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000495', status: 'Belum Mengambil', wadah: '' },
  { id: '20497', nis: '20497', name: 'INDRI LESTARI WULANDARI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000497', status: 'Belum Mengambil', wadah: '' },
  { id: '20507', nis: '20507', name: 'KHOLIQUR ROZAQ', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000507', status: 'Belum Mengambil', wadah: '' },
  { id: '20519', nis: '20519', name: 'MUHAMMAD AZIZ PRASETYO', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000519', status: 'Belum Mengambil', wadah: '' },
  { id: '20520', nis: '20520', name: 'MUHAMMAD BADI\' RAMDANI', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000520', status: 'Belum Mengambil', wadah: '' },
  { id: '20524', nis: '20524', name: 'MUHAMMAD NEZZAR FAHLUZI', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000524', status: 'Belum Mengambil', wadah: '' },
  { id: '20526', nis: '20526', name: 'MUHAMMAD RICO RAMADHANI', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000526', status: 'Belum Mengambil', wadah: '' },
  { id: '20530', nis: '20530', name: 'NABELLA DIAN SAPUTRI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000530', status: 'Belum Mengambil', wadah: '' },
  { id: '20540', nis: '20540', name: 'NITA PUJI RAHAYU', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000540', status: 'Belum Mengambil', wadah: '' },
  { id: '20541', nis: '20541', name: 'NOOR HAAFIDHAN AZHAR', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000541', status: 'Belum Mengambil', wadah: '' },
  { id: '20545', nis: '20545', name: 'PUTRI LAILATUL INZIAH', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000545', status: 'Belum Mengambil', wadah: '' },
  { id: '20548', nis: '20548', name: 'RAHMAD REVAND SANGGIT SASMITA', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000548', status: 'Belum Mengambil', wadah: '' },
  { id: '20552', nis: '20552', name: 'RAYSA RAHMA DANTI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000552', status: 'Belum Mengambil', wadah: '' },
  { id: '20554', nis: '20554', name: 'RENITA OKTAVIA YUMAIROH', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000554', status: 'Belum Mengambil', wadah: '' },
  { id: '20556', nis: '20556', name: 'RIFTIAN TITO MAULANA', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000556', status: 'Belum Mengambil', wadah: '' },
  { id: '20562', nis: '20562', name: 'SALSABELLA PUTRI RAMADHANI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000562', status: 'Belum Mengambil', wadah: '' },
  { id: '20565', nis: '20565', name: 'SEFTINA APRILIA PUTRI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000565', status: 'Belum Mengambil', wadah: '' },
  { id: '20570', nis: '20570', name: 'SHERLY MIFTAKHUL JANNAH', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000570', status: 'Belum Mengambil', wadah: '' },
  { id: '20574', nis: '20574', name: 'STEVANNY NAJA NOVELICA FELOVE', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000574', status: 'Belum Mengambil', wadah: '' },
  { id: '20575', nis: '20575', name: 'SULTAN GUNAWAN', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000575', status: 'Belum Mengambil', wadah: '' },
  { id: '20582', nis: '20582', name: 'YUANITA NURUL FITRIANI', kelas: 'XI TJKT 4', gender: 'Perempuan', phone: '08123000582', status: 'Belum Mengambil', wadah: '' },
  { id: '20583', nis: '20583', name: 'YUDHA JULIANTO', kelas: 'XI TJKT 4', gender: 'Laki-laki', phone: '08123000583', status: 'Belum Mengambil', wadah: '' }
];

export function getDB(table) {
  try {
    return JSON.parse(localStorage.getItem(table)) || [];
  } catch (e) {
    return [];
  }
}

export function saveDB(table, data) {
  try {
    localStorage.setItem(table, JSON.stringify(data));
    return true;
  } catch (e) {
    console.warn('[ATLAS] Gagal menyimpan ke localStorage:', table, e);
    return false;
  }
}

function seedFullDatabase() {
  saveDB(TABLES.USERS, INITIAL_USERS);
  saveDB(TABLES.KELAS, INITIAL_KELAS);
  saveDB(TABLES.BOX_WADAH, INITIAL_BOX_WADAH);
  saveDB(TABLES.TRANSAKSI_MBGS, INITIAL_TRANSAKSI_MBGS);
  saveDB(TABLES.LOG_AKTIVITAS, INITIAL_LOG_AKTIVITAS);
  saveDB(TABLES.REKAP, INITIAL_REKAP);
  saveDB(TABLES.NOTIFIKASI, INITIAL_NOTIFIKASI);
  saveDB(TABLES.JADWAL, INITIAL_JADWAL);
  saveDB(TABLES.SISWA, INITIAL_SISWA);
  saveDB(TABLES.GURU, INITIAL_GURU);
}

/** Isi data guru tanpa menghapus data siswa/transaksi yang sudah ada */
export function seedGuruIfEmpty() {
  const existing = getDB(TABLES.GURU);
  if (Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  saveDB(TABLES.GURU, INITIAL_GURU);
  return INITIAL_GURU;
}

/**
 * Isi data siswa dari INITIAL_SISWA jika localStorage kosong atau
 * jumlah siswa lebih sedikit dari data awal (migrasi tambah data).
 * Tidak menghapus data lain (transaksi, guru, dll).
 */
export function seedSiswaIfEmpty() {
  const existing = getDB(TABLES.SISWA);
  if (Array.isArray(existing) && existing.length >= INITIAL_SISWA.length) {
    return existing; // sudah lengkap, tidak perlu seed ulang
  }
  // Gabungkan: siswa yang sudah ada di localStorage (bisa sudah diedit)
  // ditambah siswa baru dari INITIAL_SISWA yang belum ada
  const existingIds = new Set(existing.map(s => String(s.id)));
  const toAdd = INITIAL_SISWA.filter(s => !existingIds.has(String(s.id)));
  const merged = [...existing, ...toAdd];
  saveDB(TABLES.SISWA, merged);
  return merged;
}

export function initializeDB() {
  try {
    const stored = localStorage.getItem(DB_INITIALIZED_KEY);

    if (!stored) {
      // Fresh install: seed semua data awal
      seedFullDatabase();
      if (!localStorage.getItem(CONFIG_KEY)) {
        localStorage.setItem(
          CONFIG_KEY,
          JSON.stringify({
            currentUser: INITIAL_USERS[0],
            apiEndpoint: 'http://localhost:8000/api'
          })
        );
      }
      localStorage.setItem(DB_INITIALIZED_KEY, 'v4_siswa');
      return;
    }

    // Migrasi v2 → v3: hanya tambah guru
    seedGuruIfEmpty();

    // Migrasi v3 → v4: tambah/lengkapi data siswa tanpa reset database
    seedSiswaIfEmpty();

    if (stored !== 'v4_siswa') {
      localStorage.setItem(DB_INITIALIZED_KEY, 'v4_siswa');
    }
  } catch (e) {
    console.error('[ATLAS] initializeDB error:', e);
  }
}

export function logActivity(userId, activity, description) {
  const db = getDB(TABLES.LOG_AKTIVITAS);
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const timeStr = now.toTimeString().slice(0, 8);
  db.unshift({
    id: Date.now(),
    user_id: Number(userId) || 1,
    aktivitas: `${activity}: ${description}`,
    tanggal: dateStr,
    waktu: timeStr
  });
  saveDB(TABLES.LOG_AKTIVITAS, db.slice(0, 100)); // limit to 100 items
}

// Automatically initialize database
initializeDB();