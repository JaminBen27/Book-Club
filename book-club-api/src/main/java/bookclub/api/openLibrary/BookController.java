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
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.function.client.ClientRequest;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
@RestController
public class BookController {
    //weblient caues warning But I think its fine for now
    final WebClient webClient = WebClient.create("https://openlibrary.org");

    @GetMapping("/books")
    public List<Book> getBooks(String searchQuery, int limit) throws JsonProcessingException {
        BookService bookService = new BookService();
        String delim= " ";
        searchQuery = searchQuery.replace(delim, "+");
        System.out.println(searchQuery);
        return bookService.getBooks(searchQuery, limit);
    }

    public static void main(String[] args) throws IOException {
        try {
            // https://covers.openlibrary.org/b/isbn/14658160-.jpg
            // //7533923405-.jpg
            System.out.println(new BookController().getBooks("Mistborn",3));
        }
        catch (Exception e) {
            e.printStackTrace();
        }


    }
}
