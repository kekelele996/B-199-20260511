package com.company.asset.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.company.asset.common.Result;
import com.company.asset.entity.User;
import com.company.asset.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/user")
public class UserController extends BaseController<UserService, User> {

    @GetMapping("/search")
    public Result<List<User>> search(@RequestParam(required = false) String keyword) {
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        if (keyword != null && !keyword.isEmpty()) {
            queryWrapper.and(wrapper -> wrapper.like("username", keyword).or().like("real_name", keyword));
        }
        queryWrapper.last("limit 50");
        return Result.success(service.list(queryWrapper));
    }

    @Override
    protected void buildQuery(QueryWrapper<User> queryWrapper, String keyword) {
        if (keyword != null && !keyword.isEmpty()) {
            queryWrapper.like("username", keyword);
        }
    }

    @Override
    protected void applyDefaultOrder(QueryWrapper<User> queryWrapper) {
        queryWrapper.orderByDesc("create_time");
    }

    @Override
    protected void beforeAdd(User user) {
        user.setCreateTime(LocalDateTime.now());
    }
}
