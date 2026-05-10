export const ASSET_STATUS = {
  NORMAL:    { type: 'success', text: '正常' },
  BORROWED:  { type: 'warning', text: '借出' },
  MAINTENANCE: { type: 'danger', text: '维修中' },
  SCRAPPED:  { type: 'info', text: '已报废' }
}

export const APPROVAL_STATUS = {
  PENDING:  { type: 'warning', text: '待审批' },
  APPROVED: { type: 'success', text: '已批准' },
  REJECTED: { type: 'danger', text: '已拒绝' }
}

export const BORROW_STATUS = {
  BORROWED: { type: 'warning', text: '借出' },
  RETURNED: { type: 'success', text: '已归还' }
}

export const MAINTENANCE_STATUS = {
  PENDING:   { type: 'warning', text: '维修中' },
  COMPLETED: { type: 'success', text: '已完成' }
}

export const ROLE_MAP = {
  ADMIN:    { type: 'danger', text: '行政部门' },
  MANAGER:  { type: 'warning', text: '用户' },
  EMPLOYEE: { type: 'success', text: '普通员工' }
}

export function getStatusInfo(map, status) {
  return map[status] || { type: 'info', text: status }
}
