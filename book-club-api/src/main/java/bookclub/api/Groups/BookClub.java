package bookclub.api.Groups;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;

@Entity
@Table(name = "bookClubs")
public class BookClub {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String ownerName;

    private String name;
    private String description;
    private String location;
    @JsonProperty("meetingSchedule")
    private String meetingSchedule;
    private Boolean isPrivate;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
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

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getMeetingSchedule() {
        return meetingSchedule;
    }

    public void setMeetingSchedule(String meetingSchedule) {
        this.meetingSchedule = meetingSchedule;
    }

    public Boolean getisPrivate() {return isPrivate;}

    public void setisPrivate(Boolean isPrivate) {this.isPrivate = isPrivate;}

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
