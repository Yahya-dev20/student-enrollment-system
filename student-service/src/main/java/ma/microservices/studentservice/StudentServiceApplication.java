package ma.microservices.studentservice;

import ma.microservices.studentservice.entity.Student;
import ma.microservices.studentservice.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class StudentServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner initStudents(StudentRepository repo) {
        return args -> {
            repo.save(Student.builder().cnie("CD2387").firstName("Ahmed").lastName("Benali").email("ahmed@email.com").build());
            repo.save(Student.builder().cnie("AB1111").firstName("Sara").lastName("Idrissi").email("sara@email.com").build());
            repo.save(Student.builder().cnie("XY9999").firstName("Youssef").lastName("El Amine").email("youssef@email.com").build());
        };
    }
}
