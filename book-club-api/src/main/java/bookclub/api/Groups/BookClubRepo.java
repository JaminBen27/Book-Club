package bookclub.api.Groups;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookClubRepo extends JpaRepository<BookClub, Long>, JpaSpecificationExecutor<BookClub> {
    //Get group
    Optional<BookClub> findByName(String name);

    //Save: use inherited save(BookClub club) method
    @Query("SELECT DISTINCT b.location FROM BookClub b WHERE b.location IS NOT NULL")
    List<String> findDistinctLocations();

    @Query("SELECT b FROM BookClub b WHERE " +
            "(:query IS NULL OR LOWER(b.name) LIKE LOWER(CONCAT('%', :query, '%')) " +
            "OR LOWER(b.description) LIKE LOWER(CONCAT('%', :query, '%')) " +
            "OR LOWER(b.meetingSchedule) LIKE LOWER(CONCAT('%', :query, '%'))) "+
            "AND (:location IS NULL OR LOWER(b.location) = LOWER(:location))" +
            "AND (:isPrivate IS NULL OR b.isPrivate = :isPrivate)")
    List<BookClub> searchClubs(@Param("query") String query, @Param("location") String location);

}
