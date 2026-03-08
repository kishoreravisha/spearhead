<template>
  <component
    :is="as"
    :to="to"
    :href="href"
    class="ui-button"
    :class="[
      `ui-button--${variant}`,
      `ui-button--${size}`,
      { 'ui-button--block': block }
    ]"
    :type="type"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  /* element type: button | RouterLink | a */
  as: {
    type: [String, Object],
    default: 'button'
  },

  /* RouterLink target */
  to: {
    type: String,
    default: ''
  },

  /* anchor href */
  href: {
    type: String,
    default: ''
  },

  /* button type */
  type: {
    type: String,
    default: 'button'
  },

  /* visual variant */
  variant: {
    type: String,
    default: 'primary', // primary | outline | ghost
    validator: v => ['primary', 'outline', 'ghost'].includes(v)
  },

  /* size */
  size: {
    type: String,
    default: 'md', // sm | md | lg
    validator: s => ['sm', 'md', 'lg'].includes(s)
  },

  /* full width */
  block: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
/* =========================================================
   UI BUTTON – INDUSTRIAL / ENTERPRISE
   ========================================================= */

.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  font-weight: 500;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;

  transition:
    background var(--motion-fast) ease,
    color var(--motion-fast) ease,
    border var(--motion-fast) ease,
    transform var(--motion-fast) var(--ease-out-industrial);
}

/* -------- SIZES -------- */
.ui-button--sm {
  padding: 8px 16px;
  font-size: 0.8rem;
}

.ui-button--md {
  padding: 14px 32px;
  font-size: 0.9rem;
}

.ui-button--lg {
  padding: 18px 40px;
  font-size: 1rem;
}

/* -------- VARIANTS -------- */
.ui-button--primary {
  background: var(--color-primary);
  color: #020617;
  border: 1px solid transparent;
}

.ui-button--primary:hover {
  background: #38bdf8;
  transform: translateY(-2px);
}

.ui-button--outline {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.ui-button--outline:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ui-button--ghost {
  background: transparent;
  color: var(--color-text-muted);
}

.ui-button--ghost:hover {
  color: var(--color-primary);
}

/* -------- BLOCK -------- */
.ui-button--block {
  width: 100%;
}

/* -------- ACCESSIBILITY -------- */
.ui-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}
</style>

