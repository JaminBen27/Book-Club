package bookclub.api.openLibrary;

import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.MalformedURLException;
import java.net.URL;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.reactive.function.client.ClientRequest;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
@RestController
@CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
public class BookController {
    //weblient caues warning But I think its fine for now
    final WebClient webClient = WebClient.create("https://openlibrary.org");
    final BookService bookService = new BookService();

    @GetMapping("/search")
    public List<Book> getBooks(@RequestParam String searchQuery) throws JsonProcessingException {
        System.out.println("searchQuery: " + searchQuery );
        String delim= " ";
        searchQuery = searchQuery.replace(delim, "+");
        System.out.println(searchQuery);
        return bookService.getBooks(searchQuery);
    }

    @GetMapping("/book")
    public Book getBook(@RequestParam String bookId) throws JsonProcessingException {
        return bookService.getBook(bookId);
    }

    public static void main(String[] args) throws IOException {
        try {
            // https://covers.openlibrary.org/b/isbn/14658160-.jpg
            // //7533923405-.jpg
            System.out.println(new BookController().getBooks("Mistborn"));
        }
        catch (Exception e) {
            e.printStackTrace();
        }


    }
}
