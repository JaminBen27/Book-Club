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

    @Column(name = "unique_key")
    private String key;

    @Column(name = "coverid")
    private String url;

    public bookLog(String username, String title, String author, String key, String url) {
        this.username = username;
        this.title = title;
        this.author = author;
        this.key = key;
        this.url = url;
    }
}