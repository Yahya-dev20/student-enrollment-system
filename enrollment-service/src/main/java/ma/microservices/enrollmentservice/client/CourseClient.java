package ma.microservices.enrollmentservice.client;

import lombok.RequiredArgsConstructor;
import ma.microservices.enrollmentservice.dto.CourseDTO;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.time.Duration;

@Component
@RequiredArgsConstructor
public class CourseClient {

    @Qualifier("courseWebClient")
    private final WebClient courseWebClient;

    public CourseDTO getCourseById(Long id) {
        try {
            return courseWebClient.get()
                    .uri("/api/courses/{id}", id)
                    .retrieve()
                    .bodyToMono(CourseDTO.class)
                    .block(Duration.ofSeconds(5));
        } catch (WebClientResponseException.NotFound ex) {
            return null;
        } catch (WebClientResponseException ex) {
            throw new RuntimeException("Course service error: " + ex.getStatusCode());
        }
    }
}
