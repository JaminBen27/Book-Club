package bookclub.api.Invitations;

import bookclub.api.groupLog.GroupLog;
import bookclub.api.groupLog.GroupLogService;
import bookclub.api.groupLog.JoinRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/groupLog")
@CrossOrigin(origins = {"http://35.239.174.10:3000", "http://localhost:3000"}) // allow frontend
@RequiredArgsConstructor
public class InviteController {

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

    @GetMapping("/user/{username}")
    public ResponseEntity<List<GroupLog>> getGroupsForUser(@PathVariable String username) {
        return ResponseEntity.ok(service.getGroupsForUser(username));
    }

    @GetMapping("/group/{groupId}")
    public ResponseEntity<List<GroupLog>> getUsersInGroup(@PathVariable Long groupId) {
        return ResponseEntity.ok(service.getUsersInGroup(groupId));
    }
}

