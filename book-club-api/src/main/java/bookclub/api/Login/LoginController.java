package bookclub.api.Login;

import org.springframework.web.bind.annotation.*;

@RestController
public class LoginController {

    @PostMapping("/login")
    public Login Login(@RequestBody Login login) {
        System.out.println("Received login: " + login.getUsername() + " / " + login.getPassword());
        return login;
    }
}