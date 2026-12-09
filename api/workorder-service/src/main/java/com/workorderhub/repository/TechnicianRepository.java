package com.workorderhub.repository;

import com.workorderhub.domain.Technician;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data access to technicians.
 */
@Repository
public interface TechnicianRepository extends JpaRepository<Technician, Long> {

    List<Technician> findByActiveTrueAndHomeRegion(String homeRegion);

    Optional<Technician> findByEmail(String email);
}
