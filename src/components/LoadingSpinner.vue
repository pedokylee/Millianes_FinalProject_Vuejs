<template>
  <div class="loading-container d-flex justify-content-center align-items-center" :style="{ minHeight: height }">
    <div class="spinner-wrapper">
      <div class="spinner-pink"></div>
      <p v-if="message" class="mt-3 text-pink-dark">{{ message }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    message: {
      type: String,
      default: 'Loading...'
    },
    height: {
      type: String,
      default: '300px'
    }
  }
}
</script>

<style scoped>
.loading-container {
  width: 100%;
}

.spinner-wrapper {
  text-align: center;
}

.spinner-pink {
  border: 4px solid #ffc0cb;
  border-top: 4px solid #ff69b4;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>