package com.company.asset.common;

import com.company.asset.entity.Asset;
import com.company.asset.service.AssetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Component
public class AssetNameHelper {

    @Autowired
    private AssetService assetService;

    public <T> void fillAssetName(List<T> records, Function<T, Long> assetIdGetter, java.util.function.BiConsumer<T, String> assetNameSetter) {
        if (records == null || records.isEmpty()) {
            return;
        }
        Set<Long> assetIds = records.stream()
                .map(assetIdGetter)
                .collect(Collectors.toSet());
        List<Asset> assets = assetService.listByIds(assetIds);
        Map<Long, String> assetMap = assets.stream()
                .collect(Collectors.toMap(Asset::getId, Asset::getName));
        records.forEach(record -> {
            Long assetId = assetIdGetter.apply(record);
            if (assetId != null) {
                assetNameSetter.accept(record, assetMap.getOrDefault(assetId, null));
            }
        });
    }
}
