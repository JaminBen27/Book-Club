package bookclub.api.Groups;

import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class BookClubDB {
    private final BookClubRepo repo;

    public BookClubDB(BookClubRepo repo) {
        this.repo = repo;
    }

    public BookClub addClub(BookClub club) {
        return repo.save(club);
    }

    public Optional<BookClub> getClubByName(String name) {
        return repo.findByName(name);
    }


}
