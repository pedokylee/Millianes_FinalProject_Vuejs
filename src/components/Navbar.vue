<template>
  <nav :class="['navbar navbar-expand-lg', navbarClass]">
    <div class="container">
      <router-link to="/" class="navbar-brand fw-bold fs-3">
        <span class="brand-icon">💄</span> Ianne Cosmetics GlamStore
      </router-link>
      
      <button 
        class="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNav"
        aria-controls="navbarNav" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-center">
          <li 
            v-for="link in links" 
            :key="link.path" 
            class="nav-item"
          >
            <router-link 
              :to="link.path" 
              class="nav-link"
              active-class="active"
            >
              {{ link.name }}
            </router-link>
          </li>
          
          <li class="nav-item ms-lg-3">
            <form class="d-flex" @submit.prevent="handleSearch">
              <input 
                v-model="searchQuery"
                class="form-control me-2" 
                type="search" 
                placeholder="Search products..." 
                aria-label="Search"
              >
              <button class="btn btn-pink" type="submit">
                🔍
              </button>
            </form>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  props: {
    brandName: {
      type: String,
      default: 'GlamStore'
    },
    links: {
      type: Array,
      default: () => []
    },
    theme: {
      type: String,
      default: 'pink',
      validator: (value) => ['pink', 'light', 'dark'].includes(value)
    }
  },
  emits: ['search'],
  data() {
    return {
      searchQuery: ''
    }
  },
  computed: {
    navbarClass() {
      const themeMap = {
        pink: 'navbar-pink',
        light: 'navbar-light bg-light',
        dark: 'navbar-dark bg-dark'
      }
      return themeMap[this.theme] || 'navbar-pink'
    }
  },
  methods: {
    handleSearch() {
      if (this.searchQuery.trim()) {
        this.$emit('search', this.searchQuery)
        this.searchQuery = ''
      }
    }
  }
}
</script>

<style scoped>
.navbar-pink {
  background: linear-gradient(135deg, #ff69b4, #ff1493);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.navbar-pink .navbar-brand,
.navbar-pink .nav-link {
  color: white !important;
  transition: all 0.3s ease;
}

.navbar-pink .nav-link:hover {
  color: #ffe4e9 !important;
  transform: translateY(-2px);
}

.navbar-pink .nav-link.active {
  color: #fff !important;
  font-weight: bold;
  border-bottom: 2px solid white;
}

.brand-icon {
  font-size: 2.0rem;
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.navbar-toggler {
  border-color: white;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255, 255, 255, 1)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}

.form-control {
  min-width: 200px;
}

@media (max-width: 991px) {
  .nav-item {
    margin: 0.5rem 0;
  }
  
  .form-control {
    width: 100%;
    margin-top: 1rem;
  }
}
</style>