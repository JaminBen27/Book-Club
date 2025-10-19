package bookclub.api.openLibrary;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.MediaType;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.List;

public class BookService {
    final WebClient webClient = WebClient.create("https://openlibrary.org");
    public List<Book> getBooks(String subject) throws JsonProcessingException {
        //https://openlibrary.org/search.json?q=brandon+sanderson&limit=3
        //https://covers.openlibrary.org/b/id/14658160-M.jpg
        String response = webClient.get()
                .uri("/search.json?q="+subject+"&limit=10")//"/search.json?q="+subject)//+"&limit="+limit)
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        // PARSE JSON WITH JSONNODE
        ObjectMapper mapper = new ObjectMapper();
        JsonNode root = mapper.readTree(response);
        JsonNode works = root.path("docs");
        List<Book> books = new ArrayList<>();
        for (JsonNode work : works) {
            List<String> author = new ArrayList<>(List.of());
            for( JsonNode s : work.path("author_name"))
            {
                author.add(s.asText());
            }
            String key = work.path("key").asText();
            String title = work.path("title").asText();
            String coverid = work.path("cover_i").asText();
            String c = "https://covers.openlibrary.org/b/id/"+coverid+"-M.jpg";
            coverid = c;
//            List<String> genre = new ArrayList<>(List.of());
//            for( JsonNode s : work.path("subject"))
//            {
//                genre.add(s.asText());
//            }
            //String pages = work.path("pages").asText();
            //String language = work.path("language").asText();
            books.add(new Book(key, title, author,coverid));
        }

        return books;
    }

    public Book getBook(String bookId) throws JsonProcessingException {
        String response = webClient.get()
                .uri("/search.json?q=" + bookId + "&limit=1")
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        ObjectMapper mapper = new ObjectMapper();
        JsonNode root = mapper.readTree(response);
        JsonNode works = root.path("docs");

        List<String> author = new ArrayList<>(List.of());
        for (JsonNode s : works.path("author_name")) {
            author.add(s.asText());
        }
        String key = works.path("key").asText();
        String title = works.path("title").asText();
        String coverid = works.path("cover_i").asText();
        String coveridComplete = "https://covers.openlibrary.org/b/id/" + coverid + "-M.jpg";

        return new Book(key, title, author, coveridComplete);
    }
}
