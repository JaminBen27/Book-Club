package bookclub.api.endpoint; // Adjust package to match your structure

import org.springframework.web.bind.annotation.*;

@RestController
public class TestController {

    @GetMapping("/test")
    public String test() {
        System.out.println("🧪 Test endpoint called");
        return "CORS test successful!";
    }

    @PostMapping("/test")
    public String testPost(@RequestBody String data) {
        System.out.println("🧪 Test POST endpoint called with: " + data);
        return "POST test successful!";
    }
}