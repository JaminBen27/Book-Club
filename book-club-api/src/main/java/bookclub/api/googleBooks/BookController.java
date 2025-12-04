package bookclub.api.googleBooks;

import java.io.IOException;
import java.util.List;

import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"})
public class BookController {
    final BookService bookService = new BookService();

    @GetMapping("/search")
    public List<Book> getBooks(@RequestParam String searchQuery) throws JsonProcessingException {
        System.out.println("searchQuery: " + searchQuery);
        String delim = " ";
        searchQuery = searchQuery.replace(delim, "+");
        System.out.println(searchQuery);
        return bookService.getBooks(searchQuery);
    }

    public static void main(String[] args) throws IOException {
        try {
            System.out.println(new BookController().getBooks("Mistborn"));
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}