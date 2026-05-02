<template>
  <footer class="bg-khmer-darker border-t border-white/5 py-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <!-- Logo -->
        <div class="text-center md:text-left">
          <p class="font-serif text-xl font-bold text-khmer-gold">CHEZ KHMER</p>
          <p class="text-gray-500 text-sm mt-1">Fait avec amour a Lyon</p>
        </div>

        <!-- Links -->
        <div class="flex gap-6 text-sm text-gray-500">
          <a href="#" class="hover:text-khmer-gold transition-colors">Mentions legales</a>
          <a href="#" class="hover:text-khmer-gold transition-colors">Politique de confidentialite</a>
        </div>

        <!-- Copyright -->
        <p class="text-gray-600 text-xs">
          &copy; {{ new Date().getFullYear() }} Chez Khmer. Tous droits reserves.
        </p>
      </div>
    </div>
  </footer>
</template>
