package com.company.asset.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.company.asset.common.Result;
import com.company.asset.entity.PurchaseRequest;
import com.company.asset.service.PurchaseRequestService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/purchase")
public class PurchaseRequestController extends BaseController<PurchaseRequestService, PurchaseRequest> {

    @PostMapping("/apply")
    public Result<Boolean> apply(@RequestBody PurchaseRequest request) {
        return Result.success(service.apply(request));
    }

    @Override
    protected void applyDefaultOrder(QueryWrapper<PurchaseRequest> queryWrapper) {
        queryWrapper.orderByDesc("create_time");
    }
}
