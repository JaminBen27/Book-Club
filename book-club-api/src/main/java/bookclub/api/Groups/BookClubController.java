package bookclub.api.Groups;

import org.springframework.http.ResponseEntity;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"}) // allow frontend
public class BookClubController {
    private final BookClubDB db;

    public BookClubController(BookClubDB db) {
        this.db = db;
    }

    @PutMapping("/create/bookClub")
    public ResponseEntity<BookClub> addClub(@RequestBody BookClub bookClub) {
        //Chat gpt!! this prints everything right and it prints all owner names correctly
        System.out.println("Saving club: " + bookClub);

        return ResponseEntity.ok(db.addClub(bookClub));
    }

    @GetMapping("/get/bookClub")
    public Optional<BookClub> getClub(@RequestParam String name) {
        return db.getClubByName(name);
    }

    @PostMapping("/api/bookClubs/search")
    @CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
    public ResponseEntity<List<BookClub>> searchClubs(@RequestBody Map<String, String> filters) {
        /*List<BookClub>newC = (List<BookClub>) getAllClubs();
        for (BookClub bookClub : newC) {
            System.out.println("CLUB");
            System.out.println(bookClub);
        }*/

        //Chat gpt!! this prints everything right but it prints all owner names as null
        List<String> all = brepo.findAll().stream()
                .map(BookClub::getOwnerName)
                .collect(Collectors.toList());
        System.out.println("All ownersAH from DB: " + all);


        System.out.println("Received search request with filters: " + filters);

        String query = filters.get("query");
        String location = filters.get("location");

        // Normalize empty strings to null
        if (query != null && query.trim().isEmpty()) query = null;
        if (location != null && location.trim().isEmpty()) location = null;

        List<BookClub> results = brepo.searchClubs(query, location);
        for(BookClub bookClub : results) {
            System.out.println("Found club: " + bookClub);
        }
        return ResponseEntity.ok(results);
    }




    @Autowired
    private BookClubRepo brepo;

    @GetMapping("/api/bookClubs/filters")
    @CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
    public Map<String, List<String>> getFilterOptions() {
        List<String> all = brepo.findAll().stream()
                .map(BookClub::getLocation)
                .collect(Collectors.toList());

        System.out.println("All locations from DB: " + all);
        List<String> locations = brepo.findDistinctLocations();

        Map<String, List<String>> filters = new HashMap<>();
        filters.put("locations", locations);
        return filters;
    }

    @DeleteMapping("/api/bookClubs/clear")
    @CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
    public ResponseEntity<Void> clearAllClubs() {
        brepo.deleteAll();
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/api/bookClubs/{id}")
    @CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
    public ResponseEntity<BookClub> getBookClubById(@PathVariable Long id) {
        return brepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/api/bookClubs")
    public ResponseEntity<List<BookClub>> getAllClubs() {
        List<BookClub> clubs = brepo.findAll();
        return ResponseEntity.ok(clubs);
    }

}

