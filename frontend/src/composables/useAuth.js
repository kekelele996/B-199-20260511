const ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  EMPLOYEE: 'EMPLOYEE'
}

export function useAuth() {
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}')
    } catch {
      return {}
    }
  }

  const user = getUser()

  const isAdmin = () => user.role === ROLES.ADMIN
  const isManager = () => user.role === ROLES.MANAGER
  const isEmployee = () => user.role === ROLES.EMPLOYEE

  const hasRole = (...roles) => roles.includes(user.role)
  const canEdit = () => hasRole(ROLES.ADMIN, ROLES.MANAGER)

  return {
    user,
    isAdmin,
    isManager,
    isEmployee,
    hasRole,
    canEdit
  }
}

export { ROLES }
