<template>
  <div class="product-list">
    <!-- Loading State -->
    <LoadingSpinner v-if="loading" message="Loading products..." />
    
    <!-- Empty State -->
    <div v-else-if="!loading && products.length === 0" class="empty-state">
      <div class="empty-state-icon">🛍️</div>
      <h3>No Products Found</h3>
      <p class="text-muted">{{ emptyMessage }}</p>
      <router-link v-if="showAddButton" to="/products/add" class="btn btn-pink mt-3">
        ➕ Add First Product
      </router-link>
    </div>
    
    <!-- Product Grid -->
    <div v-else class="product-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script>
import ProductCard from './ProductCard.vue'
import LoadingSpinner from './LoadingSpinner.vue'

export default {
  name: 'ProductList',
  components: {
    ProductCard,
    LoadingSpinner
  },
  props: {
    products: {
      type: Array,
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    },
    emptyMessage: {
      type: String,
      default: 'Start by adding some products to your store!'
    },
    showAddButton: {
      type: Boolean,
      default: true
    }
  },
  emits: ['edit', 'delete'],
  methods: {
    handleEdit(productId) {
      this.$emit('edit', productId)
    },
    handleDelete(productId) {
      this.$emit('delete', productId)
    }
  }
}
</script>

<style scoped>
.product-list {
  min-height: 400px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  padding: 2rem 0;
  animation: fadeIn 0.5s ease-in;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  animation: fadeIn 0.5s ease-in;
}

.empty-state-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 576px) {
  .product-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>