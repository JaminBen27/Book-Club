package bookclub.api.notifcations;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public List<Notification> getAllNotifications(String username) {
        return notificationRepository.findByUsernameAndStatusNotOrderByCreatedAtDesc(
                username,
                Notification.Status.DELETED.getValue()
        );
    }


    public List<Notification> getNotificationsByStatus(String username, Integer status) {
        return notificationRepository.findByUsernameAndStatusOrderByCreatedAtDesc(username, status);
    }


    public NotificationCountResponse getUnreadCount(String username) {
        Long count = notificationRepository.countByUsernameAndStatus(
                username,
                Notification.Status.UNREAD.getValue()
        );
        return new NotificationCountResponse(count);
    }

    public Notification createNotification(NotificationRequest request) {
        Notification notification = new Notification();
        notification.setUsername(request.getUsername());
        notification.setMessage(request.getMessage());
        notification.setStatus(Notification.Status.UNREAD.getValue());

        return notificationRepository.save(notification);
    }


    @Transactional
    public Notification markAsRead(Long id) {
        Optional<Notification> optionalNotification = notificationRepository.findById(id);

        if (optionalNotification.isEmpty()) {
            throw new RuntimeException("Notification not found with id: " + id);
        }

        Notification notification = optionalNotification.get();
        notification.setStatus(Notification.Status.READ.getValue());

        return notificationRepository.save(notification);
    }


    @Transactional
    public int markAllAsRead(String username) {
        return notificationRepository.markAllAsReadByUsername(username);
    }

    @Transactional
    public void deleteNotification(Long id) {
        Optional<Notification> optionalNotification = notificationRepository.findById(id);

        if (optionalNotification.isEmpty()) {
            throw new RuntimeException("Notification not found with id: " + id);
        }

        Notification notification = optionalNotification.get();
        notification.setStatus(Notification.Status.DELETED.getValue());

        notificationRepository.save(notification);
    }

    @Transactional
    public void hardDeleteNotification(Long id) {
        notificationRepository.deleteById(id);
    }
}