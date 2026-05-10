import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { api, handleResponse } from '../utils/request'

export function useCrud(baseUrl, options = {}) {
  const {
    defaultPageSize = 10,
    transformSearchParams = (params) => params,
    extraParams = {}
  } = options

  const loading = ref(false)
  const tableData = ref([])
  const total = ref(0)
  const pageSize = ref(defaultPageSize)
  const currentPage = ref(1)
  const searchForm = reactive({})

  const dialogVisible = ref(false)
  const isEdit = ref(false)
  const form = reactive({})

  const fetchData = async () => {
    loading.value = true
    try {
      const params = {
        page: currentPage.value,
        size: pageSize.value,
        ...transformSearchParams(searchForm),
        ...extraParams
      }
      const res = await api.get(`${baseUrl}/list`, { params })
      handleResponse(res, (data) => {
        tableData.value = data.records
        total.value = data.total
      }, '获取数据失败')
    } finally {
      loading.value = false
    }
  }

  const handlePageChange = (val) => {
    currentPage.value = val
    fetchData()
  }

  const resetSearch = () => {
    Object.keys(searchForm).forEach(key => {
      searchForm[key] = ''
    })
    currentPage.value = 1
    fetchData()
  }

  const handleAdd = (initialForm = {}) => {
    isEdit.value = false
    Object.assign(form, { id: null, ...initialForm })
    dialogVisible.value = true
  }

  const handleEdit = (row, extraData = {}) => {
    isEdit.value = true
    Object.assign(form, row, extraData)
    dialogVisible.value = true
  }

  const submitForm = async (options = {}) => {
    const {
      beforeSubmit,
      successMessage = '操作成功',
      addUrl = `${baseUrl}/add`,
      updateUrl = `${baseUrl}/update`,
      validate
    } = options

    if (validate && !validate(form)) return

    if (beforeSubmit) {
      const result = beforeSubmit(form)
      if (result === false) return
    }

    try {
      const url = isEdit.value ? updateUrl : addUrl
      const res = await api.post(url, form)
      if (handleResponse(res, null, successMessage)) {
        ElMessage.success(successMessage)
        dialogVisible.value = false
        fetchData()
      }
    } catch (error) {
      ElMessage.error('操作失败')
    }
  }

  const handleDelete = (row, options = {}) => {
    const {
      confirmMessage = '确认删除?',
      successMessage = '删除成功',
      deleteUrl = `${baseUrl}/${row.id}`
    } = options

    ElMessageBox.confirm(confirmMessage)
      .then(async () => {
        try {
          const res = await api.delete(deleteUrl)
          if (handleResponse(res, null, '删除失败')) {
            ElMessage.success(successMessage)
            fetchData()
          }
        } catch (error) {
          ElMessage.error('删除失败')
        }
      })
      .catch(() => {})
  }

  return {
    loading,
    tableData,
    total,
    pageSize,
    currentPage,
    searchForm,
    dialogVisible,
    isEdit,
    form,
    fetchData,
    handlePageChange,
    resetSearch,
    handleAdd,
    handleEdit,
    submitForm,
    handleDelete
  }
}
