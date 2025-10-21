package bookclub.api.bookLog;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/book")
@CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
@RequiredArgsConstructor
public class bookLogController {
    private final bookLogService service;
    @PostMapping("/addBook")
    public ResponseEntity<String> register(@RequestBody bookLogRequest request) {
        String username = request.getUsername();
        String title = request.getTitle();
        String author = request.getAuthor().toString();
        author = author.replaceAll("[\\[\\]]", "");
        String key = request.getKey();
        String coverUrl = request.getUrl();
        return service.addBook(username,title,author,key,coverUrl) ;
    }

    @GetMapping("/getBooks")
    public ResponseEntity<List<bookLog>> getBooks(@RequestParam String username) {
        return service.getBooks(username);
    }
}
