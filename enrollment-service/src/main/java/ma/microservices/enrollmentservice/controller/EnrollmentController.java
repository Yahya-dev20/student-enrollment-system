package ma.microservices.enrollmentservice.controller;

import lombok.RequiredArgsConstructor;
import ma.microservices.enrollmentservice.dto.EnrollmentRequest;
import ma.microservices.enrollmentservice.dto.EnrollmentResponseDTO;
import ma.microservices.enrollmentservice.service.EnrollmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @GetMapping
    public ResponseEntity<List<EnrollmentResponseDTO>> getAllEnrollments() {
        return ResponseEntity.ok(enrollmentService.getAllEnrollments());
    }

    @PostMapping("/enroll")
    public ResponseEntity<EnrollmentResponseDTO> enroll(@RequestBody EnrollmentRequest request) {
        return ResponseEntity.ok(enrollmentService.enroll(request));
    }

    @GetMapping("/my-enrollments/{cnie}")
    public ResponseEntity<List<EnrollmentResponseDTO>> getMyEnrollments(@PathVariable String cnie) {
        return ResponseEntity.ok(enrollmentService.getEnrollmentsByCnie(cnie));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelEnrollment(@PathVariable Long id) {
        enrollmentService.cancelEnrollment(id);
        return ResponseEntity.ok("Enrollment cancelled successfully.");
    }
}
