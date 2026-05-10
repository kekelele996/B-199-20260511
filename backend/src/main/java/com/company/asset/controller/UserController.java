package com.company.asset.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.company.asset.common.Result;
import com.company.asset.entity.User;
import com.company.asset.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/user")
public class UserController extends CrudController<User, UserService> {

    @GetMapping("/list")
    public Result<Page<User>> list(@RequestParam(defaultValue = "1") Integer page,
                                   @RequestParam(defaultValue = "10") Integer size,
                                   @RequestParam(required = false) String username) {
        return list(page, size, wrapper -> {
            if (username != null && !username.isEmpty()) wrapper.like("username", username);
            wrapper.orderByDesc("create_time");
        });
    }

    @GetMapping("/search")
    public Result<List<User>> search(@RequestParam(required = false) String keyword) {
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        if (keyword != null && !keyword.isEmpty()) {
            queryWrapper.and(wrapper -> wrapper.like("username", keyword).or().like("real_name", keyword));
        }
        queryWrapper.last("limit 50");
        return Result.success(service.list(queryWrapper));
    }

    @PostMapping("/add")
    public Result<Boolean> add(@RequestBody User user) {
        user.setCreateTime(LocalDateTime.now());
        return Result.success(service.save(user));
    }
}
