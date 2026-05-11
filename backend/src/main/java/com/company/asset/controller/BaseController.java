package com.company.asset.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.IService;
import com.company.asset.common.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.io.Serializable;
import java.util.List;

public abstract class BaseController<S extends IService<T>, T> {

    @Autowired
    protected S service;

    @GetMapping("/list")
    public Result<Page<T>> list(
            @RequestParam(defaultValue = "1") Integer page,
            @RequestParam(defaultValue = "10") Integer size,
            @RequestParam(required = false) String keyword) {
        Page<T> pageParam = new Page<>(page, size);
        QueryWrapper<T> queryWrapper = new QueryWrapper<>();
        buildQuery(queryWrapper, keyword);
        applyDefaultOrder(queryWrapper);
        return Result.success(service.page(pageParam, queryWrapper));
    }

    @GetMapping("/all")
    public Result<List<T>> all(@RequestParam(required = false) String keyword) {
        QueryWrapper<T> queryWrapper = new QueryWrapper<>();
        buildQuery(queryWrapper, keyword);
        applyDefaultOrder(queryWrapper);
        return Result.success(service.list(queryWrapper));
    }

    @GetMapping("/{id}")
    public Result<T> getById(@PathVariable Serializable id) {
        return Result.success(service.getById(id));
    }

    @PostMapping("/add")
    public Result<Boolean> add(@RequestBody T entity) {
        beforeAdd(entity);
        return Result.success(service.save(entity));
    }

    @PostMapping("/update")
    public Result<Boolean> update(@RequestBody T entity) {
        beforeUpdate(entity);
        return Result.success(service.updateById(entity));
    }

    @DeleteMapping("/{id}")
    public Result<Boolean> delete(@PathVariable Serializable id) {
        beforeDelete(id);
        return Result.success(service.removeById(id));
    }

    protected void buildQuery(QueryWrapper<T> queryWrapper, String keyword) {
    }

    protected void applyDefaultOrder(QueryWrapper<T> queryWrapper) {
        queryWrapper.orderByDesc("id");
    }

    protected void beforeAdd(T entity) {
    }

    protected void beforeUpdate(T entity) {
    }

    protected void beforeDelete(Serializable id) {
    }
}
