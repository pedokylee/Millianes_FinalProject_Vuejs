<template>
  <div class="about-view">
    <!-- Hero Section -->
    <section class="about-hero text-white text-center py-5">
      <div class="container">
        <h1 class="display-3 fw-bold mb-3">About GlamStore 💄</h1>
        <p class="lead">Your trusted destination for premium beauty products</p>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="container my-5 py-5">
      <div class="row align-items-center g-5">
        <div class="col-lg-6">
          <img 
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=600&fit=crop"
            alt="Our Mission"
            class="img-fluid rounded-4 shadow-lg"
          >
        </div>
        <div class="col-lg-6">
          <h2 class="display-6 fw-bold text-pink-dark mb-4">Our Mission</h2>
          <p class="lead text-muted mb-4">
            At GlamStore, we believe everyone deserves to feel beautiful and confident. 
            Our mission is to provide high-quality, carefully curated beauty products 
            that enhance your natural beauty and boost your confidence.
          </p>
          <p class="text-muted">
            We are committed to offering products that are cruelty-free, sustainable, 
            and inclusive of all skin types and tones. Beauty should be accessible to everyone.
          </p>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="bg-pink-gradient py-5">
      <div class="container">
        <h2 class="display-6 fw-bold text-pink-dark text-center mb-5">Our Values</h2>
        <div class="row g-4">
          <div v-for="value in values" :key="value.title" class="col-md-4">
            <div class="value-card text-center p-4 h-100">
              <div class="value-icon mb-3">{{ value.icon }}</div>
              <h4 class="text-pink-dark mb-3">{{ value.title }}</h4>
              <p class="text-muted">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="container my-5 py-5">
      <div class="row text-center g-4">
        <div v-for="stat in stats" :key="stat.label" class="col-md-3 col-sm-6">
          <div class="stat-card p-4">
            <div class="stat-number text-pink fw-bold display-4 mb-2">
              {{ stat.value }}
            </div>
            <p class="text-muted mb-0">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="container my-5 py-5">
      <h2 class="display-6 fw-bold text-pink-dark text-center mb-5">Meet Our Team</h2>
      <div class="row g-4">
        <div v-for="member in team" :key="member.name" class="col-md-4">
          <div class="team-card text-center">
            <div class="team-avatar mb-3">{{ member.avatar }}</div>
            <h5 class="text-pink-dark mb-1">{{ member.name }}</h5>
            <p class="text-pink small mb-2">{{ member.role }}</p>
            <p class="text-muted small">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section text-white text-center py-5">
      <div class="container">
        <h2 class="display-5 fw-bold mb-4">Ready to Discover Your Beauty?</h2>
        <p class="lead mb-4">Explore our curated collection of premium beauty products</p>
        <router-link to="/products" class="btn btn-light btn-lg text-pink fw-bold">
          🛍️ Shop Now
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  data() {
    return {
      values: [
        {
          icon: '🌱',
          title: 'Sustainable',
          description: 'We prioritize eco-friendly products and packaging to protect our planet.'
        },
        {
          icon: '🐰',
          title: 'Cruelty-Free',
          description: 'All our products are never tested on animals. Beauty without cruelty.'
        },
        {
          icon: '✨',
          title: 'Quality First',
          description: 'We carefully select only the highest quality products for our customers.'
        },
        {
          icon: '🌈',
          title: 'Inclusive',
          description: 'Beauty products for all skin types, tones, and identities.'
        },
        {
          icon: '💖',
          title: 'Customer Care',
          description: 'Your satisfaction is our priority. We\'re here to help you shine.'
        },
        {
          icon: '🔬',
          title: 'Innovation',
          description: 'We embrace new technologies and formulations in beauty science.'
        }
      ],
      stats: [
        { value: '500+', label: 'Products' },
        { value: '10K+', label: 'Happy Customers' },
        { value: '50+', label: 'Brands' },
        { value: '4.9', label: 'Average Rating' }
      ],
      team: [
        {
          avatar: '👩‍💼',
          name: 'Sarah Johnson',
          role: 'Founder & CEO',
          bio: 'Beauty industry veteran with 15 years of experience'
        },
        {
          avatar: '👨‍🔬',
          name: 'Dr. Michael Chen',
          role: 'Product Scientist',
          bio: 'PhD in Cosmetic Chemistry, passionate about innovation'
        },
        {
          avatar: '👩‍🎨',
          name: 'Emma Rodriguez',
          role: 'Creative Director',
          bio: 'Award-winning makeup artist and beauty educator'
        }
      ]
    }
  }
}
</script>

<style scoped>
.about-hero {
  background: linear-gradient(135deg, #ff69b4, #ff1493);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.value-card {
  background: white;
  border-radius: 15px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.value-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 25px rgba(255, 105, 180, 0.3);
}

.value-icon {
  font-size: 4rem;
  display: inline-block;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.stat-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(255, 105, 180, 0.3);
}

.team-card {
  background: white;
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.team-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(255, 105, 180, 0.3);
}

.team-avatar {
  font-size: 5rem;
  display: inline-block;
  background: linear-gradient(135deg, #ffe4e9, #ffc0cb);
  width: 120px;
  height: 120px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.cta-section {
  background: linear-gradient(135deg, #ff1493, #c71585);
  box-shadow: 0 -4px 6px rgba(0, 0, 0, 0.1);
}

.btn-light:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .about-hero .display-3 {
    font-size: 2.5rem;
  }
  
  .value-icon {
    font-size: 3rem;
  }
  
  .team-avatar {
    width: 100px;
    height: 100px;
    font-size: 4rem;
  }
}
</style>