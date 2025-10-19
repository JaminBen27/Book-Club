package bookclub.api.openLibrary;

import lombok.Getter;
import lombok.Setter;

import java.util.Collections;
import java.util.List;

@Getter @Setter
public class Book {
    private String key;
    private String title;
    private List<String> author;
    private String coverid;
//    private String publisher;
//    private String pages;
//    private String language;
//    private List<String> genre;

    public Book(String key)
    {
        this.key = key;
    }
    public Book(String key, String title, List<String> author, String coverid) {
        this.key = key;
        this.title = title;
        this.author = author;
        this.coverid = coverid;
//        this.pages = pages;
//        this.language = language;
//        this.genre = genre;
    }

    public Book() {

    }


    @Override
    public String toString() {
        return "Book{\n" +
                "key=" + key  +
                "\ntitle=" + title +
                "\nauthor=" + author +
                "\ncoverid=" + coverid +
                "}\n\n";
    }
}
