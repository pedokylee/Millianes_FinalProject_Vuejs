import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailsView from '../views/ProductDetailsView.vue'
import AddEditProductView from '../views/AddEditProductView.vue'
import AboutView from '../views/AboutView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: 'Home - GlamStore' }
  },
  {
    path: '/products',
    name: 'Products',
    component: ProductsView,
    meta: { title: 'Products - GlamStore' }
  },
  {
    path: '/products/:id',
    name: 'ProductDetails',
    component: ProductDetailsView,
    meta: { title: 'Product Details - GlamStore' }
  },
  {
    path: '/products/add',
    name: 'AddProduct',
    component: AddEditProductView,
    meta: { title: 'Add Product - GlamStore' }
  },
  {
    path: '/products/:id/edit',
    name: 'EditProduct',
    component: AddEditProductView,
    meta: { title: 'Edit Product - GlamStore' }
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    meta: { title: 'About - GlamStore' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundView,
    meta: { title: '404 - GlamStore' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'GlamStore'
  next()
})

export default router