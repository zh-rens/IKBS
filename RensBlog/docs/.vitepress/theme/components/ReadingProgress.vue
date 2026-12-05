<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const { frontmatter, page } = useData()

const enabled = computed(() => frontmatter.value.aside !== false)
const progress = ref(0)
let ticking = false

function update() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0
    ? Math.min(100, Math.max(0, (window.scrollY / max) * 100))
    : 0
  ticking = false
}

function onScroll() {
  if (ticking) return
  ticking = true
  window.requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

watch(
  () => page.value.relativePath,
  () => {
    progress.value = 0
    window.requestAnimationFrame(update)
  }
)
</script>

<template>
  <div v-if="enabled" class="kb-reading-progress" aria-hidden="true">
    <span :style="{ width: `${progress}%` }" />
  </div>
</template>

<style scoped>
.kb-reading-progress {
  position: fixed;
  top: calc(var(--vp-nav-height) - 1px);
  left: 0;
  right: 0;
  z-index: 35;
  height: 2px;
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}

.kb-reading-progress span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, #0f4c81, #00a6c8);
  transition: width 0.08s linear;
}

:global(.dark) .kb-reading-progress span {
  background: linear-gradient(90deg, #38bdf8, #22d3ee);
}

@media (max-width: 767px) {
  .kb-reading-progress {
    top: 0;
    z-index: 60;
  }
}
</style>
