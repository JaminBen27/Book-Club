package bookclub.api;

import bookclub.api.Groups.*;
import bookclub.api.Security.Token.*;
import bookclub.api.Security.User.*;
import bookclub.api.Security.config.JwtService;
import bookclub.api.auth.*;
import bookclub.api.auth.RegisterRequest;
import bookclub.api.openLibrary.*;
import com.fasterxml.jackson.core.JsonProcessingException;
import jakarta.persistence.*;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;


import java.util.List;

import static java.util.Optional.empty;
import static java.util.function.Predicate.not;
import static net.bytebuddy.matcher.ElementMatchers.is;
import static org.assertj.core.api.AssertionsForClassTypes.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.mockito.Mockito.mock;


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

    @Mock
    private AuthenticationManager authenticationmanager;

    @Mock
    private ResponseEntity responseEntity;

    @InjectMocks
    private AuthenticationService authenticationService;

    @Test
    void contextLoads() {}

    @Mock
    BookClubDB db;

    @Test
    @Transactional
    void testCreateBookClub(){
        BookClubController bcc = new BookClubController(db);
        BookClub bc = new BookClub();
        bc.setName("Fantasy Lovers");
        bc.setDescription("A club for those who long to be in a dream world");

        responseEntity = bcc.addClub(bc);
        assertEquals(HttpStatus.OK, responseEntity.getStatusCode());

    }

    @Test
    void testSearchBookClub() {
        BookClubController bcc = new BookClubController(db);
        BookClub bc = new BookClub();
        bc.setName("Fantasy Lovers");
        bc.setDescription("A club for those who long to be in a dream world");

        responseEntity = bcc.addClub(bc);
        assertEquals(HttpStatus.OK, responseEntity.getStatusCode());
    }

    @Test
    void testSearchBooks() throws JsonProcessingException {
        BookController bc = new BookController();
        List<Book> bookList =  bc.getBooks("Mistborn");

        assertFalse(bookList.isEmpty());
    }
    @Autowired
    private AuthenticationService authService;

    @Test
    void testRegister() {
        RegisterRequest req = new RegisterRequest();
        req.setFirstName("John");
        req.setLastName("Doe");
        req.setUsername("johndoe");
        req.setPassword("password123");
        AuthenticationService a;
        AuthenticationResponse response = authService.register(req);


        assertThat(response).isNotNull();
        assertThat(response.getToken()).isNotBlank();

        assertThat(userRepo.findByUsername("johndoe")).isPresent();
    }

    @Test
    void testAuthenticate() {
        AuthenticationRequest authReq = new AuthenticationRequest();
        RegisterRequest regReq = new RegisterRequest();
        regReq.setFirstName("John");
        regReq.setLastName("Doe");
        regReq.setUsername("johndoe");
        regReq.setPassword("password");

        User savedUser = User.builder()
                .firstname("John")
                .lastname("Doe")
                .username("johndoe")
                .password("encoded-password")
                .role(Role.USER)
                .build();

        AuthenticationResponse regResponse = authenticationService.register(regReq);
        authReq.setUsername("johndoe");
        authReq.setPassword("encoded-password");

        // Act
        AuthenticationResponse response = authenticationService.authenticate(authReq);
        assertThat(response.getToken()).isNotNull();
    }
}
