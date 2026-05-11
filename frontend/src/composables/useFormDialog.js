import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import axios from 'axios'

export function useFormDialog(apiBase, defaultFormData = {}, options = {}) {
  const {
    addSuccessMsg = '新增成功',
    updateSuccessMsg = '更新成功',
    errorMsg = '操作失败'
  } = options

  const dialogVisible = ref(false)
  const isEdit = ref(false)
  const form = reactive({ ...defaultFormData })

  const resetForm = () => {
    Object.keys(defaultFormData).forEach(key => {
      form[key] = defaultFormData[key]
    })
  }

  const openAdd = () => {
    isEdit.value = false
    resetForm()
    dialogVisible.value = true
  }

  const openEdit = (row) => {
    isEdit.value = true
    Object.assign(form, row)
    dialogVisible.value = true
  }

  const close = () => {
    dialogVisible.value = false
  }

  const submit = async (extraData = {}, customValidate = null) => {
    if (customValidate) {
      const valid = await customValidate()
      if (!valid) return false
    }

    try {
      const url = isEdit.value ? `${apiBase}/update` : `${apiBase}/add`
      const data = { ...form, ...extraData }
      
      const res = await axios.post(url, data)
      if (res.data.code === 200) {
        ElMessage.success(isEdit.value ? updateSuccessMsg : addSuccessMsg)
        dialogVisible.value = false
        return true
      } else {
        ElMessage.error(res.data.message || errorMsg)
        return false
      }
    } catch (error) {
      ElMessage.error(errorMsg)
      return false
    }
  }

  return {
    dialogVisible,
    isEdit,
    form,
    openAdd,
    openEdit,
    close,
    submit,
    resetForm
  }
}
