<template>
  <div
    class="section-title reveal"
    :class="{ 'section-title--center': center }"
  >
    <!-- EYEBROW -->
    <span v-if="eyebrow" class="section-eyebrow">
      {{ eyebrow }}
    </span>

    <!-- TITLE -->
    <h2 class="section-heading">
      {{ title }}
    </h2>

    <!-- SUBTITLE -->
    <p v-if="subtitle" class="section-subtitle">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: {
    type: String,
    default: ""
  },
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ""
  },
  center: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>

/* =====================================
SECTION TITLE
===================================== */

.section-title{
  max-width:760px;
  margin-bottom:60px;
}


/* CENTER ALIGN */

.section-title--center{
  text-align:center;
  margin-inline:auto;
}


/* EYEBROW */

.section-eyebrow{
  display:block;
  margin-bottom:10px;

  font-size:0.72rem;
  letter-spacing:0.18em;
  text-transform:uppercase;

  font-weight:500;

  color:var(--color-primary);
}


/* TITLE */

.section-heading{

  font-size:clamp(1.8rem,3vw,2.4rem);
  font-weight:500;

  line-height:1.25;

  margin-bottom:16px;

  color:var(--color-text);
}


/* SUBTITLE */

.section-subtitle{

  font-size:0.95rem;

  max-width:60ch;

  color:var(--color-text-muted);

  line-height:1.6;

  margin-inline:auto;
}


/* RESPONSIVE */

@media(max-width:768px){

.section-title{
  margin-bottom:40px;
}

.section-heading{
  font-size:1.6rem;
}

.section-subtitle{
  font-size:0.9rem;
}

}

</style>
