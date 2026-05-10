<template>
  <div class="maintenance-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>维修记录</span>
        </div>
      </template>

      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="assetName" label="资产名称" width="150" />
        <el-table-column prop="description" label="故障描述" />
        <el-table-column prop="cost" label="费用" />
        <el-table-column prop="vendor" label="维修商" />
        <el-table-column prop="status" label="状态">
           <template #default="scope">
              <el-tag :type="scope.row.status === 'PENDING' ? 'warning' : 'success'">
                {{ scope.row.status === 'PENDING' ? '维修中' : '已完成' }}
              </el-tag>
           </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button 
              v-if="scope.row.status === 'PENDING' && isAdmin()" 
              size="small" 
              type="primary" 
              @click="handleComplete(scope.row)"
            >
              完成维修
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

    <el-dialog v-model="dialogVisible" title="完成维修登记" width="40%">
      <el-form :model="form" label-width="100px">
        <el-form-item label="费用">
          <el-input-number v-model="form.cost" :precision="2" :step="0.1" />
        </el-form-item>
        <el-form-item label="维修商">
          <el-input v-model="form.vendor" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitComplete">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCrud } from '../composables/useCrud'
import { useActionDialog } from '../composables/useAction'
import { useAuth } from '../composables/useAuth'
import { executeAction } from '../composables/useAction'

const { isAdmin } = useAuth()

const {
  loading,
  tableData,
  total,
  pageSize,
  fetchData,
  handlePageChange
} = useCrud('/maintenance')

const { visible: dialogVisible, form, open: openDialog, close: closeDialog } = useActionDialog()

const handleComplete = (row) => {
  openDialog({ id: row.id, cost: 0, vendor: '' })
}

const submitComplete = async () => {
  const success = await executeAction({
    url: '/maintenance/complete',
    data: { ...form },
    successMessage: '维修已完成',
    onSuccess: () => {
      closeDialog()
      fetchData()
    }
  })
  if (success) closeDialog()
}

onMounted(fetchData)
</script>

<style scoped>
.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
