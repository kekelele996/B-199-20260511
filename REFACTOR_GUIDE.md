# 代码重构使用指南

## 重构概述

本次重构通过抽象通用逻辑，大幅减少了前后端模块开发的重复代码。

### 后端重构

**BaseController 通用抽象类** (`backend/src/main/java/com/company/asset/controller/BaseController.java`)

封装了以下通用接口：
- `GET /list` - 分页查询（支持 keyword 搜索）
- `GET /all` - 查询所有数据
- `GET /{id}` - 根据ID查询单条
- `POST /add` - 新增
- `POST /update` - 更新
- `DELETE /{id}` - 删除

**新增模块只需 3 步：**

1. 定义 Entity 类
2. 定义 Mapper 接口
3. 定义 Controller 继承 BaseController

```java
@RestController
@RequestMapping("/api/example")
public class ExampleController extends BaseController<ExampleService, Example> {
    
    // 可选：自定义查询条件
    @Override
    protected void buildQuery(QueryWrapper<Example> queryWrapper, String keyword) {
        if (keyword != null && !keyword.isEmpty()) {
            queryWrapper.like("name", keyword);
        }
    }
    
    // 可选：自定义排序
    @Override
    protected void applyDefaultOrder(QueryWrapper<Example> queryWrapper) {
        queryWrapper.orderByDesc("create_time");
    }
    
    // 可选：新增前处理
    @Override
    protected void beforeAdd(Example entity) {
        entity.setCreateTime(LocalDateTime.now());
    }
    
    // 其他自定义接口...
}
```

**代码减少对比：**
- 重构前：每个 Controller ~60-80 行
- 重构后：每个 Controller ~10-30 行
- 减少重复代码：**~60%**

---

### 前端重构

#### 1. useListData - 列表数据管理

**功能：** 封装 loading、分页、查询、删除等通用逻辑

**使用：**
```javascript
import { useListData } from './composables'

const {
  loading,        // 加载状态
  tableData,      // 表格数据
  total,          // 总条数
  pageSize,       // 每页大小
  currentPage,    // 当前页
  searchForm,     // 查询表单（响应式）
  fetchData,      // 查询方法
  handlePageChange, // 分页切换
  handleDelete    // 删除（带确认框）
} = useListData('/api/your-module', { 
  keyword: ''     // 默认查询参数
})
```

#### 2. useFormDialog - 表单对话框

**功能：** 封装弹窗、新增/编辑状态、提交逻辑

**使用：**
```javascript
import { useFormDialog } from './composables'

const form = useFormDialog('/api/your-module', {
  field1: '',      // 表单默认值
  field2: null
}, {
  addSuccessMsg: '新增成功',
  updateSuccessMsg: '更新成功'
})

// 打开新增
form.openAdd()

// 打开编辑
form.openEdit(row)

// 提交
const success = await form.submit()
if (success) fetchData()
```

#### 3. usePermission - 权限判断

**功能：** 统一用户信息和权限判断

**使用：**
```javascript
import { usePermission } from './composables'

const { user, isAdmin, hasRole, canEdit } = usePermission()

// 模板中使用
v-if="isAdmin"
v-if="hasRole(['ADMIN', 'MANAGER'])"
```

#### 4. request.js - 统一请求封装

**功能：** 统一拦截器、错误处理、消息提示

**使用：**
```javascript
import request from './utils/request'

// 自动处理：
// - 错误消息提示
// - code !== 200 时 reject
// - 直接返回 data 层
```

---

### 新增模块示例（前端）

**重构前：** 每个列表页面 ~250-400 行代码

**重构后：** ~100-150 行代码

**减少重复代码：** ~50-60%

```vue
<template>
  <div>
    <el-card>
      <!-- 查询表单 -->
      <el-form :model="searchForm" :inline="true">
        <el-form-item label="名称">
          <el-input v-model="searchForm.keyword" />
        </el-form-item>
        <el-form-item>
          <el-button @click="fetchData">查询</el-button>
          <el-button @click="formDialog.openAdd">新增</el-button>
        </el-form-item>
      </el-form>

      <!-- 表格 -->
      <el-table :data="tableData" v-loading="loading">
        <el-table-column prop="name" label="名称" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button @click="formDialog.openEdit(scope.row)">编辑</el-button>
            <el-button @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        :total="total"
        :page-size="pageSize"
        @current-change="handlePageChange"
      />
    </el-card>

    <!-- 表单弹窗 -->
    <el-dialog v-model="formDialog.dialogVisible">
      <el-form :model="formDialog.form">
        <el-form-item label="名称">
          <el-input v-model="formDialog.form.name" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formDialog.close">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useListData, useFormDialog } from './composables'

// 列表
const { loading, tableData, total, pageSize, searchForm, 
        fetchData, handlePageChange, handleDelete } 
  = useListData('/api/example', { keyword: '' })

// 表单
const formDialog = useFormDialog('/api/example', { name: '' })

const submitForm = async () => {
  const success = await formDialog.submit()
  if (success) fetchData()
}

onMounted(() => fetchData())
</script>
```

---

### 扩展点

所有通用逻辑都支持自定义扩展：

**BaseController 钩子方法：**
- `buildQuery()` - 自定义查询条件
- `applyDefaultOrder()` - 自定义排序
- `beforeAdd()` - 新增前处理
- `beforeUpdate()` - 更新前处理
- `beforeDelete()` - 删除前处理

**useListData 选项：**
- 支持传入默认查询参数
- 支持调用时传入额外参数 `fetchData({ extra: 'value' })`
- `handleDelete` 支持自定义确认文案

**useFormDialog 选项：**
- 支持自定义成功/失败消息
- 支持自定义校验函数
- 支持提交时附加数据

---

### 兼容性

✅ 原有接口完全兼容，不影响现有功能
✅ 可以逐步迁移，新旧模式共存
✅ 特殊业务逻辑可重写父类方法
