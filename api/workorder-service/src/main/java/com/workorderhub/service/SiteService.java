package com.workorderhub.service;

import com.workorderhub.domain.Site;
import com.workorderhub.exception.NotFoundException;
import com.workorderhub.exception.ValidationException;
import com.workorderhub.repository.SiteRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Customer sites (buildings) that work orders are raised against.
 */
@Service
public class SiteService {

    private static final Logger LOG = LoggerFactory.getLogger(SiteService.class);

    private final SiteRepository sites;
    private final AuditService audit;
    private final Clock clock;

    public SiteService(SiteRepository sites, AuditService audit, Clock clock) {
        this.sites = sites;
        this.audit = audit;
        this.clock = clock;
    }

    public List<Site> all() {
        return sites.findAll();
    }

    public List<Site> forCustomer(Long customerId) {
        return sites.findByCustomerIdAndActiveTrue(customerId);
    }

    public Site get(Long id) {
        return sites.findById(id).orElseThrow(() -> new NotFoundException("Site " + id + " not found"));
    }

    @Transactional
    public Site create(Site site, String actor) {
        if (site.getName() == null || site.getName().isBlank()) {
            throw new ValidationException("Site name is required");
        }
        if (site.getCustomerId() == null) {
            throw new ValidationException("customerId is required");
        }
        site.setActive(true);
        site.setCreatedAt(LocalDateTime.now(clock));
        Site saved = sites.save(site);
        audit.record("SITE", saved.getId(), "CREATED", actor, saved.getName());
        return saved;
    }

    @Transactional
    public Site rename(Long id, String newName, String actor) {
        Site site = get(id);
        String old = site.getName();
        site.setName(newName);
        Site saved = sites.save(site);
        audit.record("SITE", id, "RENAMED", actor, old + " -> " + newName);
        return saved;
    }

    @Transactional
    public void deactivate(Long id, String actor) {
        Site site = get(id);
        site.setActive(false);
        sites.save(site);
        audit.record("SITE", id, "DEACTIVATED", actor, site.getName());
    }

    @Transactional
    public void delete(Long id, String actor) {
        Site site = get(id);
        sites.delete(site);
        audit.record("SITE", id, "DELETED", actor, site.getName());
        LOG.info("Site {} deleted by {}", id, actor);
    }
}
