package ma.microservices.enrollmentservice.dto;

import lombok.Data;

@Data
public class CourseDTO {
    private Long id;
    private String title;
    private String description;
    private Integer credits;
}
