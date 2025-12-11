package bookclub.api.Invite;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

public class InvitationResponse {
    // Getters and Setters
    @Setter
    @Getter
    private Long id;
    @Getter
    @Setter
    private Long clubId;
    private String clubName;
    private String inviterUsername;
    @Setter
    private String inviteeUsername;
    private String message;
    @Setter
    @Getter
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

}
