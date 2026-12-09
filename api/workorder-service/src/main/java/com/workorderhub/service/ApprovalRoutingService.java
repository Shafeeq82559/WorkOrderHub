package com.workorderhub.service;

import com.workorderhub.domain.WorkOrder;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

/**
 * Decides how many approval levels a work order needs and who approves each level.
 */
@Service
public class ApprovalRoutingService {

    /** Above this estimated cost a second (finance) approval is needed. */
    static final BigDecimal SECOND_LEVEL_THRESHOLD = new BigDecimal("10000");

    private final JdbcTemplate jdbc;
    private final String financeApprover;

    public ApprovalRoutingService(JdbcTemplate jdbc,
                                  @Value("${workorderhub.finance-approver:finance.approvals@workorderhub.test}")
                                  String financeApprover) {
        this.jdbc = jdbc;
        this.financeApprover = financeApprover;
    }

    public int levelsRequired(BigDecimal estimatedCost) {
        if (estimatedCost == null) {
            return 1;
        }
        return estimatedCost.compareTo(SECOND_LEVEL_THRESHOLD) > 0 ? 2 : 1;
    }

    public String approverFor(WorkOrder workOrder, int level) {
        if (level >= 2) {
            return financeApprover;
        }
        List<String> owners = jdbc.queryForList(
                "SELECT owner_email FROM cost_centers WHERE code = ?", String.class, workOrder.getCostCenterCode());
        if (owners.isEmpty() || owners.get(0) == null) {
            return financeApprover;
        }
        return owners.get(0);
    }
}
