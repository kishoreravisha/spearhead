<template>
  <div class="home">

    <!-- ================= HERO ================= -->
    <HeroSection />


    <!-- ================= TRUST / INTRO ================= -->
    <section class="section section-bg">
      <div class="container section-panel grid-split">

        <div class="media image-zoom">
          <img :src="factoryImg" alt="Factory floor automation" />
        </div>

        <div>
          <SectionTitle
            eyebrow="Engineering Automation"
            title="Industrial Solutions Built For Modern Manufacturing"
          />

          <p>
            Spearhead Engineering Solution delivers advanced industrial
            automation systems including assembly lines, PLC integration,
            robotics, and smart manufacturing optimization.
          </p>

          <RouterLink to="/about" class="btn btn-outline btn-animate">
            Learn More
          </RouterLink>
        </div>

      </div>
    </section>


    <!-- ================= SERVICES ================= -->
    <section class="section">
      <div class="container">

        <SectionTitle
          eyebrow="Our Capabilities"
          title="Smart Automation Services"
          subtitle="End-to-end industrial automation solutions engineered for reliability, safety, and scale."
        />

        <div class="section-divider"></div>

        <div class="grid grid-3 stagger reveal">

          <ServiceCard
            index="01"
            title="Assembly Line Integration"
            description="Design and deployment of automated assembly lines with seamless system integration."
            :image="assemblyServiceImg"
          />

          <ServiceCard
            index="02"
            title="Machine Retrofit"
            description="Upgrade legacy machines with modern PLCs and sensors."
            :image="retrofitServiceImg"
          />

          <ServiceCard
            index="03"
            title="Robotics Automation"
            description="Industrial robotics solutions for manufacturing systems."
            :image="robotServiceImg"
          />

          <ServiceCard
            index="04"
            title="PLC / HMI Systems"
            description="Reliable control systems and factory automation."
            :image="plcServiceImg"
          />

          <ServiceCard
            index="05"
            title="Plant Installation"
            description="Production line installation and commissioning."
            :image="plantServiceImg"
          />

          <ServiceCard
            index="06"
            title="Digital Manufacturing"
            description="Smart factory monitoring and optimization."
            :image="digitalServiceImg"
          />

        </div>

      </div>
    </section>



    <!-- ================= AUTOMATION IMAGE SECTION ================= -->
    <section class="section section-bg">

      <div class="container section-panel grid-split">

        <div>
          <SectionTitle
            eyebrow="Automation Technology"
            title="Advanced Robotics and Smart Manufacturing"
          />

          <p>
            Our automation systems integrate robotics, PLC controls,
            sensors, and industrial IoT to enable efficient and reliable
            manufacturing operations.
          </p>

          <RouterLink to="/services" class="btn btn-primary btn-animate">
            Explore Solutions
          </RouterLink>

        </div>

        <div class="media image-zoom">
          <img :src="robotImg" alt="Industrial robotics automation" />
        </div>

      </div>

    </section>



    <!-- ================= WHY CHOOSE US ================= -->
    <section class="section">

      <div class="container">

        <SectionTitle
          eyebrow="Why Spearhead"
          title="Engineering Excellence You Can Trust"
          subtitle="Global engineering standards combined with practical automation experience."
          center
        />

        <div class="section-divider" style="margin-inline:auto"></div>

        <div class="grid grid-4 stagger reveal">

          <div class="card">
            <h3>Global Standards</h3>
            <p>Solutions aligned with international engineering standards.</p>
          </div>

          <div class="card">
            <h3>Industry Experience</h3>
            <p>Hands-on expertise in manufacturing automation.</p>
          </div>

          <div class="card">
            <h3>Cost Efficiency</h3>
            <p>Automation systems designed for long-term ROI.</p>
          </div>

          <div class="card">
            <h3>Future Ready</h3>
            <p>Industry 4.0 compatible automation infrastructure.</p>
          </div>

        </div>

      </div>

    </section>



    <!-- ================= INDUSTRIAL IMAGE ================= -->
    <section class="section section-bg">

      <div class="container section-panel media image-zoom">
        <img :src="assemblyImg" alt="Automated assembly line manufacturing" />
      </div>

    </section>



    <!-- ================= CTA ================= -->
    <section class="section section-tight">

      <div class="container section-panel reveal">

        <SectionTitle
          title="Let’s Build Intelligent Automation Together"
          subtitle="Talk to our engineering team about your next automation project."
          center
        />

        <div class="cta-center">

          <RouterLink
            to="/contact"
            class="btn btn-primary btn-animate"
          >
            Contact Us
          </RouterLink>

        </div>

      </div>

    </section>

  </div>
</template>



<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'

import HeroSection from '@/components/hero/HeroSection.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import ServiceCard from '@/components/services/ServiceCard.vue'

import { initScrollReveal, destroyScrollReveal } from '@/utils/scroll'

/* MAIN PAGE IMAGES */
import factoryImg from '@/assets/images/factory-floor.png'
import robotImg from '@/assets/images/robotics-arm.png'
import assemblyImg from '@/assets/images/assembly-line.png'

/* SERVICE CARD IMAGES */
import assemblyServiceImg from '@/assets/images/services/assembly-line.jpg'
import retrofitServiceImg from '@/assets/images/services/machine-retrofit.jpg'
import robotServiceImg from '@/assets/images/services/robotics-automation.jpg'
import plcServiceImg from '@/assets/images/services/plc-system.jpg'
import plantServiceImg from '@/assets/images/services/plant-installation.jpg'
import digitalServiceImg from '@/assets/images/services/digital-manufacturing.jpg'

onMounted(() => {
  initScrollReveal()
})

onBeforeUnmount(() => {
  destroyScrollReveal()
})
</script>



<style scoped>

.home {
  position: relative;
}

.cta-center {
  margin-top: var(--space-lg);
  text-align: center;
}

</style>
