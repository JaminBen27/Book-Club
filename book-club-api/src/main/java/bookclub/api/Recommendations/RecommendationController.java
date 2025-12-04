package bookclub.api.Recommendations;

import bookclub.api.googleBooks.Book;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/recommendation")
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"})
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService service;

    @PostMapping("/suggest")
    public ResponseEntity<List<Book>> getRecommendation(@RequestBody RecommendationRequest request) {
        List<Book> recommendations = service.getRecommendations(request.getBooks());
        for(Book recommendation : recommendations) {
            System.out.println(recommendation.getTitle());
        }
        return ResponseEntity.ok(recommendations);
    }
}