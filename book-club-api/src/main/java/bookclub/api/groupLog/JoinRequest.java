package bookclub.api.groupLog;

import lombok.Data;

@Data
public class JoinRequest {
    private String username;
    private Long groupId;
}
