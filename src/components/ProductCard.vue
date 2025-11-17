<template>
  <div class="card h-100 shadow-sm">
    <div class="position-relative">
      <img 
        :src="product.image" 
        :alt="product.name"
        class="card-img-top"
        @error="handleImageError"
      >
      <span v-if="product.featured" class="badge badge-pink position-absolute top-0 end-0 m-2">
        ⭐ Featured
      </span>
    </div>
    
    <div class="card-body d-flex flex-column">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="card-title mb-0">{{ product.name }}</h5>
        <span class="badge bg-light text-pink-dark">{{ product.category }}</span>
      </div>
      
      <div v-if="product.rating" class="mb-2">
        <span class="stars">{{ getStars(product.rating) }}</span>
        <span class="text-muted small ms-1">({{ product.rating }})</span>
      </div>
      
      <p class="card-text text-muted flex-grow-1">
        {{ truncateText(product.description, 80) }}
      </p>
      
      <div class="d-flex justify-content-between align-items-center mt-auto">
        <h4 class="text-pink mb-0">${{ product.price.toFixed(2) }}</h4>
        
        <div class="btn-group" role="group">
          <router-link 
            :to="`/products/${product.id}`" 
            class="btn btn-sm btn-outline-pink"
            title="View Details"
          >
            👁️
          </router-link>
          <button 
            @click="$emit('edit', product.id)"
            class="btn btn-sm btn-outline-pink"
            title="Edit"
          >
            ✏️
          </button>
          <button 
            @click="$emit('delete', product.id)"
            class="btn btn-sm btn-outline-danger"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['edit', 'delete'],
  methods: {
    truncateText(text, length) {
      if (!text) return ''
      if (text.length <= length) return text
      return text.substring(0, length) + '...'
    },
    getStars(rating) {
      const fullStars = Math.floor(rating)
      const hasHalfStar = rating % 1 >= 0.5
      return '⭐'.repeat(fullStars) + (hasHalfStar ? '✨' : '')
    },
    handleImageError(e) {
      e.target.src = 'https://via.placeholder.com/500x500/ffb6c1/ffffff?text=GlamStore'
    }
  }
}
</script>

<style scoped>
.card {
  transition: all 0.3s ease;
  border: none;
  background: white;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(255, 105, 180, 0.3) !important;
}

.card-img-top {
  height: 250px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.card:hover .card-img-top {
  transform: scale(1.05);
}

.card-title {
  color: #c71585;
  font-weight: 600;
}

.stars {
  color: #ffc107;
  font-size: 0.9rem;
}

@media (max-width: 576px) {
  .card-img-top {
    height: 200px;
  }
}
</style>