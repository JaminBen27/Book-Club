package bookclub.api.openLibrary;

import java.util.Collections;
import java.util.List;

public class Book {
    private String key;
    private String title;
    private List<String> author;
    private String coverid;
    private String publisher;
    private String pages;
    private String language;
    private List<String> genre;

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

    public String getCoverid() {
        return coverid;
    }

    public void setCoverid(String coverid) {
        this.coverid = coverid;
    }

    public String getkey() {
        return key;
    }

    public void setkey(String key) {
        this.key = key;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public List<String> getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = Collections.singletonList(author);
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public String getPages() {
        return pages;
    }

    public void setPages(String pages) {
        this.pages = pages;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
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
