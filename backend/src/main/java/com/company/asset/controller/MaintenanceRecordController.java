package com.company.asset.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.company.asset.common.AssetNameHelper;
import com.company.asset.common.PageHelper;
import com.company.asset.common.Result;
import com.company.asset.entity.MaintenanceRecord;
import com.company.asset.service.MaintenanceRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/maintenance")
public class MaintenanceRecordController {

    @Autowired
    private MaintenanceRecordService maintenanceRecordService;

    @Autowired
    private AssetNameHelper assetNameHelper;

    @GetMapping("/list")
    public Result<Page<MaintenanceRecord>> list(@RequestParam(defaultValue = "1") Integer page,
                                                @RequestParam(defaultValue = "10") Integer size) {
        Page<MaintenanceRecord> resultPage = PageHelper.paginate(maintenanceRecordService, page, size, w -> {
            w.orderByDesc("create_time");
        });

        assetNameHelper.fillAssetName(
                resultPage.getRecords(),
                MaintenanceRecord::getAssetId,
                MaintenanceRecord::setAssetName
        );

        return Result.success(resultPage);
    }

    @PostMapping("/report")
    public Result<Boolean> report(@RequestBody MaintenanceRecord record) {
        return Result.success(maintenanceRecordService.reportMaintenance(record));
    }

    @PostMapping("/complete")
    public Result<Boolean> complete(@RequestBody MaintenanceRecord record) {
        return Result.success(maintenanceRecordService.completeMaintenance(record));
    }
}
