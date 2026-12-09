package com.workorderhub.repository;

import com.workorderhub.domain.WorkOrder;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data access to work orders.
 */
@Repository
public interface WorkOrderRepository extends JpaRepository<WorkOrder, Long> {

    List<WorkOrder> findByRequesterEmailOrderByCreatedAtDesc(String requesterEmail);

    List<WorkOrder> findBySiteIdAndStatusIn(Long siteId, List<String> statuses);

    Optional<WorkOrder> findByOrderNumber(String orderNumber);

    long countByStatus(String status);
}
