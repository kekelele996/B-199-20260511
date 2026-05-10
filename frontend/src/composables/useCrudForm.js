import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../utils/request'

export function useCrudForm(options = {}) {
  const dialogVisible = ref(false)
  const isEdit = ref(false)
  const form = reactive({ ...options.defaults })

  const resetForm = (overrides = {}) => {
    Object.assign(form, { ...options.defaults, ...overrides })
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

  const submitForm = async (validateFn) => {
    if (validateFn) {
      const valid = await validateFn(form)
      if (!valid) return
    }
    try {
      const url = isEdit.value ? options.updateUrl : options.addUrl
      await request.post(url, form)
      ElMessage.success(options.successMsg || '操作成功')
      dialogVisible.value = false
      if (options.onSuccess) options.onSuccess()
    } catch (e) {
      if (options.onError) options.onError(e)
    }
  }

  return {
    dialogVisible, isEdit, form,
    resetForm, openAdd, openEdit, submitForm
  }
}
