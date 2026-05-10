import axios from 'axios'
import { ElMessage } from 'element-plus'

const http = axios.create()

const extractData = (res) => {
  if (res.data.code === 200) {
    return res.data.data
  }
  throw new Error(res.data.message || '请求失败')
}

export default {
  async get(url, params = {}) {
    try {
      const res = await http.get(url, { params })
      return extractData(res)
    } catch (e) {
      if (e.message && e.message !== '请求失败') {
        ElMessage.error(e.message)
      } else {
        ElMessage.error('获取数据失败')
      }
      throw e
    }
  },

  async post(url, data = {}, config = {}) {
    try {
      const res = await http.post(url, data, config)
      return extractData(res)
    } catch (e) {
      if (e.message && e.message !== '请求失败') {
        ElMessage.error(e.message)
      } else {
        ElMessage.error('操作失败')
      }
      throw e
    }
  },

  async delete(url) {
    try {
      const res = await http.delete(url)
      return extractData(res)
    } catch (e) {
      if (e.message && e.message !== '请求失败') {
        ElMessage.error(e.message)
      } else {
        ElMessage.error('删除失败')
      }
      throw e
    }
  }
}
