package bookclub.api.Groups;

import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bookclubs")
public class BookClubController {
    private final BookClubDB db;

    public BookClubController(BookClubDB db) {
        this.db = db;
    }

    @PutMapping("/create/bookClub")
    public ResponseEntity<BookClub> addClub(@RequestBody BookClub bookClub) {
        return ResponseEntity.ok(db.addClub(bookClub));
    }

    @GetMapping("/get/bookClub")
    public Optional<BookClub> getClub(@RequestParam String name) {
        return db.getClubByName(name);
    }
    @Autowired
    private BookClubService service;

    // BookClubController.java
    @GetMapping("/api/bookclubs/search")
    public ResponseEntity<List<BookClub>> searchClubs(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String location
    ) {
        List<BookClub> results = service.search(query, name, location);
        return ResponseEntity.ok(results);
    }

    @Autowired
    private BookClubRepo brepo;

    @GetMapping("/api/bookClubs/filters")
    @CrossOrigin(origins = "http://localhost:3000") // or your frontend's domain
    public Map<String, List<String>> getFilterOptions() {
        List<String> locations = brepo.findDistinctLocations();

        Map<String, List<String>> filters = new HashMap<>();
        filters.put("locations", locations);
        return filters;
    }


}

