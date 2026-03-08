<template>
  <div class="about nav-offset">

    <!-- INTRO -->
    <section class="intro-section">

      <div class="container intro-grid">

        <div class="intro-text reveal">

          <p class="eyebrow">ABOUT US</p>

          <h1 class="title">
            Engineering Intelligent Automation Solutions
          </h1>

          <p class="subtitle">
            We deliver reliable, scalable, and future-ready
            manufacturing automation systems.
          </p>

          <div class="text-card">

            <p>
              Spearhead Engineering Solution is an emerging industrial automation
              firm transforming manufacturing operations through robotics,
              intelligent control systems, and smart factory technologies.
            </p>

            <p>
              Our engineers bring hands-on experience working with global
              manufacturing leaders delivering automation solutions that combine
              innovation, reliability, and industrial performance.
            </p>

          </div>

        </div>

        <div class="intro-image reveal">
          <img src="/images/about-industrial.jpg" />
        </div>

      </div>

    </section>



    <!-- MISSION VISION -->
    <section class="section container">

      <div class="mission-grid">

        <div class="mission-card reveal">
          <img src="/images/mission.jpg" />

          <h3>Our Mission</h3>

          <p>
            Deliver intelligent automation systems that enhance productivity,
            safety, and operational efficiency for modern manufacturing industries.
          </p>

        </div>

        <div class="mission-card reveal">

          <img src="/images/vision.jpg" />

          <h3>Our Vision</h3>

          <p>
            To enable future-ready manufacturing through robotics,
            digital automation, and smart industrial technologies.
          </p>

        </div>

      </div>

    </section>



    <!-- VALUES -->
    <section class="section container">

      <h2 class="values-title reveal">
        What Drives Our Engineering Culture
      </h2>

      <div class="values-grid">

        <div class="value-card reveal">
          <img src="/images/excellence.jpg">
          <h4>Engineering Excellence</h4>
          <p>Precision engineering and reliable automation architecture.</p>
        </div>

        <div class="value-card reveal">
          <img src="/images/global.jpg">
          <h4>Global Standards</h4>
          <p>International safety, quality, and automation standards.</p>
        </div>

        <div class="value-card reveal">
          <img src="/images/customer.jpg">
          <h4>Customer Focus</h4>
          <p>Solutions tailored to real manufacturing workflows.</p>
        </div>

        <div class="value-card reveal">
          <img src="/images/innovation.jpg">
          <h4>Continuous Innovation</h4>
          <p>Industrial IoT, robotics, and smart factory integration.</p>
        </div>

      </div>

    </section>

  </div>
</template>



<script setup>
import { onMounted } from "vue"

onMounted(() => {

  const elements = document.querySelectorAll(".reveal")

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("active")

      }

    })

  }, { threshold: 0.15 })

  elements.forEach(el => observer.observe(el))

})
</script>



<style scoped>

/* INTRO */

.intro-section{
background:linear-gradient(180deg,#eaf6ff,#ffffff);
padding:100px 0;
}

.intro-grid{
display:grid;
grid-template-columns:1.1fr 1fr;
gap:60px;
align-items:center;
max-width:1200px;
margin:auto;
padding:0 20px;
}

.eyebrow{
font-size:12px;
letter-spacing:2px;
color:#0ea5e9;
font-weight:600;
margin-bottom:10px;
}

.title{
font-size:42px;
line-height:1.2;
color:#0b2545;
margin-bottom:14px;
}

.subtitle{
font-size:18px;
color:#475569;
margin-bottom:25px;
max-width:500px;
}

.text-card{
background:white;
padding:28px;
border-radius:14px;
box-shadow:0 15px 40px rgba(0,0,0,0.08);
border-left:4px solid #0ea5e9;
max-width:560px;
}

.text-card p{
color:#0f172a;
line-height:1.7;
}

.text-card p + p{
margin-top:12px;
}

.intro-image img{
width:100%;
height:360px;
object-fit:cover;
border-radius:18px;
box-shadow:0 30px 60px rgba(0,0,0,0.2);
transition:transform .6s ease;
}

.intro-image img:hover{
transform:scale(1.04);
}



/* SECTIONS */

.section{
padding:90px 0;
}



/* MISSION */

.mission-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
gap:40px;
}

.mission-card{
background:#f3f7fb;
padding:30px;
border-radius:14px;
text-align:left;
transition:all .4s ease;
}

.mission-card img{
width:100%;
height:160px;
object-fit:cover;
border-radius:10px;
margin-bottom:15px;
}

.mission-card h3{
margin-bottom:10px;
color:#0b2545;
}

.mission-card:hover{
transform:translateY(-8px);
box-shadow:0 20px 40px rgba(0,0,0,0.15);
}



/* VALUES */

.values-title{
text-align:center;
font-size:32px;
margin-bottom:50px;
color:#0b2545;
}

.values-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
gap:30px;
}

.value-card{
background:#ffffff;
padding:26px;
border-radius:14px;
box-shadow:0 12px 30px rgba(0,0,0,0.08);
transition:all .4s ease;
}

.value-card img{
width:100%;
height:140px;
object-fit:cover;
border-radius:10px;
margin-bottom:12px;
}

.value-card h4{
margin-bottom:8px;
color:#0b2545;
}

.value-card:hover{
transform:translateY(-8px);
box-shadow:0 20px 40px rgba(0,0,0,0.12);
}



/* APPLE STYLE SCROLL ANIMATION */

.reveal{
opacity:0;
transform:translateY(60px);
transition:
opacity 1s cubic-bezier(.16,1,.3,1),
transform 1s cubic-bezier(.16,1,.3,1);
}

.reveal.active{
opacity:1;
transform:translateY(0);
}



/* MOBILE */

@media(max-width:900px){

.intro-grid{
grid-template-columns:1fr;
gap:40px;
}

.title{
font-size:32px;
}

}

</style>
