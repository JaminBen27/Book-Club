package bookclub.api.bookLog;

import lombok.*;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter @Setter
public class bookLogRequest {
    private String username;
    private String title;
    private List<String> author;
    private String bookId;
    private String url;
    private String description;
    private List<String> genre;
}