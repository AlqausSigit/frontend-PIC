<script setup>
import Sidebar from './Sidebar.vue'
import Header from './Header.vue'
import LiveSyncBar from '@/components/layout/LiveSyncBar.vue'
import MbgBackground from '@/components/theme/MbgBackground.vue'
</script>

<template>
  <div class="layout-wrapper">
    <Sidebar />
    <div class="main-content mbg-page-shell">
      <MbgBackground variant="subtle" dense />
      <Header />
      <main class="content-body">
        <LiveSyncBar />
        <router-view v-slot="{ Component, route }">
          <Suspense>
            <component :is="Component" v-if="Component" :key="route.path" />
            <div v-else class="route-loading">Memuat halaman...</div>
          </Suspense>
        </router-view>
      </main>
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

.route-loading {
  padding: 24px;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.85rem;
}
</style>
