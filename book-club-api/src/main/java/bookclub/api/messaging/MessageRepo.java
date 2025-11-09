package bookclub.api.messaging;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepo extends JpaRepository<Message, Long> {
    
    //gets all messages for the club from oldest to youngest
    @Query("SELECT m FROM Message m WHERE m.clubId = :clubId ORDER BY m.createdAt ASC")
    List<Message> findByClubIdOrderByCreatedAtAsc(@Param("clubId") Long clubId);

    //gets all messages for the club from youngest to oldest
    @Query("SELECT m FROM Message m WHERE m.clubId = :clubId ORDER BY m.createdAt DESC")
    List<Message> findByClubIdOrderByCreatedAtDesc(@Param("clubId") Long clubId);

    //gets all messages for the club that can be limited
    @Query("SELECT m FROM Message m WHERE m.clubId = :clubId ORDER BY m.createdAt DESC")
    List<Message> findRecentMessagesByClubId(@Param("clubId") Long clubId);
}

