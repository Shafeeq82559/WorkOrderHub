package com.workorderhub.repository;

import com.workorderhub.domain.Site;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data access to sites.
 */
@Repository
public interface SiteRepository extends JpaRepository<Site, Long> {

    List<Site> findByCustomerIdAndActiveTrue(Long customerId);

    List<Site> findByCityIgnoreCase(String city);
}
