package bookclub.api.googleBooks;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter @Setter
public class Book {
    private String bookId;
    private String title;
    private List<String> author;
    private String description;
    private String coverid;
    private List<String> genre;

    public Book(String bookId) {
        this.bookId = bookId;
    }

    public Book(String bookId, String title, List<String> author, String description,
                String coverid, List<String> genre) {
        this.bookId = bookId;
        this.title = title;
        this.author = author;
        this.description = description;
        this.coverid = coverid;
        this.genre = genre;
    }

    public Book() {
    }

    @Override
    public String toString() {
        String authorStr = author != null ? String.join(", ", author) : "";
        String genreStr = genre != null ? String.join(", ", genre) : "";

        return "Book{\n" +
                "bookId=" + bookId +
                "\ntitle=" + title +
                "\nauthor=" + authorStr +
                "\ndescription=" + (description != null && description.length() > 500 ?
                description.substring(0, 500) + "..." : description) +
                "\ncoverid=" + coverid +
                "\ngenre=" + genreStr +
                "}\n\n";
    }
}