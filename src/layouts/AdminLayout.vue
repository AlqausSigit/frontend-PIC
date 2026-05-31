<script setup>
import Sidebar from '@/components/navbar/Sidebar.vue'
import Navbar from '@/components/navbar/Navbar.vue'
import Footer from '@/components/navbar/Footer.vue'
</script>

<template>
  <div class="layout-wrapper">
    <Sidebar />
    <div class="main-content">
      <Navbar />
      <main class="content-body">
        <router-view />
      </main>
      <Footer />
    </div>
  </div>
</template>

<style scoped>
.layout-wrapper {
  display: flex;
  width: 100vw;
  min-height: 100vh;
  background-color: var(--bg);
}

.main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: hidden;
}

.content-body {
  padding: 24px;
  flex-grow: 1;
  overflow-y: auto;
  max-height: calc(100vh - 70px);
}
</style>
