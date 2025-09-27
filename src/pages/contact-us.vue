<template>
  <div>
    <VCard title="">
      <VCardText>
        <div class="logo">
    <img :src="logo" alt="logo" />
  </div>

  <div class="text">
    <h3>Contact Me</h3>
    <p>You can search me directly my phone call or WhatsApp and LinkedIn</p>
  </div>

  <div class="contact">
    <p :href="`${phone}`">
            Call Me: {{ phone }}
    </p>
  </div>

  <div class="in">
    <a :href="`${whatsaap}`">
      <img :src="images" alt="images">
    </a>
    <a :href="`${LinkedIn}`">
      <img :src="image" alt="image">
    </a>
    
  </div>
      </VCardText>
    </VCard>
  </div>
</template>

<script setup>
import image from '@/assets/images/image.jpg'
import images from '@/assets/images/images.png'
import logo from '@/assets/images/logo.svg'
// import phone from '@/assets/images/phone.jpg'
const phone = '03364664241'
const whatsaap = 'https://wa.me/923001234567'
const LinkedIn = 'https://www.linkedin.com/in/mazar-khosa-82872b375/'
</script>

<style lang="scss">
.logo {
  text-align: center;
  margin: 10px 0;
}

.text {
  text-align: center;
  margin-top: 20px;
}

.contact p {
  display: block;
  margin: 5px 0;
  text-decoration: none;
  color: darkgreen;
  margin-top: 10px;
  text-align: center;

}
.in {
  text-align: center;
  margin: 10px 0;
}
.in a {
  display: block;
  margin: 5px 0;
  text-decoration: none;
  color: darkgreen;
  margin-top: 10px;

}
.in img {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover; 
}
</style>
