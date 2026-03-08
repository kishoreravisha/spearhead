<template>
  <div class="services nav-offset">

    <!-- HERO -->
    <section class="services-hero">
      <div class="container hero-inner">

        <SectionTitle
          eyebrow="Our Services"
          title="Comprehensive Industrial Automation Solutions"
          subtitle="From concept to commissioning, we deliver reliable, scalable, and future-ready automation systems."
          center
        />

      </div>
    </section>


    <!-- SERVICES GRID -->
    <section class="section container">

      <div class="services-grid">

        <div class="service-box reveal" @click="goContact">
          <img src="/images/services/assembly.jpg" class="service-image"/>
          <span class="service-index">01</span>
          <h3>Assembly Line Integration</h3>
          <p>
            Design and deployment of automated assembly lines improving
            throughput, efficiency and production stability.
          </p>
        </div>

        <div class="service-box reveal" @click="goContact">
          <img src="/images/services/retrofit.jpg" class="service-image"/>
          <span class="service-index">02</span>
          <h3>Machine Retrofit & Modernization</h3>
          <p>
            Upgrade legacy machines with modern PLCs, sensors,
            safety systems and compliant architectures.
          </p>
        </div>

        <div class="service-box reveal" @click="goContact">
          <img src="/images/services/robotics.jpg" class="service-image"/>
          <span class="service-index">03</span>
          <h3>Robotics & Material Handling</h3>
          <p>
            Robotic pick-and-place, welding, inspection
            and automated material handling.
          </p>
        </div>

        <div class="service-box reveal" @click="goContact">
          <img src="/images/services/plc.jpg" class="service-image"/>
          <span class="service-index">04</span>
          <h3>PLC, HMI & SCADA Systems</h3>
          <p>
            Advanced PLC programming, HMI development
            and scalable plant-wide SCADA architectures.
          </p>
        </div>

        <div class="service-box reveal" @click="goContact">
          <img src="/images/services/installation.jpg" class="service-image"/>
          <span class="service-index">05</span>
          <h3>Plant Installation & Relocation</h3>
          <p>
            Complete installation, relocation
            and commissioning of production lines.
          </p>
        </div>

        <div class="service-box reveal" @click="goContact">
          <img src="/images/services/digital.jpg" class="service-image"/>
          <span class="service-index">06</span>
          <h3>Industrial Digital Solutions</h3>
          <p>
            Smart factory dashboards, IIoT monitoring
            and Industry 4.0 digital transformation.
          </p>
        </div>

      </div>

    </section>



    <!-- PROCESS / APPROACH -->
    <section class="section container">

      <SectionTitle
        eyebrow="Our Approach"
        title="How We Deliver Automation Projects"
        subtitle="A structured engineering workflow ensuring reliability and performance."
        center
      />

      <div class="approach-layout">

        <!-- IMAGE -->
        <div class="approach-image">
          <img src="/images/services/process.jpg" />
        </div>

        <!-- PROCESS CARDS -->
        <div class="grid grid-4 process-grid">

          <div class="card scale-in">
            <h4>Requirement Analysis</h4>
            <p>Understanding production needs and system constraints.</p>
          </div>

          <div class="card scale-in">
            <h4>Engineering Design</h4>
            <p>Mechanical, electrical and control system design.</p>
          </div>

          <div class="card scale-in">
            <h4>Implementation</h4>
            <p>System integration, programming and testing.</p>
          </div>

          <div class="card scale-in">
            <h4>Commissioning</h4>
            <p>Deployment, optimization and lifecycle support.</p>
          </div>

        </div>

      </div>

    </section>



    <!-- CTA -->
    <section class="section container">

      <div class="surface card reveal cta-card">

        <SectionTitle
          title="Discuss Your Automation Requirements"
          subtitle="Our engineering team is ready to support your next project."
          center
        />

        <div class="services-cta">
          <RouterLink
            to="/contact"
            class="btn btn-primary btn-animate"
          >
            Request a Consultation
          </RouterLink>
        </div>

      </div>

    </section>

  </div>
</template>



<script setup>
import { onMounted, onBeforeUnmount } from "vue"
import { RouterLink, useRouter } from "vue-router"
import SectionTitle from "@/components/ui/SectionTitle.vue"
import { initScrollReveal, destroyScrollReveal } from "@/utils/scroll"

const router = useRouter()

function goContact(){
  router.push("/contact")
}

onMounted(()=>{
  initScrollReveal()
})

onBeforeUnmount(()=>{
  destroyScrollReveal()
})
</script>



<style scoped>

/* HERO */

.services-hero{
padding:150px 20px 120px;
display:flex;
align-items:center;
justify-content:center;
text-align:center;

background:linear-gradient(
180deg,
rgba(79,195,247,0.12),
rgba(79,195,247,0.02)
);
}



/* SECTION */

.section{
padding:100px 20px;
}



/* SERVICES GRID */

.services-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
gap:40px;
max-width:1200px;
margin:0 auto;
}



/* SERVICE CARD */

.service-box{
cursor:pointer;
background:white;
border-radius:18px;
overflow:hidden;
box-shadow:0 10px 30px rgba(0,0,0,0.08);
transition:transform .4s ease, box-shadow .4s ease;
text-align:left;
}

.service-box:hover{
transform:translateY(-10px);
box-shadow:0 20px 40px rgba(0,0,0,0.15);
}



/* IMAGE */

.service-image{
width:100%;
height:200px;
object-fit:cover;
transition:transform .6s ease;
}

.service-box:hover .service-image{
transform:scale(1.06);
}



/* TEXT */

.service-box h3{
margin:0 28px 12px;
font-size:1.15rem;
font-weight:600;
color:#0b2545;
}

.service-box p{
margin:0 28px 30px;
font-size:.95rem;
line-height:1.6;
color:#475569;
}



/* INDEX */

.service-index{
display:block;
font-size:.75rem;
letter-spacing:.2em;
font-weight:600;
color:#0ea5e9;
margin:24px 28px 10px;
}



/* APPROACH LAYOUT */

.approach-layout{
display:flex;
flex-direction:column;
align-items:center;
gap:40px;
margin-top:40px;
}

/* IMAGE CENTER FIX */

.approach-image{
display:flex;
justify-content:center;
width:100%;
}

.approach-image img{
width:100%;
max-width:500px;
border-radius:18px;
box-shadow:0 20px 40px rgba(0,0,0,0.15);
}


/* PROCESS GRID */

.process-grid{
display:grid;
grid-template-columns:repeat(2,1fr);
gap:24px;
}



/* CARD */

.card{
padding:24px;
border-radius:16px;
background:white;
box-shadow:0 10px 25px rgba(0,0,0,0.06);
}



/* CTA */

.cta-card{
padding:70px;
border-radius:22px;
background:white;
box-shadow:0 20px 40px rgba(0,0,0,0.08);
text-align:center;
}

.services-cta{
margin-top:30px;
}



/* MOBILE */

@media(max-width:900px){

.approach-layout{
grid-template-columns:1fr;
}

.process-grid{
grid-template-columns:1fr;
}

}

</style>
