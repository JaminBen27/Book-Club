package bookclub.api.bookLog;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class bookLogService {

    private final bookLogRepo bookLogRepo;

    @Autowired
    public bookLogService(bookLogRepo bookLogRepo) {
        this.bookLogRepo = bookLogRepo;
    }

    public ResponseEntity<String> addBook(String username, String title, String author, String bookId,
                                          String url, String description, String genre) {
        // Check if the book already exists for this user
        Optional<bookLog> existingBook = bookLogRepo.findByUsernameAndBookId(username, bookId);
        if (existingBook.isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("Book already exists in your reading list");
        }

        bookLog bookLog = new bookLog(username, title, author, bookId, url, description, genre);
        bookLogRepo.save(bookLog);
        return ResponseEntity.ok("Book added successfully");
    }

    public ResponseEntity<List<bookLog>> getBooks(String username) {
        List<bookLog> books = bookLogRepo.findByUsername(username);
        return ResponseEntity.ok(books);
    }
}