package bookclub.api.messaging;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = {"http://136.111.29.216:3000", "http://localhost:3000"})
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;


    //Send a new message to a book club group chat
    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody MessageRequest request) {
        try {
            Message message = messageService.sendMessage(
                    request.getClubId(),
                    request.getSenderUsername(),
                    request.getContent()
            );
            return ResponseEntity.ok(message);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    //get all messages for the specified book club
    @GetMapping("/club/{clubId}")
    public ResponseEntity<List<Message>> getMessagesForClub(@PathVariable Long clubId) {
        try {
            List<Message> messages = messageService.getMessagesForClub(clubId);
            return ResponseEntity.ok(messages);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    //get recent messages for bookclub
    @GetMapping("/club/{clubId}/recent")
    public ResponseEntity<List<Message>> getRecentMessagesForClub(@PathVariable Long clubId) {
        try {
            List<Message> messages = messageService.getRecentMessagesForClub(clubId);
            return ResponseEntity.ok(messages);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}

