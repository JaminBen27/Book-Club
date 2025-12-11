package bookclub.api.notifcations;


import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"})
public class NotificationController {

    private final NotificationService notificationService;


    @GetMapping("/{username}")
    public ResponseEntity<List<Notification>> getNotifications(
            @PathVariable String username,
            @RequestParam(required = false) Integer status) {

        List<Notification> notifications;

        if (status != null) {
            notifications = notificationService.getNotificationsByStatus(username, status);
        } else {
            notifications = notificationService.getAllNotifications(username);
        }

        return ResponseEntity.ok(notifications);
    }


    @GetMapping("/{username}/count")
    public ResponseEntity<NotificationCountResponse> getUnreadCount(@PathVariable String username) {
        NotificationCountResponse count = notificationService.getUnreadCount(username);
        return ResponseEntity.ok(count);
    }


    @PostMapping
    public ResponseEntity<Notification> createNotification(@RequestBody NotificationRequest request) {
        try {
            Notification notification = notificationService.createNotification(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(notification);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }


    @PutMapping("/{id}/read")
    public ResponseEntity<Notification> markAsRead(@PathVariable Long id) {
        try {
            Notification notification = notificationService.markAsRead(id);
            return ResponseEntity.ok(notification);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }


    @PutMapping("/{username}/read-all")
    public ResponseEntity<String> markAllAsRead(@PathVariable String username) {
        int updated = notificationService.markAllAsRead(username);
        return ResponseEntity.ok(updated + " notifications marked as read");
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNotification(@PathVariable Long id) {
        try {
            notificationService.deleteNotification(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}/hard")
    public ResponseEntity<Void> hardDeleteNotification(@PathVariable Long id) {
        notificationService.hardDeleteNotification(id);
        return ResponseEntity.noContent().build();
    }
}