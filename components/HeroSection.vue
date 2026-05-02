<template>
  <section id="hero" class="relative h-screen flex items-center justify-center overflow-hidden">
    <!-- Background Image -->
    <div class="absolute inset-0">
      <img
        src="/images/hero-dark.jpg"
        alt="Street food cambodgienne"
        class="w-full h-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-khmer-dark"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 text-center px-4">
      <!-- Logo -->
      <div class="mb-6">
        <p class="text-khmer-gold text-sm uppercase tracking-[0.5em] font-sans font-medium mb-2">
          Bienvenue chez
        </p>
        <h1 class="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-none">
          <span class="text-khmer-gold">CHEZ</span>
          <br />
          <span class="relative">
            KHMER
            <span class="absolute -bottom-2 left-0 right-0 h-1 bg-khmer-gold"></span>
          </span>
        </h1>
      </div>

      <!-- Lotus SVG accent -->
      <div class="flex justify-center my-6">
        <svg width="60" height="30" viewBox="0 0 60 30" fill="none" class="text-khmer-gold">
          <path d="M30 0C30 0 20 15 10 20C15 18 25 25 30 30C35 25 45 18 50 20C40 15 30 0 30 0Z" fill="currentColor" opacity="0.6"/>
          <path d="M30 5C30 5 23 16 16 20C20 19 27 24 30 27C33 24 40 19 44 20C37 16 30 5 30 5Z" fill="currentColor"/>
        </svg>
      </div>

      <p class="text-xl md:text-2xl text-khmer-cream/90 font-serif italic mb-10 max-w-xl mx-auto">
        Street food cambodgienne authentique
      </p>

      <a href="#carte" class="btn-primary">
        Decouvrir notre carte
      </a>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-khmer-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>
