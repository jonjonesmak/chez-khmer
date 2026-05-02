<template>
  <section id="histoire" class="py-20 md:py-32 bg-khmer-darker">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <div class="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <!-- Image -->
        <div class="fade-in relative">
          <img
            src="/images/street-food.jpg"
            alt="Notre container restaurant"
            class="w-full h-[400px] md:h-[500px] object-cover rounded-sm"
            loading="lazy"
          />
          <div class="absolute -bottom-4 -right-4 w-full h-full border-2 border-khmer-gold/30 rounded-sm -z-10"></div>
        </div>

        <!-- Text -->
        <div class="fade-in">
          <p class="section-subtitle">Notre Histoire</p>
          <h2 class="section-title">
            Des saveurs du Cambodge
            <span class="text-khmer-gold">au coeur de Lyon</span>
          </h2>
          <div class="gold-line !mx-0"></div>

          <div class="space-y-4 text-gray-300 leading-relaxed">
            <p>
              Chez Khmer, c'est l'histoire d'une passion transmise de generation en generation.
              Les recettes de notre grand-mere, preparees avec amour dans notre container
              au bord du Rhone.
            </p>
            <p>
              Chaque plat raconte un voyage : les epices des marches de Phnom Penh,
              la fraicheur des herbes du Mekong, et la generosite d'une cuisine
              de rue authentique et sans compromis.
            </p>
            <p>
              Nous avons choisi le format container pour rester fideles a l'esprit
              street food : simple, direct, genereux. Pas de chichis, que du gout.
            </p>
          </div>

          <div class="mt-8 flex gap-8">
            <div class="text-center">
              <p class="text-3xl font-serif font-bold text-khmer-gold">100%</p>
              <p class="text-sm text-gray-400 mt-1">Fait maison</p>
            </div>
            <div class="text-center">
              <p class="text-3xl font-serif font-bold text-khmer-gold">7j/7</p>
              <p class="text-sm text-gray-400 mt-1">De passion</p>
            </div>
            <div class="text-center">
              <p class="text-3xl font-serif font-bold text-khmer-gold">Lyon</p>
              <p class="text-sm text-gray-400 mt-1">3eme arr.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
