# Backend Setup Guide

This guide will help you set up your Spring Boot backend to work with the TaskFlow frontend application.

## 🗄️ MongoDB Configuration

### 1. MongoDB Connection Properties

Add these properties to your `application.properties` or `application.yml`:

**application.properties:**
```properties
# MongoDB Configuration
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=taskflow_db

# Server Configuration
server.port=8080

# JWT Configuration
jwt.secret=your-secret-key-here
jwt.expiration=86400000

# CORS Configuration
cors.allowed-origins=http://localhost:5173
```

**application.yml:**
```yaml
spring:
  data:
    mongodb:
      host: localhost
      port: 27017
      database: taskflow_db

server:
  port: 8080

jwt:
  secret: your-secret-key-here
  expiration: 86400000

cors:
  allowed-origins: http://localhost:5173
```

### 2. MongoDB Dependencies

Add these dependencies to your `pom.xml`:

```xml
<dependencies>
    <!-- Spring Boot Starter Web -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Spring Boot Starter Data MongoDB -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-mongodb</artifactId>
    </dependency>
    
    <!-- Spring Boot Starter Security -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    
    <!-- JWT -->
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.11.5</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.11.5</version>
        <scope>runtime</scope>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-jackson</artifactId>
        <version>0.11.5</version>
        <scope>runtime</scope>
    </dependency>
    
    <!-- BCrypt for password hashing -->
    <dependency>
        <groupId>org.springframework.security</groupId>
        <artifactId>spring-security-crypto</artifactId>
    </dependency>
</dependencies>
```

## 📊 Data Models

### User Entity
```java
@Document(collection = "users")
public class User {
    @Id
    private String id;
    
    @Indexed(unique = true)
    private String email;
    
    private String name;
    private String password;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
    
    // Constructors, getters, setters
}
```

### Task Entity
```java
@Document(collection = "tasks")
public class Task {
    @Id
    private String id;
    
    private String title;
    private String description;
    private Boolean completed = false;
    private LocalDate dueDate;
    private String userId;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
    
    // Constructors, getters, setters
}
```

## 🔐 Security Configuration

### CORS Configuration
```java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(Arrays.asList("http://localhost:5173"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.cors().and().csrf().disable()
            .authorizeHttpRequests(authz -> authz
                .requestMatchers("/api/auth/**").permitAll()
                .anyRequest().authenticated()
            )
            .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS);
            
        return http.build();
    }
}
```

## 🛠️ API Controllers

### Auth Controller
```java
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {
    
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@RequestBody LoginRequest request) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Login successful", loginResponse));
    }
    
    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<LoginResponse>> signup(@RequestBody SignupRequest request) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Account created successfully", signupResponse));
    }
    
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout() {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Logout successful", null));
    }
}
```

### Task Controller
```java
@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Task>>> getTasks(Authentication auth) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Tasks retrieved successfully", tasks));
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<Task>> createTask(@RequestBody TaskRequest request, Authentication auth) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Task created successfully", task));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Task>> updateTask(@PathVariable String id, @RequestBody TaskRequest request, Authentication auth) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Task updated successfully", task));
    }
    
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<ApiResponse<Task>> toggleTask(@PathVariable String id, Authentication auth) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Task status updated", task));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTask(@PathVariable String id, Authentication auth) {
        // Implementation
        return ResponseEntity.ok(new ApiResponse<>(true, "Task deleted successfully", null));
    }
}
```

## 📋 Response DTOs

### API Response Wrapper
```java
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    
    // Constructors, getters, setters
}
```

### Login Response
```java
public class LoginResponse {
    private User user;
    private String token;
    
    // Constructors, getters, setters
}
```

## 🚀 Testing Your Backend

### 1. Start MongoDB
```bash
# Make sure MongoDB is running on port 27017
mongod --port 27017
```

### 2. Start Spring Boot Application
```bash
# Run your Spring Boot application
./mvnw spring-boot:run
```

### 3. Test Endpoints with curl

**Test Login:**
```bash
curl -X POST http://localhost:8080/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Test Get Tasks:**
```bash
curl -X GET http://localhost:8080/api/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔍 MongoDB Compass Setup

1. **Open MongoDB Compass**
2. **Connection String:** `mongodb://localhost:27017`
3. **Database Name:** `taskflow_db`
4. **Collections:**
   - `users` - User accounts
   - `tasks` - User tasks

### Sample Data Structure

**Users Collection:**
```json
{
  "_id": ObjectId("..."),
  "email": "john@example.com",
  "name": "John Doe",
  "password": "$2a$10$...",
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

**Tasks Collection:**
```json
{
  "_id": ObjectId("..."),
  "title": "Complete project",
  "description": "Finish the todo app",
  "completed": false,
  "dueDate": ISODate("2024-12-31"),
  "userId": "user_object_id",
  "createdAt": ISODate("2024-01-15T10:30:00Z"),
  "updatedAt": ISODate("2024-01-15T10:30:00Z")
}
```

## 🐛 Common Issues

### CORS Issues
- Ensure `@CrossOrigin` is properly configured
- Check allowed origins match your frontend URL
- Verify preflight OPTIONS requests are handled

### Authentication Issues
- Check JWT token generation and validation
- Ensure proper Authorization header format
- Verify token expiration settings

### Database Connection Issues
- Confirm MongoDB is running on port 27017
- Check database name and collection names
- Verify MongoDB connection string

## 📚 Additional Resources

- [Spring Boot MongoDB Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/data.html#data.nosql.mongodb)
- [Spring Security Documentation](https://docs.spring.io/spring-security/reference/)
- [JWT.io](https://jwt.io/) - JWT token debugger
- [MongoDB Compass](https://www.mongodb.com/products/compass) - MongoDB GUI