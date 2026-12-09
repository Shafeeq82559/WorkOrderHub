package com.workorderhub.web;

import com.workorderhub.config.CurrentUser;
import com.workorderhub.dto.NotificationDto;
import com.workorderhub.mapper.NotificationMapper;
import com.workorderhub.service.NotificationService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notifications;

    public NotificationController(NotificationService notifications) {
        this.notifications = notifications;
    }

    @GetMapping
    public List<NotificationDto> mine(@RequestHeader(CurrentUser.HEADER) String user,
                                      @RequestParam(value = "limit", defaultValue = "50") int limit) {
        return NotificationMapper.toDtos(notifications.forRecipient(CurrentUser.normalise(user), limit));
    }
}
