package bookclub.api.Security.User;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserDb {
    private final UserRepo userRepo;

    public UserDb(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    public Optional<User> getUser(String username) {
        System.out.println("DB called for username: " + username);
        return userRepo.findByUsername(username);
    }

    public void addUser(User user) {
        userRepo.save(user);
    }
}
