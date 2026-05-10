import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { api, handleResponse } from '../utils/request'

export function useActionDialog() {
  const visible = ref(false)
  const form = reactive({})
  const loading = ref(false)

  const open = (initialForm = {}) => {
    Object.assign(form, initialForm)
    visible.value = true
  }

  const close = () => {
    visible.value = false
    Object.keys(form).forEach(key => delete form[key])
  }

  return { visible, form, loading, open, close }
}

export async function executeAction(options) {
  const {
    url,
    method = 'post',
    data,
    successMessage = '操作成功',
    errorMessage = '操作失败',
    confirmMessage,
    onSuccess
  } = options

  if (confirmMessage) {
    try {
      await ElMessageBox.confirm(confirmMessage)
    } catch {
      return false
    }
  }

  try {
    const res = method === 'post' ? await api.post(url, data) : await api.get(url, data)
    if (handleResponse(res, null, errorMessage)) {
      ElMessage.success(successMessage)
      if (onSuccess) onSuccess()
      return true
    }
  } catch (error) {
    ElMessage.error(errorMessage)
  }
  return false
}
