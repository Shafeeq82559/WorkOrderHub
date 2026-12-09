package com.workorderhub.repository;

import com.workorderhub.domain.Invoice;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data access to invoices.
 */
@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    Optional<Invoice> findByWorkOrderId(Long workOrderId);

    List<Invoice> findByStatusOrderByIssuedOnDesc(String status);

    List<Invoice> findByCostCenterCode(String costCenterCode);
}
