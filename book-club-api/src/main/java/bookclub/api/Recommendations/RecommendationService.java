package bookclub.api.Recommendations;

import bookclub.api.googleBooks.Book;
import bookclub.api.googleBooks.BookService;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    private final BookService bookService;

    public RecommendationService(BookService bookService) {
        this.bookService = bookService;
    }

    public List<Book> getRecommendations(List<RecommendationRequest.BookInfo> books) {
        List<Book> allRecommendations = new ArrayList<>();

        // Count frequency of each genre across all books
        Map<String, Integer> genreFrequency = new HashMap<>();
        Map<String, Integer> authorFrequency = new HashMap<>();

        for (RecommendationRequest.BookInfo book : books) {
            // Count genres
            if (book.getGenre() != null) {
                for (String genre : book.getGenre()) {
                    String normalizedGenre = genre.trim().toLowerCase();
                    genreFrequency.put(normalizedGenre,
                            genreFrequency.getOrDefault(normalizedGenre, 0) + 1);
                }
            }

            // Count authors
            if (book.getAuthor() != null) {
                for (String author : book.getAuthor()) {
                    String normalizedAuthor = author.trim().toLowerCase();
                    authorFrequency.put(normalizedAuthor,
                            authorFrequency.getOrDefault(normalizedAuthor, 0) + 1);
                }
            }
        }

        // Get top 10 genres
        List<String> topGenres = genreFrequency.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .limit(10)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

        // Get top 10 authors
        List<String> topAuthors = authorFrequency.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .limit(10)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

        System.out.println("Top 10 genres: " + topGenres);
        System.out.println("Genre frequency map: " + genreFrequency);
        System.out.println("Top 10 authors: " + topAuthors);
        System.out.println("Author frequency map: " + authorFrequency);

        // Get 1 book for each of the top 10 genres
        for (String genre : topGenres) {
            String searchQuery = "subject:" + genre.replace(" ", "+");
            try {
                List<Book> genreBooks = bookService.getBooks(searchQuery);
                if (!genreBooks.isEmpty()) {
                    allRecommendations.add(genreBooks.getFirst());
                }
            } catch (JsonProcessingException e) {
                System.err.println("Error fetching books for genre '" + genre + "': " + e.getMessage());
            }
        }

        // Get 1 book for each of the top 10 authors
        for (String author : topAuthors) {
            String searchQuery = "inauthor:" + author.replace(" ", "+");
            try {
                List<Book> authorBooks = bookService.getBooks(searchQuery);
                if (!authorBooks.isEmpty()) {
                    allRecommendations.add(authorBooks.getFirst());
                }
            } catch (JsonProcessingException e) {
                System.err.println("Error fetching books for author '" + author + "': " + e.getMessage());
            }
        }

        System.out.println("Total recommendations returned: " + allRecommendations.size());
        return allRecommendations;
    }

    // Keep the old method for backward compatibility if needed
//    public Book getRecommendation(List<RecommendationRequest.BookInfo> books) {
//        List<Book> recommendations = getRecommendations(books);
//        return recommendations.isEmpty() ? new Book() : recommendations.getFirst();
//    }
}