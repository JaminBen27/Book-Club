package bookclub.api.bookLog;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface bookLogRepo extends JpaRepository<bookLog, Long> {
    List<bookLog> findByUsername(String username);
    Optional<bookLog> findByUsernameAndBookId(String username, String bookId);
}
