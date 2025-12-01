package bookclub.api.groupLog;

import bookclub.api.Groups.BookClubRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GroupLogService {

    private final GroupLogRepo repo;
    private final JoinRequestRepo joinRequestRepo;
    private final BookClubRepo bookClubRepo;

    public GroupLog joinGroup(String username, Long groupId) {
        if (repo.existsByUsernameAndGroupId(username, groupId)) {
            throw new IllegalArgumentException("User already joined this group");
        }

        GroupLog log = new GroupLog();
        log.setUsername(username);
        log.setGroupId(groupId);
        return repo.save(log);
    }

    public List<GroupLog> getGroupsForUser(String username) {
        return repo.findByUsername(username);
    }

    public List<GroupLog> getUsersInGroup(Long groupId) {
        return repo.findByGroupId(groupId);
    }

    public JoinRequestEntity createJoinRequest(String username, Long groupId) {
        // Check if user is already a member
        if (repo.existsByUsernameAndGroupId(username, groupId)) {
            throw new IllegalArgumentException("User is already a member of this group");
        }

        // Check if there's already a pending request
        if (joinRequestRepo.existsByUsernameAndGroupIdAndStatus(username, groupId, "PENDING")) {
            throw new IllegalArgumentException("You have already requested to join this club");
        }

        JoinRequestEntity request = new JoinRequestEntity(username, groupId);
        return joinRequestRepo.save(request);
    }

    public List<JoinRequestEntity> getPendingRequestsForOwner(String ownerName) {
        // Get all pending requests
        List<JoinRequestEntity> allPending = joinRequestRepo.findPendingRequests();
        
        // Filter to only include requests for groups owned by this user
        return allPending.stream()
                .filter(request -> {
                    return bookClubRepo.findById(request.getGroupId())
                            .map(club -> ownerName.equals(club.getOwnerName()))
                            .orElse(false);
                })
                .collect(Collectors.toList());
    }

    @Transactional
    public GroupLog approveJoinRequest(Long requestId) {
        JoinRequestEntity request = joinRequestRepo.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Join request not found"));

        if (!"PENDING".equals(request.getStatus())) {
            throw new IllegalArgumentException("Request is not pending");
        }

        // Add user to group
        GroupLog membership = joinGroup(request.getUsername(), request.getGroupId());

        // Update request status
        request.setStatus("APPROVED");
        joinRequestRepo.save(request);

        return membership;
    }

    @Transactional
    public void rejectJoinRequest(Long requestId) {
        JoinRequestEntity request = joinRequestRepo.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Join request not found"));

        if (!"PENDING".equals(request.getStatus())) {
            throw new IllegalArgumentException("Request is not pending");
        }

        request.setStatus("REJECTED");
        joinRequestRepo.save(request);
    }
}
