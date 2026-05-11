<template>
  <div class="user-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>用户管理</span>
        </div>
      </template>
      
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="用户名">
          <el-input v-model="searchForm.keyword" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">查询</el-button>
          <el-button type="success" @click="userForm.openAdd">新增用户</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="realName" label="真实姓名" />
        <el-table-column prop="role" label="角色">
           <template #default="scope">
              <el-tag :type="getRoleType(scope.row.role)">{{ getRoleText(scope.row.role) }}</el-tag>
           </template>
        </el-table-column>
        <el-table-column prop="department" label="部门" />
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="userForm.openEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" plain @click="handleDelete(scope.row.id, '确定要删除该用户吗？')">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="total"
          :page-size="pageSize"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <el-dialog v-model="userForm.dialogVisible" :title="userForm.isEdit ? '编辑用户' : '新增用户'" width="500px">
      <el-form :model="userForm.form" label-width="100px" :rules="rules" ref="userFormRef">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userForm.form.username" placeholder="请输入用户名" :disabled="userForm.isEdit" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="userForm.form.password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item label="真实姓名" prop="realName">
          <el-input v-model="userForm.form.realName" placeholder="请输入真实姓名" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
            <el-select v-model="userForm.form.role" placeholder="请选择角色" style="width: 100%">
                <el-option label="行政部门 (管理员)" value="ADMIN" />
                <el-option label="用户 (数据管理员)" value="MANAGER" />
                <el-option label="普通员工" value="EMPLOYEE" />
            </el-select>
        </el-form-item>
        <el-form-item label="部门" prop="department">
          <el-input v-model="userForm.form.department" placeholder="请输入部门" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="userForm.close">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useListData, useFormDialog } from '../composables'

const userFormRef = ref(null)

const {
  loading,
  tableData,
  total,
  pageSize,
  searchForm,
  fetchData,
  handlePageChange,
  handleDelete
} = useListData('/api/user', { keyword: '' })

const userForm = useFormDialog('/api/user', {
  id: null,
  username: '',
  password: '',
  realName: '',
  role: 'EMPLOYEE',
  department: ''
}, {
  addSuccessMsg: '新增成功',
  updateSuccessMsg: '更新成功'
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  realName: [{ required: true, message: '请输入真实姓名', trigger: 'blur' }],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
  department: [{ required: true, message: '请输入部门', trigger: 'blur' }]
}

const getRoleType = (role) => {
  const map = {
    'ADMIN': 'danger',
    'MANAGER': 'warning',
    'EMPLOYEE': 'success'
  }
  return map[role] || 'info'
}

const getRoleText = (role) => {
  const map = {
    'ADMIN': '行政部门',
    'MANAGER': '用户',
    'EMPLOYEE': '普通员工'
  }
  return map[role] || role
}

const handleSubmit = async () => {
  if (!userFormRef.value) return
  
  await userFormRef.value.validate(async (valid) => {
    if (valid) {
      const success = await userForm.submit()
      if (success) fetchData()
    }
  })
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.pagination {
  margin-top: 20px;
  text-align: right;
}
.search-form {
    margin-bottom: 20px;
}
</style>
