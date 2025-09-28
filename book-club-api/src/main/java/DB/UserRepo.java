package DB;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {
//Empty for now, built in methods will suffice. As app grows custom queries might need to be added
}