package ma.microservices.enrollmentservice.client;

import lombok.RequiredArgsConstructor;
import ma.microservices.enrollmentservice.dto.StudentDTO;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.time.Duration;

@Component
@RequiredArgsConstructor
public class StudentClient {

    @Qualifier("studentWebClient")
    private final WebClient studentWebClient;

    public StudentDTO getStudentByCnie(String cnie) {
        try {
            return studentWebClient.get()
                    .uri("/api/students/cnie/{cnie}", cnie)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block(Duration.ofSeconds(5));
        } catch (WebClientResponseException.NotFound ex) {
            return null;
        } catch (WebClientResponseException ex) {
            throw new RuntimeException("Student service error: " + ex.getStatusCode());
        }
    }

    public StudentDTO getStudentById(Long id) {
        try {
            return studentWebClient.get()
                    .uri("/api/students/{id}", id)
                    .retrieve()
                    .bodyToMono(StudentDTO.class)
                    .block(Duration.ofSeconds(5));
        } catch (WebClientResponseException.NotFound ex) {
            return null;
        } catch (WebClientResponseException ex) {
            throw new RuntimeException("Student service error: " + ex.getStatusCode());
        }
    }
}
