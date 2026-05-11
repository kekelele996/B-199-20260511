import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import axios from 'axios'

export function useListData(apiBase, defaultParams = {}) {
  const loading = ref(false)
  const tableData = ref([])
  const total = ref(0)
  const pageSize = ref(10)
  const currentPage = ref(1)
  const searchForm = reactive({ ...defaultParams })

  const fetchData = async (extraParams = {}) => {
    loading.value = true
    try {
      const params = {
        page: currentPage.value,
        size: pageSize.value,
        ...searchForm,
        ...extraParams
      }
      Object.keys(params).forEach(key => 
        (params[key] === null || params[key] === undefined || params[key] === '') && delete params[key]
      )
      
      const res = await axios.get(`${apiBase}/list`, { params })
      if (res.data.code === 200) {
        tableData.value = res.data.data.records
        total.value = res.data.data.total
      } else {
        ElMessage.error(res.data.message || '获取数据失败')
      }
    } catch (error) {
      ElMessage.error('获取数据失败')
    } finally {
      loading.value = false
    }
  }

  const handlePageChange = (val) => {
    currentPage.value = val
    fetchData()
  }

  const handleDelete = async (id, confirmText = '确认删除该记录？') => {
    try {
      await ElMessageBox.confirm(confirmText, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      
      const res = await axios.delete(`${apiBase}/${id}`)
      if (res.data.code === 200) {
        ElMessage.success('删除成功')
        fetchData()
        return true
      } else {
        ElMessage.error(res.data.message || '删除失败')
        return false
      }
    } catch {
      return false
    }
  }

  const resetSearch = () => {
    Object.keys(defaultParams).forEach(key => {
      searchForm[key] = defaultParams[key]
    })
    currentPage.value = 1
    fetchData()
  }

  return {
    loading,
    tableData,
    total,
    pageSize,
    currentPage,
    searchForm,
    fetchData,
    handlePageChange,
    handleDelete,
    resetSearch
  }
}
