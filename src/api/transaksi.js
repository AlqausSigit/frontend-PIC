import { getDB, saveDB, logActivity, TABLES } from './mockDb';
import authApi from './auth';
import { apiCall } from './bridge';
import * as transaksiRemote from './remote/transaksiRemote';

function mockGetPickups() {
    const txList = getDB(TABLES.TRANSAKSI_MBGS);
    const classes = getDB(TABLES.KELAS);
    const boxes = getDB(TABLES.BOX_WADAH);
    const users = getDB(TABLES.USERS);

    return txList
      .filter(t => t.status === 'diambil' || t.status === 'dikembalikan')
      .map(t => {
        const classObj = classes.find(c => c.id === t.kelas_id);
        const boxObj = boxes.find(b => b.id === t.box_id);
        const userObj = users.find(u => u.id === t.user_id);

        return {
          id: t.id,
          time: t.jam_ambil ? t.jam_ambil.slice(0, 5) : '07:00',
          nis: boxObj ? boxObj.kode_unik : 'BOX-000',
          name: `Distribusi Porsi MBG (${t.jumlah_porsi} Porsi)`,
          kelas: classObj ? classObj.nama_kelas : 'Umum',
          status: 'Sudah Mengambil',
          petugass: userObj ? userObj.nama : 'Petugas'
        };
      });
}

function mockGetReturns() {
    const txList = getDB(TABLES.TRANSAKSI_MBGS);
    const classes = getDB(TABLES.KELAS);
    const boxes = getDB(TABLES.BOX_WADAH);
    const users = getDB(TABLES.USERS);

    return txList
      .filter(t => t.status === 'dikembalikan')
      .map(t => {
        const classObj = classes.find(c => c.id === t.kelas_id);
        const boxObj = boxes.find(b => b.id === t.box_id);
        const userObj = users.find(u => u.id === t.user_id);

        return {
          id: t.id,
          time: t.jam_kembali ? t.jam_kembali.slice(0, 5) : '12:00',
          nis: boxObj ? boxObj.kode_unik : 'BOX-000',
          name: `Pengembalian Wadah (${t.jumlah_porsi} Box)`,
          kelas: classObj ? classObj.nama_kelas : 'Umum',
          wadah: boxObj ? boxObj.kode_unik : 'BOX-000',
          status: 'Sudah Kembali',
          petugass: userObj ? userObj.nama : 'Petugas'
        };
      });
}

function mockInputPengambilan(data) {
    // data has { nis: selected_student_nis_or_box_code, wadahCode: code, time: time, petugass: name }
    const classes = getDB(TABLES.KELAS);
    const boxes = getDB(TABLES.BOX_WADAH);
    const users = getDB(TABLES.USERS);
    const txList = getDB(TABLES.TRANSAKSI_MBGS);
    
    // Look up box by the entered wadahCode or custom code
    const boxCode = data.wadahCode || 'BOX-7AF0B01';
    let boxObj = boxes.find(b => b.kode_unik === boxCode);
    if (!boxObj) {
      // Auto create box if not exists
      const newBoxId = boxes.length > 0 ? Math.max(...boxes.map(w => w.id)) + 1 : 1;
      boxObj = { id: newBoxId, kode_unik: boxCode, jumlah_box: 30, status_box: 'tersedia' };
      boxes.push(boxObj);
      saveDB(TABLES.BOX_WADAH, boxes);
    }

    // Determine target class. In UI, it might come from students, let's look up matching class
    // We can default to first class or map student class
    const siswaList = getDB(TABLES.SISWA);
    const student = siswaList.find(s => s.nis === data.nis || s.name === data.nis);
    let classObj = classes.find(c => c.nama_kelas === (student?.kelas || 'XI TJKT 1'));
    if (!classObj) classObj = classes[0];

    const currentUser = authApi.getCurrentUser();
    const newTxId = txList.length > 0 ? Math.max(...txList.map(t => t.id)) + 1 : 1;

    const newTx = {
      id: newTxId,
      user_id: currentUser ? currentUser.id : 2,
      kelas_id: classObj.id,
      box_id: boxObj.id,
      jumlah_porsi: classObj.jumlah_siswa || 30,
      tanggal: new Date().toISOString().slice(0, 10),
      jam_ambil: (data.time || new Date().toTimeString().slice(0, 5)) + ':00',
      jam_kembali: null,
      status: 'diambil'
    };

    txList.unshift(newTx);
    saveDB(TABLES.TRANSAKSI_MBGS, txList);

    // Update box status to dipakai
    boxObj.status_box = 'dipakai';
    saveDB(TABLES.BOX_WADAH, boxes);

    // Update student status (local mock)
    if (student) {
      student.status = 'Sudah Mengambil';
      student.wadah = boxCode;
      saveDB(TABLES.SISWA, siswaList);
    }

    logActivity(
      newTx.user_id,
      'Input Pengambilan MBG',
      `Box ${boxCode} diambil untuk kelas ${classObj.nama_kelas}`
    );

    return { success: true, data: newTx };
}

function mockInputPengembalian(data) {
    // data has { nis: selected_student_nis_or_box_code, time: time, condition: string }
    const classes = getDB(TABLES.KELAS);
    const boxes = getDB(TABLES.BOX_WADAH);
    const txList = getDB(TABLES.TRANSAKSI_MBGS);
    
    // Look up class/box from active taken transactions
    // In returns, they select by student or box
    const siswaList = getDB(TABLES.SISWA);
    const student = siswaList.find(s => s.nis === data.nis);
    const boxCode = student?.wadah || data.nis || 'BOX-7AF0B01';
    
    const boxObj = boxes.find(b => b.kode_unik === boxCode);
    if (!boxObj) {
      return { success: false, message: 'Box wadah tidak terdaftar' };
    }

    // Find taken transaction for this box
    const activeTx = txList.find(t => t.box_id === boxObj.id && t.status === 'diambil');
    if (!activeTx) {
      return { success: false, message: 'Tidak ditemukan transaksi pengambilan aktif untuk wadah ini' };
    }

    // Update transaction to dikembalikan
    activeTx.status = 'dikembalikan';
    activeTx.jam_kembali = (data.time || new Date().toTimeString().slice(0, 5)) + ':00';
    saveDB(TABLES.TRANSAKSI_MBGS, txList);

    // Update box status to tersedia
    boxObj.status_box = data.condition === 'Rusak' ? 'rusak' : 'tersedia';
    saveDB(TABLES.BOX_WADAH, boxes);

    // Update student status (local mock)
    if (student) {
      student.status = 'Rantang Kembali';
      student.wadah = '';
      saveDB(TABLES.SISWA, siswaList);
    }

    logActivity(
      activeTx.user_id,
      'Input Pengembalian MBG',
      `Box ${boxCode} dikembalikan dengan kondisi: ${data.condition || 'Baik'}`
    );

    return { success: true, data: activeTx };
}

export const transaksiApi = {
  getPickups: apiCall(mockGetPickups, transaksiRemote.getPickups),
  getReturns: apiCall(mockGetReturns, transaksiRemote.getReturns),
  inputPengambilan: apiCall(mockInputPengambilan, transaksiRemote.inputPengambilan),
  inputPengembalian: apiCall(mockInputPengembalian, transaksiRemote.inputPengembalian)
};

export default transaksiApi;
