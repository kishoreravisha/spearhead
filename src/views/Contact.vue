<template>
  <div class="contact-page">

    <!-- HERO -->
    <section class="contact-hero">
      <div class="container">

        <SectionTitle
          eyebrow="Contact"
          title="Let's Discuss Your Automation Project"
          subtitle="Send us your requirements and our engineering team will respond shortly."
          center
        />

      </div>
    </section>


    <!-- CONTACT AREA -->
    <section class="contact-section">

      <div class="container contact-grid">

        <!-- CONTACT INFO -->
        <div class="contact-info">

          <h3>Get In Touch</h3>

          <p>
            Our engineers are ready to help you design, automate,
            and scale your industrial systems.
          </p>

          <div class="info-item">
            <strong>Email</strong>
            <span>sales1spearhead@gmail.com</span>
          </div>

          <div class="info-item">
            <strong>Phone</strong>
            <span>+91 63851 79123</span>
          </div>

          <div class="info-item">
            <strong>Location</strong>
            <span>Chennai, India</span>
          </div>

        </div>


        <!-- CONTACT FORM -->
        <div class="contact-card">

          <div v-if="successMessage" class="form-success">
            {{ successMessage }}
          </div>

          <div v-if="errorMessage" class="form-error">
            {{ errorMessage }}
          </div>

          <form class="contact-form" @submit.prevent="submitForm">

            <div class="form-group">
              <input
                v-model="form.name"
                type="text"
                placeholder="Your Name"
                required
              />
            </div>

            <div class="form-group">
              <input
                v-model="form.email"
                type="email"
                placeholder="Email Address"
                required
              />
            </div>

            <div class="form-group">
              <input
                v-model="form.company"
                type="text"
                placeholder="Company Name"
              />
            </div>

            <div class="form-group">
              <textarea
                v-model="form.message"
                placeholder="Describe your project requirements..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              class="btn-submit"
              :disabled="sending"
            >
              {{ sending ? "Sending..." : "Send Message" }}
            </button>

          </form>

        </div>

      </div>

    </section>

  </div>
</template>



<script setup>
import { reactive, ref, onMounted } from "vue"
import emailjs from "@emailjs/browser"
import SectionTitle from "@/components/ui/SectionTitle.vue"

const sending = ref(false)
const successMessage = ref("")
const errorMessage = ref("")

const form = reactive({
  name: "",
  email: "",
  company: "",
  message: ""
})

function submitForm(){

  if(!form.name || !form.email || !form.message){
    errorMessage.value = "Please fill all required fields."
    return
  }

  sending.value = true
  errorMessage.value = ""
  successMessage.value = ""

  const params = {
    from_name: form.name,
    from_email: form.email,
    company: form.company,
    message: form.message
  }

  emailjs.send(
    "service_059z0dt",
    "template_jz45tzi",
    params,
    "67F4G2GIX9wwxpSNB"
  )
  .then(()=>{
    successMessage.value = "Your message has been sent successfully."

    form.name = ""
    form.email = ""
    form.company = ""
    form.message = ""

    sending.value = false
  })
  .catch((error)=>{
    console.error(error)
    errorMessage.value = "Failed to send message. Please try again."
    sending.value = false
  })
}

onMounted(()=>{
  emailjs.init("67F4G2GIX9wwxpSNB")
})
</script>



<style scoped>

/* PAGE */

.contact-page{
background:#f8fafc;
min-height:100vh;
padding-top:100px;
}


/* HERO */

.contact-hero{
padding:60px 20px 20px;
background:linear-gradient(
180deg,
rgba(14,165,233,0.1),
transparent
);
}


/* SECTION */

.contact-section{
padding:60px 20px 100px;
}


/* CONTAINER */

.container{
max-width:1200px;
margin:auto;
padding:0 20px;
}


/* GRID */

.contact-grid{
display:grid;
grid-template-columns:1fr 1.2fr;
gap:60px;
align-items:start;
}


/* CONTACT INFO */

.contact-info h3{
font-size:1.6rem;
margin-bottom:16px;
}

.contact-info p{
color:#64748b;
margin-bottom:30px;
}

.info-item{
margin-bottom:20px;
display:flex;
flex-direction:column;
}

.info-item strong{
font-size:.9rem;
color:#0ea5e9;
}

.info-item span{
color:#334155;
}


/* FORM CARD */

.contact-card{
background:white;
padding:40px;
border-radius:16px;
box-shadow:0 10px 35px rgba(0,0,0,0.08);
}


/* FORM */

.contact-form{
display:flex;
flex-direction:column;
gap:18px;
}

.form-group input,
.form-group textarea{
width:100%;
padding:14px 16px;
border-radius:8px;
border:1px solid #d1d5db;
font-size:.95rem;
transition:.2s;
}

.form-group input:focus,
.form-group textarea:focus{
outline:none;
border-color:#0ea5e9;
box-shadow:0 0 0 2px rgba(14,165,233,0.1);
}

textarea{
min-height:140px;
resize:vertical;
}


/* BUTTON */

.btn-submit{
margin-top:10px;
padding:14px;
border:none;
border-radius:8px;
background:#0ea5e9;
color:white;
font-weight:600;
cursor:pointer;
transition:.2s;
}

.btn-submit:hover{
background:#0284c7;
}

.btn-submit:disabled{
opacity:.6;
cursor:not-allowed;
}


/* SUCCESS */

.form-success{
background:#dcfce7;
color:#166534;
padding:12px;
border-radius:6px;
margin-bottom:16px;
text-align:center;
}


/* ERROR */

.form-error{
background:#fee2e2;
color:#991b1b;
padding:12px;
border-radius:6px;
margin-bottom:16px;
text-align:center;
}


/* RESPONSIVE */

@media(max-width:900px){

.contact-grid{
grid-template-columns:1fr;
}

.contact-info{
order:2;
}

.contact-card{
order:1;
}

}

</style>
