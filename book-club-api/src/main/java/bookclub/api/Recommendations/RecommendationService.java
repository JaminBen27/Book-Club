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

        Map<String, Integer> genreFrequency = new HashMap<>();
        Map<String, Integer> authorFrequency = new HashMap<>();

        for (RecommendationRequest.BookInfo book : books) {
            if (book.getGenre() != null) {
                for (String genre : book.getGenre()) {
                    if(!genre.equals("Fiction")) {
                        String normalizedGenre = genre.trim().toLowerCase();
                        genreFrequency.put(normalizedGenre,
                                genreFrequency.getOrDefault(normalizedGenre, 0) + 1);
                    }
                }
            }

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
                .toList();

        // Get top 10 authors
        List<String> topAuthors = authorFrequency.entrySet().stream()
                .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                .limit(10)
                .map(Map.Entry::getKey)
                .toList();

        System.out.println("Top 10 genres: " + topGenres);
        System.out.println("Genre frequency map: " + genreFrequency);
        System.out.println("Top 10 authors: " + topAuthors);
        System.out.println("Author frequency map: " + authorFrequency);
        // get 10 genre realted books
        for (String genre : topGenres) {
            String language = "en";
            String searchQuery = "subject:" + genre.replace(" ", "+")
                    + "&orderBy=newest"
                    + "&langRestrict=" + language;
            //System.out.println(searchQuery);
            try {
                List<Book> genreBooks = bookService.getBooks(searchQuery);
                //                    System.out.println(genreBook.getTitle());
                if (!genreBooks.isEmpty()) {
                    int randomIndex = (int) (Math.random() * genreBooks.size() % 5);
                    //System.out.println(genreBooks.size());
                    Book b = genreBooks.get(randomIndex);
                    if(b.getAuthor() != null && b.getGenre().toString().length() < 3) {
                        allRecommendations.add(genreBooks.get(randomIndex));
                    }}
            } catch (JsonProcessingException e) {
                System.err.println("Error fetching books for genre '" + genre + "': " + e.getMessage());
            }
        }

        // Get 1 book for each of the top 10 authors
        for (String author : topAuthors) {
            String language = "en";
            String searchQuery = "inauthor:" + author.replace(" ", "+")
                    + "&orderBy=newest"
                    + "&langRestrict=" + language;
            try {
                List<Book> authorBooks = bookService.getBooks(searchQuery);
                if (!authorBooks.isEmpty()) {
                    int randomIndex = (int) (Math.random() * authorBooks.size() % 5);
                    //System.out.println(authorBooks.size());
                    allRecommendations.add(authorBooks.get(randomIndex));
                }
            } catch (JsonProcessingException e) {
                System.err.println("Error fetching books for author '" + author + "': " + e.getMessage());
            }
        }

        System.out.println("Total recommendations returned: " + allRecommendations.size());
        return allRecommendations;
    }

}