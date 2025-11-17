<template>
  <div class="product-details-view">
    <div class="container py-5">
      <!-- Loading State -->
      <LoadingSpinner v-if="loading" />

      <!-- Product Not Found -->
      <div v-else-if="!product" class="text-center py-5">
        <h2 class="text-pink-dark mb-3">😕 Product Not Found</h2>
        <p class="text-muted mb-4">The product you're looking for doesn't exist.</p>
        <router-link to="/products" class="btn btn-pink">
          ← Back to Products
        </router-link>
      </div>

      <!-- Product Details -->
      <div v-else class="fade-in">
        <!-- Breadcrumb -->
        <nav aria-label="breadcrumb" class="mb-4">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/">Home</router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link to="/products">Products</router-link>
            </li>
            <li class="breadcrumb-item active">{{ product.name }}</li>
          </ol>
        </nav>

        <div class="row g-5">
          <!-- Product Image -->
          <div class="col-lg-6">
            <div class="product-image-container position-relative">
              <img 
                :src="product.image" 
                :alt="product.name"
                class="img-fluid rounded-4 shadow-lg"
                @error="handleImageError"
              >
              <span 
                v-if="product.featured" 
                class="badge badge-pink position-absolute top-0 end-0 m-3"
              >
                ⭐ Featured
              </span>
            </div>
          </div>

          <!-- Product Info -->
          <div class="col-lg-6">
            <div class="product-info">
              <span class="badge bg-light text-pink-dark mb-3 fs-6">
                {{ product.category }}
              </span>
              
              <h1 class="display-5 fw-bold text-pink-dark mb-3">
                {{ product.name }}
              </h1>

              <div v-if="product.rating" class="mb-3">
                <span class="stars fs-5">{{ getStars(product.rating) }}</span>
                <span class="text-muted ms-2">({{ product.rating }} / 5)</span>
              </div>

              <h2 class="text-pink mb-4">${{ product.price.toFixed(2) }}</h2>

              <div class="mb-4">
                <h5 class="text-pink-dark">Description</h5>
                <p class="text-muted">{{ product.description }}</p>
              </div>

              <div v-if="product.stock !== undefined" class="mb-4">
                <h6 class="text-pink-dark">Stock: 
                  <span :class="stockClass">{{ product.stock }} units</span>
                </h6>
              </div>

              <!-- Action Buttons -->
              <div class="d-flex gap-3 flex-wrap">
                <button class="btn btn-pink btn-lg flex-grow-1">
                  🛒 Add to Cart
                </button>
                <button class="btn btn-outline-pink btn-lg">
                  ❤️
                </button>
              </div>

              <!-- Admin Actions -->
              <div class="mt-4 pt-4 border-top">
                <h6 class="text-muted mb-3">Admin Actions</h6>
                <div class="d-flex gap-2">
                  <router-link 
                    :to="`/products/${product.id}/edit`"
                    class="btn btn-outline-pink"
                  >
                    ✏️ Edit Product
                  </router-link>
                  <button 
                    @click="handleDelete"
                    class="btn btn-outline-danger"
                  >
                    🗑️ Delete Product
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Products Section -->
        <div class="mt-5 pt-5">
          <h3 class="text-pink-dark mb-4">Related Products</h3>
          <ProductList
            :products="relatedProducts"
            :loading="false"
            :show-add-button="false"
            @edit="handleEdit"
            @delete="handleDeleteRelated"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import ProductList from '../components/ProductList.vue'

export default {
  name: 'ProductDetailsView',
  components: {
    LoadingSpinner,
    ProductList
  },
  setup() {
    const route = useRoute()
    const router = useRouter()
    
    const {
      products,
      loading,
      getProductById,
      fetchProducts,
      deleteProduct
    } = useProducts()

    const productId = computed(() => route.params.id)
    const product = computed(() => getProductById(productId.value))

    const relatedProducts = computed(() => {
      if (!product.value) return []
      
      return products.value
        .filter(p => 
          p.category === product.value.category && 
          p.id !== product.value.id
        )
        .slice(0, 3)
    })

    const stockClass = computed(() => {
      if (!product.value || product.value.stock === undefined) return ''
      
      if (product.value.stock > 20) return 'text-success'
      if (product.value.stock > 0) return 'text-warning'
      return 'text-danger'
    })

    onMounted(() => {
      if (products.value.length === 0) {
        fetchProducts()
      }
    })

    const getStars = (rating) => {
      const fullStars = Math.floor(rating)
      const hasHalfStar = rating % 1 >= 0.5
      return '⭐'.repeat(fullStars) + (hasHalfStar ? '✨' : '')
    }

    const handleImageError = (e) => {
      e.target.src = 'https://via.placeholder.com/600/ffb6c1/ffffff?text=GlamStore'
    }

    const handleDelete = async () => {
      if (confirm(`Are you sure you want to delete "${product.value.name}"?`)) {
        const result = await deleteProduct(product.value.id)
        
        if (result.success) {
          alert('Product deleted successfully!')
          router.push('/products')
        } else {
          alert('Failed to delete product: ' + result.error)
        }
      }
    }

    const handleEdit = (id) => {
      router.push(`/products/${id}/edit`)
    }

    const handleDeleteRelated = async (id) => {
      if (confirm('Are you sure you want to delete this product?')) {
        await deleteProduct(id)
      }
    }

    return {
      product,
      loading,
      relatedProducts,
      stockClass,
      getStars,
      handleImageError,
      handleDelete,
      handleEdit,
      handleDeleteRelated
    }
  }
}
</script>

<style scoped>
.product-details-view {
  min-height: 80vh;
}

.product-image-container img {
  width: 100%;
  object-fit: cover;
  max-height: 600px;
}

.product-info {
  position: sticky;
  top: 100px;
}

.stars {
  color: #ffc107;
}

.breadcrumb-item a {
  color: #ff69b4;
  text-decoration: none;
}

.breadcrumb-item a:hover {
  color: #c71585;
  text-decoration: underline;
}

.breadcrumb-item.active {
  color: #6c757d;
}

@media (max-width: 991px) {
  .product-info {
    position: static;
  }
  
  .product-image-container img {
    max-height: 400px;
  }
}
</style>