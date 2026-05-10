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
              <el-tag :type="getStatusInfo(APPROVAL_STATUS, scope.row.status).type">{{ getStatusInfo(APPROVAL_STATUS, scope.row.status).text }}</el-tag>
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
import { APPROVAL_STATUS, getStatusInfo } from '../utils/statusMaps'

const { loading, tableData, total, pageSize, fetchData, handlePageChange } = usePageList('/api/purchase/list')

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
