package bookclub.api.Recommendations;

import bookclub.api.googleBooks.Book;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/recommendation")
@CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"})
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService service;

    @PostMapping("/suggest")
    public ResponseEntity<Book> getRecommendation(@RequestBody RecommendationRequest request) {
        Book recommendation = service.getRecommendation(request.getBooks());
        return ResponseEntity.ok(recommendation);
    }
}