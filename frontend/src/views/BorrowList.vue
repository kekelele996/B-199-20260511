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
                {{ userDict.lookup(scope.row.userId, 'realName') }}
             </template>
        </el-table-column>
        <el-table-column prop="borrowDate" label="借用日期" />
        <el-table-column prop="actualReturnDate" label="归还日期" />
        <el-table-column prop="status" label="状态">
           <template #default="scope">
              <el-tag :type="scope.row.status === 'BORROWED' ? 'warning' : 'success'">
                {{ scope.row.status === 'BORROWED' ? '借出' : '已归还' }}
              </el-tag>
           </template>
        </el-table-column>
        <el-table-column prop="remarks" label="备注" />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button 
              v-if="scope.row.status === 'BORROWED' && isAdmin()" 
              size="small" 
              type="primary" 
              @click="handleReturn(scope.row)"
            >
              归还
            </el-button>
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
import { onMounted } from 'vue'
import { useCrud } from '../composables/useCrud'
import { useDictionary } from '../composables/useDictionary'
import { useAuth } from '../composables/useAuth'
import { executeAction } from '../composables/useAction'

const { isAdmin, user } = useAuth()
const userDict = useDictionary('/user/list', { cacheKey: 'users', extractAll: true })

const {
  loading,
  tableData,
  total,
  pageSize,
  fetchData,
  handlePageChange
} = useCrud('/borrow', {
  extraParams: user.role === 'EMPLOYEE' ? { userId: user.id } : {}
})

const handleReturn = async (row) => {
  await executeAction({
    url: `/borrow/return/${row.id}`,
    confirmMessage: '确认归还该资产?',
    successMessage: '归还成功',
    onSuccess: fetchData
  })
}

onMounted(async () => {
  await userDict.load()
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
