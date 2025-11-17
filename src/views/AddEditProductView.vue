<template>
  <div class="add-edit-view">
    <div class="container py-5">
      <!-- Header -->
      <div class="mb-4">
        <router-link to="/products" class="text-decoration-none text-pink">
          ← Back to Products
        </router-link>
        <h1 class="display-5 fw-bold text-pink-dark mt-3">
          {{ isEditMode ? '✏️ Edit Product' : '➕ Add New Product' }}
        </h1>
        <p class="text-muted">
          {{ isEditMode ? 'Update product information' : 'Fill in the details to add a new product' }}
        </p>
      </div>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading && isEditMode" message="Loading product..." />

      <!-- Product Not Found -->
      <div v-else-if="isEditMode && !product" class="alert alert-danger">
        <h4>Product Not Found</h4>
        <p>The product you're trying to edit doesn't exist.</p>
        <router-link to="/products" class="btn btn-pink">
          View All Products
        </router-link>
      </div>

      <!-- Product Form -->
      <div v-else class="row justify-content-center">
        <div class="col-lg-8">
          <ProductForm
            :product="product"
            :is-edit="isEditMode"
            @submit="handleSubmit"
            @cancel="handleCancel"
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
import ProductForm from '../components/ProductForm.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

export default {
  name: 'AddEditProductView',
  components: {
    ProductForm,
    LoadingSpinner
  },
  setup() {
    const route = useRoute()
    const router = useRouter()
    
    const {
      products,
      loading,
      getProductById,
      createProduct,
      updateProduct,
      fetchProducts
    } = useProducts()

    const isEditMode = computed(() => !!route.params.id)
    const productId = computed(() => route.params.id)
    const product = computed(() => {
      if (!isEditMode.value) return null
      return getProductById(productId.value)
    })

    onMounted(() => {
      if (products.value.length === 0) {
        fetchProducts()
      }
    })

    const handleSubmit = async (productData) => {
      try {
        let result
        
        if (isEditMode.value) {
          // Update existing product
          result = await updateProduct(productId.value, productData)
          
          if (result.success) {
            alert('Product updated successfully!')
            router.push(`/products/${productId.value}`)
          } else {
            alert('Failed to update product: ' + result.error)
          }
        } else {
          // Create new product
          result = await createProduct(productData)
          
          if (result.success) {
            alert('Product added successfully!')
            router.push(`/products/${result.product.id}`)
          } else {
            alert('Failed to add product: ' + result.error)
          }
        }
      } catch (error) {
        console.error('Form submission error:', error)
        alert('An error occurred. Please try again.')
      }
    }

    const handleCancel = () => {
      if (confirm('Are you sure? Any unsaved changes will be lost.')) {
        router.push('/products')
      }
    }

    return {
      isEditMode,
      product,
      loading,
      handleSubmit,
      handleCancel
    }
  }
}
</script>

<style scoped>
.add-edit-view {
  min-height: 80vh;
  background: linear-gradient(to bottom, #fff5f8, white);
}

@media (max-width: 768px) {
  .display-5 {
    font-size: 2rem;
  }
}
</style>