//package bookclub.api.Login;
//
//import bookclub.api.Security.User.User;
//import bookclub.api.Security.User.UserDb;
//import org.springframework.stereotype.Service;
//import java.util.Optional;
//
//@Service
//public class LoginService {
//    private final UserDb userDb;
//
//    public LoginService(UserDb userDb) {
//        this.userDb = userDb;
//    }
//
//    public boolean verifyLogin(Login login) {
//        System.out.println("Service called for username: " + login.getUsername());
//        Optional<User> user = userDb.getUser(login.getUsername());
//
//        return user.map(u -> u.getPassword().equals(login.getPassword())).orElse(false);
//    }
//
//    public void addAccount(Login login) {
//        System.out.println("Service called to add account");
//        User user = new User(login.getUsername,login.getPassword);
//        userDb.addUser(user);
//    }
//}
