package bookclub.api.friends;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"})
public class friendsController {
}
