package bookclub.api.Recommendations;

import lombok.*;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RecommendationRequest {
    private List<BookInfo> books;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class BookInfo {
        private List<String> author;
        private List<String> genre;
    }
}