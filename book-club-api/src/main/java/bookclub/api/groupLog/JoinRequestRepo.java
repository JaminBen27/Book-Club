package bookclub.api.groupLog;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface JoinRequestRepo extends JpaRepository<JoinRequestEntity, Long> {

    List<JoinRequestEntity> findByGroupIdAndStatus(Long groupId, String status);

    List<JoinRequestEntity> findByGroupIdOrderByCreatedAtDesc(Long groupId);

    Optional<JoinRequestEntity> findByUsernameAndGroupIdAndStatus(String username, Long groupId, String status);

    boolean existsByUsernameAndGroupIdAndStatus(String username, Long groupId, String status);

    @Query("SELECT jr FROM JoinRequestEntity jr " +
           "WHERE jr.status = 'PENDING' " +
           "ORDER BY jr.createdAt DESC")
    List<JoinRequestEntity> findPendingRequests();
}

