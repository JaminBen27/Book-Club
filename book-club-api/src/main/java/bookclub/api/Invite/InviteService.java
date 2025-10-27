package bookclub.api.Invite;

import bookclub.api.Groups.BookClub;
import bookclub.api.Groups.BookClubRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class InviteService {

    @Autowired
    private InviteRepo invitationRepository;

    @Autowired
    private BookClubRepo bookClubRepo;

    /**
     * Save an invitation
     */
    public Invitation saveInvitation(Invitation invitation) {
        return invitationRepository.save(invitation);
    }

    /**
     * Get invitation by ID
     */
    public Optional<Invitation> getInvitationById(Long id) {
        return invitationRepository.findById(id);
    }

    /**
     * Get all invitations for a specific user (received invitations)
     */
    public List<Invitation> getInvitationsByUsername(String username) {
        return invitationRepository.findByInviteeUsernameOrderByCreatedAtDesc(username);
    }

    /**
     * Get all invitations sent by a specific user
     */
    public List<Invitation> getInvitationsByInviter(String username) {
        return invitationRepository.findByInviterUsernameOrderByCreatedAtDesc(username);
    }

    /**
     * Get all pending invitations for a user
     */
    public List<Invitation> getPendingInvitationsByUsername(String username) {
        return invitationRepository.findByInviteeUsernameAndStatusOrderByCreatedAtDesc(username,
                InviteStatus.PENDING);
    }

    /**
     * Get all invitations for a specific club
     */
    public List<Invitation> getInvitationsByClubId(Long clubId) {
        return invitationRepository.findByClubIdOrderByCreatedAtDesc(clubId);
    }

    /**
     * Check if an invitation already exists
     */
    public boolean invitationExists(String inviterUsername, String inviteeUsername, Long clubId) {
        return invitationRepository.existsByInviterUsernameAndInviteeUsernameAndClubId(
                inviterUsername, inviteeUsername, clubId);
    }

    /**
     * Get invitation by inviter, invitee, and club
     */
    public Optional<Invitation> getInvitationByDetails(String inviterUsername, String inviteeUsername, Long clubId) {
        return invitationRepository.findByInviterUsernameAndInviteeUsernameAndClubId(
                inviterUsername, inviteeUsername, clubId);
    }

    /**
     * Delete an invitation
     */
    public void deleteInvitation(Long id) {
        invitationRepository.deleteById(id);
    }

    /**
     * Get invitation count for a user
     */
    public long getInvitationCountByUsername(String username) {
        return invitationRepository.countByInviteeUsername(username);
    }

    /**
     * Get pending invitation count for a user
     */
    public long getPendingInvitationCountByUsername(String username) {
        return invitationRepository.countByInviteeUsernameAndStatus(username,
                InviteStatus.PENDING);
    }

    /**
     * Get all invitations (for admin purposes)
     */
    public List<Invitation> getAllInvitations() {
        return invitationRepository.findAll();
    }

    /**
     * Get all invitations for a specific user with club names
     */
    public List<InvitationResponse> getInvitationsWithClubNamesByUsername(String username) {
        List<Invitation> invitations = invitationRepository.findByInviteeUsernameOrderByCreatedAtDesc(username);
        return invitations.stream()
                .map(invitation -> {
                    String clubName = getClubNameById(invitation.getClubId());
                    return new InvitationResponse(invitation, clubName);
                })
                .toList();
    }

    /**
     * Get invitation by ID with club name
     */
    public Optional<InvitationResponse> getInvitationWithClubNameById(Long id) {
        Optional<Invitation> invitationOpt = invitationRepository.findById(id);
        if (invitationOpt.isEmpty()) {
            return Optional.empty();
        }
        
        Invitation invitation = invitationOpt.get();
        String clubName = getClubNameById(invitation.getClubId());
        return Optional.of(new InvitationResponse(invitation, clubName));
    }

    /**
     * Helper method to get club name by ID
     */
    private String getClubNameById(Long clubId) {
        return bookClubRepo.findById(clubId)
                .map(BookClub::getName)
                .orElse("Unknown Club");
    }
}

