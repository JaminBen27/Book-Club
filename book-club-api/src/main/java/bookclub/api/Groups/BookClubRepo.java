package bookclub.api.Groups;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BookClubRepo extends JpaRepository<BookClub, Long> {
    //Get group
    Optional<BookClub> findByName(String name);

    //Save: use inherited save(BookClub club) method
}
