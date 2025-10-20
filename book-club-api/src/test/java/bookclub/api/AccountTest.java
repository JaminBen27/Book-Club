//package bookclub.api;
//
//import bookclub.api.Security.User.UserRepo;
//import bookclub.api.auth.AuthenticationRequest;
//import bookclub.api.auth.AuthenticationResponse;
//import bookclub.api.auth.AuthenticationService;
//import bookclub.api.auth.RegisterRequest;
//import org.junit.jupiter.api.Test;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.test.context.SpringBootTest;
//import org.springframework.test.context.ActiveProfiles;
//import org.springframework.transaction.annotation.Transactional;
//
//import static org.assertj.core.api.Assertions.assertThat;
//
//@SpringBootTest
//@ActiveProfiles("test")
//@Transactional
//class AccountTest {
//
//    @Autowired
//    private AuthenticationService authService;
//
//    @Autowired
//    private UserRepo userRepo;
//
//    @Test
//    void RegisterTest() {
//        RegisterRequest req = new RegisterRequest();
//        req.setFirstName("John");
//        req.setLastName("Doe");
//        req.setUsername("johndoe");
//        req.setPassword("password123");
//
//        AuthenticationResponse response = authService.register(req);
//
//        assertThat(response).isNotNull();
//        assertThat(response.getToken()).isNotBlank();
//
//        assertThat(userRepo.findByUsername("johndoe")).isPresent();
//    }
//    @Autowired
//    private AuthenticationService authenticationService;
//    @Test
//    void testAuthenticate() {
//        RegisterRequest regReq = new RegisterRequest();
//        regReq.setFirstName("John");
//        regReq.setLastName("Doe");
//        regReq.setUsername("johndoe");
//        regReq.setPassword("password123");
//
//        authenticationService.register(regReq);
//
//        AuthenticationRequest authReq = new AuthenticationRequest();
//        authReq.setUsername("johndoe");
//        authReq.setPassword("password123");
//
//        AuthenticationResponse authResponse = authenticationService.authenticate(authReq);
//
//        assertThat(authResponse).isNotNull();
//        assertThat(authResponse.getToken()).isNotBlank();
//    }
//}
