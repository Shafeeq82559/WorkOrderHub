package com.workorderhub.web;

import com.workorderhub.domain.RateCard;
import com.workorderhub.dto.RateCardDto;
import com.workorderhub.mapper.RateCardMapper;
import com.workorderhub.service.RateCardService;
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
@RequestMapping("/api/rate-cards")
public class RateCardController {

    private final RateCardService rateCardService;

    public RateCardController(RateCardService rateCardService) {
        this.rateCardService = rateCardService;
    }

    @GetMapping
    public List<RateCardDto> list(@RequestParam(value = "q", required = false) String q,
                                @RequestParam(value = "limit", defaultValue = "200") int limit) {
        if (q == null || q.isBlank()) {
            return RateCardMapper.toDtos(rateCardService.findAll());
        }
        return RateCardMapper.toDtos(rateCardService.search(q, limit));
    }

    @GetMapping("/{id}")
    public RateCardDto get(@PathVariable Long id) {
        return RateCardMapper.toDto(rateCardService.getById(id));
    }

    @PostMapping
    public ResponseEntity<RateCardDto> create(@RequestBody RateCardDto body) {
        RateCard saved = rateCardService.create(RateCardMapper.toEntity(body));
        return ResponseEntity.ok(RateCardMapper.toDto(saved));
    }

    @PutMapping("/{id}")
    public RateCardDto update(@PathVariable Long id, @RequestBody RateCardDto body) {
        return RateCardMapper.toDto(rateCardService.update(id, RateCardMapper.toEntity(body)));
    }
}
