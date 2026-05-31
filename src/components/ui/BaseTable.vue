<template>
  <div class="card" style="padding: 0; overflow: hidden;">
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th v-for="col in columns" :key="col.key" :style="col.style || ''">{{ col.label }}</th>
          </tr>
        </thead>
        <tbody>
          <slot></slot>
          <tr v-if="!hasData">
            <td :colspan="columns.length" style="text-align: center; color: var(--text-muted); padding: 24px;">{{ emptyText }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script setup>
defineProps({
  columns: { type: Array, default: () => [] },
  hasData: { type: Boolean, default: true },
  emptyText: { type: String, default: 'Tidak ada data.' }
})
</script>
