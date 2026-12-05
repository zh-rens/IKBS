<script setup lang="ts">
import { withBase } from 'vitepress'

function openSearch() {
  window.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })
  )
}

function onSearchKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    openSearch()
  }
}
</script>

<template>
  <section class="kb-hero">
    <div class="kb-hero__inner">
      <p class="kb-hero__eyebrow">
        <span class="kb-hero__dot" aria-hidden="true" />
        RENSBLOG KNOWLEDGE BASE
      </p>
      <h1 class="kb-hero__title">
        IKBS About <span class="kb-hero__accent">My Life</span>
      </h1>
      <p class="kb-hero__tagline">
        情人若 寂寥地 出生在1874，刚刚早 一百年 一个世纪，是否终身 都这样 顽强地等···
      </p>

      <div class="kb-hero__search" role="search" @click="openSearch">
        <svg class="kb-search-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8" />
          <path d="m20 20-3.6-3.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <input
          class="kb-search-input"
          type="text"
          readonly
          placeholder="搜索标题、摘要、关键词"
          aria-label="搜索标题、摘要、关键词"
          @focus="openSearch"
          @keydown="onSearchKeydown"
        />
        <button class="kb-search-btn" type="button" @click.stop="openSearch">搜索</button>
      </div>

      <div class="kb-hero__actions">
        <a class="kb-btn kb-btn--primary" :href="withBase('/Articles')">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          All Articles
        </a>
        <a class="kb-btn" :href="withBase('/MyLife')">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 4h9l3 3v13H6V4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
            <path d="M9 10h6M9 14h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          My Life
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kb-hero {
  width: 100%;
  padding: 40px 24px 56px;
  background: var(--kb-hero-bg);
  border-bottom: 1px solid var(--kb-border);
}

.kb-hero__inner {
  max-width: 1008px;
  margin: 0 auto;
}

.kb-hero__eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 16px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.13em;
  color: var(--kb-primary);
  text-transform: uppercase;
}

.kb-hero__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--kb-primary);
  box-shadow: 0 0 0 5px var(--kb-accent-ring);
}

.kb-hero__title {
  max-width: 780px;
  margin: 0 0 18px;
  font-size: clamp(36px, 5.2vw, 60px);
  line-height: 1.06;
  font-weight: 850;
  letter-spacing: -0.045em;
  color: var(--kb-title);
}

.kb-hero__accent {
  color: var(--kb-accent);
}

.kb-hero__tagline {
  max-width: 720px;
  margin: 0 0 26px;
  font-size: clamp(16px, 1.8vw, 19px);
  line-height: 1.82;
  color: var(--kb-text-2);
}

.kb-hero__search {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  max-width: 640px;
  height: 52px;
  margin-top: 0;
  padding: 0 6px 0 16px;
  background: var(--kb-surface);
  border: 1px solid var(--kb-border-strong);
  border-radius: var(--kb-radius);
  cursor: text;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.kb-hero__search:hover,
.kb-hero__search:focus-within {
  border-color: var(--kb-accent);
  box-shadow: 0 0 0 3px var(--kb-accent-ring);
}

.kb-search-icon {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  color: var(--kb-text-3);
}

.kb-search-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  color: var(--kb-text);
  cursor: text;
}

.kb-search-input::placeholder {
  color: var(--kb-text-3);
}

.kb-search-btn {
  flex-shrink: 0;
  height: 38px;
  padding: 0 20px;
  border: none;
  border-radius: calc(var(--kb-radius) - 2px);
  background: var(--kb-primary);
  color: var(--kb-on-primary);
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.kb-search-btn:hover {
  background: var(--kb-primary-hover);
}

.kb-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.kb-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 18px;
  border: 1px solid var(--kb-border-strong);
  border-radius: var(--kb-radius);
  background: var(--kb-surface);
  font-size: 14px;
  font-weight: 600;
  color: var(--kb-primary);
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.kb-btn svg {
  width: 16px;
  height: 16px;
}

.kb-btn:hover {
  border-color: var(--kb-accent);
  color: var(--kb-accent);
}

.kb-btn--primary {
  background: var(--kb-primary);
  border-color: var(--kb-primary);
  color: var(--kb-on-primary);
}

.kb-btn--primary:hover {
  background: var(--kb-primary-hover);
  border-color: var(--kb-primary-hover);
  color: var(--kb-on-primary);
}

@media (min-width: 960px) {
  .kb-hero {
    padding-top: 56px;
    padding-bottom: 64px;
  }
}

@media (max-width: 640px) {
  .kb-hero__title {
    font-size: 34px;
  }

  .kb-hero__tagline {
    font-size: 16px;
  }

  .kb-hero__search {
    height: 46px;
  }

  .kb-search-btn {
    height: 34px;
    padding: 0 14px;
  }

  .kb-btn {
    height: 40px;
  }
}
</style>
