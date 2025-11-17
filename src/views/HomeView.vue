<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 mb-4 mb-lg-0">
            <h1 class="display-3 fw-bold text-pink-dark mb-3">
              Welcome to Ianne Cosmetics GlamStore
            </h1>
            <p class="lead mb-4">
              Discover the finest beauty and cosmetic products. Elevate your beauty routine with our curated collection.
            </p>
            <div class="d-flex gap-3">
              <router-link to="/products" class="btn btn-pink btn-lg">
                🛍️ Shop Now
              </router-link>
              <router-link to="/about" class="btn btn-outline-pink btn-lg">
                ℹ️ Learn More
              </router-link>
            </div>
          </div>
          <div class="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=600&fit=crop" 
              alt="Beauty Products"
              class="img-fluid rounded-4 shadow-lg"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="container my-5">
      <div class="row text-center g-4">
        <div class="col-md-3 col-sm-6">
          <div class="stat-card p-4 rounded-4">
            <div class="stat-icon mb-3">📦</div>
            <h3 class="text-pink fw-bold">{{ productCount }}</h3>
            <p class="text-muted mb-0">Products</p>
          </div>
        </div>
        <div class="col-md-3 col-sm-6">
          <div class="stat-card p-4 rounded-4">
            <div class="stat-icon mb-3">⭐</div>
            <h3 class="text-pink fw-bold">{{ featuredCount }}</h3>
            <p class="text-muted mb-0">Featured Items</p>
          </div>
        </div>
        <div class="col-md-3 col-sm-6">
          <div class="stat-card p-4 rounded-4">
            <div class="stat-icon mb-3">🏷️</div>
            <h3 class="text-pink fw-bold">{{ categoryCount }}</h3>
            <p class="text-muted mb-0">Categories</p>
          </div>
        </div>
        <div class="col-md-3 col-sm-6">
          <div class="stat-card p-4 rounded-4">
            <div class="stat-icon mb-3">💰</div>
            <h3 class="text-pink fw-bold">${{ avgPrice }}</h3>
            <p class="text-muted mb-0">Avg. Price</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="container my-5">
      <div class="text-center mb-5">
        <h2 class="display-5 fw-bold text-pink-dark">✨ Featured Products</h2>
        <p class="lead text-muted">Our handpicked selection of premium beauty products</p>
      </div>

      <ProductList
        :products="featuredProducts"
        :loading="loading"
        :show-add-button="false"
        empty-message="No featured products available"
        @edit="handleEdit"
        @delete="handleDelete"
      />

      <div v-if="featuredProducts.length > 0" class="text-center mt-4">
        <router-link to="/products" class="btn btn-pink btn-lg">
          View All Products →
        </router-link>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="container my-5">
      <div class="text-center mb-4">
        <h2 class="display-6 fw-bold text-pink-dark">🏷️ Shop by Category</h2>
      </div>
      
      <div class="row g-3">
        <div 
          v-for="category in categories" 
          :key="category"
          class="col-6 col-md-4 col-lg-2"
        >
          <router-link 
            :to="{ path: '/products', query: { category } }"
            class="category-card text-decoration-none"
          >
            <div class="p-3 text-center rounded-3 bg-white shadow-sm h-100">
              <div class="category-icon mb-2">{{ getCategoryIcon(category) }}</div>
              <h6 class="text-pink-dark mb-0">{{ category }}</h6>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { useProducts } from '../composables/useProducts'
import ProductList from '../components/ProductList.vue'

export default {
  name: 'HomeView',
  components: {
    ProductList
  },
  setup() {
    const {
      featuredProducts,
      loading,
      productCount,
      categories,
      averagePrice,
      fetchProducts
    } = useProducts()

    return {
      featuredProducts,
      loading,
      productCount,
      categories,
      averagePrice,
      fetchProducts
    }
  },
  computed: {
    featuredCount() {
      return this.featuredProducts.length
    },
    categoryCount() {
      return this.categories.length
    },
    avgPrice() {
      return this.averagePrice
    }
  },
  mounted() {
    this.fetchProducts()
  },
  methods: {
    handleEdit(productId) {
      this.$router.push(`/products/${productId}/edit`)
    },
    async handleDelete(productId) {
      if (confirm('Are you sure you want to delete this product?')) {
        const { deleteProduct } = useProducts()
        const result = await deleteProduct(productId)
        
        if (result.success) {
          alert('Product deleted successfully!')
        } else {
          alert('Failed to delete product')
        }
      }
    },
    getCategoryIcon(category) {
      const icons = {
        'Makeup': '💄',
        'Skincare': '🧴',
        'Fragrance': '🌸',
        'Tools': '🖌️',
        'Hair Care': '💇',
        'Body Care': '🛁'
      }
      return icons[category] || '✨'
    }
  }
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #ffe4e9, #ffc0cb);
  padding: 4rem 0;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  transition: all 0.3s ease;
  border: 2px solid #ffe4e9;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(255, 105, 180, 0.2);
  border-color: #ff69b4;
}

.stat-icon {
  font-size: 3rem;
}

.category-card {
  display: block;
  transition: all 0.3s ease;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(255, 105, 180, 0.3);
}

.category-card:hover .category-icon {
  transform: scale(1.2);
}

.category-icon {
  font-size: 2.5rem;
  transition: transform 0.3s ease;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 2rem 0;
  }
  
  .display-3 {
    font-size: 2.5rem;
  }
}
</style>