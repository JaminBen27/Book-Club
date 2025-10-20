//package bookclub.api;
//import bookclub.api.Security.User.*;
//import bookclub.api.Security.User.UserDb;
//import org.checkerframework.checker.units.qual.A;
//import org.junit.jupiter.api.BeforeAll;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
//import org.springframework.context.annotation.Bean;
//import org.springframework.test.context.ActiveProfiles;
//
//import java.util.List;
//import java.util.Optional;
//
//import static org.junit.jupiter.api.Assertions.*;
//
//@DataJpaTest
//@ActiveProfiles("testdb")
//public class UserTest {
//    private UserDb db;
//
//    @Autowired
//    private UserRepo repo;
//
//    @BeforeEach
//    public void setup() {
//        this.db = new UserDb(repo);
//        //Completely clears in memory test db
//        this.repo.deleteAll();
//
//        //Adds three test users to in memory test db
//        User user1 = User.builder()
//                .firstname("first1")
//                .lastname("last1")
//                .username("user1")
//                .password("pass1")
//                .role(Role.USER)
//                .build();
//
//        User user2 = User.builder()
//                .firstname("first2")
//                .lastname("last2")
//                .username("user2")
//                .password("pass2")
//                .role(Role.USER)
//                .build();
//
//        User user3 = User.builder()
//                .firstname("first3")
//                .lastname("last3")
//                .username("user3")
//                .password("pass3")
//                .role(Role.USER)
//                .build();
//
//        this.repo.save(user1);
//        this.repo.save(user2);
//        this.repo.save(user3);
//    }
//
//    //Checks if all users are retrieved by getAllUsers() method
//    @Test
//    public void getAllUsersTest() {
//        List<User> result = this.db.getAllUsers();
//        assertEquals(3, result.size());
//    }
//
//    //Checks if user can be retrieved by username
//    @Test
//    public void getUserTest() {
//        Optional<User> result = this.db.getUser("user1");
//
//        assertEquals("user1",  result.get().getUsername());
//        assertEquals("pass1",  result.get().getPassword());
//    }
//
//    //Checks to see if null is returned if user does not exist
//    @Test
//    public void getUserNullTest() {
//        Optional<User> result = this.db.getUser("user4");
//
//        assertTrue(result.isEmpty());
//    }
//
//    //Checks to see if user can be added
//    @Test
//    public void addUserTest() {
//        User user = User.builder()
//                .firstname("first4")
//                .lastname("last4")
//                .username("user4")
//                .password("pass4")
//                .role(Role.USER)
//                .build();
//
//        this.repo.save(user);
//
//        Optional<User> result = this.db.getUser("user4");
//
//        assertEquals("user4", result.get().getUsername());
//        assertEquals("pass4", result.get().getPassword());
//    }
//}
