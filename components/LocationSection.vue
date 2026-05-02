<template>
  <section id="lieu" class="py-20 md:py-32 bg-khmer-dark">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <!-- Header -->
      <div class="text-center fade-in mb-16">
        <p class="section-subtitle">Venez nous voir</p>
        <h2 class="section-title">Ou nous <span class="text-khmer-gold">trouver</span></h2>
        <div class="gold-line"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-start">
        <!-- Map -->
        <div class="fade-in rounded-sm overflow-hidden border border-white/10 h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2783.8!2d4.848!3d45.755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDXCsDQ1JzE4LjAiTiA0wrA1MCc1My4zIkU!5e0!3m2!1sfr!2sfr!4v1"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <!-- Info -->
        <div class="fade-in space-y-8">
          <!-- Address -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-full bg-khmer-gold/10 border border-khmer-gold/30 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-khmer-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 class="font-serif text-lg font-bold text-white mb-1">Adresse</h3>
              <p class="text-gray-400">42 Quai Victor Augagneur<br />69003 Lyon</p>
            </div>
          </div>

          <!-- Hours -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-full bg-khmer-gold/10 border border-khmer-gold/30 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-khmer-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 class="font-serif text-lg font-bold text-white mb-1">Horaires</h3>
              <div class="text-gray-400 space-y-1">
                <p>Lundi - Samedi</p>
                <p class="text-khmer-gold font-medium">11h30 - 14h30 / 18h30 - 22h00</p>
                <p class="text-gray-500 text-sm mt-2">Ferme le dimanche</p>
              </div>
            </div>
          </div>

          <!-- Phone -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-full bg-khmer-gold/10 border border-khmer-gold/30 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-khmer-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h3 class="font-serif text-lg font-bold text-white mb-1">Telephone</h3>
              <a href="tel:0478000000" class="text-khmer-gold hover:text-khmer-gold-light transition-colors">
                04 78 00 00 00
              </a>
            </div>
          </div>

          <!-- Email -->
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-full bg-khmer-gold/10 border border-khmer-gold/30 flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-khmer-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 class="font-serif text-lg font-bold text-white mb-1">Email</h3>
              <a href="mailto:contact@chez-khmer.fr" class="text-khmer-gold hover:text-khmer-gold-light transition-colors">
                contact@chez-khmer.fr
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
