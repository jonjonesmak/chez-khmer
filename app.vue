<template>
  <div>
    <NavBar />
    <HeroSection />
    <HistoireSection />
    <MenuSection />
    <EngagementsSection />
    <LocationSection />
    <ContactSection />
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.1 }
  )

  document.querySelectorAll('.fade-in').forEach((el) => {
    observer.observe(el)
  })
})
</script>
