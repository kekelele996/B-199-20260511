package com.company.asset.common;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.IService;

public class PageHelper {

    public static <T> Page<T> of(Integer page, Integer size) {
        return new Page<>(page, size);
    }

    public static <T> Page<T> paginate(IService<T> service, Integer page, Integer size, QueryConsumer<T> consumer) {
        Page<T> pageParam = new Page<>(page, size);
        QueryWrapper<T> queryWrapper = new QueryWrapper<>();
        consumer.accept(queryWrapper);
        return service.page(pageParam, queryWrapper);
    }

    @FunctionalInterface
    public interface QueryConsumer<T> {
        void accept(QueryWrapper<T> wrapper);
    }
}
