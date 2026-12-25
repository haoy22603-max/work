import axios from 'axios'

// 从 public/data/courses.json 获取课程资料，演示 axios 网络请求
export function getCourses() {
  return axios.get(`${import.meta.env.BASE_URL}data/courses.json`)
}
