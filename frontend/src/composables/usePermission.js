import { ref, computed } from 'vue'

const user = ref(JSON.parse(localStorage.getItem('user') || '{}'))

export function usePermission() {
  const isAdmin = computed(() => user.value.role === 'ADMIN')
  const isManager = computed(() => user.value.role === 'MANAGER')
  const isEmployee = computed(() => user.value.role === 'EMPLOYEE')

  const hasRole = (roles) => {
    if (Array.isArray(roles)) {
      return roles.includes(user.value.role)
    }
    return user.value.role === roles
  }

  const canEdit = computed(() => isAdmin.value)
  const canDelete = computed(() => isAdmin.value)
  const canCreate = computed(() => isAdmin.value)

  const refreshUser = () => {
    user.value = JSON.parse(localStorage.getItem('user') || '{}')
  }

  return {
    user,
    isAdmin,
    isManager,
    isEmployee,
    hasRole,
    canEdit,
    canDelete,
    canCreate,
    refreshUser
  }
}
