<template>
  <section>
    <div class="page-heading">
      <div>
        <p class="eyebrow">MY STUDY PLAN</p>
        <h1>学习清单</h1>
        <p class="muted">写下要做的事，完成后勾选即可。</p>
      </div>
      <span class="heading-icon">✓</span>
    </div>

    <form class="todo-form" @submit.prevent="addTodo">
      <input v-model.trim="newTodo" type="text" placeholder="例如：复习 Java 第二章" maxlength="50" />
      <button class="primary-button" type="submit">添加任务</button>
    </form>

    <div class="todo-summary">
      <span>全部任务：<strong>{{ todos.length }}</strong></span>
      <span>已完成：<strong>{{ completedCount }}</strong></span>
    </div>

    <div v-if="todos.length === 0" class="empty-state">
      <span>📝</span>
      <strong>还没有学习任务</strong>
      <p>在上方输入一项任务，开始安排今天的学习吧。</p>
    </div>

    <ul v-else class="todo-list">
      <li v-for="todo in todos" :key="todo.id" class="todo-item">
        <label class="todo-label">
          <input v-model="todo.done" type="checkbox" @change="saveTodos" />
          <span :class="{ 'is-done': todo.done }">{{ todo.title }}</span>
        </label>
        <button class="delete-button" type="button" @click="removeTodo(todo.id)">删除</button>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'campus-study-todos'
const newTodo = ref('')
const todos = ref([])

// 页面打开时读取之前保存的任务
try {
  todos.value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
} catch (error) {
  todos.value = []
}

const completedCount = computed(() => todos.value.filter(todo => todo.done).length)

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
}

function addTodo() {
  if (!newTodo.value) return
  todos.value.push({ id: Date.now(), title: newTodo.value, done: false })
  newTodo.value = ''
  saveTodos()
}

function removeTodo(id) {
  todos.value = todos.value.filter(todo => todo.id !== id)
  saveTodos()
}

// 任务状态变化时同步保存到浏览器
watch(todos, saveTodos, { deep: true })
</script>
