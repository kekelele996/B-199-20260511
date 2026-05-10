package com.company.asset.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.IService;
import com.company.asset.common.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.io.Serializable;
import java.util.function.Consumer;

public class CrudController<T, S extends IService<T>> {

    @Autowired
    protected S service;

    @PostMapping("/add")
    public Result<Boolean> add(@RequestBody T entity) {
        return Result.success(service.save(entity));
    }

    @PostMapping("/update")
    public Result<Boolean> update(@RequestBody T entity) {
        return Result.success(service.updateById(entity));
    }

    @DeleteMapping("/{id}")
    public Result<Boolean> delete(@PathVariable Serializable id) {
        return Result.success(service.removeById(id));
    }

    protected Result<Page<T>> list(
            Integer page,
            Integer size,
            Consumer<QueryWrapper<T>> queryBuilder) {
        QueryWrapper<T> queryWrapper = new QueryWrapper<>();
        if (queryBuilder != null) {
            queryBuilder.accept(queryWrapper);
        }
        return Result.success(service.page(new Page<>(page, size), queryWrapper));
    }
}
