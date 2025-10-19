package bookclub.api;

import bookclub.api.Groups.BookClub;
import bookclub.api.Security.Token.*;
import bookclub.api.Security.User.*;
import bookclub.api.Security.config.JwtService;
import bookclub.api.auth.*;
import bookclub.api.auth.RegisterRequest;
import jakarta.persistence.*;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;



@SpringBootTest
@ActiveProfiles("testdb")
@ExtendWith(MockitoExtension.class)
public class BookClubApplicationTest {
    @PersistenceContext
    private EntityManager em;

    @Mock
    private UserRepo userRepo;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthenticationService authenticationService; // your service class

    @Test
    void contextLoads() {}

    @Test
    @Transactional
    void testBookClub(){
        BookClub bc = new BookClub();
        bc.setName("Fantasy Lovers");
        bc.setDescription("A club for those who long to be in a dream world");

        em.persist(bc);
        em.flush();
        BookClub found = em.find(BookClub.class, bc.getId());

        assertThat(found).isNotNull();
        assertThat(found.getName()).isEqualTo(bc.getName());
        assertThat(found.getDescription()).isEqualTo(bc.getDescription());
        assertThat(found.getId()).isGreaterThan(0);
    }

//    @Test
//    void testRegister() {
//        RegisterRequest req = new RegisterRequest();
//        req.setFirstName("John");
//        req.setLastName("Doe");
//        req.setUsername("johndoe");
//        req.setPassword("password");
//
//        User savedUser = User.builder()
//                .firstname("John")
//                .lastname("Doe")
//                .username("johndoe")
//                .password("password")
//                .role(Role.USER)
//                .build();
//
//        String expectedTok = "jwt-token";
//
//        AuthenticationResponse response = authenticationService.register(req);
//
//        assertThat(response).isNotNull();
//        assertThat(response.getToken()).isEqualTo(expectedTok);
//    }

}
