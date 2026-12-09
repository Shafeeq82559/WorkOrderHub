package com.workorderhub.web;

import com.workorderhub.config.CurrentUser;
import com.workorderhub.exception.NotFoundException;
import com.workorderhub.service.WorkOrderQueryService;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Read endpoints behind the work order tables. Filtering and searching happen in the browser.
 */
@RestController
@RequestMapping("/api/work-orders/query")
public class WorkOrderQueryController {

    private final WorkOrderQueryService queries;

    public WorkOrderQueryController(WorkOrderQueryService queries) {
        this.queries = queries;
    }

    @GetMapping("/mine")
    public List<Map<String, Object>> mine(@RequestHeader(CurrentUser.HEADER) String user,
                                          @RequestParam(value = "limit", defaultValue = "500") int limit) {
        return queries.listForRequester(CurrentUser.normalise(user), limit);
    }

    @GetMapping("/all")
    public List<Map<String, Object>> all(
            @RequestParam("from") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam("to") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "limit", defaultValue = "1000") int limit) {
        return queries.listAll(from, to, status, limit);
    }

    @GetMapping("/site/{siteId}")
    public List<Map<String, Object>> forSite(@PathVariable Long siteId) {
        return queries.listForSite(siteId, 500);
    }

    @GetMapping("/{id}")
    public Map<String, Object> detail(@PathVariable Long id) {
        Map<String, Object> row = queries.detail(id);
        if (row == null) {
            throw new NotFoundException("Work order " + id + " not found");
        }
        return row;
    }

    @GetMapping("/mine/counts")
    public Map<String, Long> counts(@RequestHeader(CurrentUser.HEADER) String user) {
        return queries.countsByStatus(CurrentUser.normalise(user));
    }
}
