<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-khmer-darker/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
      <!-- Logo -->
      <a href="#hero" class="flex items-center gap-2 group">
        <span class="text-khmer-gold font-serif text-2xl font-bold tracking-wide group-hover:text-khmer-gold-light transition-colors">
          CHEZ KHMER
        </span>
      </a>

      <!-- Desktop Nav -->
      <div class="hidden md:flex items-center gap-8">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="text-sm text-gray-300 hover:text-khmer-gold transition-colors uppercase tracking-wider font-medium"
        >
          {{ item.label }}
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden text-khmer-gold p-2"
        @click="mobileOpen = !mobileOpen"
        aria-label="Menu"
      >
        <svg v-if="!mobileOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide">
      <div v-if="mobileOpen" class="md:hidden bg-khmer-darker/98 backdrop-blur-md border-t border-khmer-gold/20">
        <div class="px-6 py-4 space-y-3">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            class="block text-sm text-gray-300 hover:text-khmer-gold transition-colors uppercase tracking-wider py-2"
            @click="mobileOpen = false"
          >
            {{ item.label }}
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const scrolled = ref(false)
const mobileOpen = ref(false)

const navItems = [
  { label: 'Notre Histoire', href: '#histoire' },
  { label: 'La Carte', href: '#carte' },
  { label: 'Engagements', href: '#engagements' },
  { label: 'Nous Trouver', href: '#lieu' },
  { label: 'Contact', href: '#contact' },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 50
  })
})
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
