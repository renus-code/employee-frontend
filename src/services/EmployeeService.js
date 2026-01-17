import axios from "axios";

// const EMPLOYEES_REST_URL = "http://localhost:8080/api/employees";
const EMPLOYEES_REST_URL = "http://localhost:2025/api/v1/emp/";

class EmployeeService {
  getEmployees() {
    return axios.get(EMPLOYEES_REST_URL);
  }
}

export default new EmployeeService();
