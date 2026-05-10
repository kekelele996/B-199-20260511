package com.company.asset.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.company.asset.common.PageHelper;
import com.company.asset.common.Result;
import com.company.asset.entity.ScrapRecord;
import com.company.asset.service.ScrapRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scrap")
public class ScrapRecordController {

    @Autowired
    private ScrapRecordService scrapRecordService;

    @GetMapping("/list")
    public Result<Page<ScrapRecord>> list(@RequestParam(defaultValue = "1") Integer page,
                                          @RequestParam(defaultValue = "10") Integer size) {
        Page<ScrapRecord> result = PageHelper.paginate(scrapRecordService, page, size, w -> {
            w.orderByDesc("create_time");
        });
        return Result.success(result);
    }

    @PostMapping("/apply")
    public Result<Boolean> apply(@RequestBody ScrapRecord record) {
        return Result.success(scrapRecordService.applyScrap(record));
    }

    @PostMapping("/approve/{id}")
    public Result<Boolean> approve(@PathVariable Long id, @RequestParam boolean approved) {
        return Result.success(scrapRecordService.approveScrap(id, approved));
    }
}
