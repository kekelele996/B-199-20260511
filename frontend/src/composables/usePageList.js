import { ref } from 'vue'
import request from '../utils/request'

export function usePageList(url, options = {}) {
  const loading = ref(false)
  const tableData = ref([])
  const total = ref(0)
  const pageSize = ref(options.pageSize || 10)
  const currentPage = ref(1)

  const buildParams = options.buildParams || (() => ({}))

  const fetchData = async (extraParams = {}) => {
    loading.value = true
    try {
      const params = {
        page: currentPage.value,
        size: pageSize.value,
        ...buildParams(),
        ...extraParams
      }
      const data = await request.get(url, params)
      tableData.value = data.records
      total.value = data.total
    } catch {
    } finally {
      loading.value = false
    }
  }

  const handlePageChange = (val) => {
    currentPage.value = val
    fetchData()
  }

  const resetPage = () => {
    currentPage.value = 1
  }

  return {
    loading, tableData, total, pageSize, currentPage,
    fetchData, handlePageChange, resetPage
  }
}
