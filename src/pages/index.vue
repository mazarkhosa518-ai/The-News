<template>
  <div>
    <div class="search">
      <h2 class="title">Headlines News</h2>
      <input v-model="query" type="text" placeholder="Search">
    </div>
    <div v-if="loading && !headlines.length" class="text-center">Loading...</div>
    <v-container fluid>
      <v-row>
        <v-col v-for="(a, idx) in filterHeadlines" :key="idx" cols="12" sm="6" md="4">
          <v-card class="mx-auto" max-width="400" outlined>
            <v-img v-if="a.urlToImage" :src="a.urlToImage" height="200" cover></v-img>

            <v-card-title class="headline-title" :title="a.title">{{ a.title }}</v-card-title>
            <v-card-subtitle>
              {{ a.source?.name }} • {{ a.publishedAt }}
            </v-card-subtitle>
            <v-card-text>
              {{ a.description }}
            </v-card-text>

            <v-card-actions>
              <v-btn :href="a.url" target="_blank" variant="outlined" size="small">
                Read more
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <div v-if="!headlines.length && !loading" class="text-center">
      No articles yet.
    </div>
  </div>
</template>
<script setup>
import { getAllHeadlines } from "@/Services/newsapi";
import { computed, onMounted, ref } from "vue";

const headlines = ref([])
const loading = ref(false)
const query = ref("")

const filterHeadlines = computed(() => {
  if (!query.value) return headlines.value;
  return headlines.value.filter((item) =>
    item.title?.toLowerCase().includes(query.value.toLowerCase())
  );
});

async function fetchHeadlines() {
  loading.value = true
  const data = await getAllHeadlines()
  console.log("DATA ", data)
  headlines.value.push(...data)
  loading.value = false

}


onMounted(() => {
  fetchHeadlines()
})
</script>
<style scoped>
.search {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0;
  gap: 20px;
}

.search input {
  flex: 1;
  max-width: 300px;
  padding: 10px 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  font-size: 20px;
  transition: border-color 0.3s;
}

.search input:focus {
  border-color: #1976d2;
}

#h {
  pointer-events: none;
}

.title {
  cursor: pointer;
}

.headline-title {
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>