<template>
  <div class="products-view">
    <div class="container py-5">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-lg-8">
          <h1 class="display-4 fw-bold text-pink-dark mb-2">🛍️ Our Products</h1>
          <p class="text-muted">Explore our complete collection of beauty essentials</p>
        </div>
        <div class="col-lg-4 text-lg-end">
          <router-link to="/products/add" class="btn btn-pink btn-lg">
            ➕ Add New Product
          </router-link>
        </div>
      </div>

      <!-- Filters -->
      <div class="row mb-4">
        <div class="col-md-4 mb-3 mb-md-0">
          <input
            v-model="searchQuery"
            type="text"
            class="form-control"
            placeholder="🔍 Search products..."
            @input="handleSearch"
          >
        </div>
        
        <div class="col-md-4 mb-3 mb-md-0">
          <select
            v-model="selectedCategory"
            class="form-select"
            @change="handleCategoryFilter"
          >
            <option value="">All Categories</option>
            <option 
              v-for="category in categories" 
              :key="category"
              :value="category"
            >
              {{ category }}
            </option>
          </select>
        </div>
        
        <div class="col-md-4">
          <select
            v-model="sortOption"
            class="form-select"
            @change="handleSort"
          >
            <option value="">Sort By</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="price-asc">Price (Low to High)</option>
            <option value="price-desc">Price (High to Low)</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      <!-- Results Info -->
      <div v-if="!loading" class="mb-3">
        <p class="text-muted">
          Showing {{ filteredProducts.length }} of {{ productCount }} products
        </p>
      </div>

      <!-- Product List -->
      <ProductList
        :products="filteredProducts"
        :loading="loading"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import ProductList from '../components/ProductList.vue'

export default {
  name: 'ProductsView',
  components: {
    ProductList
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    
    const {
      products,
      loading,
      productCount,
      categories,
      fetchProducts,
      deleteProduct,
      searchProducts,
      filterByCategory
    } = useProducts()

    const searchQuery = ref('')
    const selectedCategory = ref('')
    const sortOption = ref('')

    // Initialize from query params
    onMounted(() => {
      fetchProducts()
      
      if (route.query.search) {
        searchQuery.value = route.query.search
      }
      if (route.query.category) {
        selectedCategory.value = route.query.category
      }
    })

    // Watch for query changes
    watch(() => route.query, (newQuery) => {
      if (newQuery.search) {
        searchQuery.value = newQuery.search
      }
      if (newQuery.category) {
        selectedCategory.value = newQuery.category
      }
    })

    // Filtered and sorted products
    const filteredProducts = computed(() => {
      let result = [...products.value]

      // Apply search filter
      if (searchQuery.value) {
        result = searchProducts(searchQuery.value)
      }

      // Apply category filter
      if (selectedCategory.value) {
        result = result.filter(p => p.category === selectedCategory.value)
      }

      // Apply sorting
      if (sortOption.value) {
        switch (sortOption.value) {
          case 'name-asc':
            result.sort((a, b) => a.name.localeCompare(b.name))
            break
          case 'name-desc':
            result.sort((a, b) => b.name.localeCompare(a.name))
            break
          case 'price-asc':
            result.sort((a, b) => a.price - b.price)
            break
          case 'price-desc':
            result.sort((a, b) => b.price - a.price)
            break
          case 'rating':
            result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
            break
        }
      }

      return result
    })

    const handleSearch = () => {
      // Update URL query params
      router.push({
        query: {
          ...route.query,
          search: searchQuery.value || undefined
        }
      })
    }

    const handleCategoryFilter = () => {
      router.push({
        query: {
          ...route.query,
          category: selectedCategory.value || undefined
        }
      })
    }

    const handleSort = () => {
      // Sorting is reactive, no need to update URL
    }

    const handleEdit = (productId) => {
      router.push(`/products/${productId}/edit`)
    }

    const handleDelete = async (productId) => {
      if (confirm('Are you sure you want to delete this product?')) {
        const result = await deleteProduct(productId)
        
        if (result.success) {
          alert('Product deleted successfully!')
        } else {
          alert('Failed to delete product: ' + result.error)
        }
      }
    }

    return {
      products,
      loading,
      productCount,
      categories,
      searchQuery,
      selectedCategory,
      sortOption,
      filteredProducts,
      handleSearch,
      handleCategoryFilter,
      handleSort,
      handleEdit,
      handleDelete
    }
  }
}
</script>

<style scoped>
.products-view {
  min-height: 80vh;
}

.form-control,
.form-select {
  border: 2px solid #ffe4e9;
  transition: all 0.3s ease;
}

.form-control:focus,
.form-select:focus {
  border-color: #ff69b4;
  box-shadow: 0 0 0 0.25rem rgba(255, 105, 180, 0.25);
}

@media (max-width: 768px) {
  .display-4 {
    font-size: 2rem;
  }
}
</style>