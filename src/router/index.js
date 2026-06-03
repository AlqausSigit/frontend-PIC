import { createRouter, createWebHistory } from 'vue-router';
import authService from '@/services/authService';

// Import Middlewares
import auth from '@/middlewares/auth';
import guest from '@/middlewares/guest';
import admin from '@/middlewares/admin';
import petugas from '@/middlewares/petugas';
import siswa from '@/middlewares/siswa';
import middlewarePipeline from '@/middlewares/middlewarePipeline';

// Import layouts
import Layout from '@/components/Layout.vue';
import StudentLayout from '@/layouts/StudentLayout.vue';

// Import auth pages
import Login from '@/pages/auth/Login.vue';
import Register from '@/pages/auth/Register.vue';

// Import admin/petugas pages
import Dashboard from '@/pages/admin/Dashboard.vue';
import Pengambilan from '@/pages/admin/Pengambilan.vue';
import Pengembalian from '@/pages/admin/Pengembalian.vue';
import DataSiswa from '@/pages/admin/DataSiswa.vue';
import DataGuru from '@/pages/admin/DataGuru.vue';
import DataKelas from '@/pages/admin/DataKelas.vue';
import DataPengguna from '@/pages/admin/DataPengguna.vue';
import Monitoring from '@/pages/admin/Monitoring.vue';
import RekapLaporan from '@/pages/admin/RekapLaporan.vue';
import ManajemenWadah from '@/pages/admin/ManajemenWadah.vue';
import RiwayatAktivitas from '@/pages/admin/RiwayatAktivitas.vue';
import Notifikasi from '@/pages/admin/Notifikasi.vue';
import BackupSistem from '@/pages/admin/BackupSistem.vue';
import PengaturanSistem from '@/pages/admin/PengaturanSistem.vue';
import Calendar from '@/pages/admin/Calendar.vue';
import AIAssistant from '@/pages/admin/AIAssistant.vue';

// Import student pages
import StudentDashboard from '@/pages/siswa/Dashboard.vue';
import StudentMenu from '@/pages/siswa/MenuHariIni.vue';
import StudentAmbil from '@/pages/siswa/AmbilMBG.vue';
import StudentKembali from '@/pages/siswa/KembalikanMBG.vue';
import StudentCalorie from '@/pages/siswa/CalorieDetection.vue';
import StudentFoodWaste from '@/pages/siswa/FoodWaste.vue';
import StudentUpload from '@/pages/siswa/UploadMakanan.vue';
import StudentFeedback from '@/pages/siswa/Feedback.vue';
import StudentRiwayat from '@/pages/siswa/Riwayat.vue';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { middleware: [guest] }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { middleware: [guest] }
  },
  {
    path: '/',
    component: Layout,
    meta: { middleware: [auth, petugas] },
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: Dashboard
      },
      {
        path: 'pengambilan',
        name: 'Pengambilan MBG',
        component: Pengambilan
      },
      {
        path: 'pengembalian',
        name: 'Pengembalian MBG',
        component: Pengembalian
      },
      {
        path: 'siswa',
        name: 'Data Siswa',
        component: DataSiswa
      },
      {
        path: 'guru',
        name: 'Data Guru',
        component: DataGuru
      },
      {
        path: 'kelas',
        name: 'Data Kelas',
        component: DataKelas
      },
      {
        path: 'pengguna',
        name: 'Data Pengguna',
        component: DataPengguna,
        meta: { requiresAdmin: true }
      },
      {
        path: 'monitoring',
        name: 'Monitoring',
        component: Monitoring
      },
      {
        path: 'laporan',
        name: 'Rekap Laporan',
        component: RekapLaporan
      },
      {
        path: 'wadah',
        name: 'Manajemen Wadah',
        component: ManajemenWadah
      },
      {
        path: 'aktivitas',
        name: 'Riwayat Aktivitas',
        component: RiwayatAktivitas
      },
      {
        path: 'notifikasi',
        name: 'Notifikasi',
        component: Notifikasi
      },
      {
        path: 'backup',
        name: 'Backup Sistem',
        component: BackupSistem,
        meta: { requiresAdmin: true }
      },
      {
        path: 'pengaturan',
        name: 'Pengaturan Sistem',
        component: PengaturanSistem,
        meta: { requiresAdmin: true }
      },
      {
        path: 'kalender',
        name: 'Kalender & Menu',
        component: Calendar
      },
      {
        path: 'ai-asisten',
        name: 'Asisten AI',
        component: AIAssistant
      }
    ]
  },
  // Student Portal Routes
  {
    path: '/siswa',
    component: StudentLayout,
    meta: { middleware: [auth, siswa] },
    children: [
      {
        path: '',
        redirect: '/siswa/dashboard'
      },
      {
        path: 'dashboard',
        name: 'StudentDashboard',
        component: StudentDashboard
      },
      {
        path: 'menu-hari-ini',
        name: 'StudentMenu',
        component: StudentMenu
      },
      {
        path: 'ambil-mbg',
        name: 'StudentAmbil',
        component: StudentAmbil
      },
      {
        path: 'kembalikan-mbg',
        name: 'StudentKembali',
        component: StudentKembali
      },
      {
        path: 'calorie-detection',
        name: 'StudentCalorie',
        component: StudentCalorie
      },
      {
        path: 'food-waste',
        name: 'StudentFoodWaste',
        component: StudentFoodWaste
      },
      {
        path: 'upload-makanan',
        name: 'StudentUpload',
        component: StudentUpload
      },
      {
        path: 'feedback',
        name: 'StudentFeedback',
        component: StudentFeedback
      },
      {
        path: 'riwayat',
        name: 'StudentRiwayat',
        component: StudentRiwayat
      },
      {
        path: 'ai-asisten',
        name: 'StudentAIAssistant',
        component: AIAssistant
      }
    ]
  },
  {
    path: '/siswadashboard',
    redirect: '/siswa/dashboard'
  },
  // Catch all redirect
  {
    path: '/:pathMatch(.*)*',
    redirect: () => {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        if (currentUser.role_raw === 'siswa') return '/siswa/dashboard';
        if (currentUser.role_raw === 'admin' || currentUser.role_raw === 'petugas') return '/dashboard';
      }
      return '/login';
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Middleware pipeline trigger
router.beforeEach((to, from, next) => {
  const needsAdmin = to.matched.some((r) => r.meta.requiresAdmin);
  if (needsAdmin) {
    const user = authService.getCurrentUser();
    if (!user) {
      return next({ path: '/login', replace: true });
    }
    if (user.role_raw !== 'admin') {
      if (user.role_raw === 'siswa') {
        return next({ path: '/siswa/dashboard', replace: true });
      }
      return next({ path: '/dashboard', replace: true });
    }
  }

  // Aggregate all middlewares from parent and child matched route records
  const middlewares = to.matched.reduce((acc, record) => {
    if (record.meta.middleware) {
      return acc.concat(record.meta.middleware);
    }
    return acc;
  }, []);

  if (middlewares.length === 0) {
    return next();
  }

  const context = { to, from, next };
  return middlewares[0]({
    ...context,
    next: middlewarePipeline(context, middlewares, 1)
  });
});

export default router;
