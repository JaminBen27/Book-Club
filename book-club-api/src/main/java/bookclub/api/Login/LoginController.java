//package bookclub.api.Login;
//
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//import java.util.Map;
//
//@RestController
//@RequestMapping("/users")
//@CrossOrigin(origins = "http://localhost:3000") // allow frontend
//public class LoginController {
//
//    private final LoginService loginService;
//
//    public LoginController(LoginService loginService) {
//        this.loginService = loginService;
//    }
//
//    @PostMapping("/login")
//    public ResponseEntity<Map<String, Object>> login(@RequestBody Login login) {
//        System.out.println("Controller called for username: " + login.getUsername());
//        int code;
//
//        if (loginService.verifyLogin(login)) {
//            code = 200;
//        } else {
//            code = 401;
//        }
//
//        return ResponseEntity.ok(Map.of("status", code, "username",  login.getUsername()));
//    }
//
//    @PostMapping("/addAccount")
//    public ResponseEntity<Map<String, Object>> addUser(@RequestBody Login login) {
//        System.out.println("Controller called for add account");
//        loginService.addAccount(login);
//
//        //get object from db to return status based on whether account was added successfully
//
//        return ResponseEntity.ok(Map.of("status", 200, "username",  login.getUsername()));
//    }
//}
