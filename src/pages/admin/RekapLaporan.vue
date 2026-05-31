<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/services/api'
import { useToast } from '@/plugins/toast'

const toast = useToast()

const stats = ref({
  totalSiswa: 1240,
  sudahMengambil: 856,
  belumMengambil: 384,
  rantangKembali: 720,
  chartGizi: []
})

const dateStart = ref(new Date().toISOString().split('T')[0])
const dateEnd = ref(new Date().toISOString().split('T')[0])

const loadData = async () => {
  stats.value = await api.dashboard.getOverview()
}

onMounted(() => {
  loadData()
})

const handleExportPDF = () => {
  toast.info('Membuka pratinjau laporan PDF...')
  
  const printWindow = window.open('', '_blank')
  printWindow.document.write(`
    <html>
      <head>
        <title>Rekap Laporan ATLAS</title>
        <style>
          body { font-family: sans-serif; padding: 40px; color: #392F5A; }
          h1 { text-align: center; color: #392F5A; }
          .meta { margin-bottom: 30px; text-align: center; font-size: 0.9em; color: #7f7895; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ebdcd0; padding: 12px; text-align: left; }
          th { background-color: rgba(157, 217, 210, 0.2); color: #392F5A; }
          .summary-box { display: flex; justify-content: space-around; margin-bottom: 30px; background: #FFF8F0; padding: 20px; border-radius: 8px; border: 1px solid #ebdcd0; }
          .summary-item { text-align: center; }
          .num { font-size: 1.5em; font-weight: bold; color: #392F5A; }
        </style>
      </head>
      <body>
        <h1>ATLAS - Rekap Layanan Asupan Siswa</h1>
        <div class="meta">Periode: ${dateStart.value} s/d ${dateEnd.value}</div>
        
        <div class="summary-box">
          <div class="summary-item">
            <div>Total Siswa</div>
            <div class="num">${stats.value.totalSiswa}</div>
          </div>
          <div class="summary-item">
            <div>Sudah Mengambil</div>
            <div class="num" style="color: #392F5A;">${stats.value.sudahMengambil} (69%)</div>
          </div>
          <div class="summary-item">
            <div>Belum Mengambil</div>
            <div class="num" style="color: #FF8811;">${stats.value.belumMengambil} (31%)</div>
          </div>
          <div class="summary-item">
            <div>Rantang Kembali</div>
            <div class="num" style="color: #9DD9D2;">${stats.value.rantangKembali}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Kelas</th>
              <th>Total Siswa</th>
              <th>Sudah Mengambil</th>
              <th>Belum Mengambil</th>
              <th>Rantang Kembali</th>
              <th>Belum Kembali</th>
            </tr>
          </thead>
          <tbody>
            ${stats.value.chartGizi.map(c => `
              <tr>
                <td><strong>${c.kelas}</strong></td>
                <td>${c.total}</td>
                <td>${c.sudah}</td>
                <td>${c.belum}</td>
                <td>${Math.round(c.sudah * 0.8)}</td>
                <td>${c.sudah - Math.round(c.sudah * 0.8)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
    </html>
  `)
  printWindow.document.close()
  printWindow.print()
}

const handleExportExcel = () => {
  toast.success('Export Excel berhasil diunduh.')
  
  let csvContent = "data:text/csv;charset=utf-8," 
    + ["No,Kelas,Total Siswa,Sudah Mengambil,Belum Mengambil,Rantang Kembali,Belum Kembali"].join(",") + "\n";
    
  stats.value.chartGizi.forEach((c, idx) => {
    const row = [
      idx + 1,
      c.kelas,
      c.total,
      c.sudah,
      c.belum,
      Math.round(c.sudah * 0.8),
      c.sudah - Math.round(c.sudah * 0.8)
    ].join(",");
    csvContent += row + "\n";
  });
  
  const encodedUri = encodeURI(csvContent)
  const link = document.createElement("a")
  link.setAttribute("href", encodedUri)
  link.setAttribute("download", `rekap_laporan_atlas_${dateStart.value}_to_${dateEnd.value}.csv`)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const handleExportWord = () => {
  toast.success('Export Word berhasil diunduh.')
  
  const htmlContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <title>Rekap Laporan ATLAS</title>
      <style>
        body { font-family: Arial, sans-serif; }
        h1 { text-align: center; color: #392F5A; }
        .meta { text-align: center; font-size: 11pt; color: #7f7895; margin-bottom: 20px; }
        table { width: 100%; border: 1px solid #ebdcd0; border-collapse: collapse; }
        th, td { border: 1px solid #ebdcd0; padding: 8px; text-align: left; }
        th { background-color: rgba(157, 217, 210, 0.2); }
      </style>
    </head>
    <body>
      <h1>ATLAS - Rekap Layanan Asupan Siswa</h1>
      <p class="meta">Periode: ${dateStart.value} s/d ${dateEnd.value}</p>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Kelas</th>
            <th>Total Siswa</th>
            <th>Sudah Mengambil</th>
            <th>Belum Mengambil</th>
            <th>Rantang Kembali</th>
            <th>Belum Kembali</th>
          </tr>
        </thead>
        <tbody>
          ${stats.value.chartGizi.map((c, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${c.kelas}</td>
              <td>${c.total}</td>
              <td>${c.sudah}</td>
              <td>${c.belum}</td>
              <td>${Math.round(c.sudah * 0.8)}</td>
              <td>${c.sudah - Math.round(c.sudah * 0.8)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff' + htmlContent], {
    type: 'application/msword'
  });
  
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `rekap_laporan_atlas_${dateStart.value}_to_${dateEnd.value}.doc`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
</script>

<template>
  <div class="rekap-view">
    <div class="page-header">
      <h2 class="page-title">REKAP LAPORAN</h2>
      <div style="display: flex; gap: 8px;">
        <!-- PDF Export -->
        <button @click="handleExportPDF" class="btn btn-primary" style="background-color: var(--danger);">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
          <span>PDF</span>
        </button>

        <!-- Excel Export -->
        <button @click="handleExportExcel" class="btn btn-primary" style="background-color: var(--success);">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
            <line x1="3" y1="9" x2="21" y2="9"></line>
          </svg>
          <span>Excel</span>
        </button>

        <!-- Word Export -->
        <button @click="handleExportWord" class="btn btn-primary" style="background-color: var(--primary);">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          <span>Word</span>
        </button>
      </div>
    </div>

    <!-- Date Selectors -->
    <div class="card" style="padding: 16px;">
      <div class="form-row" style="align-items: flex-end;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Mulai Tanggal</label>
          <input v-model="dateStart" type="date" class="form-control" />
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label">Sampai Tanggal</label>
          <input v-model="dateEnd" type="date" class="form-control" />
        </div>
        <div class="form-group" style="margin-bottom: 0; min-width: 100px;">
          <button @click="loadData" class="btn btn-primary" style="width: 100%; height: 38px;">Tampilkan</button>
        </div>
      </div>
    </div>

    <!-- Summary Box Stats -->
    <div class="card" style="padding: 20px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: center; background-color: var(--bg);">
      <div>
        <div class="stat-label" style="color: var(--text-muted);">Total Siswa</div>
        <div class="stat-value" style="font-size: 1.6rem; margin-top: 4px;">{{ stats.totalSiswa.toLocaleString() }}</div>
      </div>
      <div>
        <div class="stat-label" style="color: var(--success);">Sudah Mengambil</div>
        <div class="stat-value" style="font-size: 1.6rem; color: var(--success); margin-top: 4px;">
          856 <span style="font-size: 0.9rem; font-weight: 500;">(69%)</span>
        </div>
      </div>
      <div>
        <div class="stat-label" style="color: var(--warning);">Belum Mengambil</div>
        <div class="stat-value" style="font-size: 1.6rem; color: var(--warning); margin-top: 4px;">
          384 <span style="font-size: 0.9rem; font-weight: 500;">(31%)</span>
        </div>
      </div>
      <div>
        <div class="stat-label" style="color: var(--success);">Rantang Kembali</div>
        <div class="stat-value" style="font-size: 1.6rem; color: var(--success); margin-top: 4px;">
          720 <span style="font-size: 0.9rem; font-weight: 500;">(120 wadah pending)</span>
        </div>
      </div>
    </div>

    <!-- Report Table -->
    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th style="width: 60px;">No</th>
              <th>Kelas</th>
              <th>Total Siswa</th>
              <th>Sudah Mengambil</th>
              <th>Belum Mengambil</th>
              <th>Rantang Kembali</th>
              <th>Belum Kembali</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(c, idx) in stats.chartGizi" :key="c.kelas">
              <td>{{ idx + 1 }}</td>
              <td style="font-weight: 700; color: var(--text-h);">{{ c.kelas }}</td>
              <td>{{ c.total }}</td>
              <td style="color: var(--success); font-weight: 600;">{{ c.sudah }}</td>
              <td style="color: var(--warning); font-weight: 600;">{{ c.belum }}</td>
              <!-- Estimations matching return records -->
              <td style="color: var(--success); font-weight: 600;">{{ Math.round(c.sudah * 0.8) }}</td>
              <td style="color: var(--danger); font-weight: 600;">{{ c.sudah - Math.round(c.sudah * 0.8) }}</td>
            </tr>
            <tr style="background-color: var(--bg); font-weight: 700; border-top: 2px solid var(--border);">
              <td colspan="2" style="text-align: right; padding-right: 16px;">Total Ringkasan</td>
              <td>295</td>
              <td style="color: var(--success);">229</td>
              <td style="color: var(--warning);">66</td>
              <td style="color: var(--success);">183</td>
              <td style="color: var(--danger);">46</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
