package bookclub.api;

import bookclub.api.Groups.*;
import bookclub.api.Security.User.*;
import bookclub.api.Security.config.JwtService;
import bookclub.api.auth.*;
import bookclub.api.googleBooks.*;
import bookclub.api.Invite.*;
import bookclub.api.bookLog.*;
import bookclub.api.groupLog.*;
import bookclub.api.messaging.*;
import bookclub.api.notifcations.*;
import bookclub.api.Recommendations.*;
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

import java.time.LocalDateTime;
import java.util.*;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;


@SpringBootTest
@ActiveProfiles("testdb")
@ExtendWith(MockitoExtension.class)
public class BookClubApplicationTest {

    @InjectMocks
    private AuthenticationService authenticationService;

    @Mock
    BookClubDB db;

    @Mock
    private InviteService inviteService;


    @Mock
    private GroupLogService groupLogService;



    @Mock
    private BookClubRepo bookClubRepo;

    @InjectMocks
    private InviteController inviteController;


    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void contextLoads() {}

    // ==================== AuthenticationController Tests ====================

    @Test
    void testPingEndpoint(){
        AuthenticationController authController = new AuthenticationController(authenticationService);
        String response = authController.ping();
        assertEquals("pong", response);
    }

    @Test
    void testRegisterUserWithEmptyFields(){
        RegisterRequest request = new RegisterRequest();
        request.setUsername("");
        request.setPassword("");

        assertNotNull(request);
        assertEquals("", request.getUsername());
    }

    // ==================== BookLogController Tests ====================



    @Test
    void testAddBookWithNullAuthor(){
        bookLogRequest request = new bookLogRequest();
        request.setUsername("testuser");
        request.setTitle("Test Book");
        request.setAuthor(null);
        request.setBookId("123456");

        assertNotNull(request);
        assertNull(request.getAuthor());
    }

    @Test
    void testAddBookWithEmptyGenre(){
        bookLogRequest request = new bookLogRequest();
        request.setUsername("testuser");
        request.setTitle("Test Book");
        request.setGenre(new ArrayList<>());

        assertNotNull(request);
        assertTrue(request.getGenre().isEmpty());
    }



    @Test
    void testAddBookWithLongDescription(){
        bookLogRequest request = new bookLogRequest();
        request.setUsername("testuser");
        request.setTitle("Test Book");
        request.setDescription("A".repeat(5000));

        assertNotNull(request);
        assertEquals(5000, request.getDescription().length());
    }

    @Test
    void testAddBookWithSpecialCharacters(){
        bookLogRequest request = new bookLogRequest();
        request.setUsername("test@user#123");
        request.setTitle("Book & Title's \"Special\" <Characters>");
        request.setAuthor(List.of("Author's Name"));

        assertNotNull(request);
        assertTrue(request.getTitle().contains("&"));
    }

    // ==================== BookController Tests (Extended) ====================

    @Test
    void testSearchBooks() throws JsonProcessingException {
        BookController bc = new BookController();
        List<Book> bookList = bc.getBooks("Mistborn");

        assertFalse(bookList.isEmpty());
    }

    @Test
    void testSearchBooksWithSpaces() throws JsonProcessingException {
        BookController bc = new BookController();
        List<Book> bookList = bc.getBooks("Harry Potter");

        assertNotNull(bookList);
    }

    @Test
    void testSearchBooksWithNumbers() throws JsonProcessingException {
        BookController bc = new BookController();
        List<Book> bookList = bc.getBooks("Catch-22");

        assertNotNull(bookList);
    }

    @Test
    void testSearchBooksWithAuthorName() throws JsonProcessingException {
        BookController bc = new BookController();
        List<Book> bookList = bc.getBooks("Brandon Sanderson");

        assertNotNull(bookList);
    }

    // ==================== BookClubController Tests (Extended) ====================

    @Test
    @Transactional
    void testCreateBookClub(){
        BookClubController bcc = new BookClubController(db);
        BookClub bc = new BookClub();
        bc.setName("Fantasy Lovers");
        bc.setDescription("A club for those who long to be in a dream world");

        when(db.addClub(any(BookClub.class))).thenReturn(bc);

        ResponseEntity<BookClub> result = bcc.addClub(bc);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertNotNull(result.getBody());
    }



    @Test
    void testGetBookClubByNameNotFound(){
        BookClubController bcc = new BookClubController(db);

        when(db.getClubByName("NonExistent")).thenReturn(Optional.empty());

        Optional<BookClub> result = bcc.getClub("NonExistent");

        assertFalse(result.isPresent());
    }

    @Test
    void testSearchBookClubsWithFilters(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        List<BookClub> clubs = new ArrayList<>();
        BookClub bc1 = new BookClub();
        bc1.setName("Fantasy Club");
        bc1.setLocation("New York");
        clubs.add(bc1);

        when(bookClubRepo.searchClubs("Fantasy", "New York")).thenReturn(clubs);

        Map<String, String> filters = new HashMap<>();
        filters.put("query", "Fantasy");
        filters.put("location", "New York");

        ResponseEntity<List<BookClub>> result = bcc.searchClubs(filters);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertFalse(result.getBody().isEmpty());
    }

    @Test
    void testSearchBookClubsEmptyFilters(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        when(bookClubRepo.searchClubs(null, null)).thenReturn(new ArrayList<>());

        Map<String, String> filters = new HashMap<>();
        filters.put("query", "");
        filters.put("location", "");

        ResponseEntity<List<BookClub>> result = bcc.searchClubs(filters);

        assertEquals(HttpStatus.OK, result.getStatusCode());
    }

    @Test
    void testGetFilterOptions(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        List<String> locations = List.of("New York", "Los Angeles", "Chicago");
        when(bookClubRepo.findDistinctLocations()).thenReturn(locations);
        when(bookClubRepo.findAll()).thenReturn(new ArrayList<>());

        Map<String, List<String>> result = bcc.getFilterOptions();

        assertNotNull(result);
        assertTrue(result.containsKey("locations"));
        assertEquals(3, result.get("locations").size());
    }

    @Test
    void testClearAllBookClubs(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        doNothing().when(bookClubRepo).deleteAll();

        ResponseEntity<Void> result = bcc.clearAllClubs();

        assertEquals(HttpStatus.NO_CONTENT, result.getStatusCode());
        verify(bookClubRepo, times(1)).deleteAll();
    }

    @Test
    void testGetBookClubById(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        BookClub bc = new BookClub();
        bc.setId(1L);
        bc.setName("Test Club");

        when(bookClubRepo.findById(1L)).thenReturn(Optional.of(bc));

        ResponseEntity<BookClub> result = bcc.getBookClubById(1L);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertNotNull(result.getBody());
        assertEquals(1L, result.getBody().getId());
    }

    @Test
    void testGetBookClubByIdNotFound(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        when(bookClubRepo.findById(999L)).thenReturn(Optional.empty());

        ResponseEntity<BookClub> result = bcc.getBookClubById(999L);

        assertEquals(HttpStatus.NOT_FOUND, result.getStatusCode());
    }

    @Test
    void testGetAllBookClubs(){
        BookClubController bcc = new BookClubController(db);
        bcc.brepo = bookClubRepo;

        List<BookClub> clubs = new ArrayList<>();
        BookClub bc1 = new BookClub();
        bc1.setName("Club 1");
        BookClub bc2 = new BookClub();
        bc2.setName("Club 2");
        clubs.add(bc1);
        clubs.add(bc2);

        when(bookClubRepo.findAll()).thenReturn(clubs);

        ResponseEntity<List<BookClub>> result = bcc.getAllClubs();

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertEquals(2, result.getBody().size());
    }

    // ==================== InviteController Tests (Extended) ====================

    @Test
    void testGetUserInvitations(){
        List<InvitationResponse> invitations = new ArrayList<>();
        InvitationResponse inv1 = new InvitationResponse();
        inv1.setInviteeUsername("testuser");
        invitations.add(inv1);

        when(inviteService.getInvitationsWithClubNamesByUsername("testuser"))
                .thenReturn(invitations);

        ResponseEntity<List<InvitationResponse>> result =
                inviteController.getUserInvitations("testuser");

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertFalse(result.getBody().isEmpty());
    }

    @Test
    void testGetUserInvitationsEmpty(){
        when(inviteService.getInvitationsWithClubNamesByUsername("testuser"))
                .thenReturn(new ArrayList<>());

        ResponseEntity<List<InvitationResponse>> result =
                inviteController.getUserInvitations("testuser");

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertTrue(result.getBody().isEmpty());
    }

    @Test
    void testGetInvitationById(){
        InvitationResponse invitation = new InvitationResponse();
        invitation.setId(1L);

        when(inviteService.getInvitationWithClubNameById(1L))
                .thenReturn(Optional.of(invitation));

        ResponseEntity<InvitationResponse> result = inviteController.getInvitation(1L);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertNotNull(result.getBody());
    }

    @Test
    void testGetInvitationByIdNotFound(){
        when(inviteService.getInvitationWithClubNameById(999L))
                .thenReturn(Optional.empty());

        ResponseEntity<InvitationResponse> result = inviteController.getInvitation(999L);

        assertEquals(HttpStatus.NOT_FOUND, result.getStatusCode());
    }

    @Test
    void testSendInvitation(){
        InviteController.InvitationRequest request = new InviteController.InvitationRequest();
        request.setInviterUsername("inviter");
        request.setInviteeUsername("invitee");
        request.setClubId(1L);
        request.setMessage("Join our club!");

        List<GroupLog> groupLogs = new ArrayList<>();
        GroupLog log = new GroupLog();
        log.setGroupId(1L);
        groupLogs.add(log);

        when(groupLogService.getGroupsForUser("inviter")).thenReturn(groupLogs);
        when(inviteService.invitationExists(anyString(), anyString(), anyLong())).thenReturn(false);
        when(groupLogService.getGroupsForUser("invitee")).thenReturn(new ArrayList<>());

        Invitation invitation = new Invitation();
        when(inviteService.saveInvitation(any(Invitation.class))).thenReturn(invitation);

        ResponseEntity<String> result = inviteController.sendInvitation(request);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertEquals("Invitation sent successfully", result.getBody());
    }

    @Test
    void testSendInvitationNotMember(){
        InviteController.InvitationRequest request = new InviteController.InvitationRequest();
        request.setInviterUsername("inviter");
        request.setInviteeUsername("invitee");
        request.setClubId(1L);

        when(groupLogService.getGroupsForUser("inviter")).thenReturn(new ArrayList<>());

        ResponseEntity<String> result = inviteController.sendInvitation(request);

        assertEquals(HttpStatus.FORBIDDEN, result.getStatusCode());
    }

    @Test
    void testSendInvitationAlreadyExists(){
        InviteController.InvitationRequest request = new InviteController.InvitationRequest();
        request.setInviterUsername("inviter");
        request.setInviteeUsername("invitee");
        request.setClubId(1L);

        List<GroupLog> groupLogs = new ArrayList<>();
        GroupLog log = new GroupLog();
        log.setGroupId(1L);
        groupLogs.add(log);

        when(groupLogService.getGroupsForUser("inviter")).thenReturn(groupLogs);
        when(inviteService.invitationExists(anyString(), anyString(), anyLong())).thenReturn(true);

        ResponseEntity<String> result = inviteController.sendInvitation(request);

        assertEquals(HttpStatus.CONFLICT, result.getStatusCode());
    }

    @Test
    void testSendInvitationUserAlreadyMember(){
        InviteController.InvitationRequest request = new InviteController.InvitationRequest();
        request.setInviterUsername("inviter");
        request.setInviteeUsername("invitee");
        request.setClubId(1L);

        List<GroupLog> groupLogs = new ArrayList<>();
        GroupLog log = new GroupLog();
        log.setGroupId(1L);
        groupLogs.add(log);

        when(groupLogService.getGroupsForUser("inviter")).thenReturn(groupLogs);
        when(inviteService.invitationExists(anyString(), anyString(), anyLong())).thenReturn(false);
        when(groupLogService.getGroupsForUser("invitee")).thenReturn(groupLogs);

        ResponseEntity<String> result = inviteController.sendInvitation(request);

        assertEquals(HttpStatus.CONFLICT, result.getStatusCode());
    }


    @Test
    void testAcceptInvitationNotFound(){
        when(inviteService.getInvitationById(999L)).thenReturn(Optional.empty());

        ResponseEntity<String> result = inviteController.acceptInvitation(999L);

        assertEquals(HttpStatus.NOT_FOUND, result.getStatusCode());
    }

    @Test
    void testAcceptInvitationNotPending(){
        Invitation invitation = new Invitation();
        invitation.setId(1L);
        invitation.setStatus(InviteStatus.ACCEPTED);

        when(inviteService.getInvitationById(1L)).thenReturn(Optional.of(invitation));

        ResponseEntity<String> result = inviteController.acceptInvitation(1L);

        assertEquals(HttpStatus.BAD_REQUEST, result.getStatusCode());
    }



    @Test
    void testDeclineInvitationNotFound(){
        when(inviteService.getInvitationById(999L)).thenReturn(Optional.empty());

        ResponseEntity<String> result = inviteController.declineInvitation(999L);

        assertEquals(HttpStatus.NOT_FOUND, result.getStatusCode());
    }

    @Test
    void testGetSentInvitations(){
        List<Invitation> invitations = new ArrayList<>();
        Invitation inv1 = new Invitation();
        inv1.setInviterUsername("sender");
        invitations.add(inv1);

        when(inviteService.getInvitationsByInviter("sender")).thenReturn(invitations);

        ResponseEntity<List<Invitation>> result = inviteController.getSentInvitations("sender");

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertFalse(result.getBody().isEmpty());
    }

    @Test
    void testDeleteInvitation(){
        Invitation invitation = new Invitation();
        invitation.setId(1L);

        when(inviteService.getInvitationById(1L)).thenReturn(Optional.of(invitation));
        doNothing().when(inviteService).deleteInvitation(1L);

        ResponseEntity<String> result = inviteController.deleteInvitation(1L);

        assertEquals(HttpStatus.OK, result.getStatusCode());
        assertEquals("Invitation deleted successfully", result.getBody());
    }


}