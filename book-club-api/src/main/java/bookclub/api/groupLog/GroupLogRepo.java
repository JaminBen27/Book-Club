package bookclub.api.groupLog;

import bookclub.api.bookLog.bookLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GroupLogRepo extends JpaRepository<GroupLog, Long> {

    List<GroupLog> findByUsername(String username);

    List<GroupLog> findByGroupId(Long groupId);

    boolean existsByUsernameAndGroupId(String username, Long groupId);
}