<template>
  <section id="engagements" class="py-20 md:py-32 bg-khmer-darker relative overflow-hidden">
    <!-- Decorative background -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-0 left-0 w-96 h-96 bg-khmer-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-khmer-red rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
      <!-- Header -->
      <div class="text-center fade-in mb-16">
        <p class="section-subtitle">Ce qui nous anime</p>
        <h2 class="section-title">Nos <span class="text-khmer-gold">Engagements</span></h2>
        <div class="gold-line"></div>
      </div>

      <!-- Engagements Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(item, index) in engagements"
          :key="item.title"
          class="fade-in text-center group"
        >
          <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-khmer-gold/10 border border-khmer-gold/30 flex items-center justify-center group-hover:bg-khmer-gold/20 group-hover:border-khmer-gold/60 transition-all duration-500">
            <span class="text-3xl">{{ item.icon }}</span>
          </div>
          <h3 class="font-serif text-xl font-bold text-white mb-3">{{ item.title }}</h3>
          <p class="text-gray-400 text-sm leading-relaxed">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const engagements = [
  {
    icon: '\ud83e\udd6c',
    title: 'Produits Frais',
    description: 'Nous selectionnons nos ingredients chaque matin aupres de producteurs locaux lyonnais.',
  },
  {
    icon: '\ud83d\udc68\u200d\ud83c\udf73',
    title: 'Fait Maison',
    description: 'Chaque plat, chaque sauce, chaque nem est prepare dans notre cuisine, chaque jour.',
  },
  {
    icon: '\ud83d\udcb0',
    title: 'Prix Accessibles',
    description: 'Une cuisine de qualite ne devrait pas couter cher. Nos plats sont a partir de 4,50\u00a0\u20ac.',
  },
  {
    icon: '\ud83c\udf5c',
    title: 'Portions Genereuses',
    description: 'Chez nous, on ne repart jamais le ventre vide. Nos portions sont pensees pour rassasier.',
  },
]
</script>
