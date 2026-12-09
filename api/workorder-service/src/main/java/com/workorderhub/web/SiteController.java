package com.workorderhub.web;

import com.workorderhub.config.CurrentUser;
import com.workorderhub.dto.SiteDto;
import com.workorderhub.mapper.SiteMapper;
import com.workorderhub.service.SiteService;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sites")
public class SiteController {

    private final SiteService sites;

    public SiteController(SiteService sites) {
        this.sites = sites;
    }

    @GetMapping
    public List<SiteDto> list(@RequestParam(value = "customerId", required = false) Long customerId) {
        return SiteMapper.toDtos(customerId == null ? sites.all() : sites.forCustomer(customerId));
    }

    @GetMapping("/{id}")
    public SiteDto get(@PathVariable Long id) {
        return SiteMapper.toDto(sites.get(id));
    }

    @PostMapping
    public SiteDto create(@RequestBody SiteDto body, @RequestHeader(CurrentUser.HEADER) String user) {
        return SiteMapper.toDto(sites.create(SiteMapper.toEntity(body), CurrentUser.normalise(user)));
    }

    @PutMapping("/{id}/name")
    public SiteDto rename(@PathVariable Long id, @RequestBody Map<String, String> body,
                          @RequestHeader(CurrentUser.HEADER) String user) {
        return SiteMapper.toDto(sites.rename(id, body.get("name"), CurrentUser.normalise(user)));
    }

    @PostMapping("/{id}/deactivate")
    public ResponseEntity<Void> deactivate(@PathVariable Long id, @RequestHeader(CurrentUser.HEADER) String user) {
        sites.deactivate(id, CurrentUser.normalise(user));
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @RequestHeader(CurrentUser.HEADER) String user) {
        sites.delete(id, CurrentUser.normalise(user));
        return ResponseEntity.noContent().build();
    }
}
