package bookclub.api.Gemini;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.fasterxml.jackson.databind.node.ArrayNode;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class GeminiAPIExample {
    private static final String API_KEY = System.getenv("GEMINI_API_KEY");
    private static final String API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    public static void main(String[] args) throws Exception {
        String prompt = "Explain quantum computing ibjhfcghvjbjnn simple terms";
        String response = callGeminiAPI(prompt);
        System.out.println("Response: " + response);
    }

    private static String callGeminiAPI(String prompt) throws Exception {
        HttpClient client = HttpClient.newHttpClient();
        ObjectMapper mapper = new ObjectMapper();

        ArrayNode partsArray = mapper.createArrayNode();
        ObjectNode textPart = mapper.createObjectNode();
        textPart.put("text", prompt);
        partsArray.add(textPart);

        ObjectNode content = mapper.createObjectNode();
        content.set("parts", partsArray);

        ArrayNode contentsArray = mapper.createArrayNode();
        contentsArray.add(content);

        ObjectNode requestBody = mapper.createObjectNode();
        requestBody.set("contents", contentsArray);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(API_URL + "?key=" + API_KEY))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(mapper.writeValueAsString(requestBody)))
                .build();

        HttpResponse<String> response = client.send(request,
                HttpResponse.BodyHandlers.ofString());

        return response.body();
    }
}