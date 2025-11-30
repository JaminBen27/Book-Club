package bookclub.api.Gemini;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.json.JSONObject;
import org.json.JSONArray;

public class GeminiAPIExample {

    private static final String API_KEY = System.getenv("GEMINI_API_KEY");
    private static final String API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

    public static void main(String[] args) throws Exception {
        String prompt = "Explain quantum computing in simple terms";
        String response = callGeminiAPI(prompt);
        System.out.println("Response: " + response);
    }

    private static String callGeminiAPI(String prompt) throws Exception {
        HttpClient client = HttpClient.newHttpClient();

        // Build request body
        JSONObject content = new JSONObject();
        JSONArray parts = new JSONArray();
        parts.put(new JSONObject().put("text", prompt));

        JSONArray contents = new JSONArray();
        contents.put(new JSONObject().put("parts", parts));

        content.put("contents", contents);

        // Create HTTP request
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(API_URL + "?key=" + API_KEY))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(content.toString()))
                .build();

        // Send request
        HttpResponse<String> response = client.send(request,
                HttpResponse.BodyHandlers.ofString());

        return response.body();
    }
}