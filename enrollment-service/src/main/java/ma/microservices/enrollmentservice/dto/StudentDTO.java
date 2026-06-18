package ma.microservices.enrollmentservice.dto;

import lombok.Data;

@Data
public class StudentDTO {
    private Long id;
    private String cnie;
    private String firstName;
    private String lastName;
    private String email;
}
