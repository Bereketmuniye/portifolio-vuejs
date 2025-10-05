
<template>
  <div class="min-h-[100vh] flex flex-col">
    <!-- Preloader -->
    <div v-if="isLoading" id="preloader" class="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] z-[2000]">
      <div class="preloader-icon h-8 w-8 sm:h-12 sm:w-12 border-4 border-t-[#00A896] border-[#1A3C6E] rounded-full" data-aos="fade" data-aos-duration="400"></div>
    </div>

    <!-- Navbar -->
    <nav class="bg-[#FFFFFF] shadow-lg fixed w-full z-50 py-3 sm:py-4 transition-all duration-300" id="navbar">
      <div class="container mx-auto px-2 sm:px-4 md:px-6 flex items-center justify-between">
        <!-- Logo -->
        <a href="#" class="flex items-center space-x-2 text-lg sm:text-xl font-bold font-montserrat text-[#333333]" data-aos="fade-down" data-aos-duration="400">
          <img src="../assets/logos.png" alt="Logo" class="h-8 w-10 sm:h-10 sm:w-12">

          <span>Addis Mindsphere</span>
        </a>
        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button @click="toggleMobileMenu" class="text-[#333333] focus:outline-none" aria-label="Toggle mobile menu">
            <svg class="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-4 6h4'"></path>
            </svg>
          </button>
        </div>
        <!-- Desktop Navigation -->
        <div class="hidden md:flex space-x-4 lg:space-x-6">
          <router-link v-for="link in navLinks" :key="link.to" :to="link.to" class="nav-link font-montserrat text-sm lg:text-base transition duration-300 py-2 relative group" :class="{'text-[#333333] hover:text-[#00A896] border-b-2 border-[#00A896]': $route.path === link.to}" data-aos="fade-down" data-aos-duration="400" :data-aos-delay="link.delay">
        {{ link.text }}
        <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-[#00A896] group-hover:w-full transition-all duration-300"></span>
      </router-link>
        </div>
      </div>
      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" id="mobile-menu" class="md:hidden bg-[#FFFFFF] py-2 shadow-inner max-h-[80vh] overflow-y-auto transition-all duration-300">
           <router-link v-for="link in navLinks" :key="link.to" :to="link.to" class="block px-4 py-3 sm:px-6 sm:py-4 text-[#333333] hover:bg-[#1A3C6E] hover:text-[#00A896] font-montserrat text-sm sm:text-base transition duration-300" :class="{'border-l-4 border-[#00A896]': $route.path === link.to}" data-aos="fade-up" data-aos-duration="400" :data-aos-delay="link.delay" @click="mobileMenuOpen = false">{{ link.text }}</router-link>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1 pt-16 sm:pt-20 md:pt-24">
      <!-- Mission Section -->
      <section class="py-12 sm:py-16 bg-[#FFFFFF]">
        <div class="container mx-auto px-2 sm:px-4 md:px-6">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
            <!-- Left Image -->
            <div class="w-full md:w-1/4 flex justify-center md:justify-start" data-aos="fade-up" data-aos-duration="400" data-aos-delay="200">
              <img src="../assets/download.jpeg" alt="Mission illustration" class="max-h-64 sm:max-h-80 md:max-h-96 w-full object-contain card-hover-effect" loading="lazy">
            </div>
            <!-- Text -->
            <div class="w-full md:w-1/2 text-center md:text-left px-2 sm:px-4" data-aos="fade-up" data-aos-duration="400" data-aos-delay="400">
              <h3 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-[#1A3C6E] mb-4">Mission</h3>
              <p class="text-xs sm:text-sm md:text-base text-[#333333] font-open-sans mb-6 leading-relaxed">
                To empower organizations through innovative training and consultancy, fostering sustainable growth, leadership excellence, and operational efficiency across diverse sectors.
              </p>
              <h3 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-[#1A3C6E] mb-4">Vision</h3>
              <p class="text-xs sm:text-sm md:text-base text-[#333333] font-open-sans mb-6 leading-relaxed">
                To be the leading training and consultancy firm in Africa, driving transformative change by equipping organizations with innovative strategies, skilled leadership, and sustainable solutions.
              </p>
              <router-link to="/services" class="inline-block bg-[#F4B400] text-[#1A3C6E] font-bold font-montserrat px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-[#00A896] hover:text-[#F5F5F5] transition duration-300 card-hover-effect text-xs sm:text-sm md:text-base">Learn More</router-link>
            </div>
            <!-- Right Image -->
            <div class="w-full md:w-1/4 flex justify-center md:justify-end" data-aos="fade-up" data-aos-duration="400" data-aos-delay="600">
              <img src="../assets/mission-2.png" alt="Mission illustration" class="max-h-64 sm:max-h-80 md:max-h-96 w-full object-contain card-hover-effect" loading="lazy">
            </div>
          </div>
        </div>
      </section>
    </main>

     <!-- Footer -->
    <footer class="bg-[#1A3C6E] text-[#F5F5F5] py-8 sm:py-10">
      <div class="container mx-auto px-2 sm:px-4 md:px-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 text-center sm:text-left" data-aos="fade-up" data-aos-duration="400">
          <div>
            <h3 class="text-base sm:text-lg font-bold font-montserrat text-[#F4B400] mb-4">Addis Mindsphere</h3>
            <p class="text-xs sm:text-sm text-[#F5F5F5]/90">Empowering organizations for transformative growth.</p>
          </div>
          <div>
            <h3 class="text-base sm:text-lg font-bold font-montserrat text-[#F4B400] mb-4">Quick Links</h3>
            <ul class="space-y-2">
              <li v-for="link in navLinks" :key="link.to">
                <router-link :to="link.to">
                  <a class="text-xs sm:text-sm text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300" :class="{'text-[#333333] hover:text-[#00A896] border-b-2 border-[#00A896]': $route.path === link.to}">
                    {{ link.text }}
                  </a>
                  <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-[#00A896] group-hover:w-full transition-all duration-300"></span>
                </router-link>
              </li>
              <li>
                <router-link to="#contact">
                  <a class="text-xs sm:text-sm text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300">Contact</a>
                </router-link>
              </li>
            </ul>
          </div>
          <div>
            <h3 class="text-base sm:text-lg font-bold font-montserrat text-[#F4B400] mb-4">Follow Us</h3>
            <div class="flex justify-center sm:justify-start space-x-3 sm:space-x-4">
              <a href="#" class="text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300"><i class="fab fa-facebook-f text-base sm:text-lg"></i></a>
              <a href="#" class="text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300"><i class="fab fa-twitter text-base sm:text-lg"></i></a>
              <a href="#" class="text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300"><i class="fab fa-linkedin-in text-base sm:text-lg"></i></a>
            </div>
          </div>
        </div>
        <div class="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-[#F5F5F5]/80">
          &copy; {{ currentYear }} Addis Mindsphere Training & Consultancy. All rights reserved.
        </div>
      </div>
    </footer>

    <!-- Scroll to Top Button -->
    <button v-if="showScrollToTop" @click="scrollToTop" id="scrollToTopBtn" title="Go to top" class="fixed bottom-6 sm:bottom-8 right-4 sm:right-6 bg-[#F4B400] text-[#1A3C6E] p-2 sm:p-3 rounded-full shadow-lg hover:bg-[#00A896] hover:text-[#F5F5F5] transition duration-300" data-aos="fade" data-aos-duration="400">
      <i class="fas fa-arrow-up text-xs sm:text-sm"></i>
    </button>
  </div>
</template>

<script>
import AOS from 'aos';
import 'aos/dist/aos.css';

export default {
  name: 'MissionSection',
  data() {
    return {
      isLoading: true,
      mobileMenuOpen: false,
      showScrollToTop: false,
      isScrolled: false,
      navLinks: [
        { to: '/', text: 'Home', delay: 0 },
        { to: '/#about', text: 'About Us', delay: 100 },
        { to: '/mission', text: 'Mission', delay: 200 },
        { to: '/services', text: 'Services', delay: 300 },
        { to: '/team', text: 'Our Team', delay: 400 },
        { to: '/target-markets', text: 'Target Markets', delay: 500 },
        { to: '/philosophies', text: 'Philosophies', delay: 600 },
      ],
    };
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
  },
  mounted() {
    // Initialize AOS
    AOS.init({
      duration: 400,
      once: true,
      offset: 100,
      disable: 'mobile',
    });

    // Handle preloader
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);

    // Handle scroll events
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    handleScroll() {
      this.showScrollToTop = window.scrollY > 200;
      this.isScrolled = window.scrollY > 50;
    },
  },
};
</script>

<style scoped>

.font-montserrat {
  font-family: 'Montserrat', sans-serif;
}
.font-open-sans {
  font-family: 'Open Sans', sans-serif;
}
html, body {
  height: 100%;
  min-height: 100vh;
  margin: 0;
}
body {
  display: flex;
  flex-direction: column;
}
main {
  flex: 1 0 auto;
}
footer {
  flex-shrink: 0;
}
.card-hover-effect {
  @apply transition duration-300;
}
@media (hover: hover) {
  .card-hover-effect:hover {
    @apply transform -translate-y-2 shadow-xl;
  }
}
.icon-circle {
  @apply flex items-center justify-center w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-[#00A896];
}
.preloader-icon {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
nav {
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}
</style>