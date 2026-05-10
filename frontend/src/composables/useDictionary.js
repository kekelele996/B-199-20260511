import { ref, onMounted } from 'vue'
import { api, handleResponse } from '../utils/request'

const cache = new Map()

function extractRecords(data) {
  if (data && typeof data === 'object' && 'records' in data) {
    return data.records
  }
  return data
}

export function useDictionary(url, options = {}) {
  const {
    autoLoad = true,
    cacheKey = url,
    extractAll = false
  } = options

  const data = ref([])
  const loading = ref(false)

  const load = async () => {
    if (cache.has(cacheKey)) {
      data.value = cache.get(cacheKey)
      return data.value
    }

    loading.value = true
    try {
      if (extractAll) {
        const res = await api.get(url, { params: { page: 1, size: 1000 } })
        handleResponse(res, (result) => {
          const records = extractRecords(result)
          data.value = records
          cache.set(cacheKey, records)
        })
      } else {
        const res = await api.get(url)
        handleResponse(res, (result) => {
          const records = extractRecords(result)
          data.value = records
          cache.set(cacheKey, records)
        })
      }
    } finally {
      loading.value = false
    }
    return data.value
  }

  const lookup = (id, labelField = 'name', valueField = 'id') => {
    const item = data.value.find(d => d[valueField] === id)
    return item ? item[labelField] : id
  }

  if (autoLoad) {
    onMounted(load)
  }

  return { data, loading, load, lookup }
}
