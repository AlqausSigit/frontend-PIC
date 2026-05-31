<template>
  <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">{{ title }}</h3>
        <button @click="$emit('close')" class="modal-close">&times;</button>
      </div>
      <slot></slot>
      <div v-if="$slots.footer" class="modal-footer">
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>
<script setup>
defineProps({ show: { type: Boolean, default: false }, title: { type: String, default: '' } })
defineEmits(['close'])
</script>
