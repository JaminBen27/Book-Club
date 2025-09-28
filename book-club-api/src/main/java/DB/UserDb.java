package DB;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserDb {
    private final UserRepo userRepo;

    //Constructor
    public UserDb(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    //Gets all users
    public List<User> getAllUsers() {
        return this.userRepo.findAll();
    }

    //Gets single user by id
    public User getUser(int userId) {
        return this.userRepo.findById(userId);
    }
-
    //Adds user based on user object passed in
    public void addUser(User user) {
        this.userRepo.save(user);
    }

    //Deletes user by id
    public void deleteUser(int userId) {
        this.userRepo.deleteById(userId);
    }

    //Updates user info based on changes made to user object
    public void updateUser(User user) {
        this.userRepo.save(user);
    }
}