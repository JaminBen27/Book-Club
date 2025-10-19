package bookclub.api.Groups;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookClubService {

    private final BookClubRepo bookClubRepository;

    public BookClubService(BookClubRepo bookClubRepository) {
        this.bookClubRepository = bookClubRepository;
    }

    public List<BookClub> search(String query, String name, String location) {
        List<BookClub> clubs = bookClubRepository.findAll();

        return clubs.stream()
                .filter(club -> query == null ||
                        club.getName().toLowerCase().contains(query.toLowerCase()) ||
                        club.getDescription().toLowerCase().contains(query.toLowerCase())
                )
                .filter(club -> location == null ||
                        club.getLocation().equalsIgnoreCase(location)
                )
                .collect(Collectors.toList());
    }
}