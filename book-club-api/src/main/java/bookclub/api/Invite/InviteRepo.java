package bookclub.api.Invite;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InviteRepo extends JpaRepository<Invitation, Long> {

    /**
     * Find all invitations received by a specific user, ordered by creation date (newest first)
     */
    List<Invitation> findByInviteeUsernameOrderByCreatedAtDesc(String inviteeUsername);

    /**
     * Find all invitations sent by a specific user, ordered by creation date (newest first)
     */
    List<Invitation> findByInviterUsernameOrderByCreatedAtDesc(String inviterUsername);

    /**
     * Find all pending invitations for a specific user, ordered by creation date (newest first)
     */
    List<Invitation> findByInviteeUsernameAndStatusOrderByCreatedAtDesc(String inviteeUsername, InviteStatus status);

    /**
     * Find all invitations for a specific club, ordered by creation date (newest first)
     */
    List<Invitation> findByClubIdOrderByCreatedAtDesc(Long clubId);

    /**
     * Check if an invitation exists with the given details
     */
    boolean existsByInviterUsernameAndInviteeUsernameAndClubId(String inviterUsername, String inviteeUsername, Long clubId);

    /**
     * Find invitation by inviter, invitee, and club
     */
    Optional<Invitation> findByInviterUsernameAndInviteeUsernameAndClubId(String inviterUsername, String inviteeUsername, Long clubId);

    /**
     * Count invitations for a specific user
     */
    long countByInviteeUsername(String inviteeUsername);

    /**
     * Count pending invitations for a specific user
     */
    long countByInviteeUsernameAndStatus(String inviteeUsername, InviteStatus status);

    /**
     * Find invitations by status
     */
    List<Invitation> findByStatusOrderByCreatedAtDesc(InviteStatus status);

    /**
     * Find invitations by club and status
     */
    List<Invitation> findByClubIdAndStatusOrderByCreatedAtDesc(Long clubId, InviteStatus status);

    /**
     * Find invitations sent by a user with specific status
     */
    List<Invitation> findByInviterUsernameAndStatusOrderByCreatedAtDesc(String inviterUsername, InviteStatus status);

    /**
     * Find invitations received by a user with specific status
     */
    //List<Invitation> findByInviteeUsernameAndStatusOrderByCreatedAtDesc(String inviteeUsername, InviteStatus status);

    /**
     * Custom query to find invitations with club details
     */
    @Query("SELECT i FROM Invitation i WHERE i.inviteeUsername = :username ORDER BY i.createdAt DESC")
    List<Invitation> findInvitationsWithDetails(@Param("username") String username);

    /**
     * Delete all invitations for a specific club
     */
    void deleteByClubId(Long clubId);

    /**
     * Delete all invitations for a specific user (both sent and received)
     */
    void deleteByInviterUsernameOrInviteeUsername(String inviterUsername, String inviteeUsername);
}
