package bookclub.api.messaging;

import bookclub.api.groupLog.GroupLogRepo;
import bookclub.api.notifcations.NotificationRequest;
import bookclub.api.notifcations.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepo messageRepo;
    private final GroupLogRepo groupLogRepo;

    @Autowired
    private NotificationService notificationService;


    //sends message,
    public Message sendMessage(Long clubId, String senderUsername, String content) {

        // Validate message content
        if (content == null || content.trim().isEmpty()) {
            throw new IllegalArgumentException("Message content cannot be empty");
        }

        Message message = new Message(clubId, senderUsername, content.trim());

        return messageRepo.save(message);
    }

    //gets all messages for the club, oldest to youngest
    public List<Message> getMessagesForClub(Long clubId) {
        return messageRepo.findByClubIdOrderByCreatedAtAsc(clubId);
    }

    //gets all messages for the club, youngest to oldest
    public List<Message> getRecentMessagesForClub(Long clubId) {
        return messageRepo.findByClubIdOrderByCreatedAtDesc(clubId);
    }

    //gets all messages for the club, but is limitted
    public List<Message> getMessagesForClubWithLimit(Long clubId, int limit) {
        List<Message> messages = messageRepo.findRecentMessagesByClubId(clubId);
        // Limit the results
        if (messages.size() > limit) {
            return messages.subList(0, limit);
        }
        return messages;
    }
}

