import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  baseURL: '/api',
  timeout: 15000
})

request.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    ElMessage.error(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export const api = {
  get: (url, config = {}) => request.get(url, config),
  post: (url, data = {}) => request.post(url, data),
  delete: (url) => request.delete(url)
}

export const handleResponse = (res, onSuccess, errorMessage) => {
  if (res.data.code === 200) {
    if (onSuccess) onSuccess(res.data.data)
    return true
  } else {
    ElMessage.error(res.data.message || errorMessage || '操作失败')
    return false
  }
}

export default request
