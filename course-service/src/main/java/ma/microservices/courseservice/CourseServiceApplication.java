package ma.microservices.courseservice;

import ma.microservices.courseservice.entity.Course;
import ma.microservices.courseservice.repository.CourseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CourseServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner initCourses(CourseRepository repo) {
        return args -> {
            repo.save(Course.builder().title("Spring Framework").description("Introduction to Spring Boot").credits(3).build());
            repo.save(Course.builder().title("Data Mining").description("Big data & ML basics").credits(4).build());
            repo.save(Course.builder().title("Java Avance").description("Advanced Java programming").credits(3).build());
        };
    }
}
