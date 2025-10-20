package bookclub.api.groupLog;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GroupLogService {

    private final GroupLogRepo repo;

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
}
