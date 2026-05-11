package com.company.asset.controller;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.company.asset.common.Result;
import com.company.asset.entity.ScrapRecord;
import com.company.asset.service.ScrapRecordService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scrap")
public class ScrapRecordController extends BaseController<ScrapRecordService, ScrapRecord> {

    @PostMapping("/apply")
    public Result<Boolean> apply(@RequestBody ScrapRecord record) {
        try {
            return Result.success(service.applyScrap(record));
        } catch (Exception e) {
            return Result.error(e.getMessage());
        }
    }

    @PostMapping("/approve/{id}")
    public Result<Boolean> approve(@PathVariable Long id, @RequestParam boolean approved) {
        try {
            return Result.success(service.approveScrap(id, approved));
        } catch (Exception e) {
            return Result.error(e.getMessage());
        }
    }

    @Override
    protected void applyDefaultOrder(QueryWrapper<ScrapRecord> queryWrapper) {
        queryWrapper.orderByDesc("create_time");
    }
}
