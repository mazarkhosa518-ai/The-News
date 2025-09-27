<template>

  <VCard title="">
    <VCardText>
      <div class="logo">
        <img :src="logo" alt="logo/" />
      </div>
    </VCardText>
    <VCardText>
      <h3>About Us</h3>
    </VCardText>
    <div class="text">
      <p>
        News is information about recent events happening around the world.It helps people stay updated about politics,
        sports, technology, and society.It plays a vital role in democracy by keeping governments accountable.

        Fake news is a big challenge in today’s digital world.

        Reading or watching news daily helps improve knowledge and awareness.
      </p>
      <p>News connects people with the world by providing timely updates.

        It can be local, national, or international depending on the coverage.

        Good journalism ensures that news is factual, unbiased, and reliable.

        News shapes public opinion and influences decision-making in society.

        Social media has made news faster but sometimes less accurate.</p>

      <p>News can be shared through newspapers, television, radio, or online platforms.

        It plays an important role in spreading awareness and knowledge.Breaking news informs people instantly about
        important events.

        News can inspire, warn, educate, or entertain people.</p>
    </div>
  </VCard>
</template>
<script setup>
import logo from '@/assets/images/logo.svg';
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

h3 {
  text-align: center;
}

.text p {
  display: block;
  text-decoration: none;
  color: #484545;
  margin-top: 10px;
  text-align: center;

}

img {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
}
</style>