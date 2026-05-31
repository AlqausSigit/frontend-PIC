<template>
  <div class="card">
    <div v-if="title" class="card-title">
      <span>{{ title }}</span>
      <slot name="header-actions"></slot>
    </div>
    <slot></slot>
  </div>
</template>
<script setup>
defineProps({ title: { type: String, default: '' } })
</script>
