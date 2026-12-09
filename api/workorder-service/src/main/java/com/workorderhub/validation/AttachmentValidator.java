package com.workorderhub.validation;

import com.workorderhub.domain.Attachment;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Attachment records entered on the admin screens.
 */
@Component
public class AttachmentValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Attachment entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getFileName() != null && entity.getFileName().length() > 255) {
            problems.add("fileName must be at most 255 characters");
        }
        if (entity.getContentType() != null && entity.getContentType().length() > 255) {
            problems.add("contentType must be at most 255 characters");
        }
        if (entity.getStorageKey() != null && entity.getStorageKey().length() > 255) {
            problems.add("storageKey must be at most 255 characters");
        }
        if (entity.getUploadedBy() != null && entity.getUploadedBy().length() > 255) {
            problems.add("uploadedBy must be at most 255 characters");
        }
        if (entity.getChecksum() != null && entity.getChecksum().length() > 255) {
            problems.add("checksum must be at most 255 characters");
        }
        if (entity.getScanStatus() != null && entity.getScanStatus().length() > 255) {
            problems.add("scanStatus must be at most 255 characters");
        }
        if (entity.getDescription() != null && entity.getDescription().length() > 4000) {
            problems.add("description must be at most 4000 characters");
        }
        if (entity.getThumbnailKey() != null && entity.getThumbnailKey().length() > 255) {
            problems.add("thumbnailKey must be at most 255 characters");
        }
        if (entity.getCreatedBy() != null && entity.getCreatedBy().length() > 255) {
            problems.add("createdBy must be at most 255 characters");
        }
        if (entity.getUpdatedBy() != null && entity.getUpdatedBy().length() > 255) {
            problems.add("updatedBy must be at most 255 characters");
        }
        if (entity.getSourceSystem() != null && entity.getSourceSystem().length() > 255) {
            problems.add("sourceSystem must be at most 255 characters");
        }
        if (entity.getExternalRef() != null && entity.getExternalRef().length() > 255) {
            problems.add("externalRef must be at most 255 characters");
        }
        if (entity.getTenantCode() != null && entity.getTenantCode().length() > 255) {
            problems.add("tenantCode must be at most 255 characters");
        }
        return problems;
    }

    public void check(Attachment entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Attachment entity) {
        return problems(entity).isEmpty();
    }
}
