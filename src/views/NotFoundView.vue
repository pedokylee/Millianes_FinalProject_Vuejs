<template>
  <div class="not-found-view d-flex align-items-center justify-content-center">
    <div class="container text-center">
      <div class="not-found-content">
        <div class="error-icon mb-4">
          <span class="display-1">💄</span>
        </div>
        
        <h1 class="display-1 fw-bold text-pink mb-3">404</h1>
        <h2 class="display-6 text-pink-dark mb-4">Oops! Page Not Found</h2>
        
        <p class="lead text-muted mb-5">
          The page you're looking for seems to have vanished like makeup remover! 
          Let's get you back to something beautiful.
        </p>
        
        <div class="d-flex gap-3 justify-content-center flex-wrap">
          <router-link to="/" class="btn btn-pink btn-lg">
            🏠 Go Home
          </router-link>
          <router-link to="/products" class="btn btn-outline-pink btn-lg">
            🛍️ Browse Products
          </router-link>
        </div>
        
        <!-- Fun Animation -->
        <div class="floating-items mt-5">
          <span class="float-item">💋</span>
          <span class="float-item">✨</span>
          <span class="float-item">💅</span>
          <span class="float-item">👄</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFoundView'
}
</script>

<style scoped>
.not-found-view {
  min-height: 80vh;
  background: linear-gradient(135deg, #fff5f8, #ffe4e9);
}

.not-found-content {
  animation: fadeIn 0.5s ease-in;
}

.error-icon span {
  display: inline-block;
  animation: rotate 2s ease-in-out infinite;
}

@keyframes rotate {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-10deg); }
  75% { transform: rotate(10deg); }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.floating-items {
  position: relative;
  height: 150px;
}

.float-item {
  position: absolute;
  font-size: 2rem;
  animation: float 3s ease-in-out infinite;
  opacity: 0.6;
}

.float-item:nth-child(1) {
  left: 10%;
  animation-delay: 0s;
}

.float-item:nth-child(2) {
  left: 30%;
  animation-delay: 0.5s;
}

.float-item:nth-child(3) {
  left: 60%;
  animation-delay: 1s;
}

.float-item:nth-child(4) {
  left: 80%;
  animation-delay: 1.5s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(10deg);
  }
}

@media (max-width: 768px) {
  .display-1 {
    font-size: 4rem;
  }
  
  .floating-items {
    display: none;
  }
}
</style>