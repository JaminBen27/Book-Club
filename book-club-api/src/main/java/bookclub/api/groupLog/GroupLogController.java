package bookclub.api.groupLog;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/groupLog")
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"}) // allow frontend
@RequiredArgsConstructor
public class GroupLogController {

    private final GroupLogService service;

    @PostMapping("/join")
    public ResponseEntity<GroupLog> joinGroup(@RequestBody JoinRequest request) {
        try {
            GroupLog result = service.joinGroup(request.getUsername(), request.getGroupId());
            return ResponseEntity.ok(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PostMapping("/requestJoin")
    public ResponseEntity<?> requestJoin(@RequestBody JoinRequest request) {
        try {
            JoinRequestEntity result = service.createJoinRequest(request.getUsername(), request.getGroupId());
            return ResponseEntity.status(HttpStatus.CREATED).body(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
    }

    @GetMapping("/user/{username}")
    public ResponseEntity<List<GroupLog>> getGroupsForUser(@PathVariable String username) {
        return ResponseEntity.ok(service.getGroupsForUser(username));
    }

    @GetMapping("/group/{groupId}")
    public ResponseEntity<List<GroupLog>> getUsersInGroup(@PathVariable Long groupId) {
        return ResponseEntity.ok(service.getUsersInGroup(groupId));
    }

    @GetMapping("/requests/owner/{ownerName}")
    public ResponseEntity<List<JoinRequestEntity>> getPendingRequestsForOwner(@PathVariable String ownerName) {
        return ResponseEntity.ok(service.getPendingRequestsForOwner(ownerName));
    }

    @PostMapping("/requests/{requestId}/approve")
    public ResponseEntity<?> approveRequest(@PathVariable Long requestId) {
        try {
            GroupLog result = service.approveJoinRequest(requestId);
            return ResponseEntity.ok(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/requests/{requestId}/reject")
    public ResponseEntity<?> rejectRequest(@PathVariable Long requestId) {
        try {
            service.rejectJoinRequest(requestId);
            return ResponseEntity.ok().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
