package bookclub.api.Invite;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "invitations")
public class Invitation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "club_id", nullable = false)
    private Long clubId;

    @Column(name = "inviter_username", nullable = false)
    private String inviterUsername;

    @Column(name = "invitee_username", nullable = false)
    private String inviteeUsername;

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

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getClubId() {
        return clubId;
    }

    public void setClubId(Long clubId) {
        this.clubId = clubId;
    }

    public String getInviterUsername() {
        return inviterUsername;
    }

    public void setInviterUsername(String inviterUsername) {
        this.inviterUsername = inviterUsername;
    }

    public String getInviteeUsername() {
        return inviteeUsername;
    }

    public void setInviteeUsername(String inviteeUsername) {
        this.inviteeUsername = inviteeUsername;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public InviteStatus getStatus() {
        return status;
    }

    public void setStatus(InviteStatus status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    // Convenience methods for status
    public boolean isPending() {
        return status == InviteStatus.PENDING;
    }

    public boolean isAccepted() {
        return status == InviteStatus.ACCEPTED;
    }

    public boolean isDeclined() {
        return status == InviteStatus.DECLINED;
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
