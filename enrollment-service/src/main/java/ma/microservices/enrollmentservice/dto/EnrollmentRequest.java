package ma.microservices.enrollmentservice.dto;

import lombok.Data;

@Data
public class EnrollmentRequest {
    private String cnie;
    private Long courseId;
}
