package com.workorderhub.repository;

import com.workorderhub.domain.Approval;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data access to approvals.
 */
@Repository
public interface ApprovalRepository extends JpaRepository<Approval, Long> {

    List<Approval> findByWorkOrderIdOrderByApprovalLevelAsc(Long workOrderId);

    List<Approval> findByApproverEmailAndDecisionOrderByRequestedAtAsc(String approverEmail, String decision);
}
