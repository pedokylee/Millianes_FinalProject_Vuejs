<template>
  <div id="app" class="d-flex flex-column min-vh-100">
    <Navbar 
      :brand-name="appName"
      :links="navLinks"
      :theme="navTheme"
      @search="handleSearch"
    />
    
    <main class="flex-grow-1">
      <router-view :key="$route.fullPath" />
    </main>
    
    <AppFooter 
      :copyright="footerCopyright"
      :social-links="socialLinks"
      :theme="footerTheme"
    />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import AppFooter from './components/AppFooter.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    AppFooter
  },
  data() {
    return {
      appName: 'GlamStore',
      navTheme: 'pink',
      footerTheme: 'pink',
      footerCopyright: '2024 GlamStore. All rights reserved.',
      navLinks: [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: 'About', path: '/about' }
      ],
      socialLinks: [
        { name: 'Facebook', url: '#', icon: 'facebook' },
        { name: 'Instagram', url: '#', icon: 'instagram' },
        { name: 'Twitter', url: '#', icon: 'twitter' }
      ]
    }
  },
  methods: {
    handleSearch(query) {
      if (query && this.$route.path !== '/products') {
        this.$router.push({ path: '/products', query: { search: query } })
      }
    }
  }
}
</script>

<style>
#app {
  background-color: #fff5f8;
}
</style>