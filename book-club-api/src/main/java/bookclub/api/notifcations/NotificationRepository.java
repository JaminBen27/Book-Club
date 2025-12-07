package bookclub.api.notifcations;

import bookclub.api.notifcations.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByUsernameAndStatusNotOrderByCreatedAtDesc(String username, Integer status);

    List<Notification> findByUsernameAndStatusOrderByCreatedAtDesc(String username, Integer status);

    Long countByUsernameAndStatus(String username, Integer status);

    @Modifying
    @Query("UPDATE Notification n SET n.status = 1 WHERE n.username = :username AND n.status = 0")
    int markAllAsReadByUsername(@Param("username") String username);
}