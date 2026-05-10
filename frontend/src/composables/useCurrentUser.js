import { computed } from 'vue'

const _user = JSON.parse(localStorage.getItem('user') || '{}')

export function useCurrentUser() {
  const user = computed(() => _user)

  const userId = computed(() => _user.id)
  const userRole = computed(() => _user.role)

  const isAdmin = computed(() => _user.role === 'ADMIN')
  const isEmployee = computed(() => _user.role === 'EMPLOYEE')
  const isManager = computed(() => _user.role === 'MANAGER')

  const hasRole = (role) => _user.role === role
  const hasAnyRole = (...roles) => roles.includes(_user.role)

  return { user, userId, userRole, isAdmin, isEmployee, isManager, hasRole, hasAnyRole }
}
