import { ref, computed } from 'vue'
import { api } from '../services/api'
import { storage } from '../services/storage'

// Reactive state (shared across components)
const products = ref([])
const loading = ref(false)
const error = ref(null)

// Mock data for fallback
const mockProducts = [
  {
    id: 1,
    name: 'Rose Gold Lipstick',
    price: 24.99,
    category: 'Makeup',
    description: 'Long-lasting matte finish lipstick with rose gold shimmer. Perfect for day and night looks.',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&h=500&fit=crop',
    featured: true,
    rating: 4.5,
    stock: 45
  },
  {
    id: 2,
    name: 'Luxury Face Cream',
    price: 45.00,
    category: 'Skincare',
    description: 'Premium moisturizing cream with hyaluronic acid and vitamin E for radiant skin.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop',
    featured: true,
    rating: 5,
    stock: 30
  },
  {
    id: 3,
    name: 'Glam Eyeshadow Palette',
    price: 38.50,
    category: 'Makeup',
    description: '12 highly pigmented shades for every occasion. Includes matte and shimmer finishes.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&h=500&fit=crop',
    featured: false,
    rating: 4.8,
    stock: 25
  },
  {
    id: 4,
    name: 'Pink Perfume',
    price: 65.00,
    category: 'Fragrance',
    description: 'Elegant floral scent with notes of rose, jasmine, and vanilla. Long-lasting fragrance.',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop',
    featured: true,
    rating: 4.7,
    stock: 20
  },
  {
    id: 5,
    name: 'Makeup Brush Set',
    price: 55.00,
    category: 'Tools',
    description: 'Professional 10-piece makeup brush set with premium synthetic bristles.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop',
    featured: false,
    rating: 4.9,
    stock: 15
  },
  {
    id: 6,
    name: 'Vitamin C Serum',
    price: 38.00,
    category: 'Skincare',
    description: 'Brightening serum with 20% vitamin C to reduce dark spots and even skin tone.',
    image: 'https://images.unsplash.com/photo-1620916297797-197829a23c04?w=500&h=500&fit=crop',
    featured: false,
    rating: 4.6,
    stock: 40
  }
]

export function useProducts() {
  // Computed properties
  const featuredProducts = computed(() => {
    return products.value.filter(p => p.featured)
  })

  const productCount = computed(() => {
    return products.value.length
  })

  const categories = computed(() => {
    const cats = products.value.map(p => p.category)
    return [...new Set(cats)].sort()
  })

  const averagePrice = computed(() => {
    if (products.value.length === 0) return 0
    const total = products.value.reduce((sum, p) => sum + p.price, 0)
    return (total / products.value.length).toFixed(2)
  })

  // CRUD Operations
  
  // Fetch all products (READ)
  const fetchProducts = async () => {
    loading.value = true
    error.value = null

    try {
      // Try API first
      const { data, error: apiError } = await api.get('/products')
      
      if (apiError) {
        // Fallback to localStorage
        const storedProducts = storage.get('products')
        
        if (storedProducts && storedProducts.length > 0) {
          products.value = storedProducts
        } else {
          // Fallback to mock data
          products.value = mockProducts
          storage.set('products', mockProducts)
        }
      } else {
        products.value = data
        storage.set('products', data)
      }
    } catch (err) {
      error.value = 'Failed to fetch products'
      // Load from localStorage or mock data
      const storedProducts = storage.get('products')
      products.value = storedProducts || mockProducts
      if (!storedProducts) {
        storage.set('products', mockProducts)
      }
    } finally {
      loading.value = false
    }
  }

  // Get single product by ID (READ)
  const getProductById = (id) => {
    const productId = parseInt(id)
    return products.value.find(p => p.id === productId)
  }

  // Create new product (CREATE)
  const createProduct = async (productData) => {
    loading.value = true
    error.value = null

    try {
      // Generate new ID
      const newId = products.value.length > 0 
        ? Math.max(...products.value.map(p => p.id)) + 1 
        : 1

      const newProduct = {
        ...productData,
        id: newId,
        rating: 0,
        featured: false
      }

      // Try API first
      const { data, error: apiError } = await api.post('/products', newProduct)
      
      if (apiError) {
        // Fallback to local
        products.value.push(newProduct)
        storage.set('products', products.value)
        return { success: true, product: newProduct }
      } else {
        products.value.push(data)
        storage.set('products', products.value)
        return { success: true, product: data }
      }
    } catch (err) {
      error.value = 'Failed to create product'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Update existing product (UPDATE)
  const updateProduct = async (id, productData) => {
    loading.value = true
    error.value = null

    try {
      const productId = parseInt(id)
      
      // Try API first
      const { data, error: apiError } = await api.put(`/products/${productId}`, productData)
      
      const index = products.value.findIndex(p => p.id === productId)
      
      if (index !== -1) {
        if (apiError) {
          // Update locally
          products.value[index] = { ...products.value[index], ...productData }
        } else {
          products.value[index] = data
        }
        storage.set('products', products.value)
        return { success: true, product: products.value[index] }
      }
      
      return { success: false, error: 'Product not found' }
    } catch (err) {
      error.value = 'Failed to update product'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Delete product (DELETE)
  const deleteProduct = async (id) => {
    loading.value = true
    error.value = null

    try {
      const productId = parseInt(id)
      
      // Try API first
      const { error: apiError } = await api.delete(`/products/${productId}`)
      
      const index = products.value.findIndex(p => p.id === productId)
      
      if (index !== -1) {
        products.value.splice(index, 1)
        storage.set('products', products.value)
        return { success: true }
      }
      
      return { success: false, error: 'Product not found' }
    } catch (err) {
      error.value = 'Failed to delete product'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Search products
  const searchProducts = (query) => {
    if (!query) return products.value
    
    const lowerQuery = query.toLowerCase()
    return products.value.filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
    )
  }

  // Filter by category
  const filterByCategory = (category) => {
    if (!category || category === 'All') return products.value
    return products.value.filter(p => p.category === category)
  }

  return {
    // State
    products,
    loading,
    error,
    
    // Computed
    featuredProducts,
    productCount,
    categories,
    averagePrice,
    
    // Methods
    fetchProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    filterByCategory
  }
}