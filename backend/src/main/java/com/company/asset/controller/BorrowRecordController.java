package com.company.asset.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.company.asset.common.AssetNameHelper;
import com.company.asset.common.PageHelper;
import com.company.asset.common.Result;
import com.company.asset.entity.BorrowRecord;
import com.company.asset.service.BorrowRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/borrow")
public class BorrowRecordController {

    @Autowired
    private BorrowRecordService borrowRecordService;

    @Autowired
    private AssetNameHelper assetNameHelper;

    @GetMapping("/list")
    public Result<Page<BorrowRecord>> list(@RequestParam(defaultValue = "1") Integer page,
                                           @RequestParam(defaultValue = "10") Integer size,
                                           @RequestParam(required = false) Long userId) {
        Page<BorrowRecord> resultPage = PageHelper.paginate(borrowRecordService, page, size, w -> {
            if (userId != null) w.eq("user_id", userId);
            w.orderByDesc("create_time");
        });

        assetNameHelper.fillAssetName(
                resultPage.getRecords(),
                BorrowRecord::getAssetId,
                BorrowRecord::setAssetName
        );

        return Result.success(resultPage);
    }

    @PostMapping("/apply")
    public Result<Boolean> borrow(@RequestBody BorrowRecord record) {
        return Result.success(borrowRecordService.borrowAsset(record));
    }

    @PostMapping("/return/{id}")
    public Result<Boolean> returnAsset(@PathVariable Long id) {
        return Result.success(borrowRecordService.returnAsset(id));
    }
}
