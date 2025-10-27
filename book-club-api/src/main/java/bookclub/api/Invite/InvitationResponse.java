package bookclub.api.Invite;

import java.time.LocalDateTime;

public class InvitationResponse {
    private Long id;
    private Long clubId;
    private String clubName;
    private String inviterUsername;
    private String inviteeUsername;
    private String message;
    private InviteStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructors
    public InvitationResponse() {}

    public InvitationResponse(Invitation invitation, String clubName) {
        this.id = invitation.getId();
        this.clubId = invitation.getClubId();
        this.clubName = clubName;
        this.inviterUsername = invitation.getInviterUsername();
        this.inviteeUsername = invitation.getInviteeUsername();
        this.message = invitation.getMessage();
        this.status = invitation.getStatus();
        this.createdAt = invitation.getCreatedAt();
        this.updatedAt = invitation.getUpdatedAt();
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

    public String getClubName() {
        return clubName;
    }

    public void setClubName(String clubName) {
        this.clubName = clubName;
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
}
