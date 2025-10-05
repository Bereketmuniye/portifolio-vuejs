
<template>
  <div>
    <!-- Preloader -->
    <div v-if="isLoading" id="preloader" class="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] z-50">
      <div class="preloader-icon h-8 w-8 sm:h-12 sm:w-12 border-4 border-t-[#00A896] border-[#1A3C6E] rounded-full" data-aos="fade" data-aos-duration="400"></div>
    </div>

    <!-- Navbar -->
    <nav :class="{'bg-[#F5F5F5] shadow-lg': isScrolled, 'bg-transparent backdrop-blur-sm': !isScrolled}" class="fixed w-full z-50 py-3 sm:py-4 transition-all duration-300" id="navbar">
      <div class="container mx-auto px-2 sm:px-4 md:px-6 flex items-center justify-between">
        <!-- Logo -->
        <a href="#" class="flex items-center space-x-2 text-lg sm:text-xl font-bold font-montserrat" :class="{'text-[#333333]': isScrolled, 'text-[#F5F5F5]': !isScrolled}" data-aos="fade-down" data-aos-duration="400">
          <img src="../assets/logos.png" alt="Logo" class="h-8 w-10 sm:h-10 sm:w-12">

          <span>Addis Mindsphere</span>
        </a>
        <!-- Mobile Menu Button -->
        <div class="md:hidden">
          <button @click="toggleMobileMenu" :class="{'text-[#333333]': isScrolled, 'text-[#F5F5F5]': !isScrolled}" class="focus:outline-none" aria-label="Toggle mobile menu">
            <svg class="h-6 w-6 sm:h-7 sm:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-4 6h4'"></path>
            </svg>
          </button>
        </div>
        <!-- Desktop Navigation -->
        <div class="hidden md:flex space-x-4 lg:space-x-6">
          <router-link v-for="link in navLinks" :key="link.to" :to="link.to" class="nav-link font-montserrat text-sm lg:text-base transition duration-300 py-2 relative group" :class="{'text-[#333333] hover:text-[#00A896]': isScrolled, 'text-[#F5F5F5] hover:text-[#00A896]': !isScrolled, 'border-b-2 border-[#00A896]': $route.path === link.to}" data-aos="fade-down" data-aos-duration="400" :data-aos-delay="link.delay">
        {{ link.text }}
        <span class="absolute left-0 bottom-0 w-0 h-0.5 bg-[#00A896] group-hover:w-full transition-all duration-300"></span>
      </router-link>
        </div>
      </div>
      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" id="mobile-menu" class="md:hidden bg-[#F5F5F5] py-2 shadow-inner max-h-[80vh] overflow-y-auto transition-all duration-300">
           <router-link v-for="link in navLinks" :key="link.to" :to="link.to" class="block px-4 py-3 sm:px-6 sm:py-4 text-[#333333] hover:bg-[#1A3C6E] hover:text-[#00A896] font-montserrat text-sm sm:text-base transition duration-300" :class="{'border-l-4 border-[#00A896]': $route.path === link.to}" data-aos="fade-up" data-aos-duration="400" :data-aos-delay="link.delay" @click="mobileMenuOpen = false">{{ link.text }}</router-link>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1">
      <!-- Hero Section -->
      <section id="hero" class="min-h-[60vh] sm:min-h-screen flex items-center hero-bg relative overflow-hidden">
        <video autoplay muted loop playsinline class="absolute inset-0 w-full h-full object-cover">
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
          <img src="https://via.placeholder.com/1920x1080?text=Hero+Background" alt="Hero Background" class="absolute inset-0 w-full h-full object-cover">
        </video>
        <div class="container mx-auto px-2 sm:px-4 md:px-6 text-center relative z-10">
          <div data-aos="fade-up" data-aos-duration="400">
            <h2 id="hero-heading" class="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-montserrat text-[#F5F5F5] mb-4" style="font-size: clamp(1rem, 3.5vw, 2rem); max-width: 95vw;">
              <span class="typing-animation">
                Empowering
                <span class="text-[#00A896]">Organizations</span>
              </span>
              <span class="typing-animation">
                <span class="text-[#00A896]">for</span>
                Transformative
                <span class="text-[#00A896]">Growth</span>
              </span>
            </h2>
            <p class="text-xs sm:text-sm md:text-base lg:text-lg text-[#F5F5F5]/90 max-w-[95vw] sm:max-w-[80vw] md:max-w-[60vw] mx-auto mb-6 sm:mb-8" style="overflow-wrap: break-word; line-height: 1.4;">
              Dynamic training, research, and consultancy services for sustainable success.
            </p>
            <a href="#about" class="inline-block bg-[#F4B400] text-[#1A3C6E] font-bold font-montserrat px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-[#00A896] hover:text-[#F5F5F5] transition duration-300 card-hover-effect text-xs sm:text-sm md:text-base">
              Learn More
            </a>
          </div>
          <!-- Scroll-Down Arrow -->
          <a href="#about" class="scroll-down text-[#00A896] text-lg sm:text-xl absolute bottom-6 sm:bottom-8" data-aos="fade" data-aos-duration="400" data-aos-delay="300">
            <i class="fas fa-chevron-down"></i>
          </a>
        </div>
      </section>

      <!-- About Section -->
      <section id="about" class="py-12 sm:py-16 bg-[#F5F5F5]">
        <div class="container mx-auto px-2 sm:px-4 md:px-6">
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-[#1A3C6E] text-center mb-8 sm:mb-12" data-aos="fade-up" data-aos-duration="400">
            About Us
          </h2>
          <div class="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <div data-aos="fade-right" data-aos-duration="400">
              <img src="https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=2940&auto=format&fit=crop" alt="About Us" class="rounded-lg shadow-lg w-full h-auto object-cover card-hover-effect" loading="lazy">
            </div>
            <div class="bg-[#F5F5F5] p-4 sm:p-6 rounded-lg shadow-lg card-hover-effect flex flex-col justify-between" data-aos="fade-left" data-aos-duration="400">
              <div>
                <p class="text-xs sm:text-sm md:text-base text-[#333333] mb-6 sm:mb-8 font-open-sans leading-relaxed">
                  Addis Mindsphere is dedicated to empowering organizations through innovative training, research, and consultancy services, driving sustainable success.
                </p>
                <div class="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div v-for="(item, index) in aboutItems" :key="item.text" class="flex items-center space-x-3 sm:space-x-4" data-aos="fade-up" data-aos-duration="400" :data-aos-delay="200 + index * 100">
                    <div class="icon-circle">
                      <i :class="item.icon" class="text-base sm:text-lg text-[#F5F5F5]"></i>
                    </div>
                    <span class="font-bold text-xs sm:text-sm md:text-base text-[#1A3C6E] font-montserrat">{{ item.text }}</span>
                  </div>
                </div>
              </div>
              <!-- Stats Section -->
              <div class="grid grid-cols-3 gap-3 sm:gap-4 text-center">
                <div v-for="(stat, index) in stats" :key="stat.text" data-aos="fade-up" data-aos-duration="400" :data-aos-delay="400 + index * 100">
                  <span class="counter text-[#1A3C6E] font-bold text-sm sm:text-base md:text-lg" :data-target="stat.target">{{ stat.current }}</span>
                  <p class="text-xs sm:text-sm text-[#333333] font-montserrat">{{ stat.text }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Services Section -->
      <section id="services" class="py-12 sm:py-16 bg-[#F5F5F5]">
        <div class="container mx-auto px-2 sm:px-4 md:px-6">
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-[#1A3C6E] text-center mb-8 sm:mb-12" data-aos="fade-up" data-aos-duration="400">
            Our Services
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div v-for="(service, index) in services" :key="service.title" class="bg-[#F5F5F5] p-4 sm:p-6 rounded-lg shadow-lg card-hover-effect" data-aos="fade-up" data-aos-duration="400" :data-aos-delay="200 + index * 100">
              <i :class="service.icon" class="text-2xl sm:text-3xl text-[#00A896] mb-4"></i>
              <h3 class="text-base sm:text-lg font-bold font-montserrat text-[#1A3C6E] mb-2">{{ service.title }}</h3>
              <p class="text-xs sm:text-sm text-[#333333] mb-4">{{ service.description }}</p>
              <a href="src/service.html" class="text-[#00A896] font-semibold text-xs sm:text-sm hover:text-[#1A3C6E] transition duration-300">Read More</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Why Choose Us Section -->
      <section id="why-choose-us" class="py-12 sm:py-16 bg-[#1A3C6E] text-[#F5F5F5]">
        <div class="container mx-auto px-2 sm:px-4 md:px-6">
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-center mb-8 sm:mb-12" data-aos="fade-up" data-aos-duration="400">
            Why Choose Us
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div v-for="(reason, index) in whyChooseUs" :key="reason.title" class="text-center" data-aos="fade-up" data-aos-duration="400" :data-aos-delay="200 + index * 100">
              <i :class="reason.icon" class="text-2xl sm:text-3xl text-[#F4B400] mb-4"></i>
              <h3 class="text-base sm:text-lg font-bold font-montserrat mb-2">{{ reason.title }}</h3>
              <p class="text-xs sm:text-sm text-[#F5F5F5]/90">{{ reason.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section id="testimonials" class="py-12 sm:py-16 bg-[#F5F5F5]">
        <div class="container mx-auto px-2 sm:px-4 md:px-6">
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-[#1A3C6E] text-center mb-8 sm:mb-12" data-aos="fade-up" data-aos-duration="400">
            Testimonials & Partners
          </h2>
          <div class="relative overflow-hidden w-full">
            <!-- Testimonial Slider -->
            <div ref="testimonialSlider" class="flex transition-transform duration-500 ease-in-out" :style="{ transform: `translateX(-${currentTestimonial * 100}%)` }">
              <div v-for="(testimonial, index) in testimonials" :key="testimonial.author" class="min-w-full p-2 sm:p-3 md:p-4 flex-shrink-0">
                <div class="bg-white p-4 sm:p-6 rounded-xl shadow-lg card-hover-effect border border-[#333333]/10">
                  <div class="flex items-center justify-center mb-4">
                    <img :src="testimonial.image" alt="Author" class="w-16 h-16 rounded-full mx-auto object-cover border-2 border-[#00A896]">
                  </div>
                  <div class="flex items-center justify-center">
                    <p class="font-semibold text-xs sm:text-sm text-[#1A3C6E] font-montserrat text-center">{{ testimonial.author }}</p>
                  </div>
                  <div class="flex items-center justify-center mt-2">
                    <p class="text-xs sm:text-sm text-[#333333]/80 text-center">{{ testimonial.text }}</p>
                  </div>
                  <div class="mt-4 flex items-center justify-center space-x-1 sm:space-x-2">
                    <i v-for="n in 5" :key="n" :class="['fas fa-star text-xs sm:text-sm', n <= testimonial.rating ? 'text-[#F4B400]' : 'text-[#333333]/20']"></i>
                  </div>
                </div>
              </div>
            </div>
            <!-- Navigation Buttons -->
            <button @click="prevTestimonial" class="absolute top-1/2 left-1 sm:left-2 transform -translate-y-1/2 bg-[#00A896] text-[#F5F5F5] p-2 sm:p-3 rounded-full hover:bg-[#1A3C6E] transition duration-300 shadow-md opacity-80 hover:opacity-100 focus:outline-none" aria-label="Previous testimonial">
              <i class="fas fa-chevron-left text-xs sm:text-sm"></i>
            </button>
            <button @click="nextTestimonial" class="absolute top-1/2 right-1 sm:right-2 transform -translate-y-1/2 bg-[#00A896] text-[#F5F5F5] p-2 sm:p-3 rounded-full hover:bg-[#1A3C6E] transition duration-300 shadow-md opacity-80 hover:opacity-100 focus:outline-none" aria-label="Next testimonial">
              <i class="fas fa-chevron-right text-xs sm:text-sm"></i>
            </button>
            <!-- Pagination Dots -->
            <div class="flex justify-center mt-4 sm:mt-6 space-x-2">
              <span v-for="(testimonial, index) in testimonials" :key="index" class="h-2 w-2 sm:h-3 sm:w-3 rounded-full transition-all duration-300 cursor-pointer" :class="{'bg-[#00A896]': index === currentTestimonial, 'bg-[#333333]/20': index !== currentTestimonial}" @click="currentTestimonial = index"></span>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="py-12 sm:py-16 bg-[#F5F5F5]">
        <div class="container mx-auto px-2 sm:px-4 md:px-6">
          <h2 class="text-xl sm:text-2xl md:text-3xl font-bold font-montserrat text-[#1A3C6E] text-center mb-8 sm:mb-12" data-aos="fade-up" data-aos-duration="400">
            Contact Us
          </h2>
          <div class="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div data-aos="fade-right" data-aos-duration="400">
              <div class="relative w-full h-0 pb-[56.25%]">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.511242352301!2d38.74679931475715!3d9.019193793529402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85b560c06c29%3A0x7c76b2b3a6a37a58!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2us!4v1695837043896!5m2!1sen!2us" class="absolute top-0 left-0 w-full h-full" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
            <div class="bg-[#F5F5F5] p-4 sm:p-6 rounded-lg shadow-lg" data-aos="fade-left" data-aos-duration="400">
              <form action="#" method="POST" class="space-y-4 sm:space-y-6">
                <div data-aos="fade-up" data-aos-duration="400" data-aos-delay="200">
                  <label for="name" class="block text-xs sm:text-sm font-medium text-[#333333] font-montserrat">Name</label>
                  <input type="text" id="name" name="name" class="mt-1 block w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-[#333333]/20 rounded-md focus:ring-[#00A896] focus:border-[#00A896]" placeholder="Your Name" required>
                </div>
                <div data-aos="fade-up" data-aos-duration="400" data-aos-delay="300">
                  <label for="email" class="block text-xs sm:text-sm font-medium text-[#333333] font-montserrat">Email</label>
                  <input type="email" id="email" name="email" class="mt-1 block w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-[#333333]/20 rounded-md focus:ring-[#00A896] focus:border-[#00A896]" placeholder="your@example.com" required>
                </div>
                <div data-aos="fade-up" data-aos-duration="400" data-aos-delay="400">
                  <label for="message" class="block text-xs sm:text-sm font-medium text-[#333333] font-montserrat">Message</label>
                  <textarea id="message" name="message" rows="3 sm:rows-4" class="mt-1 block w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-[#333333]/20 rounded-md focus:ring-[#00A896] focus:border-[#00A896]" placeholder="Your message" required></textarea>
                </div>
                <button type="submit" class="w-full bg-[#F4B400] text-[#1A3C6E] font-bold font-montserrat py-2 sm:py-3 rounded-md hover:bg-[#00A896] hover:text-[#F5F5F5] transition duration-300 card-hover-effect text-xs sm:text-sm" data-aos="fade-up" data-aos-duration="400" data-aos-delay="500">
                  Send Message
                </button>
              </form>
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
              <li v-for="link in navLinks" :key="link.href"><a :href="link.href" class="text-xs sm:text-sm text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300">{{ link.text }}</a></li>
              <li><a href="#contact" class="text-xs sm:text-sm text-[#F5F5F5]/90 hover:text-[#00A896] transition duration-300">Contact</a></li>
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
  name: 'HomeSection',
  data() {
    return {
      isLoading: true,
      mobileMenuOpen: false,
      showScrollToTop: false,
      isScrolled: false,
      currentTestimonial: 0,
      autoSlideInterval: null,
      navLinks: [
        { to: '/', text: 'Home', delay: 0 },
        { to: '/#about', text: 'About Us', delay: 100 },
        { to: '/mission', text: 'Mission', delay: 200 },
        { to: '/services', text: 'Services', delay: 300 },
        { to: '/team', text: 'Our Team', delay: 400 },
        { to: '/target-markets', text: 'Target Markets', delay: 500 },
        { to: '/philosophies', text: 'Philosophies', delay: 600 },
      ],
      hero:[
        {  image: '@/assets/logo.jpg' },
      ],
      aboutItems: [
        { icon: 'fas fa-lightbulb', text: 'Innovation' },
        { icon: 'fas fa-flask', text: 'Research' },
        { icon: 'fas fa-graduation-cap', text: 'Training' },
        { icon: 'fas fa-building', text: 'Consultancy' },
      ],
      stats: [
        { target: 10, current: 0, text: 'Years Experience' },
        { target: 500, current: 0, text: 'Clients Served' },
        { target: 1000, current: 0, text: 'Projects Completed' },
      ],
      services: [
        { icon: 'fas fa-graduation-cap', title: 'Training', description: 'Customized programs to enhance skills and performance.' },
        { icon: 'fas fa-flask', title: 'Research', description: 'In-depth studies for informed decision-making.' },
        { icon: 'fas fa-building', title: 'Consultancy', description: 'Strategic solutions for organizational growth.' },
        { icon: 'fas fa-handshake', title: 'Advisory', description: 'Expert guidance for sustainable success.' },
      ],
      whyChooseUs: [
        { icon: 'fas fa-clock', title: '10+ Years Experience', description: 'Proven expertise in delivering results.' },
        { icon: 'fas fa-globe', title: 'Global Reach', description: 'Serving clients across multiple continents.' },
        { icon: 'fas fa-users', title: 'Client-Centered', description: 'Tailored solutions for your unique needs.' },
      ],
      testimonials: [
        { text: 'Addis Mindsphere transformed our training programs, boosting employee performance.', author: 'John Doe', role: 'CEO, ABC Corp', image: 'https://randomuser.me/api/portraits/men/32.jpg', rating: 5 },
        { text: 'Their consultancy services streamlined our operations significantly.', author: 'Jane Smith', role: 'Director, XYZ NGO', image: 'https://randomuser.me/api/portraits/women/45.jpg', rating: 4 },
        { text: 'The research provided actionable insights that propelled our growth.', author: 'Michael Brown', role: 'Manager, DEF Ltd', image: 'https://randomuser.me/api/portraits/men/15.jpg', rating: 5 },
        { text: 'Their advisory services guided us through complex challenges.', author: 'Emily Davis', role: 'Founder, GHI Startups', image: 'https://randomuser.me/api/portraits/women/22.jpg', rating: 4 },
        { text: 'Addis Mindsphere’s training empowered our team to excel.', author: 'David Wilson', role: 'HR Lead, JKL Inc', image: 'https://randomuser.me/api/portraits/men/40.jpg', rating: 5 },
      ],
      partners: [
        { src: 'https://via.placeholder.com/150x50?text=Partner1' },
        { src: 'https://via.placeholder.com/150x50?text=Partner2' },
        { src: 'https://via.placeholder.com/150x50?text=Partner3' },
        { src: 'https://via.placeholder.com/150x50?text=Partner4' },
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

    // Start testimonial auto-slide
    this.startAutoSlide();

    // Add touch events for swipe
    this.addSwipeEvents();

    // Animate counters
    this.animateCounters();
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
    this.stopAutoSlide();
    this.removeSwipeEvents();
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    handleScroll() {
      this.showScrollToTop = window.scrollY > 300;
      this.isScrolled = window.scrollY > 50;
    },
    animateCounters() {
      const counters = document.querySelectorAll('.counter');
      counters.forEach((counter) => {
        const updateCounter = () => {
          const target = +counter.getAttribute('data-target');
          const current = +counter.innerText;
          const increment = target / 100;
          if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(updateCounter, 20);
          } else {
            counter.innerText = target;
          }
        };
        const observer = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            updateCounter();
            observer.disconnect();
          }
        });
        observer.observe(counter);
      });
    },
    startAutoSlide() {
      this.stopAutoSlide();
      this.autoSlideInterval = setInterval(() => {
        this.nextTestimonial();
      }, 5000); // Slide every 5 seconds
    },
    stopAutoSlide() {
      if (this.autoSlideInterval) {
        clearInterval(this.autoSlideInterval);
        this.autoSlideInterval = null;
      }
    },
    nextTestimonial() {
      this.currentTestimonial = (this.currentTestimonial + 1) % this.testimonials.length;
      this.startAutoSlide();
    },
    prevTestimonial() {
      this.currentTestimonial = (this.currentTestimonial - 1 + this.testimonials.length) % this.testimonials.length;
      this.startAutoSlide();
    },
    addSwipeEvents() {
      const slider = this.$refs.testimonialSlider;
      let touchStartX = 0;
      let touchEndX = 0;

      slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        this.stopAutoSlide();
      });

      slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchStartX - touchEndX > 50) {
          this.nextTestimonial();
        } else if (touchEndX - touchStartX > 50) {
          this.prevTestimonial();
        }
        this.startAutoSlide();
      });
    },
    removeSwipeEvents() {
      const slider = this.$refs.testimonialSlider;
      slider.removeEventListener('touchstart', () => {});
      slider.removeEventListener('touchend', () => {});
    },
  },
};
</script>

<style scoped>

.card-hover-effect {
  @apply transition duration-300;
}
@media (hover: hover) {
  .card-hover-effect:hover {
    @apply transform -translate-y-2 shadow-xl;
  }
}
.hero-bg::before {
  content: '';
  @apply absolute inset-0 bg-[#1A3C6E]/60;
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
.typing-animation {
  overflow: hidden;
  animation: typing 4s steps(40, end) forwards;
}
@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}
</style>
