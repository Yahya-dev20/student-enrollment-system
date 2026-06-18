import axios from "axios";

const BASE = "http://localhost:8080";

export const fetchStudents = () => axios.get(`${BASE}/api/students`).then((r) => r.data);
export const fetchStudentByCnie = (cnie) => axios.get(`${BASE}/api/students/cnie/${cnie}`).then((r) => r.data);
export const createStudent = (data) => axios.post(`${BASE}/api/students`, data).then((r) => r.data);
export const deleteStudent = (id) => axios.delete(`${BASE}/api/students/${id}`);

export const fetchCourses = () => axios.get(`${BASE}/api/courses`).then((r) => r.data);
export const createCourse = (data) => axios.post(`${BASE}/api/courses`, data).then((r) => r.data);
export const deleteCourse = (id) => axios.delete(`${BASE}/api/courses/${id}`);

export const enrollStudent = (data) => axios.post(`${BASE}/api/enrollments/enroll`, data).then((r) => r.data);
export const fetchMyEnrollments = (cnie) => axios.get(`${BASE}/api/enrollments/my-enrollments/${cnie}`).then((r) => r.data);
export const cancelEnrollment = (id) => axios.delete(`${BASE}/api/enrollments/${id}`);
