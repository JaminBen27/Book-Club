package bookclub.api.bookLog;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "book_log")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class bookLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "username")
    private String username;

    @Column(name = "title")
    private String title;

    @Column(name = "author")
    private String author;

    @Column(name = "book_id")
    private String bookId;

    @Column(name = "coverid")
    private String url;

    @Column(name = "description", length = 5000)
    private String description;

    @Column(name = "genre", length = 1000)
    private String genre;

    public bookLog(String username, String title, String author, String bookId, String url, String description, String genre) {
        this.username = username;
        this.title = title;
        this.author = author;
        this.bookId = bookId;
        this.url = url;
        this.description = description;
        this.genre = genre;
    }
}