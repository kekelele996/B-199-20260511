<template>
  <div class="scrap-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>报废记录</span>
        </div>
      </template>

      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="assetId" label="资产ID" width="100" />
        <el-table-column prop="reason" label="报废原因" />
        <el-table-column prop="scrapDate" label="报废日期" />
        <el-table-column prop="status" label="状态">
           <template #default="scope">
              <el-tag :type="getStatusInfo(APPROVAL_STATUS, scope.row.status).type">{{ getStatusInfo(APPROVAL_STATUS, scope.row.status).text }}</el-tag>
           </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <div v-if="scope.row.status === 'PENDING'">
                <el-button size="small" type="success" @click="handleApprove(scope.row, true)">同意</el-button>
                <el-button size="small" type="danger" @click="handleApprove(scope.row, false)">拒绝</el-button>
            </div>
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
import { usePageList } from '../composables/usePageList'
import { useConfirmAction } from '../composables/useConfirmAction'
import { APPROVAL_STATUS, getStatusInfo } from '../utils/statusMaps'

const { loading, tableData, total, pageSize, fetchData, handlePageChange } = usePageList('/api/scrap/list')
const { confirmAndExecute } = useConfirmAction()

const handleApprove = (row, approved) => {
  confirmAndExecute({
    message: `确认要${approved ? '同意' : '拒绝'}该申请吗?`,
    url: `/api/scrap/approve/${row.id}`,
    method: 'post',
    params: { approved },
    successMsg: '操作成功',
    onSuccess: fetchData
  })
}

onMounted(() => {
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
