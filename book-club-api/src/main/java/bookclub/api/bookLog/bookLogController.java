package bookclub.api.bookLog;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/book")
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"}) // allow frontend
@RequiredArgsConstructor
public class bookLogController {
    private final bookLogService service;

    @PostMapping("/addBook")
    public ResponseEntity<String> register(@RequestBody bookLogRequest request) {
        String username = request.getUsername();
        String title = request.getTitle();

        // Convert author list to comma-separated string
        String author = request.getAuthor() != null
                ? String.join(", ", request.getAuthor())
                : "";

        String bookId = request.getBookId();
        String coverUrl = request.getUrl();
        String description = request.getDescription();

        // Convert genre list to comma-separated string
        String genre = request.getGenre() != null
                ? String.join(", ", request.getGenre())
                : "";

        return service.addBook(username, title, author, bookId, coverUrl, description, genre);
    }

    @GetMapping("/getBooks")
    public ResponseEntity<List<bookLog>> getBooks(@RequestParam String username) {
        return service.getBooks(username);
    }
}