<template>
  <section class="py-20 bg-white" data-aos="zoom-in" data-aos-duration="800">
    <h2 class="text-4xl font-heading text-[#2C3E50] text-center mb-10">Solutions</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
      <div v-for="(solution, index) in solutions" :key="index" class="p-6 bg-[#ECF0F1] rounded-lg shadow-md transition duration-300 hover:shadow-lg">
        <h3 class="text-2xl font-heading text-[#34495E] mb-2">{{ solution.title }}</h3>
        <p class="text-[#7F8C8D] font-body">{{ solution.description }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'SolutionsSection',
  data() {
    return {
      solutions: [
        { title: 'Web Development', description: 'Custom websites built with modern tech.' },
        { title: 'UI/UX Design', description: 'User-focused designs for better engagement.' },
        { title: 'Consulting', description: 'Expert advice on digital solutions.' }
      ]
    }
  }
}
</script>