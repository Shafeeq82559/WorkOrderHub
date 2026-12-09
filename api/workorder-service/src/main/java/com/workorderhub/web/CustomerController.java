package com.workorderhub.web;

import com.workorderhub.domain.Customer;
import com.workorderhub.dto.CustomerDto;
import com.workorderhub.mapper.CustomerMapper;
import com.workorderhub.service.CustomerService;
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
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping
    public List<CustomerDto> list(@RequestParam(value = "q", required = false) String q,
                                @RequestParam(value = "limit", defaultValue = "200") int limit) {
        if (q == null || q.isBlank()) {
            return CustomerMapper.toDtos(customerService.findAll());
        }
        return CustomerMapper.toDtos(customerService.search(q, limit));
    }

    @GetMapping("/{id}")
    public CustomerDto get(@PathVariable Long id) {
        return CustomerMapper.toDto(customerService.getById(id));
    }

    @PostMapping
    public ResponseEntity<CustomerDto> create(@RequestBody CustomerDto body) {
        Customer saved = customerService.create(CustomerMapper.toEntity(body));
        return ResponseEntity.ok(CustomerMapper.toDto(saved));
    }

    @PutMapping("/{id}")
    public CustomerDto update(@PathVariable Long id, @RequestBody CustomerDto body) {
        return CustomerMapper.toDto(customerService.update(id, CustomerMapper.toEntity(body)));
    }
}
