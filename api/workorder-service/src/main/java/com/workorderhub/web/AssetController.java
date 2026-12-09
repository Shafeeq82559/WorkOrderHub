package com.workorderhub.web;

import com.workorderhub.domain.Asset;
import com.workorderhub.dto.AssetDto;
import com.workorderhub.mapper.AssetMapper;
import com.workorderhub.service.AssetService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/assets")
public class AssetController {

    private final AssetService assetService;

    public AssetController(AssetService assetService) {
        this.assetService = assetService;
    }

    @GetMapping
    public List<AssetDto> list(@RequestParam(value = "q", required = false) String q,
                                @RequestParam(value = "limit", defaultValue = "200") int limit) {
        if (q == null || q.isBlank()) {
            return AssetMapper.toDtos(assetService.findAll());
        }
        return AssetMapper.toDtos(assetService.search(q, limit));
    }

    @GetMapping("/{id}")
    public AssetDto get(@PathVariable Long id) {
        return AssetMapper.toDto(assetService.getById(id));
    }

    @PostMapping
    public ResponseEntity<AssetDto> create(@RequestBody AssetDto body) {
        Asset saved = assetService.create(AssetMapper.toEntity(body));
        return ResponseEntity.ok(AssetMapper.toDto(saved));
    }

    @PutMapping("/{id}")
    public AssetDto update(@PathVariable Long id, @RequestBody AssetDto body) {
        return AssetMapper.toDto(assetService.update(id, AssetMapper.toEntity(body)));
    }
}
