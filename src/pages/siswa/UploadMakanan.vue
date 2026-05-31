<template>
  <div><h2 style="font-size:1.1rem;font-weight:700;margin-bottom:16px;color:#1f2d3d">📸 Upload Foto Makanan</h2>
    <div style="background:white;padding:24px;border-radius:12px;box-shadow:0 1px 4px rgba(0,0,0,0.06);text-align:center">
      <div style="border:2px dashed #e3e6f0;border-radius:12px;padding:40px;cursor:pointer" @click="$refs.fileInput.click()">
        <input ref="fileInput" type="file" accept="image/*" style="display:none" @change="handleFile" />
        <div style="font-size:2.5rem;margin-bottom:8px">📷</div>
        <p style="color:#858a99;font-size:0.85rem">{{ fileName || 'Tap untuk memilih foto makanan' }}</p>
      </div>
      <button v-if="fileName" class="btn btn-primary" style="width:100%;margin-top:16px" @click="upload">Upload Foto</button>
      <p v-if="uploaded" style="color:#1cc88a;text-align:center;margin-top:12px;font-size:0.85rem">Foto berhasil diupload! ✅</p>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
const fileName = ref('')
const uploaded = ref(false)
const handleFile = (e) => { const f = e.target.files[0]; if (f) fileName.value = f.name }
const upload = () => { uploaded.value = true; setTimeout(() => { uploaded.value = false; fileName.value = '' }, 3000) }
</script>
