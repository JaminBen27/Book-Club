package bookclub.api.Invite;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Entity
@Table(name = "invitations")
public class Invitation {

    // Getters and Setters
    @Setter
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Setter
    @Column(name = "club_id", nullable = false)
    private Long clubId;

    @Setter
    @Column(name = "inviter_username", nullable = false)
    private String inviterUsername;

    @Setter
    @Column(name = "invitee_username", nullable = false)
    private String inviteeUsername;

    @Setter
    @Column(name = "message", columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private InviteStatus status;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public Invitation() {
        this.createdAt = LocalDateTime.now();
        this.status = InviteStatus.PENDING;
    }

    public Invitation(Long clubId, String inviterUsername, String inviteeUsername, String message) {
        this();
        this.clubId = clubId;
        this.inviterUsername = inviterUsername;
        this.inviteeUsername = inviteeUsername;
        this.message = message;
    }

    public void setStatus(InviteStatus status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }


    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    @Override
    public String toString() {
        return "Invitation{" +
                "id=" + id +
                ", clubId=" + clubId +
                ", inviterUsername='" + inviterUsername + '\'' +
                ", inviteeUsername='" + inviteeUsername + '\'' +
                ", status=" + status +
                ", createdAt=" + createdAt +
                '}';
    }
}
