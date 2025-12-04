package bookclub.api.Invite;

import bookclub.api.groupLog.GroupLog;
import bookclub.api.groupLog.GroupLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/invitations")
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"})
public class InviteController {

    @Autowired
    private InviteService invitationService;

    @Autowired
    private GroupLogService groupLogService;

    /**
     * Get all invitations for a specific user
     * GET /api/invitations/user/{username}
     */
    @GetMapping("/user/{username}")
    public ResponseEntity<List<InvitationResponse>> getUserInvitations(@PathVariable String username) {
        try {
            List<InvitationResponse> invitations = invitationService.getInvitationsWithClubNamesByUsername(username);
            return ResponseEntity.ok(invitations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Get a specific invitation by ID
     * GET /api/invitations/{invitationId}
     */
    @GetMapping("/{invitationId}")
    public ResponseEntity<InvitationResponse> getInvitation(@PathVariable Long invitationId) {
        try {
            Optional<InvitationResponse> invitationOpt = invitationService.getInvitationWithClubNameById(invitationId);
            if (invitationOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
            }
            return ResponseEntity.ok(invitationOpt.get());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Send a new invitation
     * POST /api/invitations/send
     */
    @PostMapping("/send")
    public ResponseEntity<String> sendInvitation(@RequestBody InvitationRequest request) {
        try {
            // Validate that the inviter is a member of the club
            if (!isUserMemberOfClub(request.getInviterUsername(), request.getClubId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("You must be a member of the club to send invitations");
            }

            // Check if invitation already exists
            if (invitationService.invitationExists(request.getInviterUsername(),
                    request.getInviteeUsername(), request.getClubId())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Invitation already exists for this user and club");
            }

            // Check if user is already a member of the club
            if (isUserMemberOfClub(request.getInviteeUsername(), request.getClubId())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("User is already a member of this club");
            }

            // Create and save the invitation
            Invitation invitation = new Invitation();
            invitation.setInviterUsername(request.getInviterUsername());
            invitation.setInviteeUsername(request.getInviteeUsername());
            invitation.setClubId(request.getClubId());
            invitation.setMessage(request.getMessage());
            invitation.setStatus(InviteStatus.PENDING);

            Invitation savedInvitation = invitationService.saveInvitation(invitation);

            if (savedInvitation != null) {
                return ResponseEntity.ok("Invitation sent successfully");
            } else {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body("Failed to send invitation");
            }

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error sending invitation: " + e.getMessage());
        }
    }

    /**
     * Accept an invitation
     * POST /api/invitations/{invitationId}/accept
     */
    @PostMapping("/{invitationId}/accept")
    public ResponseEntity<String> acceptInvitation(@PathVariable Long invitationId) {
        try {
            Optional<Invitation> invitationOpt = invitationService.getInvitationById(invitationId);

            if (invitationOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Invitation not found");
            }

            Invitation invitation = invitationOpt.get();

            if (invitation.getStatus() != InviteStatus.PENDING) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body("Invitation is not pending");
            }

            // Add user to the club
            try {
                groupLogService.joinGroup(invitation.getInviteeUsername(), invitation.getClubId());
                
                // Update invitation status
                invitation.setStatus(InviteStatus.ACCEPTED);
                invitationService.saveInvitation(invitation);

                return ResponseEntity.ok("Invitation accepted successfully");
            } catch (Exception e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body("Failed to join the club: " + e.getMessage());
            }

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error accepting invitation: " + e.getMessage());
        }
    }

    /**
     * Decline an invitation
     * POST /api/invitations/{invitationId}/decline
     */
    @PostMapping("/{invitationId}/decline")
    public ResponseEntity<String> declineInvitation(@PathVariable Long invitationId) {
        try {
            Optional<Invitation> invitationOpt = invitationService.getInvitationById(invitationId);

            if (invitationOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Invitation not found");
            }

            Invitation invitation = invitationOpt.get();

            if (invitation.getStatus() != InviteStatus.PENDING) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body("Invitation is not pending");
            }

            // Update invitation status
            invitation.setStatus(InviteStatus.DECLINED);
            invitationService.saveInvitation(invitation);

            return ResponseEntity.ok("Invitation declined successfully");

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error declining invitation: " + e.getMessage());
        }
    }

    /**
     * Get all invitations sent by a user
     * GET /api/invitations/sent/{username}
     */
    @GetMapping("/sent/{username}")
    public ResponseEntity<List<Invitation>> getSentInvitations(@PathVariable String username) {
        try {
            List<Invitation> invitations = invitationService.getInvitationsByInviter(username);
            return ResponseEntity.ok(invitations);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Delete an invitation (for the sender)
     * DELETE /api/invitations/{invitationId}
     */
    @DeleteMapping("/{invitationId}")
    public ResponseEntity<String> deleteInvitation(@PathVariable Long invitationId) {
        try {
            Optional<Invitation> invitationOpt = invitationService.getInvitationById(invitationId);

            if (invitationOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Invitation not found");
            }

            invitationService.deleteInvitation(invitationId);
            return ResponseEntity.ok("Invitation deleted successfully");

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error deleting invitation: " + e.getMessage());
        }
    }

    /**
     * Helper method to check if user is a member of a club
     */
    private boolean isUserMemberOfClub(String username, Long clubId) {
        try {
            List<GroupLog> groupLogs = groupLogService.getGroupsForUser(username);
            return groupLogs.stream()
                    .anyMatch(log -> log.getGroupId().equals(clubId));
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Request DTO for sending invitations
     */
    public static class InvitationRequest {
        private String inviterUsername;
        private String inviteeUsername;
        private Long clubId;
        private String message;

        // Constructors
        public InvitationRequest() {}

        public InvitationRequest(String inviterUsername, String inviteeUsername, Long clubId, String message) {
            this.inviterUsername = inviterUsername;
            this.inviteeUsername = inviteeUsername;
            this.clubId = clubId;
            this.message = message;
        }

        // Getters and Setters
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

        public Long getClubId() {
            return clubId;
        }

        public void setClubId(Long clubId) {
            this.clubId = clubId;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }
}
