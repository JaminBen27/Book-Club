package bookclub.api.Groups;

import jakarta.persistence.*;

@Entity
@Table(name = "bookClubs")
public class BookClub {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private Long currBookId;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getCurrBookId() {
        return currBookId;
    }

    public void setCurrBookId(Long currBookId) {
        this.currBookId = currBookId;
    }
}
