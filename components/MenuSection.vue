<template>
  <section id="carte" class="py-20 md:py-32 bg-khmer-dark">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <!-- Header -->
      <div class="text-center fade-in mb-16">
        <p class="section-subtitle">La Carte</p>
        <h2 class="section-title">Nos <span class="text-khmer-gold">Plats</span></h2>
        <div class="gold-line"></div>
      </div>

      <!-- Category Tabs -->
      <div class="flex flex-wrap justify-center gap-3 mb-12 fade-in">
        <button
          v-for="cat in categories"
          :key="cat"
          :class="[
            'px-5 py-2 text-sm uppercase tracking-wider font-medium rounded-sm transition-all duration-300',
            activeCategory === cat
              ? 'bg-khmer-gold text-khmer-dark'
              : 'border border-khmer-gold/40 text-khmer-gold/80 hover:border-khmer-gold hover:text-khmer-gold',
          ]"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Menu Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <TransitionGroup name="menu-item">
          <div
            v-for="dish in filteredDishes"
            :key="dish.name"
            class="group bg-khmer-darker/60 rounded-sm overflow-hidden border border-white/5 hover:border-khmer-gold/30 transition-all duration-500"
          >
            <!-- Dish Image -->
            <div class="relative h-48 overflow-hidden">
              <img
                :src="dish.image"
                :alt="dish.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-khmer-darker/80 to-transparent"></div>
              <span class="absolute top-3 right-3 bg-khmer-gold text-khmer-dark text-sm font-bold px-3 py-1 rounded-sm">
                {{ dish.price }}
              </span>
            </div>

            <!-- Dish Info -->
            <div class="p-5">
              <h3 class="font-serif text-xl font-bold text-white mb-2 group-hover:text-khmer-gold transition-colors">
                {{ dish.name }}
              </h3>
              <p class="text-gray-400 text-sm leading-relaxed">
                {{ dish.description }}
              </p>
              <div v-if="dish.tags" class="mt-3 flex gap-2">
                <span
                  v-for="tag in dish.tags"
                  :key="tag"
                  class="text-xs text-khmer-gold/70 border border-khmer-gold/20 px-2 py-0.5 rounded-sm"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Dish {
  name: string
  description: string
  price: string
  image: string
  category: string
  tags?: string[]
}

const categories = ['Tous', 'Plats', 'Accompagnements', 'Boissons', 'Desserts']
const activeCategory = ref('Tous')

const dishes: Dish[] = [
  {
    name: 'Bo Bun',
    description: 'Salade de vermicelles de riz, boeuf saute, nems croustillants, crudites fraiches et cacahuetes. Notre best-seller.',
    price: '9,50\u00a0\u20ac',
    image: '/images/noodle-soup.jpg',
    category: 'Plats',
    tags: ['Best-seller'],
  },
  {
    name: 'Lok Lak',
    description: 'Boeuf saute a la sauce poivre de Kampot, oignons, tomates, servi avec riz parfume et oeuf au plat.',
    price: '10,50\u00a0\u20ac',
    image: '/images/asian-dish.jpg',
    category: 'Plats',
    tags: ['Epice'],
  },
  {
    name: 'Amok de Poisson',
    description: 'Filet de poisson marine au curry, lait de coco et feuilles de combava, cuit vapeur dans une feuille de bananier.',
    price: '11,00\u00a0\u20ac',
    image: '/images/curry.jpg',
    category: 'Plats',
    tags: ['Signature'],
  },
  {
    name: 'Banh Mi',
    description: 'Sandwich cambodgien : baguette croustillante garnie de porc effiloche, pickles de carottes, coriandre et piment.',
    price: '7,00\u00a0\u20ac',
    image: '/images/banh-mi.jpg',
    category: 'Plats',
  },
  {
    name: 'Riz Saute aux Crevettes',
    description: 'Riz saute au wok avec crevettes, legumes croquants, sauce soja et oeuf brouille.',
    price: '9,00\u00a0\u20ac',
    image: '/images/food-bowl.jpg',
    category: 'Plats',
  },
  {
    name: 'Poulet au Curry Khmer',
    description: 'Tendres morceaux de poulet mitonnes dans un curry doux a la citronnelle, patate douce et lait de coco.',
    price: '10,00\u00a0\u20ac',
    image: '/images/curry.jpg',
    category: 'Plats',
  },
  {
    name: 'Bo Bun Vegetarien',
    description: 'Notre bo bun en version vegetarienne : tofu croustillant, legumes sautes, herbes fraiches et sauce cacahuete.',
    price: '9,00\u00a0\u20ac',
    image: '/images/noodles.jpg',
    category: 'Plats',
    tags: ['Vege'],
  },
  {
    name: 'Nem Croustillants (x4)',
    description: 'Rouleaux frits garnis de porc, vermicelles et champignons noirs. Servis avec sauce nuoc-mam maison.',
    price: '5,00\u00a0\u20ac',
    image: '/images/spring-rolls.jpg',
    category: 'Accompagnements',
  },
  {
    name: 'Spring Rolls Frais (x2)',
    description: 'Rouleaux de printemps frais aux crevettes, salade, menthe et vermicelles. Sauce cacahuete.',
    price: '4,50\u00a0\u20ac',
    image: '/images/spring-rolls.jpg',
    category: 'Accompagnements',
  },
  {
    name: 'Bubble Tea Maison',
    description: 'The au lait glace, perles de tapioca maison, au choix : taro, mangue ou matcha.',
    price: '4,50\u00a0\u20ac',
    image: '/images/bubble-tea.jpg',
    category: 'Boissons',
  },
  {
    name: 'Flan Coco',
    description: 'Flan onctueux au lait de coco et pandan, nappage caramel. Recette traditionnelle.',
    price: '3,50\u00a0\u20ac',
    image: '/images/dessert-mango.jpg',
    category: 'Desserts',
  },
  {
    name: 'Riz Gluant Mangue',
    description: 'Riz gluant cuit au lait de coco, servi avec mangue fraiche et graines de sesame dorees.',
    price: '4,00\u00a0\u20ac',
    image: '/images/dessert-mango.jpg',
    category: 'Desserts',
    tags: ['Populaire'],
  },
]

const filteredDishes = computed(() => {
  if (activeCategory.value === 'Tous') return dishes
  return dishes.filter((d) => d.category === activeCategory.value)
})
</script>

<style scoped>
.menu-item-enter-active,
.menu-item-leave-active {
  transition: all 0.4s ease;
}
.menu-item-enter-from {
  opacity: 0;
  transform: scale(0.95);
}
.menu-item-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
