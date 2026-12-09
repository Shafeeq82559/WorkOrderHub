package com.workorderhub.web;

import com.workorderhub.domain.Technician;
import com.workorderhub.dto.TechnicianDto;
import com.workorderhub.mapper.TechnicianMapper;
import com.workorderhub.service.TechnicianService;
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
@RequestMapping("/api/technicians")
public class TechnicianController {

    private final TechnicianService technicianService;

    public TechnicianController(TechnicianService technicianService) {
        this.technicianService = technicianService;
    }

    @GetMapping
    public List<TechnicianDto> list(@RequestParam(value = "q", required = false) String q,
                                @RequestParam(value = "limit", defaultValue = "200") int limit) {
        if (q == null || q.isBlank()) {
            return TechnicianMapper.toDtos(technicianService.findAll());
        }
        return TechnicianMapper.toDtos(technicianService.search(q, limit));
    }

    @GetMapping("/{id}")
    public TechnicianDto get(@PathVariable Long id) {
        return TechnicianMapper.toDto(technicianService.getById(id));
    }

    @PostMapping
    public ResponseEntity<TechnicianDto> create(@RequestBody TechnicianDto body) {
        Technician saved = technicianService.create(TechnicianMapper.toEntity(body));
        return ResponseEntity.ok(TechnicianMapper.toDto(saved));
    }

    @PutMapping("/{id}")
    public TechnicianDto update(@PathVariable Long id, @RequestBody TechnicianDto body) {
        return TechnicianMapper.toDto(technicianService.update(id, TechnicianMapper.toEntity(body)));
    }
}
