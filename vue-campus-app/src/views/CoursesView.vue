<template>
  <section>
    <div class="page-heading">
      <div>
        <p class="eyebrow">COURSE CENTER</p>
        <h1>课程资料</h1>
        <p class="muted">课程信息通过 Axios 请求获取。</p>
      </div>
      <span class="heading-icon">📚</span>
    </div>

    <div v-if="loading" class="state-card">正在加载课程资料……</div>
    <div v-else-if="errorMessage" class="state-card error-state">
      {{ errorMessage }}
      <button class="small-button" @click="loadCourses">重新加载</button>
    </div>
    <div v-else class="course-grid">
      <article v-for="course in courses" :key="course.id" class="course-card">
        <div class="course-card-top">
          <span class="course-tag">{{ course.tag }}</span>
          <span class="course-number">NO. {{ course.id }}</span>
        </div>
        <h3>{{ course.name }}</h3>
        <p>👨‍🏫 {{ course.teacher }}</p>
        <p>🕒 {{ course.time }}</p>
        <p>📍 {{ course.place }}</p>
      </article>
    </div>
    <p class="bottom-note">共 {{ courses.length }} 门课程</p>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getCourses } from '../api/course'

const courses = ref([])
const loading = ref(false)
const errorMessage = ref('')

async function loadCourses() {
  loading.value = true
  errorMessage.value = ''
  try {
    const response = await getCourses()
    courses.value = response.data
  } catch (error) {
    errorMessage.value = '课程资料加载失败，请检查网络后重试。'
  } finally {
    loading.value = false
  }
}

onMounted(loadCourses)
</script>
