import { ElMessageBox, ElMessage } from 'element-plus'
import request from '../utils/request'

export function useConfirmAction() {
  const confirmAndExecute = async ({ message, url, method = 'post', params, data, successMsg = '操作成功', onSuccess }) => {
    try {
      await ElMessageBox.confirm(message)
    } catch {
      return
    }
    try {
      if (method === 'post') {
        await request.post(url, data, { params })
      } else if (method === 'delete') {
        await request.delete(url)
      }
      ElMessage.success(successMsg)
      if (onSuccess) onSuccess()
    } catch (e) {
    }
  }

  return { confirmAndExecute }
}
