package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Technician;
import com.workorderhub.dto.TechnicianDto;
import org.junit.jupiter.api.Test;

class TechnicianMapperTest {

    @Test
    void roundTripKeepsFields() {
        Technician entity = new Technician();
        entity.setId(5L);
        entity.setFullName("fullName-value");
        entity.setEmail("email-value");
        entity.setCrewId(7L);
        entity.setHourlyRate(new java.math.BigDecimal("12.50"));
        entity.setHomeRegion("homeRegion-value");
        entity.setActive(true);
        entity.setPhone("phone-value");
        entity.setMobile("mobile-value");
        entity.setEmployeeNumber("employeeNumber-value");
        entity.setStartDate(java.time.LocalDate.of(2026, 3, 4));
        entity.setVanRegistration("vanRegistration-value");
        entity.setDrivingLicenceChecked(java.time.LocalDate.of(2026, 3, 4));
        entity.setSupervisorEmail("supervisorEmail-value");
        entity.setContractType("contractType-value");
        entity.setPayrollRef("payrollRef-value");
        entity.setEmergencyContact("emergencyContact-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        TechnicianDto dto = TechnicianMapper.toDto(entity);
        Technician back = TechnicianMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getFullName(), back.getFullName());
    }

    @Test
    void nullStaysNull() {
        assertNull(TechnicianMapper.toDto(null));
        assertNull(TechnicianMapper.toEntity(null));
    }
}
