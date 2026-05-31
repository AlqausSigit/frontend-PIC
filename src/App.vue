<script setup>
import { useToast } from '@/plugins/toast';

const { toasts, remove } = useToast();
</script>

<template>
  <router-view />
  
  <!-- Global Toast Notifications Container -->
  <div class="toast-container">
    <TransitionGroup name="toast-slide">
      <div 
        v-for="toast in toasts" 
        :key="toast.id" 
        class="toast-item" 
        :class="`toast-${toast.type}`"
      >
        <span class="toast-icon-bullet"></span>
        <span class="toast-message">{{ toast.message }}</span>
        <button @click="remove(toast.id)" class="toast-close-btn">&times;</button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style>
/* Global Toast Container Styling */
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
  max-width: 380px;
  width: 100%;
}

.toast-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  background-color: #FFF8F0;
  box-shadow: 0 4px 12px rgba(57, 47, 90, 0.15);
  border-left: 4px solid #392F5A;
  color: #392F5A;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.toast-icon-bullet {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background-color: #392F5A;
}

.toast-message {
  line-height: 1.4;
}

.toast-close-btn {
  background: none;
  border: none;
  color: #7f7895;
  font-size: 1.2rem;
  cursor: pointer;
  margin-left: auto;
  line-height: 1;
  padding: 0;
}

.toast-close-btn:hover {
  color: #392F5A;
}

/* Toast Variants */
.toast-success {
  border-left-color: #9DD9D2;
}
.toast-success .toast-icon-bullet {
  background-color: #9DD9D2;
  box-shadow: 0 0 6px #9DD9D2;
}

.toast-danger {
  border-left-color: #FF8811;
}
.toast-danger .toast-icon-bullet {
  background-color: #FF8811;
  box-shadow: 0 0 6px #FF8811;
}

.toast-warning {
  border-left-color: #F4D06F;
}
.toast-warning .toast-icon-bullet {
  background-color: #F4D06F;
  box-shadow: 0 0 6px #F4D06F;
}

.toast-info {
  border-left-color: #392F5A;
}
.toast-info .toast-icon-bullet {
  background-color: #392F5A;
  box-shadow: 0 0 6px #392F5A;
}

/* Animations */
.toast-slide-enter-from {
  opacity: 0;
  transform: translateX(100px);
}
.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
