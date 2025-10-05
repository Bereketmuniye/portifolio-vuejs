<template>
  <section class="py-20 bg-[#ECF0F1]" data-aos="fade-right" data-aos-duration="1200">
    <h2 class="text-4xl font-heading text-[#2C3E50] text-center mb-10">Contact Me</h2>
    <form @submit.prevent="submitForm" class="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <input v-model="name" type="text" placeholder="Your Name" class="w-full mb-4 p-3 border border-[#BDC3C7] rounded font-body" required />
      <input v-model="email" type="email" placeholder="Your Email" class="w-full mb-4 p-3 border border-[#BDC3C7] rounded font-body" required />
      <textarea v-model="message" placeholder="Your Message" class="w-full mb-4 p-3 border border-[#BDC3C7] rounded font-body h-32" required></textarea>
      <button type="submit" class="w-full px-6 py-3 bg-[#2C3E50] text-white font-body rounded-lg transition duration-300 hover:bg-[#34495E]">
        Send Message
      </button>
      <p v-if="status" class="mt-4 text-center text-[#7F8C8D]">{{ status }}</p>
    </form>
  </section>
</template>

<script>
const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE'; // Replace with your key from web3forms.com

export default {
  name: 'ContactForm',
  data() {
    return {
      name: '',
      email: '',
      message: '',
      status: ''
    }
  },
  methods: {
    async submitForm() {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: this.name,
            email: this.email,
            message: this.message
          })
        });
        const result = await response.json();
        if (result.success) {
          this.status = 'Message sent successfully!';
          this.name = this.email = this.message = '';
        } else {
          this.status = 'Error sending message.';
        }
      } catch (error) {
        this.status = 'Error: ' + error.message;
      }
    }
  }
}
</script>