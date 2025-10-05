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
    final WebClient webClient = WebClient.create("https://openlibrary.org");

    @GetMapping("/books")
    public List<Book> getBooks(String subject, int limit) throws JsonProcessingException {
        String response = webClient.get()
                .uri("/subjects/fantasy.json?limit="+limit)
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(String.class)
                .block();

         // PARSE JSON WITH JSONNODE
        ObjectMapper mapper = new ObjectMapper();
        JsonNode root = mapper.readTree(response);
        JsonNode works = root.path("works");
        List<Book> books = new ArrayList<>();
        for (JsonNode work : works) {
            String key = work.path("key").asText();
            String title = work.path("title").asText();
            List<String> genre = new ArrayList<>(List.of());
            for( JsonNode s : work.path("subject"))
            {
                genre.add(s.asText());
            }
            List<String> author = new ArrayList<>(List.of());
            for( JsonNode s : work.path("authors"))
            {
                author.add(s.path("name").asText());
            }
            String pages = work.path("pages").asText();
            String language = work.path("language").asText();
            books.add(new Book(key, title, author, genre));
        }
        for (Book book : books) {
            //System.out.println(book.toString());
        }
        return books;
    }

    public static void main(String[] args) throws IOException {
        try {
            System.out.println(new BookController().getBooks("fantasy",10));
        }
        catch (Exception e) {
            e.printStackTrace();
        }


    }
}
