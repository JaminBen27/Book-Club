package bookclub.api.groupLog;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "join_requests")
public class JoinRequestEntity {

    // Getters and Setters
    @Getter
    @Setter
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Getter
    @Setter
    @Column(name = "username", nullable = false)
    private String username;

    @Getter
    @Column(name = "group_id", nullable = false)
    private Long groupId;

    @Setter
    @Getter
    @Column(name = "status", nullable = false)
    private String status; // PENDING, APPROVED, REJECTED

    @Getter
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public JoinRequestEntity() {
        this.status = "PENDING";
        this.createdAt = LocalDateTime.now();
    }

    public JoinRequestEntity(String username, Long groupId) {
        this();
        this.username = username;
        this.groupId = groupId;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }


}

