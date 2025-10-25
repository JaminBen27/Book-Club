package bookclub.api.googleBooks;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.List;
@Service
public class BookService {
    final WebClient webClient = WebClient.create("https://www.googleapis.com/books/v1");

    public List<Book> getBooks(String searchQuery) throws JsonProcessingException {
        String response = webClient.get()
                .uri("/volumes?q=" + searchQuery + "&maxResults=10")
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        ObjectMapper mapper = new ObjectMapper();
        JsonNode root = mapper.readTree(response);
        JsonNode items = root.path("items");
        List<Book> books = new ArrayList<>();

        for (JsonNode item : items) {
            JsonNode volumeInfo = item.path("volumeInfo");

            // Extract bookId from the item (not volumeInfo)
            String bookId = item.path("id").asText();

            String title = volumeInfo.path("title").asText();

            // Extract authors
            List<String> authors = new ArrayList<>();
            for (JsonNode authorNode : volumeInfo.path("authors")) {
                authors.add(authorNode.asText());
            }

            // Extract description
            String description = volumeInfo.path("description").asText("");

            // Extract cover image
            String coverid = volumeInfo.path("imageLinks").path("thumbnail").asText("");

            // Extract genres (categories)
            List<String> genre = new ArrayList<>();
            for (JsonNode categoryNode : volumeInfo.path("categories")) {
                genre.add(categoryNode.asText());
            }

            books.add(new Book(bookId, title, authors, description, coverid, genre));
        }

        return books;
    }
}