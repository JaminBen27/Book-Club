package bookclub.DB;

@Repository
public interface UserRepo extends JpaRepository<User, Integer> {
//Empty for now, built in methods will suffice. As app grows custom queries might need to be added
}