package com.workorderhub.web;

import com.workorderhub.config.CurrentUser;
import com.workorderhub.domain.Approval;
import com.workorderhub.dto.ApprovalDto;
import com.workorderhub.mapper.ApprovalMapper;
import com.workorderhub.service.ApprovalService;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/approvals")
public class ApprovalController {

    private final ApprovalService approvals;

    public ApprovalController(ApprovalService approvals) {
        this.approvals = approvals;
    }

    @GetMapping("/pending")
    public List<ApprovalDto> pending(@RequestHeader(CurrentUser.HEADER) String user) {
        return ApprovalMapper.toDtos(approvals.pendingFor(CurrentUser.normalise(user)));
    }

    @GetMapping("/work-order/{workOrderId}")
    public List<ApprovalDto> history(@PathVariable Long workOrderId) {
        return ApprovalMapper.toDtos(approvals.historyFor(workOrderId));
    }

    @PostMapping("/{id}/approve")
    public ApprovalDto approve(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body,
                               @RequestHeader(CurrentUser.HEADER) String user) {
        String comment = body == null ? null : body.get("comment");
        Approval a = approvals.approve(id, CurrentUser.normalise(user), comment);
        return ApprovalMapper.toDto(a);
    }

    @PostMapping("/{id}/reject")
    public ApprovalDto reject(@PathVariable Long id, @RequestBody Map<String, String> body,
                              @RequestHeader(CurrentUser.HEADER) String user) {
        return ApprovalMapper.toDto(approvals.reject(id, CurrentUser.normalise(user), body.get("reason")));
    }
}
