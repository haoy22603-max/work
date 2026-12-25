<template>
  <section>
    <div class="page-heading">
      <div>
        <p class="eyebrow">PERSONAL CENTER</p>
        <h1>个人中心</h1>
        <p class="muted">填写基本资料，点击保存查看效果。</p>
      </div>
      <span class="heading-icon">♙</span>
    </div>

    <form class="profile-card" @submit.prevent="saveProfile">
      <div class="avatar">🎓</div>
      <div class="form-row">
        <label for="studentName">姓名</label>
        <input id="studentName" v-model.trim="profile.name" placeholder="请输入姓名" />
      </div>
      <div class="form-row">
        <label for="studentMajor">专业</label>
        <input id="studentMajor" v-model.trim="profile.major" placeholder="例如：计算机网络技术" />
      </div>
      <div class="form-row">
        <label for="studentClass">班级</label>
        <input id="studentClass" v-model.trim="profile.className" placeholder="请输入班级" />
      </div>
      <button class="primary-button" type="submit">保存资料</button>
      <p v-if="saved" class="success-message">资料已保存！</p>
    </form>
  </section>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const saved = ref(false)
const profile = reactive({
  name: localStorage.getItem('campus-profile-name') || '',
  major: localStorage.getItem('campus-profile-major') || '',
  className: localStorage.getItem('campus-profile-class') || ''
})

// 修改任意字段后，隐藏上一次的保存成功提示
watch(profile, () => { saved.value = false })

function saveProfile() {
  localStorage.setItem('campus-profile-name', profile.name)
  localStorage.setItem('campus-profile-major', profile.major)
  localStorage.setItem('campus-profile-class', profile.className)
  saved.value = true
}
</script>
