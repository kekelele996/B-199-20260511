<template>
  <div class="borrow-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>借用记录</span>
        </div>
      </template>

      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="assetName" label="资产名称" width="150" />
        <el-table-column prop="userId" label="借用人" width="120">
             <template #default="scope">
                {{ getUserName(scope.row.userId) }}
             </template>
        </el-table-column>
        <el-table-column prop="borrowDate" label="借用日期" />
        <el-table-column prop="actualReturnDate" label="归还日期" />
        <el-table-column prop="status" label="状态">
           <template #default="scope">
              <el-tag :type="getStatusInfo(BORROW_STATUS, scope.row.status).type">{{ getStatusInfo(BORROW_STATUS, scope.row.status).text }}</el-tag>
           </template>
        </el-table-column>
        <el-table-column prop="remarks" label="备注" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button v-if="scope.row.status === 'BORROWED' && isAdmin" size="small" type="primary" @click="handleReturn(scope.row)">归还</el-button>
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePageList } from '../composables/usePageList'
import { useCurrentUser } from '../composables/useCurrentUser'
import { useConfirmAction } from '../composables/useConfirmAction'
import { BORROW_STATUS, getStatusInfo } from '../utils/statusMaps'
import request from '../utils/request'

const { userId, userRole, isAdmin } = useCurrentUser()
const { loading, tableData, total, pageSize, fetchData, handlePageChange } = usePageList('/api/borrow/list', {
  buildParams: () => {
    if (userRole.value === 'EMPLOYEE') {
      return { userId: userId.value }
    }
    return {}
  }
})
const { confirmAndExecute } = useConfirmAction()

const userList = ref([])

const fetchDictionaries = async () => {
  try {
    userList.value = await request.get('/api/user/search')
  } catch {}
}

const getUserName = (id) => {
  const u = userList.value.find(u => u.id === id)
  return u ? u.realName : id
}

const handleReturn = (row) => {
  confirmAndExecute({
    message: '确认归还该资产?',
    url: `/api/borrow/return/${row.id}`,
    method: 'post',
    successMsg: '归还成功',
    onSuccess: fetchData
  })
}

onMounted(() => {
  fetchDictionaries()
  fetchData()
})
</script>

<style scoped>
.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
