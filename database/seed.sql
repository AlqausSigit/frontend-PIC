-- Database seed generated from frontend static data
-- Use this script to populate a MySQL database with the mock data used by the application.

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT PRIMARY KEY,
  `nama` VARCHAR(255) NOT NULL,
  `username` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `kelas`;
CREATE TABLE `kelas` (
  `id` INT PRIMARY KEY,
  `nama_kelas` VARCHAR(255) NOT NULL,
  `jurusan` VARCHAR(100) NOT NULL,
  `jumlah_siswa` INT NOT NULL,
  `waliKelas` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `box_wadah`;
CREATE TABLE `box_wadah` (
  `id` INT PRIMARY KEY,
  `kode_unik` VARCHAR(100) NOT NULL,
  `jumlah_box` INT NOT NULL,
  `status_box` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `transaksi_mbgs`;
CREATE TABLE `transaksi_mbgs` (
  `id` INT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `kelas_id` INT NOT NULL,
  `box_id` INT NOT NULL,
  `jumlah_porsi` INT NOT NULL,
  `tanggal` DATE NOT NULL,
  `jam_ambil` TIME NOT NULL,
  `jam_kembali` TIME NULL,
  `status` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `log_aktivitas`;
CREATE TABLE `log_aktivitas` (
  `id` INT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `aktivitas` TEXT NOT NULL,
  `tanggal` DATE NOT NULL,
  `waktu` TIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `rekap`;
CREATE TABLE `rekap` (
  `id` INT PRIMARY KEY,
  `tanggal` DATE NOT NULL,
  `total_porsi` INT NOT NULL,
  `total_kelas` INT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `notifikasi`;
CREATE TABLE `notifikasi` (
  `id` VARCHAR(50) PRIMARY KEY,
  `type` VARCHAR(50) NOT NULL,
  `message` TEXT NOT NULL,
  `time` VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `jadwal`;
CREATE TABLE `jadwal` (
  `id` VARCHAR(50) PRIMARY KEY,
  `date` DATE NOT NULL,
  `menu` TEXT NOT NULL,
  `kalori` VARCHAR(100) NOT NULL,
  `wasteLimit` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `siswa`;
CREATE TABLE `siswa` (
  `id` VARCHAR(50) PRIMARY KEY,
  `nis` VARCHAR(50) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `kelas` VARCHAR(255) NOT NULL,
  `gender` VARCHAR(50) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `status` VARCHAR(100) NOT NULL,
  `wadah` VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

DROP TABLE IF EXISTS `guru`;
CREATE TABLE `guru` (
  `id` VARCHAR(50) PRIMARY KEY,
  `kode` VARCHAR(50) NOT NULL,
  `nama` VARCHAR(255) NOT NULL,
  `kategori` VARCHAR(100) NOT NULL,
  `status` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `users` (`id`, `nama`, `username`, `password`, `email`, `role`) VALUES
(1, 'Administrator', 'admin123', 'password123', 'admin@smkthpati.sch.id', 'admin'),
(2, 'Petugas Distribusi', 'petugas123', 'password123', 'petugas@smkthpati.sch.id', 'petugas'),
(3, 'atlas mbg', 'owner', 'password123', 'owner@smkthpati.sch.id', 'admin');

INSERT INTO `kelas` (`id`, `nama_kelas`, `jurusan`, `jumlah_siswa`, `waliKelas`) VALUES
(1, 'XI TJKT 1', 'TJKT', 40, 'Ayunda Setia Rini S.Pd'),
(2, 'XI TJKT 2', 'TJKT', 40, 'Luhur Korprianto, S.Pd.'),
(3, 'XI TJKT 3', 'TJKT', 40, 'Andi Okta Soli S.Pd'),
(4, 'XI TJKT 4', 'TJKT', 39, 'Abdylla Adhiyasa Nugroho, S.Pd.');

INSERT INTO `box_wadah` (`id`, `kode_unik`, `jumlah_box`, `status_box`) VALUES
(1, 'BOX-7AF0B01', 30, 'tersedia'),
(2, 'BOX-7BA4002', 33, 'tersedia'),
(3, 'BOX-7C0D003', 30, 'tersedia'),
(4, 'BOX-7C74004', 31, 'tersedia'),
(5, 'BOX-7CDE005', 36, 'tersedia'),
(6, 'BOX-7D4E106', 34, 'tersedia'),
(7, 'BOX-7DA7107', 40, 'tersedia'),
(8, 'BOX-7E22C08', 33, 'tersedia'),
(9, 'BOX-7E9E009', 38, 'tersedia'),
(10, 'BOX-7F07F10', 35, 'tersedia');

INSERT INTO `transaksi_mbgs` (`id`, `user_id`, `kelas_id`, `box_id`, `jumlah_porsi`, `tanggal`, `jam_ambil`, `jam_kembali`, `status`) VALUES
(1, 2, 1, 1, 25, CURDATE(), '07:15:00', NULL, 'diambil'),
(2, 2, 2, 2, 28, CURDATE(), '07:20:00', '12:15:00', 'dikembalikan');

INSERT INTO `log_aktivitas` (`id`, `user_id`, `aktivitas`, `tanggal`, `waktu`) VALUES
(1, 2, 'Melakukan login ke sistem', CURDATE(), '07:10:00'),
(2, 2, 'Mengambil box wadah untuk kelas XI TJKT 1', CURDATE(), '07:15:00'),
(3, 2, 'Mengembalikan box wadah untuk kelas XI TJKT 2', CURDATE(), '12:15:00');

INSERT INTO `rekap` (`id`, `tanggal`, `total_porsi`, `total_kelas`) VALUES
(1, CURDATE(), 53, 2);

INSERT INTO `notifikasi` (`id`, `type`, `message`, `time`) VALUES
('1', 'warning', '2 kelas belum mengambil porsi makanan hari ini.', 'Hari Ini'),
('2', 'info', 'Backup sistem terakhir: 23 Mei 2026', '1 hari yang lalu');

INSERT INTO `jadwal` (`id`, `date`, `menu`, `kalori`, `wasteLimit`) VALUES
('1', CURDATE(), 'Nasi Kuning, Ayam Goreng, Capcay, Pisang', '650 kkal', '5%');

INSERT INTO `siswa` (`id`, `nis`, `name`, `kelas`, `gender`, `phone`, `status`, `wadah`) VALUES
('20427', '20427', 'ABID TAQIYUDIN', 'XI TJKT 1', 'Laki-laki', '08123000427', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20428', '20428', 'ADILLA NAZHRIL AHMAD', 'XI TJKT 1', 'Laki-laki', '08123000428', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20430', '20430', 'AHMAD KHAMIM', 'XI TJKT 1', 'Laki-laki', '08123000430', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20437', '20437', 'ALFATHIR BREVY MICAE LOIS', 'XI TJKT 1', 'Laki-laki', '08123000437', 'Belum Mengambil', ''),
('20456', '20456', 'ARJUNA SATRIA PRADA MERKURO', 'XI TJKT 1', 'Laki-laki', '08123000456', 'Belum Mengambil', ''),
('20457', '20457', 'ARUM SETIA AYU', 'XI TJKT 1', 'Perempuan', '08123000457', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20462', '20462', 'AZZULA SYAKIRA', 'XI TJKT 1', 'Perempuan', '08123000462', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20468', '20468', 'CHRISTIAN YUSUF ALFRED', 'XI TJKT 1', 'Laki-laki', '08123000468', 'Belum Mengambil', ''),
('20469', '20469', 'DARREL DAFA NUGRAHA', 'XI TJKT 1', 'Laki-laki', '08123000469', 'Belum Mengambil', ''),
('20473', '20473', 'DESWITA NURUL ANGGERENI', 'XI TJKT 1', 'Perempuan', '08123000473', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20474', '20474', 'DIANITA AIRA DIYASTUTI', 'XI TJKT 1', 'Perempuan', '08123000474', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20476', '20476', 'ELFIRA ZAHROTUS SALMA', 'XI TJKT 1', 'Perempuan', '08123000476', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20480', '20480', 'FADHIL AHMAD QOMARUDIN', 'XI TJKT 1', 'Laki-laki', '08123000480', 'Belum Mengambil', ''),
('20487', '20487', 'GALUH SILA LUHUR', 'XI TJKT 1', 'Laki-laki', '08123000487', 'Belum Mengambil', ''),
('20488', '20488', 'HAIDAR MUHAMMAD', 'XI TJKT 1', 'Laki-laki', '08123000488', 'Belum Mengambil', ''),
('20490', '20490', 'HANY NUR RISTIAWATI', 'XI TJKT 1', 'Perempuan', '08123000490', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20491', '20491', 'HANYFA AIRA ANGGRAINI', 'XI TJKT 1', 'Perempuan', '08123000491', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20496', '20496', 'INDRI DWI JULIYANTI', 'XI TJKT 1', 'Perempuan', '08123000496', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20500', '20500', 'ISMI ELVITA KHAIRUNNISA', 'XI TJKT 1', 'Perempuan', '08123000500', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20501', '20501', 'JESICA CHERLLY MARCELLINA', 'XI TJKT 1', 'Perempuan', '08123000501', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20503', '20503', 'KAMARUL ARIFIN MUZAFFAR', 'XI TJKT 1', 'Laki-laki', '08123000503', 'Belum Mengambil', ''),
('20504', '20504', 'KAYLA', 'XI TJKT 1', 'Perempuan', '08123000504', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20510', '20510', 'M. YUSUF SHAFI''UDIN FATHURROHMAN', 'XI TJKT 1', 'Laki-laki', '08123000510', 'Belum Mengambil', ''),
('20511', '20511', 'MAFAZA ALFIANDRA SAPUTRA', 'XI TJKT 1', 'Laki-laki', '08123000511', 'Belum Mengambil', ''),
('20516', '20516', 'MOHAMMAD ALI RIDHO', 'XI TJKT 1', 'Laki-laki', '08123000516', 'Belum Mengambil', ''),
('20518', '20518', 'MUHAMMAD ALQAUS SIGIT WIDODO', 'XI TJKT 1', 'Laki-laki', '08123000518', 'Belum Mengambil', ''),
('20522', '20522', 'MUHAMMAD FAUZAN HABIBUL ADHA', 'XI TJKT 1', 'Laki-laki', '08123000522', 'Belum Mengambil', ''),
('20523', '20523', 'MUHAMMAD HAFIEDZ LABIB ZULHILMI', 'XI TJKT 1', 'Laki-laki', '08123000523', 'Belum Mengambil', ''),
('20527', '20527', 'MUHAMMAD ROID FALIH', 'XI TJKT 1', 'Laki-laki', '08123000527', 'Belum Mengambil', ''),
('20529', '20529', 'MUTIARA ENDAH GUSTI AYU', 'XI TJKT 1', 'Perempuan', '08123000529', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20531', '20531', 'NABILA AUFA BILQIS ARDIYANI', 'XI TJKT 1', 'Perempuan', '08123000531', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20537', '20537', 'NIKEN AYU LARASATI', 'XI TJKT 1', 'Perempuan', '08123000537', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20550', '20550', 'RAKA ILHAM NARENDRATAMA', 'XI TJKT 1', 'Laki-laki', '08123000550', 'Belum Mengambil', ''),
('20555', '20555', 'RERE SULISTYO', 'XI TJKT 1', 'Laki-laki', '08123000555', 'Belum Mengambil', ''),
('20566', '20566', 'SEKAR DWI WULANDARI', 'XI TJKT 1', 'Perempuan', '08123000566', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20568', '20568', 'SHAZA NURMALAK', 'XI TJKT 1', 'Perempuan', '08123000568', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20569', '20569', 'SHERIL ANAYA KIRANIA', 'XI TJKT 1', 'Perempuan', '08123000569', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20579', '20579', 'VITANINGSIH RAHMAWATI', 'XI TJKT 1', 'Perempuan', '08123000579', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20585', '20585', 'ZAHRA SYAILA HIDAYAT', 'XI TJKT 1', 'Perempuan', '08123000585', 'Sudah Mengambil', 'BOX-7AF0B01'),
('20586', '20586', 'ZAIRA NUR ROJABIYAH', 'XI TJKT 1', 'Perempuan', '08123000586', 'Sudah Mengambil', 'BOX-7AF0B01');

INSERT INTO `siswa` (`id`, `nis`, `name`, `kelas`, `gender`, `phone`, `status`, `wadah`) VALUES
('20431', '20431', 'AHMAD KHOIRUL ANAM NUZULA', 'XI TJKT 2', 'Laki-laki', '08123000431', 'Sudah Mengambil', 'BOX-7BA4002'),
('20432', '20432', 'AHMAD NUR FALAHUL MUTTAQIN', 'XI TJKT 2', 'Laki-laki', '08123000432', 'Sudah Mengambil', 'BOX-7BA4002'),
('20434', '20434', 'AHMAD REYHAN RAHMATULLAH', 'XI TJKT 2', 'Laki-laki', '08123000434', 'Sudah Mengambil', 'BOX-7BA4002'),
('20438', '20438', 'ALICIA VERAWATI DWI PERMATASARI', 'XI TJKT 2', 'Perempuan', '08123000438', 'Sudah Mengambil', 'BOX-7BA4002'),
('20441', '20441', 'ALVIA AGUSTIN', 'XI TJKT 2', 'Perempuan', '08123000441', 'Sudah Mengambil', 'BOX-7BA4002'),
('20442', '20442', 'AMANDA MAWAR ZAHRO MAHDHALENA', 'XI TJKT 2', 'Perempuan', '08123000442', 'Sudah Mengambil', 'BOX-7BA4002'),
('20443', '20443', 'AMANDA NURITA APRILIA', 'XI TJKT 2', 'Perempuan', '08123000443', 'Sudah Mengambil', 'BOX-7BA4002'),
('20450', '20450', 'ANDRIYAN GALIH SAMUDRA', 'XI TJKT 2', 'Laki-laki', '08123000450', 'Belum Mengambil', ''),
('20454', '20454', 'ARGA HARIYANTO', 'XI TJKT 2', 'Laki-laki', '08123000454', 'Belum Mengambil', ''),
('20459', '20459', 'ASKHABA JANNATIN FIRDAUS', 'XI TJKT 2', 'Perempuan', '08123000459', 'Sudah Mengambil', 'BOX-7BA4002'),
('20460', '20460', 'ASYFA CHOSA MARENTINA', 'XI TJKT 2', 'Perempuan', '08123000460', 'Sudah Mengambil', 'BOX-7BA4002'),
('20477', '20477', 'ELIZA NUR AZIZAH', 'XI TJKT 2', 'Perempuan', '08123000477', 'Sudah Mengambil', 'BOX-7BA4002'),
('20478', '20478', 'ELYA DANITA AFYAH', 'XI TJKT 2', 'Perempuan', '08123000478', 'Sudah Mengambil', 'BOX-7BA4002'),
('20483', '20483', 'FEBRIYANA VITA WAYUNINGSIH', 'XI TJKT 2', 'Perempuan', '08123000483', 'Sudah Mengambil', 'BOX-7BA4002'),
('20484', '20484', 'FIKI DWI APRILLIO', 'XI TJKT 2', 'Laki-laki', '08123000484', 'Belum Mengambil', ''),
('20485', '20485', 'FRISKA AULIA DAMAYANTI', 'XI TJKT 2', 'Perempuan', '08123000485', 'Sudah Mengambil', 'BOX-7BA4002'),
('20486', '20486', 'GALIH PANJI SAPUTRA', 'XI TJKT 2', 'Laki-laki', '08123000486', 'Belum Mengambil', ''),
('20493', '20493', 'ILHAM MAULANA NANDHOLY', 'XI TJKT 2', 'Laki-laki', '08123000493', 'Belum Mengambil', ''),
('20494', '20494', 'IMEL FEBRIANA RENGGANIS', 'XI TJKT 2', 'Perempuan', '08123000494', 'Sudah Mengambil', 'BOX-7BA4002'),
('20498', '20498', 'INDRI NAJWA ARILLIA', 'XI TJKT 2', 'Perempuan', '08123000498', 'Sudah Mengambil', 'BOX-7BA4002'),
('20502', '20502', 'JESSICA AYUDYA NAYSHA PUTRI', 'XI TJKT 2', 'Perempuan', '08123000502', 'Sudah Mengambil', 'BOX-7BA4002'),
('20506', '20506', 'KHALIDATUL KHASANAH', 'XI TJKT 2', 'Perempuan', '08123000506', 'Sudah Mengambil', 'BOX-7BA4002'),
('20509', '20509', 'M. DIMAS RESTU ANGGORO', 'XI TJKT 2', 'Laki-laki', '08123000509', 'Belum Mengambil', ''),
('20512', '20512', 'MARIA NAHID MAYAZA', 'XI TJKT 2', 'Perempuan', '08123000512', 'Sudah Mengambil', 'BOX-7BA4002'),
('20517', '20517', 'MUHAMAD ANGGA ARIDO', 'XI TJKT 2', 'Laki-laki', '08123000517', 'Belum Mengambil', ''),
('20532', '20532', 'NABILA RAHMA AYU SYIFA', 'XI TJKT 2', 'Perempuan', '08123000532', 'Sudah Mengambil', 'BOX-7BA4002'),
('20534', '20534', 'NAUFAL RAFA WIDIYANTO', 'XI TJKT 2', 'Laki-laki', '08123000534', 'Belum Mengambil', ''),
('20538', '20538', 'NILUH AGUSTINA RAMADHANI', 'XI TJKT 2', 'Perempuan', '08123000538', 'Sudah Mengambil', 'BOX-7BA4002'),
('20539', '20539', 'NINA SEPTIANI', 'XI TJKT 2', 'Perempuan', '08123000539', 'Sudah Mengambil', 'BOX-7BA4002'),
('20542', '20542', 'NOVAL TAUFIQ ARJUNANTA', 'XI TJKT 2', 'Laki-laki', '08123000542', 'Belum Mengambil', ''),
('20544', '20544', 'PARWIRA MANDALA DEWA PRASETYA', 'XI TJKT 2', 'Laki-laki', '08123000544', 'Belum Mengambil', ''),
('20551', '20551', 'RAYES PURWANTO', 'XI TJKT 2', 'Laki-laki', '08123000551', 'Belum Mengambil', ''),
('20557', '20557', 'RINO HADI KUSUMA', 'XI TJKT 2', 'Laki-laki', '08123000557', 'Belum Mengambil', ''),
('20558', '20558', 'RISKA AYU APRILIANI', 'XI TJKT 2', 'Perempuan', '08123000558', 'Sudah Mengambil', 'BOX-7BA4002'),
('20563', '20563', 'SATRIO NUR PANJI', 'XI TJKT 2', 'Laki-laki', '08123000563', 'Belum Mengambil', ''),
('20571', '20571', 'SHILA MULYANI', 'XI TJKT 2', 'Perempuan', '08123000571', 'Sudah Mengambil', 'BOX-7BA4002'),
('20572', '20572', 'SILA WULAN SARI', 'XI TJKT 2', 'Perempuan', '08123000572', 'Sudah Mengambil', 'BOX-7BA4002'),
('20576', '20576', 'SYAMSIR IBRAHIM', 'XI TJKT 2', 'Laki-laki', '08123000576', 'Belum Mengambil', ''),
('20577', '20577', 'TRI ANDINI', 'XI TJKT 2', 'Perempuan', '08123000577', 'Sudah Mengambil', 'BOX-7BA4002'),
('20580', '20580', 'WAHYU DWI NUGROHO', 'XI TJKT 2', 'Laki-laki', '08123000580', 'Belum Mengambil', '');

INSERT INTO `siswa` (`id`, `nis`, `name`, `kelas`, `gender`, `phone`, `status`, `wadah`) VALUES
('20435', '20435', 'AHMAD SYEHI BUDIN', 'XI TJKT 3', 'Laki-laki', '08123000435', 'Belum Mengambil', ''),
('20439', '20439', 'ALISA RENA DWIJAYANTI', 'XI TJKT 3', 'Perempuan', '08123000439', 'Belum Mengambil', ''),
('20440', '20440', 'ALMIRA MEYTA ANISA KIRANA', 'XI TJKT 3', 'Perempuan', '08123000440', 'Belum Mengambil', ''),
('20444', '20444', 'AMIR FAISAL ANNAFI', 'XI TJKT 3', 'Laki-laki', '08123000444', 'Belum Mengambil', ''),
('20445', '20445', 'AMMAR ABDUL JABBAR AL FATIY', 'XI TJKT 3', 'Laki-laki', '08123000445', 'Belum Mengambil', ''),
('20446', '20446', 'ANDAYANI HAYUNING TYAS', 'XI TJKT 3', 'Perempuan', '08123000446', 'Belum Mengambil', ''),
('20447', '20447', 'ANDHIKA RIZKY MAULANA PUTRA', 'XI TJKT 3', 'Laki-laki', '08123000447', 'Belum Mengambil', ''),
('20453', '20453', 'ARDI SETIAWAN', 'XI TJKT 3', 'Laki-laki', '08123000453', 'Belum Mengambil', ''),
('20455', '20455', 'ARIN AYUNING TYAS', 'XI TJKT 3', 'Perempuan', '08123000455', 'Belum Mengambil', ''),
('20458', '20458', 'ARWA NICKY FAHRA NABBIYA', 'XI TJKT 3', 'Perempuan', '08123000458', 'Belum Mengambil', ''),
('20461', '20461', 'ASYILA PUTRI OKTAVIANA', 'XI TJKT 3', 'Perempuan', '08123000461', 'Belum Mengambil', ''),
('20463', '20463', 'BAGUS ARYA LAKSANA', 'XI TJKT 3', 'Laki-laki', '08123000463', 'Belum Mengambil', ''),
('20465', '20465', 'BINTANG ANGGARA KUSUMA', 'XI TJKT 3', 'Laki-laki', '08123000465', 'Belum Mengambil', ''),
('20466', '20466', 'CANDRAKA DEWI PUSPITA', 'XI TJKT 3', 'Perempuan', '08123000466', 'Belum Mengambil', ''),
('20479', '20479', 'EVANA NURUL PERMATA HATI', 'XI TJKT 3', 'Perempuan', '08123000479', 'Belum Mengambil', ''),
('20499', '20499', 'INEZ AYU AGUSTIN', 'XI TJKT 3', 'Perempuan', '08123000499', 'Belum Mengambil', ''),
('20505', '20505', 'KEEFA YOURA PAMBUDI', 'XI TJKT 3', 'Laki-laki', '08123000505', 'Belum Mengambil', ''),
('20508', '20508', 'LUCKY FRANZACKY', 'XI TJKT 3', 'Laki-laki', '08123000508', 'Belum Mengambil', ''),
('20513', '20513', 'MEIVITA BUNGA CANTIKA', 'XI TJKT 3', 'Perempuan', '08123000513', 'Belum Mengambil', ''),
('20514', '20514', 'MERLINDA ZAHROTUS NUR SITA', 'XI TJKT 3', 'Perempuan', '08123000514', 'Belum Mengambil', ''),
('20515', '20515', 'MIFROCHATUN NI''MAH', 'XI TJKT 3', 'Perempuan', '08123000515', 'Belum Mengambil', ''),
('20521', '20521', 'MUHAMMAD FARID AL KAFI', 'XI TJKT 3', 'Laki-laki', '08123000521', 'Belum Mengambil', ''),
('20525', '20525', 'MUHAMMAD RAFIANSYAH AUFA', 'XI TJKT 3', 'Laki-laki', '08123000525', 'Belum Mengambil', ''),
('20528', '20528', 'MUHAMMAD YUSRIL ANWAR', 'XI TJKT 3', 'Laki-laki', '08123000528', 'Belum Mengambil', ''),
('20533', '20533', 'NADIV PRIAYUNINDHA', 'XI TJKT 3', 'Laki-laki', '08123000533', 'Belum Mengambil', ''),
('20535', '20535', 'NAUFAL ZAINU ROFIQUL A''LA', 'XI TJKT 3', 'Laki-laki', '08123000535', 'Belum Mengambil', ''),
('20536', '20536', 'NAYSILLA RAHMADHANI', 'XI TJKT 3', 'Perempuan', '08123000536', 'Belum Mengambil', ''),
('20543', '20543', 'NOVITA AMELLYA', 'XI TJKT 3', 'Perempuan', '08123000543', 'Belum Mengambil', ''),
('20546', '20546', 'RAFKA NURISA', 'XI TJKT 3', 'Laki-laki', '08123000546', 'Belum Mengambil', ''),
('20547', '20547', 'RAHLIL ALVARO ABIYYU PUTRA', 'XI TJKT 3', 'Laki-laki', '08123000547', 'Belum Mengambil', ''),
('20549', '20549', 'RAIHAN ATYA DITHA', 'XI TJKT 3', 'Laki-laki', '08123000549', 'Belum Mengambil', ''),
('20553', '20553', 'RENDY MARGO UTOMO', 'XI TJKT 3', 'Laki-laki', '08123000553', 'Belum Mengambil', ''),
('20559', '20559', 'RISKA DEWI SEKAR NINGRUM', 'XI TJKT 3', 'Perempuan', '08123000559', 'Belum Mengambil', ''),
('20560', '20560', 'SAIDATUL NURUL AFIZA', 'XI TJKT 3', 'Perempuan', '08123000560', 'Belum Mengambil', ''),
('20561', '20561', 'SALNA BILAYUKA HARITAMA', 'XI TJKT 3', 'Laki-laki', '08123000561', 'Belum Mengambil', ''),
('20564', '20564', 'SAYADIN ALANA RIFERN', 'XI TJKT 3', 'Laki-laki', '08123000564', 'Belum Mengambil', ''),
('20567', '20567', 'SELFI NIKMATUL KHOIROH', 'XI TJKT 3', 'Perempuan', '08123000567', 'Belum Mengambil', ''),
('20573', '20573', 'SITI BAROKAH', 'XI TJKT 3', 'Perempuan', '08123000573', 'Belum Mengambil', ''),
('20581', '20581', 'YOGI JULPRATAMA KAGESYAMAN', 'XI TJKT 3', 'Laki-laki', '08123000581', 'Belum Mengambil', ''),
('20584', '20584', 'YULISTYA WAHYUDIN', 'XI TJKT 3', 'Laki-laki', '08123000584', 'Belum Mengambil', '');

INSERT INTO `siswa` (`id`, `nis`, `name`, `kelas`, `gender`, `phone`, `status`, `wadah`) VALUES
('20429', '20429', 'AGNES KHILWA KHUMAIRO', 'XI TJKT 4', 'Perempuan', '08123000429', 'Belum Mengambil', ''),
('20433', '20433', 'AHMAD PRIA SETYA GALIH', 'XI TJKT 4', 'Laki-laki', '08123000433', 'Belum Mengambil', ''),
('20436', '20436', 'AKMAL AZHARIA ZALFA', 'XI TJKT 4', 'Laki-laki', '08123000436', 'Belum Mengambil', ''),
('20448', '20448', 'ANDHINI MAYANG SARI', 'XI TJKT 4', 'Perempuan', '08123000448', 'Belum Mengambil', ''),
('20449', '20449', 'ANDREAN ARKA FEBRIYANTO', 'XI TJKT 4', 'Laki-laki', '08123000449', 'Belum Mengambil', ''),
('20451', '20451', 'ANINDYA ARIN RAHMADHANI', 'XI TJKT 4', 'Perempuan', '08123000451', 'Belum Mengambil', ''),
('20452', '20452', 'ANNISA AMELIA NURUSSYIFA', 'XI TJKT 4', 'Perempuan', '08123000452', 'Belum Mengambil', ''),
('20464', '20464', 'BIANCO ALEXANDRO BATISTUTA', 'XI TJKT 4', 'Laki-laki', '08123000464', 'Belum Mengambil', ''),
('20467', '20467', 'CELIN CHIQUITITA CANDY CAROLINE', 'XI TJKT 4', 'Perempuan', '08123000467', 'Belum Mengambil', ''),
('20470', '20470', 'DERIL FASANDY', 'XI TJKT 4', 'Laki-laki', '08123000470', 'Belum Mengambil', ''),
('20471', '20471', 'DESI WULAN DARI', 'XI TJKT 4', 'Perempuan', '08123000471', 'Belum Mengambil', ''),
('20472', '20472', 'DESVITA SRI SETIAWATI', 'XI TJKT 4', 'Perempuan', '08123000472', 'Belum Mengambil', ''),
('20475', '20475', 'DIYAH PUTRI KUMALA SARI', 'XI TJKT 4', 'Perempuan', '08123000475', 'Belum Mengambil', ''),
('20481', '20481', 'FARAHDYA NUR NATASYA', 'XI TJKT 4', 'Perempuan', '08123000481', 'Belum Mengambil', ''),
('20482', '20482', 'FATIMAH ALMUSYARROFAH SYIDDIQOH', 'XI TJKT 4', 'Perempuan', '08123000482', 'Belum Mengambil', ''),
('20489', '20489', 'HANDIKA GALANG WICAKSONO', 'XI TJKT 4', 'Laki-laki', '08123000489', 'Belum Mengambil', ''),
('20492', '20492', 'HAYDAR JAFRAN MULTAZAM', 'XI TJKT 4', 'Laki-laki', '08123000492', 'Belum Mengambil', ''),
('20495', '20495', 'INDA FIRNANDA', 'XI TJKT 4', 'Perempuan', '08123000495', 'Belum Mengambil', ''),
('20497', '20497', 'INDRI LESTARI WULANDARI', 'XI TJKT 4', 'Perempuan', '08123000497', 'Belum Mengambil', ''),
('20507', '20507', 'KHOLIQUR ROZAQ', 'XI TJKT 4', 'Laki-laki', '08123000507', 'Belum Mengambil', ''),
('20519', '20519', 'MUHAMMAD AZIZ PRASETYO', 'XI TJKT 4', 'Laki-laki', '08123000519', 'Belum Mengambil', ''),
('20520', '20520', 'MUHAMMAD BADI'' RAMDANI', 'XI TJKT 4', 'Laki-laki', '08123000520', 'Belum Mengambil', ''),
('20524', '20524', 'MUHAMMAD NEZZAR FAHLUZI', 'XI TJKT 4', 'Laki-laki', '08123000524', 'Belum Mengambil', ''),
('20526', '20526', 'MUHAMMAD RICO RAMADHANI', 'XI TJKT 4', 'Laki-laki', '08123000526', 'Belum Mengambil', ''),
('20530', '20530', 'NABELLA DIAN SAPUTRI', 'XI TJKT 4', 'Perempuan', '08123000530', 'Belum Mengambil', ''),
('20540', '20540', 'NITA PUJI RAHAYU', 'XI TJKT 4', 'Perempuan', '08123000540', 'Belum Mengambil', ''),
('20541', '20541', 'NOOR HAAFIDHAN AZHAR', 'XI TJKT 4', 'Laki-laki', '08123000541', 'Belum Mengambil', ''),
('20545', '20545', 'PUTRI LAILATUL INZIAH', 'XI TJKT 4', 'Perempuan', '08123000545', 'Belum Mengambil', ''),
('20548', '20548', 'RAHMAD REVAND SANGGIT SASMITA', 'XI TJKT 4', 'Laki-laki', '08123000548', 'Belum Mengambil', ''),
('20552', '20552', 'RAYSA RAHMA DANTI', 'XI TJKT 4', 'Perempuan', '08123000552', 'Belum Mengambil', ''),
('20554', '20554', 'RENITA OKTAVIA YUMAIROH', 'XI TJKT 4', 'Perempuan', '08123000554', 'Belum Mengambil', ''),
('20556', '20556', 'RIFTIAN TITO MAULANA', 'XI TJKT 4', 'Laki-laki', '08123000556', 'Belum Mengambil', ''),
('20562', '20562', 'SALSABELLA PUTRI RAMADHANI', 'XI TJKT 4', 'Perempuan', '08123000562', 'Belum Mengambil', ''),
('20565', '20565', 'SEFTINA APRILIA PUTRI', 'XI TJKT 4', 'Perempuan', '08123000565', 'Belum Mengambil', ''),
('20570', '20570', 'SHERLY MIFTAKHUL JANNAH', 'XI TJKT 4', 'Perempuan', '08123000570', 'Belum Mengambil', ''),
('20574', '20574', 'STEVANNY NAJA NOVELICA FELOVE', 'XI TJKT 4', 'Perempuan', '08123000574', 'Belum Mengambil', ''),
('20575', '20575', 'SULTAN GUNAWAN', 'XI TJKT 4', 'Laki-laki', '08123000575', 'Belum Mengambil', ''),
('20582', '20582', 'YUANITA NURUL FITRIANI', 'XI TJKT 4', 'Perempuan', '08123000582', 'Belum Mengambil', ''),
('20583', '20583', 'YUDHA JULIANTO', 'XI TJKT 4', 'Laki-laki', '08123000583', 'Belum Mengambil', '');

INSERT INTO `guru` (`id`, `kode`, `nama`, `kategori`, `status`) VALUES
('1', 'A', 'Ir. Eny Wahyuningsih, M.Pd.', 'Guru', 'Aktif'),
('2', 'G', 'Sugiono, S.Pd.', 'Guru', 'Aktif'),
('3', 'H', 'Suparno, S.Pd.', 'Guru', 'Aktif'),
('4', 'J', 'Drs. Moch. Marno, M.Pd.I', 'Guru', 'Aktif'),
('5', 'K', 'Drs. Sukaryo', 'Guru', 'Aktif'),
('6', 'L', 'Drs. I Made Sudarta, M.Pd.', 'Guru', 'Aktif'),
('7', 'M', 'Drs. Gatot Dwi Muhammad S.Y', 'Guru', 'Aktif'),
('8', 'N', 'Drs. Bowo', 'Guru', 'Aktif'),
('9', 'P', 'Drs. Hartono, M.Pd.', 'Guru', 'Aktif'),
('10', 'R', 'Joko Suranto, S.Pd.M.Pd.', 'Guru', 'Aktif'),
('11', 'S', 'Supriyanto, S.Pd.', 'Guru', 'Aktif'),
('12', 'T', 'Sudiyono, S.Pd.', 'Guru', 'Aktif'),
('13', 'V', 'Baud Widodo, S.Pd.', 'Guru', 'Aktif'),
('14', 'X', 'Sulik Setiyo, ST.M.Pd.', 'Guru', 'Aktif'),
('15', 'Z', 'Kustiyadi, ST', 'Guru', 'Aktif'),
('16', 'AA', 'Walipah, S.Pd.', 'Guru', 'Aktif'),
('17', 'AB', 'Agus Budi Hartanto, ST', 'Guru', 'Aktif'),
('18', 'AF', 'Mat Jais, ST', 'Guru', 'Aktif'),
('19', 'AH', 'Asri Widayanti, S.Pd.', 'Guru', 'Aktif'),
('20', 'AJ', 'Sahlan, SST', 'Guru', 'Aktif'),
('21', 'AK', 'Endang Sawitri, ST, M.Si', 'Guru', 'Aktif'),
('22', 'AL', 'Elvi Titik Ziah S, M.Pd.', 'Guru', 'Aktif'),
('23', 'AN', 'Kristiana Puji Lestari, S.Pd.', 'Guru', 'Aktif'),
('24', 'AO', 'Ratnasari, S.Pd. M.Si.', 'Guru', 'Aktif'),
('25', 'AP', 'Ayudhia Dewi Urbani, S.Psi, M.Pd', 'Guru', 'Aktif'),
('26', 'AQ', 'Sholekah, S.S.', 'Guru', 'Aktif'),
('27', 'AR', 'Sugiarto, S.Psi.', 'Guru', 'Aktif'),
('28', 'AS', 'Yusnita Afiani, S.Pd.', 'Guru', 'Aktif'),
('29', 'BB', 'Leksono Mugi Aswanto, MT', 'Guru', 'Aktif'),
('30', 'BD', 'Luhur Korprianto, S.Pd.', 'Guru', 'Aktif'),
('31', 'BF', 'Frida Tri Hendrawati, S.Pd.', 'Guru', 'Aktif'),
('32', 'BM', 'Siti Maulidatul Holisah, ST', 'Guru', 'Aktif'),
('33', 'BQ', 'Ismail, S.Pd.', 'Guru', 'Aktif'),
('34', 'BT', 'Slamet Haryanto, S.Pd.I', 'Guru', 'Aktif'),
('35', 'BU', 'Muhammad Rofi''i, S.Pd.', 'Guru', 'Aktif'),
('36', 'BW', 'Jaenal Arifin, S.T', 'Guru', 'Aktif'),
('37', 'BX', 'Irna Maekawati, S.Pd.', 'Guru', 'Aktif'),
('38', 'BZ', 'Erwin Novianto, S.Pd.', 'Guru', 'Aktif'),
('39', 'CD', 'Jelisha Erlystyana, S.Pd.', 'Guru', 'Aktif'),
('40', 'CG', 'Arif Rahman Syah, S.Pd.', 'Guru', 'Aktif'),
('41', 'CI', 'Ario Setyodamar, S.Pd.', 'Guru', 'Aktif'),
('42', 'CL', 'Aris Fajar Yulianto, S.Pd.', 'Guru', 'Aktif'),
('43', 'CM', 'Mochamad Sueb, S.Pd.I', 'Guru', 'Aktif'),
('44', 'CO', 'Dhila Bayu Pratama, S.Sn.', 'Guru', 'Aktif'),
('45', 'CS', 'Peter Pandu Sabath Putra, S.Pd.', 'Guru', 'Aktif'),
('46', 'CU', 'Rebeca Hartati Indrias, S.Pd.K', 'Guru', 'Aktif'),
('47', 'CV', 'Dini Ari Respati, S.Pd.', 'Guru', 'Aktif'),
('48', 'CY', 'Agung Yuli Saputro, S.Pd.', 'Guru', 'Aktif'),
('49', 'DB', 'Yosi Ramadhan, S.Pd.', 'Guru', 'Aktif'),
('50', 'DE', 'Danu Sumuwongso, S.Pd.', 'Guru', 'Aktif'),
('51', 'DK', 'Yanto Wibowo, S.Pd.', 'Guru', 'Aktif'),
('52', 'DO', 'Andrai Wicaksono, A.Md.', 'Guru', 'Aktif'),
('53', 'DP', 'Faradhita Anggita Putri, S.Pd.', 'Guru', 'Aktif'),
('54', 'DR', 'Akhmad Sobiron, S.Pd.', 'Guru', 'Aktif'),
('55', 'DS', 'Ellen Proborini, M.Pd.', 'Guru', 'Aktif'),
('56', 'DT', 'Sholeh Muslih, S.Kom', 'Guru', 'Aktif'),
('57', 'DU', 'Muh. Bahrun Ni''am, S.Kom', 'Guru', 'Aktif'),
('58', 'DV', 'Erna Agustiyani, S.Pd.', 'Guru', 'Aktif'),
('59', 'DX', 'Muhammad Rozihan Anwar, S.Pd.', 'Guru', 'Aktif'),
('60', 'DY', 'Chryse Nur Khaini Forest M, S.Pd.', 'Guru', 'Aktif'),
('61', 'DZ', 'Nurivan Aditya Wiranata, S.Pd.', 'Guru', 'Aktif'),
('62', 'EA', 'Sely Indraswari, S.Pd.', 'Guru', 'Aktif'),
('63', 'EB', 'Santi Handayani Noorjannah, S.Pd.', 'Guru', 'Aktif'),
('64', 'EC', 'Ika Fitriyani, M.Pd.', 'Guru', 'Aktif'),
('65', 'ED', 'Pawuri Locananta, S.Pd.', 'Guru', 'Aktif'),
('66', 'EE', 'David Yulia Gusnadi, S.Kom.', 'Guru', 'Aktif'),
('67', 'EF', 'Alrina Raras Tacazely, M.Pd.', 'Guru', 'Aktif'),
('68', 'EG', 'Sabbara Luxmana Irjayanti, S.Pd.', 'Guru', 'Aktif'),
('69', 'EH', 'Risal Agri Wahyuadi, MT', 'Guru', 'Aktif'),
('70', 'RA', 'Ryza Agriseptianto, M.Kom', 'Guru', 'Aktif'),
('71', 'EK', 'Nanda Surisman, S.S.T', 'Guru', 'Aktif'),
('72', 'EO', 'Alif Khoirun Najib, S.H.', 'Guru', 'Aktif'),
('73', 'EQ', 'Cantika Ulfiana Putri, S.Pd.', 'Guru', 'Aktif'),
('74', 'ER', 'Adi Bagus Hananto, S.Or', 'Guru', 'Aktif'),
('75', 'ES', 'Wahyu Kartika Dewi', 'Guru', 'Aktif'),
('76', 'ET', 'Aria Wangsa Bimantara, S.Kom', 'Guru', 'Aktif'),
('77', 'EU', 'Andi Okta Soli, S.Kom.', 'Guru', 'Aktif'),
('78', 'EV', 'Moh Zaenal Arifin, S.Tr. T', 'Guru', 'Aktif'),
('79', 'EX', 'Ayunda Setia Rini, S.Pd.', 'Guru', 'Aktif'),
('80', 'EY', 'Andhini Ramadhanty, S.Psi.', 'Guru', 'Aktif'),
('81', 'EZ', 'Purwanto Basuki, S.T', 'Guru', 'Aktif'),
('82', 'FB', 'Abdylla Adhiyasa Nugroho, S.Pd.', 'Guru', 'Aktif'),
('83', 'FC', 'Wahyu Arga Pratama, S.Tr. T', 'Guru', 'Aktif'),
('84', 'FD', 'Meli Artika, S.Pd.', 'Guru', 'Aktif'),
('85', 'FE', 'Muhammad Ahsanul Hakim, S.Kom.', 'Guru', 'Aktif'),
('86', 'FG', 'Anita Diah Frasetyana, S.Si., M.Pd.', 'Guru', 'Aktif'),
('87', 'FH', 'Siti Hanifah Fredyanti, A.Md.T', 'Guru', 'Aktif'),
('88', 'FI', 'Novian Wahyu Aji Wibowo, S.T', 'Guru', 'Aktif'),
('89', 'FJ', 'Muhammad Hidayat Furqon, S.T', 'Guru', 'Aktif'),
('90', 'FK', 'Hanatun Ikhtiyariyah, S.Pd', 'Guru', 'Aktif'),
('91', 'FL', 'Andrean Dwi Wibowo, S.Kom', 'Guru', 'Aktif'),
('92', 'FM', 'Dennim Sandika, S.Kom', 'Guru', 'Aktif'),
('93', 'FN', 'Alfan Mohammad Shirothu Rizqi, S.Pd', 'Guru', 'Aktif'),
('94', 'FO', 'Ine Rosalin Agata, S.E', 'Guru', 'Aktif'),
('95', 'FP', 'Vinda Dwita Anjarsari, S.Pd', 'Guru', 'Aktif'),
('96', 'FQ', 'Dwi Hariyanto, S.Ag', 'Guru', 'Aktif'),
('97', 'FR', 'Imam Widodo, S.Pd', 'Guru', 'Aktif'),
('98', 'FS', 'Dodo Kukuh Minako, S.Pd', 'Guru', 'Aktif'),
('99', 'FT', 'Muhammad Ariz Munirussihab, ST', 'Guru', 'Aktif'),
('100', 'FU', 'Dandi Habib Kuwayyis, S.Kom', 'Guru', 'Aktif'),
('101', 'FV', 'Muhammad Adib Azwar Irhami, S.Pd', 'Guru', 'Aktif');

SET FOREIGN_KEY_CHECKS = 1;
