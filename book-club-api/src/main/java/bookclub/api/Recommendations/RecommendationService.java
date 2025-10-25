package bookclub.api.Recommendations;

import bookclub.api.googleBooks.Book;
import bookclub.api.googleBooks.BookService;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class RecommendationService {

    private final BookService bookService;

    public RecommendationService(BookService bookService) {
        this.bookService = bookService;
    }

    public Book getRecommendation(List<RecommendationRequest.BookInfo> books) {
        // Count frequency of each genre across all books
        Map<String, Integer> genreFrequency = new HashMap<>();

        for (RecommendationRequest.BookInfo book : books) {
            if (book.getGenre() != null) {
                for (String genre : book.getGenre()) {
                    String normalizedGenre = genre.trim().toLowerCase();
                    genreFrequency.put(normalizedGenre,
                            genreFrequency.getOrDefault(normalizedGenre, 0) + 1);
                }
            }
        }

        // Find the most frequent genre
        String mostFrequentGenre = genreFrequency.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("fiction");

        System.out.println("Most frequent genre: " + mostFrequentGenre);
        System.out.println("Genre frequency map: " + genreFrequency);

        // Build search query using the most frequent genre
        String searchQuery = "subject:" + mostFrequentGenre.replace(" ", "+");

        try {
            List<Book> recommendations = bookService.getBooks(searchQuery);

            if (!recommendations.isEmpty()) {
                return recommendations.getFirst();
            } else {
                // Fallback: try a simpler search without the subject prefix
                recommendations = bookService.getBooks(mostFrequentGenre.replace(" ", "+"));
                return recommendations.isEmpty() ? new Book() : recommendations.getFirst();
            }
        } catch (JsonProcessingException e) {
            System.err.println("Error processing recommendation: " + e.getMessage());
            return new Book();
        }
    }
}