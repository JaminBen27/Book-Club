package bookclub.api.bookLog;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class bookLogService {

    private final bookLogRepo bookLogRepo;

    @Autowired
    public bookLogService(bookLogRepo bookLogRepo) {
        this.bookLogRepo = bookLogRepo;
    }

    public ResponseEntity<String> addBook(String username, String title, String author, String bookId,
                                          String url, String description, String genre) {
        bookLog bookLog = new bookLog(username, title, author, bookId, url, description, genre);
        bookLogRepo.save(bookLog);
        return ResponseEntity.ok("Book added successfully");
    }

    public ResponseEntity<List<bookLog>> getBooks(String username) {
        List<bookLog> books = bookLogRepo.findByUsername(username);
        return ResponseEntity.ok(books);
    }
}