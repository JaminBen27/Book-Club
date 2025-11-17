package bookclub.api;

import bookclub.api.Groups.*;
import bookclub.api.Security.User.*;
import bookclub.api.Security.config.JwtService;
import bookclub.api.auth.*;
import bookclub.api.googleBooks.*;
import bookclub.api.Invite.*;
import com.fasterxml.jackson.core.JsonProcessingException;
import jakarta.persistence.*;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.*;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;


import java.util.List;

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

    @InjectMocks
    private InviteController inviteController; // your controller

    @Mock
    private InviteService inviteSerive;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }



}
