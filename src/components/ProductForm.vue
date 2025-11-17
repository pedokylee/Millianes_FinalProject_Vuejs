<template>
  <form @submit.prevent="handleSubmit" class="product-form">
    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="name" class="form-label">Product Name *</label>
        <input
          id="name"
          v-model="formData.name"
          type="text"
          class="form-control"
          :class="{ 'is-invalid': errors.name }"
          placeholder="Enter product name"
          required
        >
        <div v-if="errors.name" class="invalid-feedback">{{ errors.name }}</div>
      </div>

      <div class="col-md-6 mb-3">
        <label for="price" class="form-label">Price ($) *</label>
        <input
          id="price"
          v-model.number="formData.price"
          type="number"
          step="0.01"
          class="form-control"
          :class="{ 'is-invalid': errors.price }"
          placeholder="0.00"
          required
        >
        <div v-if="errors.price" class="invalid-feedback">{{ errors.price }}</div>
      </div>
    </div>

    <div class="row">
      <div class="col-md-6 mb-3">
        <label for="category" class="form-label">Category *</label>
        <select
          id="category"
          v-model="formData.category"
          class="form-select"
          :class="{ 'is-invalid': errors.category }"
          required
        >
          <option value="">Select category</option>
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
        <div v-if="errors.category" class="invalid-feedback">{{ errors.category }}</div>
      </div>

      <div class="col-md-6 mb-3">
        <label for="stock" class="form-label">Stock Quantity</label>
        <input
          id="stock"
          v-model.number="formData.stock"
          type="number"
          class="form-control"
          placeholder="0"
          min="0"
        >
      </div>
    </div>

    <div class="mb-3">
      <label for="image" class="form-label">Image URL *</label>
      <input
        id="image"
        v-model="formData.image"
        type="url"
        class="form-control"
        :class="{ 'is-invalid': errors.image }"
        placeholder="https://example.com/image.jpg"
        required
      >
      <div v-if="errors.image" class="invalid-feedback">{{ errors.image }}</div>
      
      <!-- Image Preview -->
      <div v-if="formData.image" class="mt-2">
        <img 
          :src="formData.image" 
          alt="Preview" 
          class="img-thumbnail"
          style="max-height: 150px;"
          @error="handleImageError"
        >
      </div>
    </div>

    <div class="mb-3">
      <label for="description" class="form-label">Description *</label>
      <textarea
        id="description"
        v-model="formData.description"
        class="form-control"
        :class="{ 'is-invalid': errors.description }"
        rows="4"
        placeholder="Enter product description"
        required
      ></textarea>
      <div v-if="errors.description" class="invalid-feedback">{{ errors.description }}</div>
    </div>

    <div class="mb-3 form-check">
      <input
        id="featured"
        v-model="formData.featured"
        type="checkbox"
        class="form-check-input"
      >
      <label for="featured" class="form-check-label">
        Mark as Featured Product
      </label>
    </div>

    <div class="d-flex gap-2 justify-content-end">
      <button 
        type="button" 
        @click="$emit('cancel')"
        class="btn btn-outline-secondary"
      >
        ❌ Cancel
      </button>
      <button 
        type="submit" 
        class="btn btn-pink"
        :disabled="isSubmitting"
      >
        {{ isSubmitting ? 'Saving...' : (isEdit ? '💾 Update Product' : '➕ Add Product') }}
      </button>
    </div>
  </form>
</template>

<script>
export default {
  name: 'ProductForm',
  props: {
    product: {
      type: Object,
      default: null
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  emits: ['submit', 'cancel'],
  data() {
    return {
      formData: {
        name: '',
        price: 0,
        category: '',
        description: '',
        image: '',
        stock: 0,
        featured: false
      },
      errors: {},
      isSubmitting: false,
      categories: ['Makeup', 'Skincare', 'Fragrance', 'Tools', 'Hair Care', 'Body Care']
    }
  },
  watch: {
    product: {
      immediate: true,
      handler(newProduct) {
        if (newProduct) {
          this.formData = { ...newProduct }
        }
      }
    }
  },
  methods: {
    validateForm() {
      this.errors = {}
      
      if (!this.formData.name || this.formData.name.trim().length < 3) {
        this.errors.name = 'Product name must be at least 3 characters'
      }
      
      if (!this.formData.price || this.formData.price <= 0) {
        this.errors.price = 'Price must be greater than 0'
      }
      
      if (!this.formData.category) {
        this.errors.category = 'Please select a category'
      }
      
      if (!this.formData.description || this.formData.description.trim().length < 10) {
        this.errors.description = 'Description must be at least 10 characters'
      }
      
      if (!this.formData.image) {
        this.errors.image = 'Image URL is required'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async handleSubmit() {
      if (!this.validateForm()) {
        return
      }
      
      this.isSubmitting = true
      
      try {
        await this.$emit('submit', { ...this.formData })
        
        if (!this.isEdit) {
          this.resetForm()
        }
      } finally {
        this.isSubmitting = false
      }
    },
    
    resetForm() {
      this.formData = {
        name: '',
        price: 0,
        category: '',
        description: '',
        image: '',
        stock: 0,
        featured: false
      }
      this.errors = {}
    },
    
    handleImageError(e) {
      e.target.src = 'https://via.placeholder.com/150/ffb6c1/ffffff?text=No+Image'
    }
  }
}
</script>

<style scoped>
.product-form {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

label {
  font-weight: 600;
  color: #c71585;
}

.form-control:focus,
.form-select:focus {
  border-color: #ff69b4;
  box-shadow: 0 0 0 0.25rem rgba(255, 105, 180, 0.25);
}

.img-thumbnail {
  border: 2px solid #ff69b4;
}

@media (max-width: 768px) {
  .product-form {
    padding: 1.5rem;
  }
}
</style>