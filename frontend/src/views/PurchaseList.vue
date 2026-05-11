<template>
  <div class="purchase-list">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>采购申请列表</span>
        </div>
      </template>

      <el-table :data="tableData" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="categoryName" label="资产类别" />
        <el-table-column prop="quantity" label="数量" width="100" />
        <el-table-column prop="remarks" label="备注" />
        <el-table-column prop="createTime" label="申请时间" />
        <el-table-column prop="status" label="状态">
           <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)">{{ getStatusText(scope.row.status) }}</el-tag>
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
import { useListData } from '../composables'

const {
  loading,
  tableData,
  total,
  pageSize,
  fetchData,
  handlePageChange
} = useListData('/api/purchase')

const getStatusType = (status) => {
    const map = {
        'PENDING': 'warning',
        'APPROVED': 'success',
        'REJECTED': 'danger'
    }
    return map[status] || 'info'
}

const getStatusText = (status) => {
    const map = {
        'PENDING': '待审批',
        'APPROVED': '已批准',
        'REJECTED': '已拒绝'
    }
    return map[status] || status
}

onMounted(() => {
    fetchData()
})
</script>

<style scoped>
.purchase-list {
  padding: 20px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
