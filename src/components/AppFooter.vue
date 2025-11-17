<template>
  <footer :class="['footer mt-auto py-4', footerClass]">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-3 mb-md-0">
          <h5 class="fw-bold">💄 GlamStore</h5>
          <p class="mb-0">Your beauty destination</p>
        </div>
        
        <div class="col-md-4 mb-3 mb-md-0">
          <h6 class="fw-bold">Quick Links</h6>
          <ul class="list-unstyled">
            <li><router-link to="/" class="footer-link">Home</router-link></li>
            <li><router-link to="/products" class="footer-link">Products</router-link></li>
            <li><router-link to="/about" class="footer-link">About</router-link></li>
          </ul>
        </div>
        
        <div class="col-md-4">
          <h6 class="fw-bold">Connect With Us</h6>
          <div class="social-links">
            <a 
              v-for="social in socialLinks" 
              :key="social.name"
              :href="social.url" 
              class="social-link"
              :aria-label="social.name"
            >
              {{ getSocialIcon(social.icon) }}
            </a>
          </div>
        </div>
      </div>
      
      <hr class="my-3">
      
      <div class="row">
        <div class="col text-center">
          <p class="mb-0">&copy; {{ copyright }}</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  props: {
    copyright: {
      type: String,
      default: '2024 GlamStore. All rights reserved.'
    },
    socialLinks: {
      type: Array,
      default: () => []
    },
    theme: {
      type: String,
      default: 'pink',
      validator: (value) => ['pink', 'light', 'dark'].includes(value)
    }
  },
  computed: {
    footerClass() {
      const themeMap = {
        pink: 'footer-pink',
        light: 'bg-light text-dark',
        dark: 'bg-dark text-light'
      }
      return themeMap[this.theme] || 'footer-pink'
    }
  },
  methods: {
    getSocialIcon(icon) {
      const icons = {
        facebook: '📘',
        instagram: '📷',
        twitter: '🐦',
        youtube: '📹',
        pinterest: '📌'
      }
      return icons[icon] || '🔗'
    }
  }
}
</script>

<style scoped>
.footer-pink {
  background: linear-gradient(135deg, #ff1493, #c71585);
  color: white;
}

.footer-link {
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-block;
}

.footer-link:hover {
  color: #ffe4e9;
  transform: translateX(5px);
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;
}

.social-link:hover {
  background: white;
  transform: translateY(-3px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

hr {
  border-color: rgba(255, 255, 255, 0.3);
}

@media (max-width: 768px) {
  .footer {
    text-align: center;
  }
  
  .social-links {
    justify-content: center;
  }
}
</style>