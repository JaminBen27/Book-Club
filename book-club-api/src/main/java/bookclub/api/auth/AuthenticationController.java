package bookclub.api.auth;

import bookclub.api.auth.AuthenticationRequest;
import bookclub.api.auth.AuthenticationResponse;
import bookclub.api.auth.AuthenticationService;
import bookclub.api.auth.RegisterRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = {"http://35.239.174.10:3000/", "http://localhost:3000"}) // allow frontend
@RequiredArgsConstructor
public class AuthenticationController {
    @GetMapping("/ping")
    public String ping() {
        return "pong";
    }
    private final AuthenticationService service;
    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(service.register(request));
    }
    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate(@RequestBody AuthenticationRequest request){
        return ResponseEntity.ok(service.authenticate(request));

    }
}
