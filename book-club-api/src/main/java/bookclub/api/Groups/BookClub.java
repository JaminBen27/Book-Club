package bookclub.api.Groups;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "bookClubs")
public class BookClub {
    @Getter
    @Setter
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Getter
    private String ownerName;

    @Getter
    @Setter
    private String name;
    @Setter
    private String description;
    @Getter
    @Setter
    private String location;
    @JsonProperty("meetingSchedule")
    private String meetingSchedule;
    private Boolean isPrivate;

    @Override
    public String toString() {
        return "BookClub{" +
                "id=" + id +
                ", ownerName='" + ownerName + '\'' +
                ", name='" + name + '\'' +
                ", description='" + description + '\'' +
                ", location='" + location + '\'' +
                ", meetingSchedule='" + meetingSchedule + '\'' +
                ", isPrivate=" + isPrivate +
                '}';
    }
}
