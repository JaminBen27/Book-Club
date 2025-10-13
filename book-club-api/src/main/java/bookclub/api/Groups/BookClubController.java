package bookclub.api.Groups;

import org.apache.coyote.Response;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.Map;
import java.util.Optional;

@Controller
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



}
