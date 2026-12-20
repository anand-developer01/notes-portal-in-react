const isHighlighted = 'spring-boot-notes'
const Links1 = 'java-notes'
const Links2 = 'spring-boot-notes'
const Links3 = 'vue-x'
const Links4 = 'vue3-projects'

const springBootData = {
  springBootNote: [
    {
      id: 1,
      title: "spring-boot syllabus",
      note: [
        {
          text1: `<b>1. Introduction to Spring Boot</b>

What is Spring Boot?

Difference between Spring and Spring Boot

Advantages of Spring Boot

Understanding Convention over Configuration

Spring Boot architecture overview

<b>2. Spring Boot Setup</b>

Installing Java (JDK 17 or above)

Setting up Maven or Gradle project

Using Spring Initializr (https://start.spring.io)

Project structure and important files (pom.xml, application.properties, etc.)

<b>3. Spring Boot Core Concepts</b>

@SpringBootApplication annotation

Application entry point (main class)

Auto Configuration

Starter dependencies

Externalized configuration (application.properties / application.yml)

Profiles (@Profile, spring.profiles.active)

<b>4. Dependency Injection (IoC)</b>

@Component, @Service, @Repository

@Autowired and constructor injection

@Qualifier, @Primary

@Configuration and @Bean

<b>5. Spring Boot Web (REST API Development)</b>

Building REST Controllers (@RestController)

Request handling with @GetMapping, @PostMapping, @PutMapping, @DeleteMapping

Path variables and query parameters

RequestBody and ResponseEntity

Exception handling (@ControllerAdvice, @ExceptionHandler)

Validation (@Valid, @NotNull, @Email, etc.)

<b>6. Spring Data JPA (Database Integration)</b>

JPA and Hibernate overview

Configuring DataSource (H2, MySQL, PostgreSQL, etc.)

@Entity, @Id, @GeneratedValue

Repository Layer (CrudRepository, JpaRepository)

Custom queries (@Query)

Pagination and Sorting

Transactions (@Transactional)

<b>7. Spring Boot with Liquibase or Flyway (Database Migration)</b>

What is Liquibase/Flyway

How to integrate Liquibase with Spring Boot

Writing and applying changelogs

Managing schema versions

<b>8. Spring Security (Optional but Important)</b>

Basics of authentication and authorization

Spring Security auto-configuration

In-memory and JDBC-based authentication

JWT (JSON Web Token) authentication

Role-based access control

<b>9. Connecting to External APIs</b>

Using RestTemplate

Using WebClient (Reactive way)

Handling API responses and errors

<b>10. Testing in Spring Boot</b>

Unit testing with JUnit 5

Mocking with Mockito

Testing controllers with @WebMvcTest

Testing repositories with @DataJpaTest

Integration testing (@SpringBootTest)

<b>11. Spring Boot and Microservices</b>

Microservice architecture basics

Service discovery with Eureka

API Gateway (Spring Cloud Gateway)

Centralized configuration (Spring Cloud Config)

Circuit breaker (Resilience4j)

<b>12. Actuator & Monitoring</b>

What is Spring Boot Actuator

Exposing health, metrics, and info endpoints

Custom health indicators

Integration with Prometheus / Grafana

<b>13. Packaging & Deployment</b>

Building a JAR file (mvn package)

Running Spring Boot app

Creating Docker image for Spring Boot app

Deploying to AWS / Azure / GCP

<b>14. Advanced Topics</b>

Async processing (@Async)

Scheduling tasks (@Scheduled)

File upload/download REST APIs

Caching with Spring Cache (@Cacheable)

WebSockets (Real-time communication)

<b>15. Tools & Best Practices</b>

Lombok (@Getter, @Setter, @Builder)

Swagger/OpenAPI documentation

Logging with SLF4J & Logback

Code structure and naming conventions

Performance tuning tips`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "What is Spring Boot?",
      note: [
        {
          text1: `Spring Boot is a framework built on top of the <b>Spring Framework</b> that simplifies the process of developing, configuring, and deploying <b>Java-based web applications and microservices.</b>`,
          code1: `// ----------- Here’s a minimal Spring Boot app:
          @SpringBootApplication
public class HelloApp {
    public static void main(String[] args) {
        SpringApplication.run(HelloApp.class, args);
    }
}

@RestController
class HelloController {
    @GetMapping("/hello")
    public String sayHello() {
        return "Hello, Spring Boot!";
    }
}

`
        }
      ]
    },
    {
      id: 1,
      section: "Spring Boot",
      title: "Pagination",
      note: [
        {
          interview: `<b>Interview: How do you implement pagination for a Spring Data JPA REST endpoint?</b>
Accept a <code>Pageable</code> at the controller boundary and pass it to the repository. <code>PageRequest</code> is zero-based: page 0 is the first page. Return a <code>Page</code> when clients need total elements/pages; this may require an additional count query. Use <code>Slice</code> when the client only needs to know whether another page exists. Enforce a maximum page size and a deterministic sort with a unique tie-breaker.

For large tables, offset pagination becomes expensive because the database must skip many rows, and concurrent inserts can shift later pages. Consider keyset/seek pagination using an indexed, stable cursor for deep traversal. Never allow arbitrary client sort fields or unbounded page sizes without validation.`,
          definition: `<b>Pagination</b> divides a large result set into bounded pages. Spring Data represents page requests with <code>Pageable</code> and results with <code>Page</code> or <code>Slice</code>, allowing APIs to limit database and response work.`,
          text1: `<b>Request parameters</b>
Spring MVC can bind query parameters such as <code>?page=0&amp;size=20&amp;sort=name,asc</code> to <code>Pageable</code>. Page indexes are zero-based. A default page size and sort can be declared with <code>@PageableDefault</code>; enforce an upper bound because clients should not request arbitrarily large pages.

<b>Page vs Slice</b>
<code>Page&lt;T&gt;</code> includes content and total-count metadata such as total elements and total pages; obtaining the total may require an extra count query. <code>Slice&lt;T&gt;</code> reports whether more data exists without requiring the full total. A custom response DTO can keep the API response shape stable instead of exposing framework-specific serialization.

<b>Sorting and database behavior</b>
Always use a stable, deterministic ordering, ideally with a unique key as a final sort field. Whitelist sortable fields rather than trusting arbitrary client input. Offset pagination works well for ordinary pages but can become expensive at large offsets and can shift under concurrent writes. For deep scans or high-write datasets, use keyset pagination with a cursor and an appropriate index.

Keep count queries and fetch plans efficient. Avoid paginating a collection fetch join that causes the ORM to load an unbounded result and paginate in memory; use DTO projections, entity graphs for suitable to-one relationships, or a two-step query strategy.`,
          code1: `// Imports and DTO/service types are omitted.
@RestController
@RequestMapping("/api/products")
class ProductController {
    private final ProductService service;

    ProductController(ProductService service) {
        this.service = service;
    }

    @GetMapping
    Page&lt;ProductDto&gt; list(
            @PageableDefault(size = 20, sort = "id",
                    direction = Sort.Direction.ASC) Pageable pageable) {
        int boundedSize = Math.min(pageable.getPageSize(), 100);
        Pageable bounded = PageRequest.of(
                pageable.getPageNumber(), boundedSize, pageable.getSort());
        return service.findAll(bounded);
    }
}

// Example request:
// GET /api/products?page=0&amp;size=20&amp;sort=name,asc`
        }
      ]
    },
    {
      id: 1,
      title: "Bean",
      note: [
        {
          interview: `<b>Interview: What is a Spring bean, and how should its lifecycle and dependencies be managed?</b>
A Spring bean is an object created, configured, and managed by an IoC container such as the ApplicationContext. The container resolves dependencies and applies configured lifecycle behavior and framework features. A class can be discovered through component scanning with stereotypes such as <code>@Component</code>, <code>@Service</code>, <code>@Repository</code>, or <code>@Controller</code>; an <code>@Bean</code> method in a configuration class is useful for constructing third-party or explicitly configured objects.

Constructor injection makes required dependencies explicit, supports immutability, and makes unit tests straightforward. Singleton is the default scope, but it means one instance per container, not a JVM-wide singleton. Therefore, singleton beans should generally be stateless or thread-safe. Prototype and web scopes have different lifecycle behavior; Spring does not automatically manage the complete destruction lifecycle of every prototype instance.

I keep bean creation at clear configuration boundaries, use <code>@Qualifier</code> or <code>@Primary</code> when multiple beans implement the same contract, and avoid field injection and circular dependencies. Initialization and cleanup should use lifecycle callbacks only when necessary; external resources should have explicit ownership and shutdown behavior.`,
          definition: `<b>Spring bean:</b> an object whose creation, dependency wiring, configuration, and lifecycle are managed by Spring's IoC container. Beans are registered through component scanning or configuration methods such as <code>@Bean</code>, then injected where needed.`,
          text1: `<b>Bean registration</b>
<code>@Component</code> marks a class for component scanning. Specialized stereotypes include <code>@Service</code> for application services, <code>@Repository</code> for persistence components, and <code>@Controller</code>/<code>@RestController</code> for web components. These annotations communicate role and may enable additional framework behavior.

<code>@Configuration</code> classes declare beans with <code>@Bean</code> methods. This is the preferred approach for third-party classes, library clients, and explicit infrastructure configuration. The bean name defaults to the method name; Spring can inject by type, and <code>@Qualifier</code> can disambiguate multiple candidates.

<b>Dependency injection and scope</b>
Prefer constructor injection for required dependencies. It exposes the class's dependencies, permits final fields, and makes unit tests independent of the container. Use setter injection only when a dependency is genuinely optional or must be changed after construction. Avoid field injection because it hides dependencies and complicates isolated tests.

Singleton is the default bean scope: one instance per Spring container. It is not a process-wide or cluster-wide singleton. Keep singleton beans stateless or make shared mutable state thread-safe. Prototype creates a new instance when requested; web applications can also use request, session, and application scopes. A prototype's destruction callbacks are not automatically managed in the same way as singleton beans.

<b>Lifecycle and proxies</b>
Spring constructs the bean, injects dependencies, runs initialization callbacks such as <code>@PostConstruct</code>, and later invokes applicable destruction callbacks such as <code>@PreDestroy</code> for managed singleton beans. Use lifecycle callbacks sparingly and close resources deterministically. Features such as transactions, caching, and method security may use proxies; self-invocation within the same object can bypass proxy advice.

<b>Design guidance</b>
Keep bean responsibilities cohesive and dependencies explicit. Use <code>@Primary</code> for a deliberate default and <code>@Qualifier</code> when a consumer requires a specific implementation. Avoid circular dependencies: they often indicate responsibilities that should be separated. Use profiles or conditional configuration for environment- or classpath-specific beans, not to hide essential runtime choices.`,
          code1: `// Imports are omitted.
@Configuration(proxyBeanMethods = false)
class TimeConfiguration {
    @Bean
    Clock applicationClock() {
        return Clock.systemUTC();
    }
}

@Service
class ReportService {
    private final Clock clock;

    // Constructor injection makes the dependency explicit and testable.
    ReportService(Clock clock) {
        this.clock = clock;
    }

    Instant generatedAt() {
        return clock.instant();
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "Spring Security",
      note: [
        {
          interview: `<b>Interview: How does Spring Security secure a Spring Boot application?</b>
Spring Security processes requests through an ordered filter chain before they reach Spring MVC. Authentication establishes the caller's identity; authorization decides what that authenticated principal may access. A <code>SecurityFilterChain</code> bean defines the application's request rules and authentication mechanisms. Method security can enforce authorization close to service operations, while URL rules provide a broad request boundary.

Use least privilege, encode passwords with a suitable adaptive <code>PasswordEncoder</code>, and choose session-based or token-based authentication based on the client and threat model. Browser sessions normally require CSRF protection. A stateless API authenticated exclusively by bearer tokens can use a different CSRF configuration, but disabling CSRF is not a generic REST fix, especially if cookies authenticate requests. CORS controls which browser origins may call an API; it is not authentication or authorization.

For OAuth 2.0/JWT APIs, prefer Spring Security's OAuth2 Resource Server support to validate issuer, signature, audience, and token claims rather than writing a custom JWT filter. Keep secrets outside source control, return safe error responses, and test both allowed and denied access. Security configuration is not complete until authorization rules and CSRF/CORS behavior are verified for the actual authentication mechanism.`,
          definition: `<b>Spring Security</b> is the Spring framework for authentication, authorization, and protection against common web threats. In Spring Boot, a <code>SecurityFilterChain</code> configures request security, while authentication providers and method security implement identity and access rules.`,
          text1: `<b>Core responsibilities</b>
<b>Authentication:</b> verify an identity, for example through a server-managed session, HTTP Basic for constrained internal uses, or an OAuth 2.0/OIDC token.
<b>Authorization:</b> apply least-privilege rules to requests and methods, using authorities, roles, and domain-level checks as appropriate.
<b>Request protection:</b> protect browser sessions against CSRF, configure CORS narrowly, handle security headers, and rate-limit sensitive operations at an appropriate layer.

<b>Modern configuration</b>
Define a <code>SecurityFilterChain</code> bean rather than extending the removed <code>WebSecurityConfigurerAdapter</code> pattern. Passwords must be stored as adaptive hashes, never reversible encryption or plaintext. <code>@EnableMethodSecurity</code> enables method-level checks such as <code>@PreAuthorize</code>; do not rely only on hiding UI controls.

For a browser application using sessions, retain CSRF protection for state-changing requests. For an API using bearer tokens in the Authorization header and no ambient cookie credentials, configure stateless resource-server authentication and make a deliberate CSRF decision. Do not treat CORS, JWT decoding alone, or client-side checks as access control. Validate token issuer, signature, audience, expiry, and required claims.

<b>Operational checklist</b>
Define public routes explicitly and require authentication by default. Keep authorization checks close to sensitive operations. Do not log passwords, tokens, or session identifiers. Externalize signing keys and client secrets. Test anonymous access, authenticated access, forbidden roles, invalid/expired tokens, CSRF behavior, and CORS preflight behavior. Review defaults when a custom filter chain is introduced because it replaces Boot's default web security configuration.`,
          code1: `// Imports are omitted. This example uses browser form login and keeps CSRF enabled.
@Configuration
@EnableMethodSecurity
class SecurityConfiguration {
    @Bean
    SecurityFilterChain applicationSecurity(HttpSecurity http)
            throws Exception {
        return http
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers("/public/**").permitAll()
                        .requestMatchers("/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .formLogin(Customizer.withDefaults())
                .build();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

// For a bearer-token API, configure oauth2ResourceServer(jwt -> ...)
// and validate issuer/audience using trusted configuration.
// Make CSRF configuration match the actual authentication mechanism.`
        }
      ]
    },
    {
      id: 1,
      title: "Testing in Spring Boot",
      note: [
        {
          interview: `<b>Interview: How do you choose the right Spring Boot test?</b>
Use a plain unit test for business logic and mock only true external collaborators. Use a test slice such as <code>@WebMvcTest</code> to verify MVC routing, serialization, validation, and security with a focused application context; use <code>@DataJpaTest</code> for repository mappings and queries. Use <code>@SpringBootTest</code> when the integration between the full application context and its infrastructure is part of the behavior being tested.

A passing context-load test is useful but does not prove that the API contract, SQL behavior, or security rules are correct. Prefer realistic database integration tests with Testcontainers when production database semantics matter. Keep tests deterministic, isolate external systems, assert observable outcomes, and avoid mocking every layer of an integration test. Test important failure cases as well as success paths.`,
          definition: `<b>Spring Boot testing</b> combines JUnit and test support with focused test slices and full application integration tests, allowing each test to load only the framework components needed to verify a behavior.`,
          text1: `<b>Test levels</b>
<b>Unit tests:</b> test a service or domain object without starting Spring. Use JUnit and Mockito for external dependencies; keep core business rules testable as ordinary Java.
<b>Web slice:</b> <code>@WebMvcTest</code> loads MVC components for controller behavior, request validation, serialization, and security integration. Mock the controller's service boundary, not the web framework itself.
<b>Persistence slice:</b> <code>@DataJpaTest</code> focuses on repositories and entity mappings. An embedded database can differ from production SQL behavior; use Testcontainers with the production database engine for query, migration, and constraint confidence.
<b>Integration test:</b> <code>@SpringBootTest</code> loads the application context. Choose a mock web environment for service wiring or a random port for HTTP-level tests.

<b>Good test practices</b>
Name tests by behavior, arrange only necessary state, and assert outcomes rather than private implementation details. Test invalid input, authorization failures, transaction boundaries, and external-service errors. Use deterministic clocks and data; clean up shared state. Keep test profiles and test credentials separate from production configuration. Avoid brittle tests that depend on ordering or live external services.

In Spring Framework 6.2+/Spring Boot 3.4+, <code>@MockitoBean</code> is the modern bean-override annotation; older versions commonly use <code>@MockBean</code>. Match test APIs to the project's managed dependency versions.`,
          code1: `// Imports and ProductController/ProductService types are omitted.
@WebMvcTest(ProductController.class)
class ProductControllerTest {
    @Autowired
    MockMvc mockMvc;

    @MockitoBean
    ProductService productService;

    @Test
    void getProductReturnsTheResponseDto() throws Exception {
        given(productService.findById(42L))
                .willReturn(new ProductDto(42L, "Keyboard"));

        mockMvc.perform(get("/api/products/42"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Keyboard"));
    }
}

// Use @DataJpaTest for repository-focused tests and
// @SpringBootTest for full-context or end-to-end integration tests.`
        }
      ]
    },
    {
      id: 1,
      title: "Actuator and Monitoring",
      note: [
        {
          interview: `<b>Interview: What does Spring Boot Actuator provide, and how do you expose it safely?</b>
Actuator provides operational endpoints and integrations for inspecting application health, configuration, metrics, and other runtime information. It is not a complete monitoring system by itself: Micrometer instruments application and JVM metrics, and a metrics backend such as Prometheus stores and queries them. Tracing and structured logs provide complementary diagnostic context.

Expose only the endpoints required by an operations plan, protect sensitive endpoints with authentication and network policy, and avoid publishing environment, configuration, heap, or shutdown information to the public internet. Health, liveness, and readiness have different meanings. Liveness should indicate whether the process can continue; readiness indicates whether it should receive traffic. Avoid making a temporary downstream outage fail liveness and trigger restart loops.

Monitor latency, request rate, error rate, saturation, JVM health, and key business signals. Use bounded metric tags: user IDs, request IDs, and arbitrary URLs create high cardinality and can overwhelm the metrics system. Verify that probes and metrics behave correctly in the actual deployment environment.`,
          definition: `<b>Spring Boot Actuator</b> adds production-oriented management endpoints and Micrometer integrations for application health and observability. It exposes operational data that can feed monitoring systems, but endpoints must be deliberately enabled, secured, and configured.`,
          text1: `<b>Actuator endpoints</b>
Add the Actuator starter to expose management capabilities such as <code>/actuator/health</code>, <code>/actuator/info</code>, and metrics endpoints. Endpoints are not all exposed over HTTP by default. Configure a minimal allowlist, apply authentication/network restrictions, and avoid exposing sensitive environment, configuration, heap, or shutdown endpoints publicly.

<b>Health probes</b>
Readiness answers whether an instance should receive traffic. Liveness answers whether the process should be restarted. Keep liveness checks independent of transient external services where possible; otherwise a downstream outage can cause every instance to restart. Configure health groups and deployment probes intentionally.

<b>Observability layers</b>
<b>Metrics:</b> Micrometer instruments application, JVM, and custom measurements; a registry exports them to systems such as Prometheus.
<b>Logs:</b> use structured, correlated logs and redact credentials and personal data.
<b>Tracing:</b> propagate trace context across service boundaries to diagnose latency and failures in distributed requests.

Measure request rate, error rate, latency percentiles, saturation, cache/database behavior, and business-specific outcomes. Use bounded tag values; never use user IDs, request IDs, or arbitrary query strings as metric labels. Configure management ports, access rules, retention, alert thresholds, and dashboards as part of deployment rather than relying on default exposure.`,
          code1: `# Add the Actuator and Prometheus registry dependencies.
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      probes:
        enabled: true
      show-details: when-authorized
  info:
    env:
      enabled: true

info:
  app:
    name: orders-service
    version: 1.0.0

# Protect management endpoints with Spring Security and/or
# network policy. Do not expose sensitive endpoints publicly.`
        }
      ]
    },
    {
      id: 1,
      title: "Spring Boot Deployment",
      note: [
        {
          interview: `<b>Interview: What should be considered when deploying a Spring Boot service?</b>
Build a versioned, reproducible artifact in CI, run unit and integration tests, and deploy the same artifact through environments. Externalize environment-specific configuration and inject secrets through a secret manager or platform mechanism rather than packaging them in the JAR or image. Use a non-root container user, a supported JRE, resource limits, and controlled startup/shutdown behavior.

A production deployment also needs health/readiness probes, logs and metrics, database migration planning, rollback strategy, and compatibility between application and schema versions. Prefer backward-compatible, expand-and-contract migrations for rolling deployments. Validate the final image and configuration in a staging environment; a successful local startup does not prove that production networking, secrets, permissions, or resource limits are correct.`,
          definition: `<b>Spring Boot deployment</b> packages and runs a Spring application as a reproducible artifact—commonly an executable JAR or container image—using external configuration, managed secrets, health checks, resource limits, and an operational rollout/rollback strategy.`,
          text1: `<b>Build and release</b>
Use the Maven or Gradle wrapper to build a versioned executable JAR. Run tests and security/dependency checks in CI. Promote the same artifact through environments rather than rebuilding with different source; supply environment-specific settings externally.

<b>Configuration and operations</b>
Inject configuration through environment variables, mounted configuration, or a managed configuration/secret service. Do not commit credentials. Set JVM/container memory with awareness of the container limit, configure graceful shutdown, and expose readiness/liveness checks for the orchestrator. Define database migration ordering and rollback/forward-fix procedures.

<b>Container guidance</b>
Use a maintained minimal JRE image, run as a non-root user, copy only the built artifact, and pin or regularly update base images. Add CPU/memory limits, network policy, image scanning, and a deployment health check in the platform configuration. Keep secrets out of Docker build arguments and image layers.

<b>Deployment strategies</b>
Rolling deployments require old and new application versions to tolerate the database schema during rollout. Blue/green and canary releases reduce exposure but still need health gates and rollback. Ensure logs, metrics, traces, and alerts are available before routing production traffic.`,
          code1: `# Dockerfile for an executable Spring Boot JAR.
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

RUN groupadd --system app && useradd --system --gid app app
COPY --chown=app:app target/*.jar /app/app.jar

USER app
EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "/app/app.jar"]

# Build and run:
# ./mvnw clean verify
# docker build -t orders-service:1.0.0 .
# docker run --rm -p 8080:8080 --env-file runtime.env orders-service:1.0.0
#
# Keep runtime.env out of source control; use a secret manager in production.`
        }
      ]
    },
    {
      id: 1,
      title: "Microservices with Spring Boot",
      note: [
        {
          interview: `<b>Interview: When should a team use microservices, and what changes when it does?</b>
Microservices are independently deployable services organized around business capabilities and explicit contracts. They can support independent scaling and team ownership, but add network failure, data consistency, deployment, security, and observability complexity. Splitting a monolith without clear boundaries often creates a distributed monolith with the same coupling plus network latency.

Each service should own its data and expose behavior through a versioned API or asynchronous events. Calls across the network need timeouts, bounded retries with backoff, idempotency for retried operations, and suitable resilience controls such as circuit breakers and bulkheads. Avoid distributed database transactions; use explicit workflows such as sagas and transactional outbox patterns when a business operation spans services.

Spring Boot supplies application building blocks; capabilities such as service discovery, gateways, and centralized configuration are generally provided by Spring Cloud or the deployment platform and must use a release train compatible with the Spring Boot version. Start with a modular monolith unless independent deployment, scaling, or ownership justifies the operational cost.`,
          definition: `<b>Microservices architecture</b> structures a system as independently deployable services aligned to business capabilities, communicating through explicit network or messaging contracts and owning their data. Spring Boot helps build each service; it does not by itself provide service discovery, distributed transactions, or resilience.`,
          text1: `<b>Design boundaries first</b>
Split by cohesive business capability and data ownership, not by technical layer. A service should own its persistence model and expose contracts rather than allow other services to read its tables directly. Keep APIs versioned and backward-compatible during rolling deployments.

<b>Communication</b>
Use synchronous HTTP when an immediate response is required and asynchronous messaging when temporal decoupling, buffering, or event-driven workflows are valuable. Treat every network call as fallible: set connection and response timeouts, limit concurrency, and use bounded retries with exponential backoff and jitter only for retry-safe operations. Use idempotency keys for commands that may be repeated.

<b>Data consistency</b>
Each service owns its database or schema boundary. Cross-service workflows are generally eventually consistent; use a saga/process manager for coordination and the transactional outbox pattern to reliably publish events after local database commits. Design compensating actions and duplicate-message handling. Avoid distributed ACID transactions across services.

<b>Spring ecosystem</b>
Spring Boot builds the service applications. Spring Cloud can provide compatible integrations for discovery, gateway routing, and centralized configuration; use a Spring Cloud release train compatible with the selected Boot version. A platform such as Kubernetes may instead provide discovery and configuration primitives. A gateway handles edge routing and cross-cutting policies, not all domain logic.

<b>Production requirements</b>
Apply authentication and authorization between services, manage credentials/identity securely, and propagate trace context. Instrument service-level latency, errors, saturation, and business outcomes. Establish contract and integration tests, rollout compatibility, independent deployment pipelines, and operational ownership. Prefer a modular monolith when the team or domain does not yet need independent service deployment.`,
          code1: `// Spring Boot 3.2+ example using RestClient.
// The base URL is externalized; service discovery can supply its value.
@Configuration
class InventoryClientConfiguration {
    @Bean
    RestClient inventoryClient(
            RestClient.Builder builder,
            @Value("\${clients.inventory.base-url}") String baseUrl) {
        return builder
                .baseUrl(baseUrl)
                .build();
    }
}

@Service
class InventoryGateway {
    private final RestClient inventoryClient;

    InventoryGateway(RestClient inventoryClient) {
        this.inventoryClient = inventoryClient;
    }

    InventoryResponse findBySku(String sku) {
        return inventoryClient.get()
                .uri("/api/inventory/{sku}", sku)
                .retrieve()
                .body(InventoryResponse.class);
    }
}

# application.yml (externalize this per environment):
clients:
  inventory:
    base-url: http://inventory-service

# Configure client timeouts, error mapping, and resilience separately.
# Do not retry non-idempotent operations without an idempotency design.`
        }
      ]
    },
    {
      id: 1,
      title: "Data Transfer Object (DTO)",
      note: [
        {
          text1: `<b>What it is</b>: A simple object used to transfer data between different layers of an application or between different systems, such as a server and a client.
<b>Purpose</b>: To reduce the number of calls and optimize data exchange by carrying only the necessary data, without any business logic.
<b>Example</b>: When an API requests an employee's name and photo, a DTO can be used to send just that data instead of the entire employee record, which might include sensitive information.

In Spring Boot, a DTO (Data Transfer Object) is a design pattern used to transfer data between different layers of an application, particularly between the client-side (e.g., a web browser or mobile app) and the server-side (your Spring Boot application). DTOs are simple Java objects that contain fields representing the data to be transferred, along with corresponding getters, setters, and potentially a constructor. 

Transfers data between layers, used in API requrests/responses

A Data Transfer Object is a design pattern that allows for the exchange of data between software application subsystems or layers, often between the business logic layer and the presentation or persistence layer. The primary goal of DTOs is to reduce the number of method calls between these layers by aggregating data into a single object. 

In a Spring Boot application, DTOs are commonly used to encapsulate data transferred between the controller and service layers, or between the service layer and the persistence layer. This segregation helps in maintaining a clear separation of concerns and improves the overall modularity of the codebase.`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "entity",
      note: [
        {
          text1: `In Spring Boot, an entity is a Plain Old Java Object (POJO) that represents a table in a relational database. It's a core concept in Spring Data JPA (Java Persistence API), which simplifies database interactions by providing an object-relational mapping (ORM) layer.
          
           <b>Entity Class Definition</b>:
An entity class is a regular Java class annotated with <b>@Entity</b> from <b>javax.persistence</b>. This annotation tells Spring Data JPA that this class should be mapped to a database table.
Each entity must have a primary key, identified by the <b>@Id</b> annotation. You can optionally use <b>@GeneratedValue</b> to specify how the primary key's value is generated (e.g., auto-incrementing).
Fields within the entity class represent columns in the database table. You can use <b>@Column</b> to customize column names or properties if they differ from the field names.
Getter and setter methods are typically provided for all fields to allow access and modification of the entity's properties.`,
          code1: `import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "products") // Optional: specifies a different table name
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "item_description") // Optional: specifies a different column name
    private String description;

    private double price;

    // Getters and Setters
    // ...
}`
        }
      ]
    },
    {
      id: 1,
      title: "DAO (Data Access Object)",
      note: [
        {
          text1: `DAO stands for <b>Data Access Object</b>.
It is a design pattern used to <b>separate database logic</b> from business logic.

<b>Why DAO Layer?</b>
Keeps your code clean and modular
Easy to switch between databases
Central place for CRUD operations
Helps with unit testing (DAO can be mocked)

In Spring Boot, a DAO (Data Access Object) is a design pattern used to abstract and encapsulate all access to a data source, typically a database. It serves as a layer between the business logic of your application and the persistence mechanism, providing a common interface for performing database operations like creating, reading, updating, and deleting (CRUD) data.

<b>DAO</b> is a classic design pattern that abstracts and encapsulates all access to the data source. It’s typically implemented manually using <b>JDBC, Hibernate</b>, or <b>JPA</b>. Each entity may have its own <b>DAO</b> class, especially when more control over queries or transactions is needed beyond standard <b>CRUD</b> operations.`,
          code1: `// ---------------  ------------
          @Repository
public class UserDao {
    
    @Autowired
    private JdbcTemplate jdbcTemplate;

    public User getUserById(int id) {
        String sql = "SELECT * FROM users WHERE id=?";
        return jdbcTemplate.queryForObject(sql, new UserRowMapper(), id);
    }
}

//@Repository is used. This is important for \`exception translation\`
//----------------
@Repository
public class UserDAO {
    @PersistenceContext
    private EntityManager entityManager;

    public void save(User user) {
        entityManager.persist(user);
    }

    public User findById(Long id) {
        return entityManager.find(User.class, id);
    }
}

`
        }
      ]
    },
    {
      id: 1,
      title: "Lombok",
      note: [
        {
          text1: `Lombok is a Java library that helps you write less boilerplate code by automatically generating common code at compile time.
         
 <b>@Getter</b>
Definition:
Generates <b>getter methods</b> for all fields (or specific fields) of a class at compile time.
<i>Purpose</i>: Generates getter methods.
@Getter
public class CarDto {
    private String brand;
}
    ➡ Generates:
public String getBrand() { return brand; }

 <b>@Setter</b>
Definition:
Generates <b>setter methods</b> for all fields (or specific fields) of a class at compile time.
<i>Purpose</i>: Generates setter methods.
@Setter
public class CarDto {
    private String brand;
}
 ➡ Generates:   
public void setBrand(String brand) { this.brand = brand; }


 <b>@Data</b>
Definition:
A shortcut Lombok annotation that generates:
Getters
Setters
toString()
equals()
hashCode()
 @RequiredArgsConstructor
Used mainly for <b>DTOs.</b>
 @Data
public class CarDto {
    private String brand;
}


<b>@NoArgsConstructor</b>
Definition:
Generates a <b>no-argument constructor</b>, required by frameworks like <b>Spring, JPA, and Jackson.</b>
<i>Purpose</i>: Generates no-argument constructor.
@NoArgsConstructor
public class CarDto {}


 <b>@AllArgsConstructor</b>
Definition:
Generates a constructor that accepts <b>all class fields as parameters</b>.
<i>Purpose</i>: Generates constructor with all fields.
@AllArgsConstructor
public class CarDto {
    private String brand;
}


 <b>@Builder</b>
Definition:
Implements the <b>Builder design pattern</b>, allowing object creation using a readable, step-by-step approach.
<i>Purpose</i>: Builder pattern.
@Builder
public class CarDto {
    private String brand;
}
Usage:
CarDto car = CarDto.builder().brand("Tesla").build();


 <b>@SuperBuilder</b>
Definition:
An enhanced version of  <b>@Builder</b> that supports <b>inheritance</b>, enabling builders to work correctly with parent and child classes.

 <b>@Slf4j</b>
Definition:
Automatically creates an <b>SLF4J</b> logger instance named <b>log</b>, used for logging messages like <b>log.info()</b> and <b>log.error()</b>.


⚠️ <b>Important</b>: For <b>entities</b>, some people avoid @Data because equals() and hashCode() may break Hibernate proxy behavior in some cases.
Recommended for DTOs, but <b>@Getter + @Setter</b> is safest for JPA entities.
`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "Repository",
      note: [
        {
          text1: `In Spring Boot, a repository is a component that acts as an abstraction layer for data persistence and retrieval, primarily interacting with a database. It simplifies the process of performing common data operations, allowing developers to focus on business logic rather than low-level database interactions.

          <b>Repository</b>:
Repository is a modern abstraction, especially popularized by Spring Data JPA. It provides ready-to-use CRUD methods and often eliminates the need to write boilerplate code. You simply define an interface, and Spring automatically generates the implementation for you.
          
          Here are the key aspects of a repository in Spring Boot:
<b>Data Access Layer</b>: Repositories form the data access layer of an application, responsible for managing the storage, retrieval, update, and deletion of data (CRUD operations) for specific entities.
<b>Simplifying Database Interaction</b>: Spring Data JPA, a part of the Spring ecosystem, significantly simplifies database interaction by providing interfaces like CrudRepository and JpaRepository. By extending these interfaces, developers gain access to a wide range of pre-defined methods for common database operations without needing to write manual SQL queries.
<b>Abstraction over Database</b>: Repositories abstract away the underlying database technology. Whether using a relational database (like MySQL or PostgreSQL) with JPA, a NoSQL database (like MongoDB), or another data store, the repository interface remains largely consistent, promoting portability and maintainability.
<b>@Repository Annotation</b>: The @Repository annotation is a specialization of @Component used to mark a class as a repository. This annotation also enables Spring's exception translation mechanism, converting technology-specific data access exceptions into a consistent hierarchy of Spring's DataAccessException.
<b>Dependency Injection</b>: Repository instances are managed by the Spring container and can be easily injected into other components, such as service classes, using dependency injection.

In this example(Ex: 1), UserRepository extends JpaRepository, providing ready-to-use methods for User entities, such as save(), findById(), findAll(), and delete(). A custom method findByEmail() is also defined, which Spring Data JPA will automatically implement based on the method name.

<b>JpaRepository</b> is used in the Repository (DAO) layer of a Spring Boot application to perform database operations. It provides built-in CRUD, pagination, sorting, and query methods. The service layer depends on these repositories to access the database.
`,
          code1: `// ---------- Ex: 1 ----------
          import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository&lt;User, Long&gt;{
    // Custom query methods can be added here
    User findByEmail(String email);
}
    
// ------------- 
public interface UserRepository extends JpaRepository&lt;User, Long&gt;{
    Optional&lt;User&gt; findByEmail(String email);
}`
        }
      ]
    },
    {
      id: 1,
      title: "Meaning of CascadeType.ALL",
      note: [
        {
          text1: `CascadeType.ALL is a <b>JPA/Hibernate cascade option</b> that tells JPA to apply <b>all persistence operations</b> on a child entity whenever they are applied to the parent entity.
          
          Example Use Case
Parent: Order
Child: OrderItem
@Entity
public class Order {

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<OrderItem> items;
}

✔ If you save Order, all OrderItems will also be saved
orderRepository.save(order);

✔ If you delete Order, all OrderItems will also be deleted
orderRepository.delete(order);

<b>🚨 Important: CascadeType.ALL can be dangerous</b>
Because it includes REMOVE, it can delete child data unintentionally.
Example:
Deleting a customer may delete all orders → not always desired.

<b>What is CascadeType.ALL?</b>
<b>CascadeType.ALL</b> allows all entity operations (save, update, delete, etc.) performed on the parent to be automatically applied to the child. It includes PERSIST, MERGE, REMOVE, REFRESH, and DETACH.

<table border="1" cellspacing="0" cellpadding="8">
  <thead>
    <tr>
      <th>Cascade Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>PERSIST</b></td>
      <td>When parent is saved → child is saved</td>
    </tr>
    <tr>
      <td><b>MERGE</b></td>
      <td>When parent is updated → child is updated</td>
    </tr>
    <tr>
      <td><b>REMOVE</b></td>
      <td>When parent is deleted → child is deleted</td>
    </tr>
    <tr>
      <td><b>REFRESH</b></td>
      <td>When parent is refreshed → child is refreshed</td>
    </tr>
    <tr>
      <td><b>DETACH</b></td>
      <td>When parent is detached → child is detached</td>
    </tr>
  </tbody>
</table>
`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "MapStruct",
      note: [
        {
          text1: `<b>MapStruct</b> is a <b>code generator for Java</b> that automates the process of mapping one object to another — typically between:

DTOs (Data Transfer Objects)
Domain models / entity classes

Instead of writing lots of repetitive code to copy fields from one class to another, <b>MapStruct generates that code automatically at compile time</b> based on simple annotations and configuration.

MapStruct is a Java annotation-based code generator used to map one Java object to another automatically.

It is mainly used to convert:
Entity → DTO
DTO → Entity
Model → Response Object

MapStruct is a Java annotation-based code generator that automatically maps objects like Entity and DTO at compile time, producing fast and type-safe mapping code.

Mapper Annotations:
<b>@Mapper</b>	Marks interface as mapper
<b>@Mapping</b>	Maps different field names
<b>componentModel="spring"</b>	Enables Spring injection
<b>@Mappings</b>	Multiple mappings`,
          code1: `//Without MapStruct:
          userDto.setId(user.getId());
userDto.setName(user.getName());
userDto.setEmail(user.getEmail());

// With MapStruct:
UserDto dto = userMapper.toDto(user);

//------------- Ex : 1 --------------
// Entity(modal) Car.java
package com.srihas.demo.CarController;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "cars", schema = "public")
@Getter        // generates getters for all fields
@Setter        // generates setters for all fields
@NoArgsConstructor   // no-args constructor (required by JPA)
@AllArgsConstructor  // all-args constructor (optional)
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String model;
    private Double price;
}



// CarDto.java
package com.srihas.demo.CarController;

import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.*;
import lombok.experimental.SuperBuilder;
@Data
@Getter
@Setter
@SuperBuilder
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)  //When converting a Java object to JSON, do NOT include fields whose value is null.
public class CarDto {
    private Long id;

    private String brand;
    private String model;
    private Double price;
}



// CarController.java
package com.srihas.demo.CarController;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cars")
public class CarController {

    @Autowired
    private CarService carService;

    @GetMapping
    public List<CarDto> getCustomCars() {
        return carService.getCustomCars(); // returns only id + brand
    }

    @GetMapping("/allCars")
    public List<CarDto> getAllCars(){
        return carService.getAllCars();
    }

    @GetMapping("/{id}")
    public CarDto getCarById(@PathVariable Long id) {
        return carService.getCarById(id); 
    }

    // Create new car
    @PostMapping
    public CarDto createCar(@RequestBody CarDto carDto) {
        return carService.saveCar(carDto); // returns CarDto
    }

    // Update car
    @PutMapping("/{id}")
    public CarDto updateCar(@PathVariable Long id, @RequestBody CarDto carDto) {
        return carService.updateCar(id, carDto); // returns CarDto
    }

    // Delete
    @DeleteMapping("/{id}")
    public void deleteCar(@PathVariable Long id) {
        carService.deleteCar(id);
    }
}



// CarMapper.java
package com.srihas.demo.CarController;

import org.mapstruct.IterableMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CarMapper {
    @Named("full")
    CarDto toDto(Car car);           // full mapping
    Car toEntity(CarDto dto);        // full mapping

    @IterableMapping(qualifiedByName = "full")
    List<CarDto> toDtoList(List<Car> cars);

    @Named("summery")
    @Mapping(target = "id", source = "id")
    @Mapping(target = "brand", source = "brand")
    @Mapping(target = "model", ignore = true)
    @Mapping(target = "price", ignore = true)
    @IterableMapping(qualifiedByName = "summery")
    CarDto toDtoSummary(Car car);    // summary mapping (id + brand)
}




// CarService.java
package com.srihas.demo.CarController;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CarService {

    private final CarRepository carRepository;
    private final CarMapper carMapper;

    @Autowired
    public CarService(CarRepository carRepository, CarMapper carMapper) {
        this.carRepository = carRepository;
        this.carMapper = carMapper;
    }

    public List<CarDto> getCustomCars() {
        System.out.println(carRepository.findAll());
        return carRepository.findAll()
                .stream()
                .map(carMapper::toDtoSummary) // call only the summary method
                .collect(Collectors.toList());
    }

    public List<CarDto> getAllCars(){
        return carMapper.toDtoList(carRepository.findAll());
    }

    public CarDto getCarById(Long id) {
        return carRepository.findById(id)
                .map(carMapper::toDtoSummary)
                .orElse(null);
    }

    // Full DTO used for create/update
    public CarDto saveCar(CarDto dto) {
        Car car = carMapper.toEntity(dto);
        Car saved = carRepository.save(car);
        return carMapper.toDto(saved);
    }

    public CarDto updateCar(Long id, CarDto dto) {
        Car existing = carRepository.findById(id).orElse(null);
        if (existing == null)
            return null;

        existing.setBrand(dto.getBrand());
        existing.setModel(dto.getModel());
        existing.setPrice(dto.getPrice());

        return carMapper.toDto(carRepository.save(existing));
    }

    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }
}



// CarRepository.java
package com.srihas.demo.CarController;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
}

          `
        }
      ]
    },
    {
      id: 1,
      title: "getters & setters",
      note: [
        {
          text1: ``,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "@ keywords (annotations) in Spring Boot",
      note: [
        {
          text1: `<!DOCTYPE html>
<html>
<head>
    <title>Spring Boot Annotations</title>
    <style>
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        th, td {
            border: 1px solid #999;
            padding: 10px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
        h2 {
            margin-top: 40px;
        }
    </style>
</head>
<body>

<h1>Spring Boot @Annotations - Category Wise</h1>

<!-- 1. Application Level -->
<h2>1. Application Level</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@SpringBootApplication</td><td>Main entry point; Combines @Configuration, @EnableAutoConfiguration, @ComponentScan</td></tr>
    <tr><td>@EnableAutoConfiguration</td><td>Automatically configures beans based on dependencies</td></tr>
    <tr><td>@ComponentScan</td><td>Scans packages for components</td></tr>
    <tr><td>@Configuration</td><td>Marks a class as a configuration source</td></tr>
</table>

<!-- 2. Bean & Component Level -->
<h2>2. Bean & Component Annotations</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@Component</td><td>Generic Spring bean</td></tr>
    <tr><td>@Service</td><td>Business logic component</td></tr>
    <tr><td>@Repository</td><td>DAO layer component (exception translation)</td></tr>
    <tr><td>@Controller</td><td>MVC Controller</td></tr>
    <tr><td>@RestController</td><td>Returns JSON; @Controller + @ResponseBody</td></tr>
    <tr><td>@Bean</td><td>Manually defines a bean in configuration</td></tr>
</table>

<!-- 3. Dependency Injection -->
<h2>3. Dependency Injection</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@Autowired</td><td>Injects a bean automatically</td></tr>
    <tr><td>@Qualifier</td><td>Selects a specific bean when multiple exist</td></tr>
    <tr><td>@Value</td><td>Injects values from properties file</td></tr>
    <tr><td>@Lazy</td><td>Lazy initialization</td></tr>
    <tr><td>@Primary</td><td>Marks default bean when duplicates exist</td></tr>
</table>

<!-- 4. Spring Web / REST -->
<h2>4. Spring Web / REST API</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@GetMapping</td><td>Handles HTTP GET</td></tr>
    <tr><td>@PostMapping</td><td>Handles HTTP POST</td></tr>
    <tr><td>@PutMapping</td><td>Handles HTTP PUT</td></tr>
    <tr><td>@DeleteMapping</td><td>Handles HTTP DELETE</td></tr>
    <tr><td>@PatchMapping</td><td>Handles HTTP PATCH</td></tr>
    <tr><td>@RequestMapping</td><td>Maps any request type</td></tr>
    <tr><td>@PathVariable</td><td>Extracts value from URL</td></tr>
    <tr><td>@RequestParam</td><td>Extracts query parameter</td></tr>
    <tr><td>@RequestBody</td><td>Binds JSON body to object</td></tr>
    <tr><td>@ResponseBody</td><td>Returns JSON response</td></tr>
    <tr><td>@CrossOrigin</td><td>Enables CORS</td></tr>
</table>

<!-- 5. JPA / Hibernate -->
<h2>5. JPA / Hibernate</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@Entity</td><td>Marks a JPA entity</td></tr>
    <tr><td>@Table</td><td>Custom table mapping</td></tr>
    <tr><td>@Id</td><td>Primary key</td></tr>
    <tr><td>@GeneratedValue</td><td>Auto-generated primary key</td></tr>
    <tr><td>@Column</td><td>Column configuration</td></tr>
    <tr><td>@OneToOne</td><td>One-to-one relation</td></tr>
    <tr><td>@OneToMany</td><td>One-to-many relation</td></tr>
    <tr><td>@ManyToOne</td><td>Many-to-one relation</td></tr>
    <tr><td>@ManyToMany</td><td>Many-to-many relation</td></tr>
    <tr><td>@JoinColumn</td><td>Defines foreign key</td></tr>
    <tr><td>@Transactional</td><td>Transaction management</td></tr>
</table>

<!-- 6. Validation -->
<h2>6. Validation</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@Valid</td><td>Validates request body</td></tr>
    <tr><td>@NotNull</td><td>Value must not be null</td></tr>
    <tr><td>@NotBlank</td><td>String must not be blank</td></tr>
    <tr><td>@NotEmpty</td><td>Must not be empty</td></tr>
    <tr><td>@Size</td><td>Min/max size</td></tr>
    <tr><td>@Email</td><td>Valid email format</td></tr>
    <tr><td>@Min</td><td>Minimum numeric value</td></tr>
    <tr><td>@Max</td><td>Maximum numeric value</td></tr>
</table>

<!-- 7. Security -->
<h2>7. Security</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@EnableWebSecurity</td><td>Enables Spring Security</td></tr>
    <tr><td>@PreAuthorize</td><td>Method-level role check</td></tr>
    <tr><td>@Secured</td><td>Role-based access control</td></tr>
</table>

<!-- 8. Scheduling -->
<h2>8. Scheduling</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@EnableScheduling</td><td>Enables scheduled tasks</td></tr>
    <tr><td>@Scheduled</td><td>Run method on schedule</td></tr>
</table>

<!-- 9. Asynchronous -->
<h2>9. Asynchronous</h2>
<table>
    <tr><th>Annotation</th><th>Description</th></tr>
    <tr><td>@EnableAsync</td><td>Enables async execution</td></tr>
    <tr><td>@Async</td><td>Runs method in another thread</td></tr>
</table>

</body>
</html>
`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "pom.xml",
      note: [
        {
          text1: ``,
          code1: `&lt;dependencies&gt;
    &lt;!-- Spring Boot Starter Data JPA for JPA support --&gt;
    &lt;dependency&gt;
        &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
        &lt;artifactId&gt;spring-boot-starter-data-jpa&lt;/artifactId&gt;
    &lt;/dependency&gt;

    &lt;!-- H2 Database for in-memory testing (optional, replace with your choice of database) --&gt;
    &lt;dependency&gt;
        &lt;groupId&gt;com.h2database&lt;/groupId&gt;
        &lt;artifactId&gt;h2&lt;/artifactId&gt;
        &lt;scope&gt;runtime&lt;/scope&gt;
    &lt;/dependency&gt;

    &lt;!-- PostgreSQL Driver for PostgreSQL database connectivity (optional, replace with your database) --&gt;
    &lt;dependency&gt;
        &lt;groupId&gt;org.postgresql&lt;/groupId&gt;
        &lt;artifactId&gt;postgresql&lt;/artifactId&gt;
        &lt;scope&gt;runtime&lt;/scope&gt;
    &lt;/dependency&gt;

    &lt;!-- Spring Boot Starter Web for building REST APIs --&gt;
    &lt;dependency&gt;
        &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
        &lt;artifactId&gt;spring-boot-starter-web&lt;/artifactId&gt;
    &lt;/dependency&gt;

    &lt;!-- Spring Boot Starter Test for unit testing --&gt;
    &lt;dependency&gt;
        &lt;groupId&gt;org.springframework.boot&lt;/groupId&gt;
        &lt;artifactId&gt;spring-boot-starter-test&lt;/artifactId&gt;
        &lt;scope&gt;test&lt;/scope&gt;
    &lt;/dependency&gt;
&lt;/dependencies&gt;`
        }
      ]
    },
    {
      id: 1,
      title: "relationships",
      note: [
        {
          text1: `In modern enterprise applications, managing relationships between different entities in a database is fundamental to effective data modeling. Spring Data JPA, built on top of the Jakarta Persistence API (JPA), offers a powerful and intuitive framework for handling these relationships. With annotations like @OneToOne, @OneToMany, @ManyToOne, and @ManyToMany, developers can define and manage how entities in a database are related to one another. This article not only explores these relationship annotations but also provides a comprehensive guide on implementing them, including setting up your project dependencies, configuring Spring Data JPA, and following best practices to ensure your application’s data layer is robust and performant.
          
          Spring Boot, in conjunction with Spring Data JPA and Hibernate, facilitates the management of relationships between entities in a relational database. These relationships are defined using annotations within your entity classes. The primary types of relationships are
          
          <b>One-to-One (@OneToOne)</b>:
Each instance of one entity is associated with exactly one instance of another entity.
<b>Example</b>: A User entity might have a one-to-one relationship with a UserProfile entity, where each user has one profile and each profile belongs to one user.
<b>Annotations</b>: @OneToOne, @JoinColumn (to specify the foreign key column).

<b>One-to-Many (@OneToMany) and Many-to-One (@ManyToOne)</b>:
<b>One-to-Many</b>: One instance of an entity can be associated with multiple instances of another entity.
<b>Many-to-One</b>: Multiple instances of an entity can be associated with a single instance of another entity. These are typically the inverse side of a one-to-many relationship.
<b>Example</b>: A Department entity can have a one-to-many relationship with Employee entities (one department has many employees), and an Employee entity has a many-to-one relationship with a Department entity (many employees belong to one department).
<b>Annotations</b>: @OneToMany, @ManyToOne, @JoinColumn (on the many-to-one side).

<b>Many-to-Many (@ManyToMany)</b>:
Each instance of one entity can be associated with multiple instances of another entity, and vice-versa.
This typically requires an intermediate "join table" in the database to manage the associations.
<b>Example</b>: A Student entity can enroll in multiple Course entities, and a Course entity can have multiple Student entities enrolled.
<b>Annotations</b>: @ManyToMany, @JoinTable (to configure the join table).`,
          code1: ``
        },
        {
          text1: `<b>Implementing Entity Relationships</b>
Entity relationships are a cornerstone of relational database design. Understanding and implementing these relationships correctly is crucial for ensuring data integrity and efficient data access. Below, we’ll explore each type of relationship in detail, with examples of how to implement them using Spring Data JPA.

@Entity is a JPA annotation used in Spring Boot to mark a class as a <b>database entity (table).</b>
When you put <b>@Entity</b> on a class, Spring + Hibernate treats that class as a <b>table in the database</b>, and each object becomes a <b>row</b>.

<b>One-to-One Relationship</b>
A one-to-one relationship is used when one entity is linked to exactly one other entity. This relationship is often seen in scenarios where an entity has a tightly coupled but separate set of data, which you want to store in a different table.

<b>@GeneratedValue</b> is a JPA annotation used along with <b>@Id</b> to tell the database how to auto-generate primary key values for an entity.
In simple words:
@GeneratedValue automatically generates the ID value when saving a new record.
Without @GeneratedValue, you must manually assign ID values for every new record, which increases the risk of duplicate IDs and potential conflicts in the database. With @GeneratedValue, the ID values are automatically created by the system, ensuring safe, unique, and consistent primary key generation without manual intervention.
`,
          code1: `//Entities: User & Profile (One-to-One)
          //User Entity
          import jakarta.persistence.*;

@Entity
@Table(name = "users") 
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) //This means when inserting a new row, the DB will automatically assign the id.
    private Long id;

    private String username;
    private String email;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "profile_id", referencedColumnName = "id")
    private Profile profile;

    // getters & setters
}


//Profile Entity
import jakarta.persistence.*;

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String phone;

    @OneToOne(mappedBy = "profile")
    private User user;

    // getters & setters
}

`
        }
      ]
    },

    {
      id: 1,
      title: "Spring Boot Caching",
      note: [
        {
          interview: `<b>Interview: How do you add application caching to a Spring Boot service?</b>
Spring's cache abstraction separates cache policy from the provider. With <code>@EnableCaching</code>, <code>@Cacheable</code> checks a named cache before running a method: a hit returns the cached value; a miss runs the method and stores its result. <code>@CachePut</code> always runs the method and then updates the cache, while <code>@CacheEvict</code> removes stale entries. A provider such as Caffeine offers an in-process cache; Redis can share entries across application instances.

The hard parts are key design and invalidation. Keys must include every input that changes the result, including tenant or authorization scope where applicable. Update or evict after a successful database write, coordinate with transaction commit when consistency requires it, and cover every write path. Bound cache size and lifetime, measure hit/miss rates, and plan for cache outages and stampedes. Cache-aside improves repeated reads; it does not make the cache the source of truth.`,
          definition: `<b>Spring Boot caching</b> uses Spring's cache abstraction and a cache provider to store method results under keys, allowing repeated calls to avoid recomputing or re-reading unchanged data until it is updated, evicted, or expires.`,
          text1: `<b>Cache annotations</b>
<code>@Cacheable</code> checks the cache before invoking a method; on a miss, the result is stored.
<code>@CachePut</code> always invokes the method and stores its returned value.
<code>@CacheEvict</code> removes one entry or, with <code>allEntries = true</code>, clears a cache.
<code>@Caching</code> groups multiple cache operations on a method.

<b>Provider and policy</b>
Add Spring's cache starter and one provider. Caffeine is a fast local cache, but each application instance has independent entries. Redis is shared across instances but adds network, serialization, availability, and operational concerns. Configure explicit cache names, maximum size, and expiration. TTL limits stale-entry age but does not replace correct invalidation.

<b>Production correctness</b>
Use stable keys containing every result-affecting input; prevent data from crossing tenant or user boundaries. Invalidate or update entries after successful writes and account for all paths that can modify the underlying data. For strict consistency, coordinate cache changes with transaction commit. Beware Spring proxy behavior: self-invocation within the same bean may bypass cache advice. Monitor hits, misses, evictions, latency, errors, and memory, and handle cache outages deliberately.`,
          code1: `// Imports and Product/Repository types are omitted.
@Configuration
@EnableCaching
class CacheConfiguration {
    @Bean
    CacheManager cacheManager() {
        CaffeineCacheManager manager =
                new CaffeineCacheManager("products");
        manager.setCaffeine(Caffeine.newBuilder()
                .maximumSize(10_000)
                .expireAfterWrite(Duration.ofMinutes(5)));
        return manager;
    }
}

@Service
class ProductService {
    private final ProductRepository repository;

    ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    @Cacheable(cacheNames = "products", key = "#p0")
    public Product findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException("Product not found: " + id));
    }

    @CachePut(cacheNames = "products", key = "#p0")
    public Product update(Long id, UpdateProduct request) {
        Product product = repository.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException("Product not found: " + id));
        product.update(request);
        return repository.save(product);
    }

    @CacheEvict(cacheNames = "products", key = "#p0")
    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "Asynchronous Processing with @Async",
      note: [
        {
          interview: `<b>Interview: What does <code>@Async</code> do, and how do you use it safely?</b>
<code>@Async</code> asks Spring to invoke a method through an asynchronous interceptor and a configured task executor. The caller does not wait for the method's work to finish when the method is invoked through the Spring proxy. Return <code>CompletableFuture</code> when the caller needs completion or failure, or use <code>void</code> only when the outcome is handled through a configured uncaught-exception handler or another reliable mechanism.

Use a bounded executor with an intentional thread count, queue capacity, thread naming, and rejection policy. Unbounded queues or uncontrolled thread creation can turn overload into memory exhaustion. Do not assume request transactions, security context, MDC, or ThreadLocal state automatically propagates to a worker thread. Self-invocation and non-proxied calls do not trigger <code>@Async</code>; long-running or durable work may be better placed on a message queue.`,
          definition: `<b>Spring asynchronous processing</b> runs eligible method calls on a configured task executor rather than on the caller's thread. In Spring Boot, <code>@EnableAsync</code> enables this behavior and <code>@Async</code> marks methods to dispatch asynchronously through Spring's proxy mechanism.`,
          text1: `<b>When to use it</b>
Use asynchronous execution for independent, non-blocking work that should not hold the request thread, such as sending a notification after a response or coordinating independent operations. It does not make CPU-bound work faster by itself. For durable jobs, retry guarantees, or work that must survive process restarts, use a message broker or job system rather than an in-memory executor.

<b>Executor configuration</b>
Configure a named <code>ThreadPoolTaskExecutor</code> with bounded core/max threads and queue capacity. Choose a rejection policy and shutdown behavior intentionally. Monitor active threads, queue depth, task duration, failures, and rejected submissions. Avoid blocking waits on work submitted to the same saturated executor.

<b>Return values and context</b>
Use <code>CompletableFuture&lt;T&gt;</code> to compose results and propagate exceptions to callers. Exceptions from <code>void</code> async methods need an <code>AsyncUncaughtExceptionHandler</code>. Transactions are thread-bound and do not automatically move to the worker thread; start a transaction within the asynchronous method if needed. Explicitly propagate trace/security context only with appropriate, supported mechanisms.

<code>@Async</code> is proxy-based: the call must enter through a Spring-managed bean proxy. A method calling another <code>@Async</code> method on <code>this</code> normally executes synchronously.`,
          code1: `// Imports are omitted. Use a bounded executor for back-pressure.
@Configuration
@EnableAsync
class AsyncConfiguration {
    @Bean("notificationExecutor")
    Executor notificationExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(4);
        executor.setMaxPoolSize(8);
        executor.setQueueCapacity(200);
        executor.setThreadNamePrefix("notification-");
        executor.initialize();
        return executor;
    }
}

@Service
class NotificationService {
    @Async("notificationExecutor")
    public CompletableFuture&lt;SendResult&gt; sendAsync(Notification notification) {
        SendResult result = sendToProvider(notification);
        return CompletableFuture.completedFuture(result);
    }

    private SendResult sendToProvider(Notification notification) {
        // Call the provider and map its response here.
        return SendResult.accepted();
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "Scheduling Tasks with @Scheduled",
      note: [
        {
          interview: `<b>Interview: How does Spring scheduling work in a multi-instance deployment?</b>
<code>@EnableScheduling</code> enables discovery of <code>@Scheduled</code> methods in Spring-managed beans. A fixed delay is measured from the completion of one invocation to the next start; a fixed rate is measured between scheduled start times; cron expresses calendar-based schedules and should specify a time zone when business time matters.

The scheduler is local to each application process. If three replicas run the same scheduled bean, each replica normally runs the job. For a job that must run once across a cluster, use a distributed lock, a dedicated scheduler, or a job platform such as Quartz with a shared store. Make jobs idempotent, handle failures, and monitor missed or overlong executions. Do not put long blocking work on a small scheduler thread pool.`,
          definition: `<b>Spring task scheduling</b> runs methods on a configured scheduler according to fixed-delay, fixed-rate, or cron rules. It is process-local by default; cluster-wide single execution requires coordination beyond <code>@Scheduled</code>.`,
          text1: `<b>Enable and configure scheduling</b>
Use <code>@EnableScheduling</code> on a configuration class and place <code>@Scheduled</code> on a method of a Spring-managed bean. Scheduling parameters can be externalized in application configuration. Specify a zone for cron schedules when the business calendar is not UTC. Use a dedicated scheduler pool when jobs can block or run concurrently.

<b>Timing semantics</b>
<code>fixedDelay</code> waits the configured interval after an invocation finishes. <code>fixedRate</code> targets a cadence between start times; if work runs longer than the interval, actual execution depends on the scheduler pool and configuration. <code>cron</code> runs according to a calendar expression and zone.

<b>Reliability and scaling</b>
Scheduled tasks run independently in each application instance. Use a distributed lock or centralized job scheduler when only one cluster instance should execute a task. Make jobs idempotent, persist progress for long-running work, define retry and failure reporting, and guard against overlapping executions where appropriate. Ensure shutdown and deployment behavior does not silently lose important work.`,
          code1: `// Imports are omitted.
@Configuration
@EnableScheduling
class SchedulingConfiguration {
}

@Component
class ExpiredSessionCleanup {
    @Scheduled(
        cron = "\${jobs.session-cleanup.cron:0 0 * * * *}",
        zone = "UTC"
    )
    public void removeExpiredSessions() {
        // Delete expired sessions in bounded batches.
        // This method runs on every application replica unless coordinated.
    }
}

// application.yml
jobs:
  session-cleanup:
    cron: "0 0 * * * *"`
        }
      ]
    },
    {
      id: 1,
      title: "WebSockets with Spring Boot",
      note: [
        {
          interview: `<b>Interview: When would you use WebSockets, and what is required for production?</b>
WebSockets establish a long-lived, bidirectional connection after an HTTP handshake. They suit interactive features such as collaborative updates, live dashboards, or chat where both client and server need to exchange messages. For one-way server-to-client updates, Server-Sent Events may be simpler; ordinary request/response workflows should generally remain REST.

Spring supports raw WebSocket handlers and STOMP messaging. STOMP adds destinations, subscriptions, and message routing; Spring's simple broker is suitable for development or a single-instance deployment, while multi-instance production often needs a broker relay or another shared pub/sub design. Secure the handshake, validate origin policy, authenticate connections, authorize destinations and messages, and limit message size and connection counts. Plan heartbeats, reconnect behavior, delivery semantics, backpressure, and observability. A WebSocket connection is not automatically authorized merely because its HTTP handshake succeeded.`,
          definition: `<b>WebSocket</b> is a protocol providing a persistent, bidirectional communication channel between a client and server. Spring Boot can configure WebSocket endpoints and optionally STOMP messaging for destination-based routing and subscriptions.`,
          text1: `<b>Choose the communication model</b>
Use REST for request/response operations, WebSockets for bidirectional real-time interaction, and Server-Sent Events for simpler one-way server-to-client streams. STOMP over WebSocket provides destinations and subscriptions; raw WebSocket handlers offer lower-level message control.

<b>Spring STOMP components</b>
<code>@EnableWebSocketMessageBroker</code> enables broker-backed messaging configuration. Configure an endpoint for the handshake, an application destination prefix for messages handled by application code, and broker destinations for subscriptions. <code>@MessageMapping</code> handles client messages; <code>SimpMessagingTemplate</code> can publish server-originated messages.

<b>Production requirements</b>
Restrict allowed origins; authenticate the handshake and authorize each destination/message. Do not use wildcard origins with credentialed sessions. Set message-size and connection limits, heartbeat and timeout policy, and client reconnect/backoff behavior. Handle disconnect cleanup and duplicate messages. The simple in-memory broker is not shared across replicas; use a broker relay or another shared messaging layer for clustered delivery. For high fan-out or durable delivery, evaluate a dedicated message broker rather than assuming WebSocket itself provides persistence or exactly-once delivery.`,
          code1: `// Imports are omitted. Configure exact trusted browser origins.
@Configuration
@EnableWebSocketMessageBroker
class WebSocketConfiguration implements WebSocketMessageBrokerConfigurer {
    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        registry.enableSimpleBroker("/topic", "/queue");
        registry.setApplicationDestinationPrefixes("/app");
        registry.setUserDestinationPrefix("/user");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws")
                .setAllowedOrigins("https://app.example.com");
    }
}

@Controller
class OrderUpdates {
    private final SimpMessagingTemplate messaging;

    OrderUpdates(SimpMessagingTemplate messaging) {
        this.messaging = messaging;
    }

    void publish(OrderUpdate update) {
        messaging.convertAndSend(
                "/topic/orders/" + update.orderId(),
                update
        );
    }
}

// The simple broker is in-memory; use a shared broker for clustered delivery.`
        }
      ]
    },
    {
      id: 1,
      title: "application.properties",
      note: [
        {
          text1: `<b>application.properties</b> is a key configuration file in Spring Boot applications. It is typically located in the <b>src/main/resources</b> directory of a Spring Boot project. This file allows for externalized configuration, meaning that various settings and properties of the application can be defined outside of the main Java code. 

          application.properties is a <b>configuration file</b> used in <b>Spring Boot</b> projects. It contains key-value pairs that define settings for your application, like database connections, server ports, logging, and other framework-specific properties.
          <b>Purpose</b>
Centralized configuration for Spring Boot applications.
Allows you to externalize settings so you can change them without modifying code.
Can be overridden by environment-specific files like application-dev.properties.

<b>Key Points</b>
File location: <b>src/main/resources/application.properties.</b>
<b>Spring Boot automatically loads it</b> when your app starts.
Can also be written as <b>application.yml</b> using YAML format.
Supports profiles: <b>application-dev.properties, application-prod.properties.</b>

<b>Environment-specific profiles</b>: Create separate properties files, such as <b>application-dev.properties</b> or <b>application-prod.properties</b>, to manage settings for different environments.
          `,
          code1: `// ------- Database configuration ------------ 
          spring.datasource.url=jdbc:postgresql://localhost:5432/testdb
spring.datasource.username=postgres
spring.datasource.password=123
spring.datasource.driver-class-name=org.postgresql.Driver

// ------------ JPA / Hibernate settings -------------
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

// ------------- Server settings -----------
server.port=8080

// ------------Logging -------------
logging.level.org.springframework=INFO
logging.level.com.srihas.demo=DEBUG


// ------------- Liquibase settings ------------
spring.liquibase.change-log=classpath:db/changelog/db.changelog-master.xml


          `
        }
      ]
    },

    {
      id: 1,
      title: "REST API Validation",
      note: [
        {
          interview: `<b>Interview: Where should request validation happen in a Spring REST API?</b>
Validate external input at the API boundary with Jakarta Bean Validation and a request DTO. Use constraints such as <code>@NotBlank</code>, <code>@Email</code>, <code>@Positive</code>, and <code>@Size</code>, and trigger them with <code>@Valid</code>. Use <code>@Validated</code> for method-level validation where appropriate. Return a clear client error for invalid input, but do not expose stack traces or internal details.

Boundary validation does not replace domain invariants. Rules that must hold regardless of how a use case is invoked belong in the domain/service layer as well. Validate cross-field and state-dependent rules explicitly, and test both the API response and that invalid input never reaches persistence.`,
          definition: `<b>Request validation</b> checks client-supplied values against declared constraints before a controller passes them into application logic. Spring Boot integrates Jakarta Bean Validation with Spring MVC through <code>@Valid</code> and validation annotations on DTOs.`,
          text1: `<b>Validation flow</b>
Define constraints on request DTO fields or record components, then annotate a request body parameter with <code>@Valid</code>. Invalid body constraints normally raise <code>MethodArgumentNotValidException</code>. For constrained query/path parameters, use method validation with <code>@Validated</code>; handle the resulting constraint violations consistently.

Return a stable 400 response with safe field-level messages. Do not bind request JSON directly to persistence entities: DTOs limit writable fields and reduce over-posting risk. Treat client validation as usability support only; the server must enforce all security and business rules. Validate file size/content and authorization independently.`,
          code1: `// Imports and service types are omitted.
public record CreateProductRequest(
        @NotBlank @Size(max = 120) String name,
        @NotNull @Positive BigDecimal price) {
}

@RestController
@RequestMapping("/api/products")
class ProductController {
    private final ProductService service;

    ProductController(ProductService service) {
        this.service = service;
    }

    @PostMapping
    ResponseEntity&lt;ProductResponse&gt; create(
            @Valid @RequestBody CreateProductRequest request,
            UriComponentsBuilder uriBuilder) {
        ProductResponse created = service.create(request);
        URI location = uriBuilder.path("/api/products/{id}")
                .buildAndExpand(created.id())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "REST API Exception Responses",
      note: [
        {
          interview: `<b>Interview: How do you handle REST errors consistently in Spring Boot?</b>
Use centralized <code>@RestControllerAdvice</code> to translate known application exceptions into stable HTTP status codes and a consistent response shape. In Spring Framework 6, <code>ProblemDetail</code> supports the standard problem-details format. Map expected failures such as not found, invalid input, and conflicts deliberately; allow unexpected failures to produce a generic 500 response while logging diagnostic details with a correlation/trace ID.

Do not return stack traces, SQL messages, secrets, or internal exception text to clients. Keep error contracts versioned and test both status and response body. Handle validation failures separately so clients can identify invalid fields without exposing sensitive data.`,
          definition: `<b>REST exception handling</b> maps application and validation failures to deliberate HTTP status codes and stable, safe response bodies. Spring's <code>@RestControllerAdvice</code> centralizes this mapping across controllers.`,
          text1: `<b>Recommended mapping</b>
Invalid request syntax or validation failure → 400 Bad Request.
Unauthenticated request → 401 Unauthorized; authenticated but forbidden → 403 Forbidden.
Missing resource → 404 Not Found.
State or version conflict → 409 Conflict.
Unexpected server failure → 500 Internal Server Error with no implementation details exposed.

Use domain-specific exceptions or an explicit error mapping rather than mapping every exception to 400. Include a safe title/detail, status, and optional field-error list. Log unexpected failures server-side with a trace identifier; avoid logging credentials or full sensitive request bodies.`,
          code1: `// Spring Framework 6+; imports and exception types are omitted.
@RestControllerAdvice
class ApiExceptionHandler {
    @ExceptionHandler(ProductNotFoundException.class)
    ProblemDetail handleNotFound(ProductNotFoundException exception) {
        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.NOT_FOUND);
        problem.setTitle("Product not found");
        problem.setDetail("No product exists for the requested identifier.");
        return problem;
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    ResponseEntity&lt;ProblemDetail&gt; handleValidation(
            MethodArgumentNotValidException exception) {
        List&lt;String&gt; errors = exception.getBindingResult()
                .getFieldErrors()
                .stream()
                .map(error -> error.getField() + ": "
                        + error.getDefaultMessage())
                .toList();

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        problem.setTitle("Request validation failed");
        problem.setProperty("errors", errors);
        return ResponseEntity.badRequest().body(problem);
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "REST HTTP Semantics",
      note: [
        {
          interview: `<b>Interview: How do HTTP semantics guide a Spring REST API?</b>
Use methods according to their defined intent: GET retrieves a representation and is safe; PUT replaces a resource representation and is idempotent; PATCH applies a partial change and is not inherently idempotent; POST creates a subordinate resource or performs an operation and is not inherently idempotent; DELETE requests removal and is idempotent in intended effect. Idempotency matters for clients and intermediaries that retry requests.

Return meaningful status codes and headers: 200 for a successful representation, 201 with a <code>Location</code> header for creation, 202 when work is accepted but not completed, and 204 for success with no response body. Distinguish 401 from 403 and represent conflicts with 409. Use ETags/conditional requests or an explicit version field to prevent lost updates when concurrent writes matter.`,
          definition: `<b>HTTP semantics</b> define the intended behavior of request methods, status codes, and headers. A well-designed Spring REST API preserves those semantics so clients can reason correctly about safety, retries, caching, and resource state.`,
          text1: `<b>Method behavior</b>
<b>GET:</b> safe retrieval; do not make it mutate server state.
<b>POST:</b> create a resource or submit an operation; repeated requests may create duplicates unless the API uses an idempotency key.
<b>PUT:</b> replace the target representation; repeated equivalent requests should have the same intended effect.
<b>PATCH:</b> apply a partial update; define the patch format and concurrency behavior.
<b>DELETE:</b> request removal; repeating the request should not recreate or further mutate the resource.

<b>Response codes and headers</b>
Use 200 with a representation, 201 plus <code>Location</code> for resource creation, 202 for accepted asynchronous work, and 204 when there is no response body. Use 400 for malformed/invalid requests, 401 for missing/invalid authentication, 403 for insufficient permission, 404 for absent resources, and 409 for conflicting state. Set accurate <code>Content-Type</code> and respect <code>Accept</code>. Use ETags or resource versions for conditional updates where lost writes are a risk.

Keep resource paths noun-oriented, use DTOs, define request/response contracts, and avoid returning persistence entities directly. Pagination and sorting should be bounded and deterministic.`,
          code1: `// Imports and service types are omitted.
@RestController
@RequestMapping("/api/products")
class ProductHttpController {
    private final ProductService service;

    ProductHttpController(ProductService service) {
        this.service = service;
    }

    @GetMapping("/{id}")
    ResponseEntity&lt;ProductResponse&gt; get(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @PostMapping
    ResponseEntity&lt;ProductResponse&gt; create(
            @Valid @RequestBody CreateProductRequest request,
            UriComponentsBuilder uriBuilder) {
        ProductResponse created = service.create(request);
        URI location = uriBuilder.path("/api/products/{id}")
                .buildAndExpand(created.id())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @DeleteMapping("/{id}")
    ResponseEntity&lt;Void&gt; delete(@PathVariable Long id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "Spring Transactions",
      note: [
        {
          interview: `<b>Interview: Where should a Spring transaction begin, and what are common pitfalls?</b>
Place a transaction around a service-level use case that must commit or roll back as one unit. Spring's <code>@Transactional</code> is usually proxy-based, so calls must enter through the managed proxy; self-invocation can bypass it. By default, unchecked exceptions and errors trigger rollback, while checked exceptions do not unless configured with <code>rollbackFor</code>.

Keep transactions short and avoid holding database locks while making slow network calls. Understand propagation and isolation rather than changing them by habit. A <code>readOnly</code> transaction is generally a hint/optimization, not a universal enforcement mechanism. Database commit and application-cache or message publication need coordinated ordering; use after-commit hooks or an outbox when reliable cross-system consistency is required.`,
          definition: `<b>Spring transaction management</b> coordinates a database unit of work through a transaction manager. <code>@Transactional</code> establishes transaction boundaries and applies configured propagation, isolation, timeout, read-only, and rollback rules.`,
          text1: `<b>Transaction boundaries</b>
Place transactions at service/use-case boundaries so related repository operations commit or roll back together. The default propagation is <code>REQUIRED</code>: join an existing transaction or create one. Choose isolation, timeout, and propagation based on data correctness and database behavior, not as generic performance switches.

<b>Rollback behavior</b>
By default, Spring rolls back for unchecked exceptions and <code>Error</code>; checked exceptions do not cause rollback unless configured. Catching and swallowing an exception inside a transactional method can prevent the interceptor from observing a failure. Mark read-only queries with <code>readOnly = true</code> when appropriate, but do not treat it as a security or write-protection boundary.

<b>Proxy and resource pitfalls</b>
Proxy-based transactions may not apply to self-invocation or unmanaged objects. Do not keep a transaction open across slow external HTTP calls. Locks and connections are held for the transaction duration. For work that updates a database and publishes an event, use an after-commit strategy or transactional outbox to avoid a committed row with a lost event.`,
          code1: `// Imports and domain/repository types are omitted.
@Service
class OrderService {
    private final OrderRepository orders;
    private final InventoryRepository inventory;

    OrderService(
            OrderRepository orders,
            InventoryRepository inventory) {
        this.orders = orders;
        this.inventory = inventory;
    }

    @Transactional
    public Order placeOrder(CreateOrder request) {
        inventory.reserve(request.items());
        return orders.save(Order.from(request));
    }

    @Transactional(readOnly = true)
    public Order findOrder(Long id) {
        return orders.findById(id)
                .orElseThrow(() ->
                        new NoSuchElementException("Order not found: " + id));
    }
}`
        }
      ]
    },
    {
      id: 1,
      title: "JPA Query Performance and N+1",
      note: [
        {
          interview: `<b>Interview: What is the N+1 query problem, and how do you address it safely?</b>
N+1 occurs when one query loads N parent rows and lazy access to a related entity triggers one additional query per parent. It can turn a seemingly small repository call into hundreds of round trips. Detect it with SQL/ORM metrics and integration tests; do not assume lazy or eager loading is always optimal.

Choose a fetch plan for the use case: DTO projections for read APIs, entity graphs for selected associations, or carefully scoped joins. Avoid globally marking relationships eager. Collection fetch joins combined with pagination can duplicate rows or force in-memory pagination; use a projection, batch fetching, or a two-query strategy instead. Inspect generated SQL and query plans, and verify indexes against real predicates and ordering.`,
          definition: `<b>N+1 query problem</b> is an ORM performance issue where loading a collection of parent entities is followed by one extra database query per parent to retrieve related data. It is addressed by selecting a fit-for-purpose fetch plan and verifying the generated SQL.`,
          text1: `<b>Identify the query pattern</b>
Count SQL statements and measure database time for representative requests. N+1 often comes from iterating over a lazy relationship in a serializer, mapper, or service. Changing every relationship to eager loading is not a fix: it can over-fetch data and create large joins.

<b>Choose a fetch strategy</b>
Use DTO projections when an endpoint needs only a subset of columns. Use <code>@EntityGraph</code> or a targeted join for associations required by a particular use case. Batch fetching can reduce round trips for groups of lazy relationships. For paginated data, avoid collection fetch joins that produce duplicate parent rows or force in-memory pagination; fetch page IDs/data first and load collections in a bounded follow-up query if necessary.

<b>Index and measure</b>
Index columns used in selective filters, joins, and stable ordering, based on the database's query plan. Avoid returning entities directly from API controllers because serialization can trigger lazy loads. Use query-count assertions or integration tests with the production database engine for important read paths.`,
          code1: `// Imports and entity definitions are omitted.
public interface ProductRepository extends JpaRepository&lt;Product, Long&gt; {
    // Load the to-one category needed by this listing in the same fetch plan.
    @EntityGraph(attributePaths = "category")
    Page&lt;Product&gt; findByActiveTrue(Pageable pageable);

    // A DTO projection avoids loading full entities for a read-only API.
    @Query("select new com.example.api.ProductSummary(product.id, "
            + "product.name, category.name) "
            + "from Product product join product.category category "
            + "where product.active = true")
    Page&lt;ProductSummary&gt; findActiveSummaries(Pageable pageable);
}

public record ProductSummary(Long id, String name, String categoryName) {
}

// Inspect generated SQL and query plans; do not apply collection fetch joins
// to paginated queries without verifying the provider's behavior.`
        }
      ]
    },
    {
      id: 1,
      title: "Database Locking and Concurrency",
      note: [
        {
          interview: `<b>Interview: When do you use optimistic versus pessimistic locking in JPA?</b>
Optimistic locking uses a version column to detect that another transaction changed the row since it was read. It works well when conflicts are uncommon and avoids holding a database lock during user think time. A conflict raises an optimistic-lock exception; the application must report or retry the operation only when repeating the business action is safe.

Pessimistic locking acquires a database lock while a transaction operates on a row. It can be appropriate for short, highly contested updates such as reserving a scarce inventory item, but reduces concurrency and can cause waits or deadlocks. Keep the transaction short, lock rows in a consistent order, set timeouts, and handle lock failures explicitly. Neither strategy replaces database constraints for invariants such as uniqueness.`,
          definition: `<b>Database locking</b> coordinates concurrent transactions that read and modify shared data. JPA supports optimistic version checks and pessimistic database locks; choose based on conflict frequency, transaction duration, and correctness requirements.`,
          text1: `<b>Optimistic locking</b>
Annotate a version field with <code>@Version</code>. On update, the persistence provider includes the version in the update condition and increments it. If another transaction has already changed the row, the update affects no matching version and an optimistic-lock exception is raised. Present the conflict or retry from a fresh read only when the operation is safe to repeat.

<b>Pessimistic locking</b>
Use a JPA lock mode such as <code>PESSIMISTIC_WRITE</code> for a short transaction that must serialize access to a row. Locks are held by the database until commit/rollback and can block other work; configure lock timeouts and design for deadlocks. Acquire multiple locks in a consistent order.

Use database uniqueness/check constraints for invariants that must hold under all concurrency paths. Do not hold locks while calling remote services or waiting on user input.`,
          code1: `// Optimistic locking field on an entity:
@Entity
class InventoryItem {
    @Id
    private Long id;

    @Version
    private long version;

    private int availableQuantity;
}

// Pessimistic lock for a short reservation transaction:
public interface InventoryRepository
        extends JpaRepository&lt;InventoryItem, Long&gt; {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select item from InventoryItem item where item.id = :id")
    Optional&lt;InventoryItem&gt; findByIdForUpdate(@Param("id") Long id);
}

// Call findByIdForUpdate and update the quantity inside @Transactional.
// Translate optimistic/lock conflicts into a deliberate API response.`
        }
      ]
    },
    {
      id: 1,
      title: "Database Connection Pooling",
      note: [
        {
          interview: `<b>Interview: Why does a Spring Boot application use a connection pool, and how do you size it?</b>
Opening a database connection is expensive. A pool keeps a bounded number of reusable connections so application threads can borrow and return them. Spring Boot commonly auto-configures HikariCP when it is on the classpath. Pool sizing must account for database connection limits and every application replica; a large pool can overload the database rather than improve throughput.

Size from measured concurrency, query duration, database capacity, and workload, then load-test. Monitor active, idle, pending, timeout, and leak metrics. Use acquisition timeouts and ensure connections are returned by closing JDBC resources or using Spring-managed transactions. Do not keep a connection while performing remote calls or long CPU work. Pool settings are not a substitute for fixing slow queries or excessive transaction duration.`,
          definition: `<b>Database connection pool</b> is a bounded manager of reusable database connections. Spring Boot typically configures HikariCP automatically when JDBC/JPA and the Hikari dependency are present, allowing application code to borrow and return connections efficiently.`,
          text1: `<b>Why a pool is needed</b>
Creating a physical database connection involves network, authentication, and server resources. A pool reuses connections and limits concurrent database sessions. Spring transactions and repositories obtain connections from the configured <code>DataSource</code>; application code should not create a new physical connection for every query.

<b>Configuration and sizing</b>
HikariCP is Spring Boot's common default when available. Configure maximum pool size, minimum idle, connection acquisition timeout, and maximum lifetime based on workload and database/provider limits. The total possible connections are approximately pool maximum multiplied by the number of application replicas, plus other clients. Reserve capacity for migrations, administration, and other services.

<b>Operations</b>
Monitor active/idle connections, pending borrowers, acquisition timeouts, connection usage duration, and leak warnings. Close manually acquired JDBC resources with try-with-resources. Keep transactions short, avoid holding a connection across network calls, and tune only after examining query latency and database capacity.`,
          code1: `# application.yml example; tune from measurements and DB limits.
spring:
  datasource:
    url: \${DB_URL}
    username: \${DB_USERNAME}
    password: \${DB_PASSWORD}
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      connection-timeout: 30000
      max-lifetime: 1800000

# Sum pool limits across all replicas before raising maximum-pool-size.
# Supply credentials through a secret manager, not committed files.`
        }
      ]
    },
    {
      id: 1,
      section: "Liquibase",
      title: "Liquibase",
      note: [
        {
          text1: `Liquibase is a database-independent, open-source tool for managing database schema changes. It tracks, versions, and deploys changes to your database in a controlled and organized way, allowing development teams to manage database schema evolution alongside application code. 
          
          <b>Changelog</b>: A file (typically in XML, YAML, JSON, or formatted SQL) that records all database changes. The changelog files are stored in version control, just like source code, providing a history of all modifications.
<b>Changeset</b>: A single, unique, and atomic database change within a changelog. Examples of changesets include creating a table, adding a column, or inserting data. Each changeset is identified by an author and an ID.
<b>DatabaseChangeLog table</b>: Liquibase maintains a DATABASECHANGELOG table in your database to track which changesets have already been executed. This prevents the same changeset from being run multiple times.
<b>DatabaseChangeLogLock table</b>: A lock table (DATABASECHANGELOGLOCK) is used to ensure that only one instance of Liquibase can update the database at a time, preventing conflicts.

<b>What is Liquibase?</b>
Liquibase is an open-source database migration tool that provides organizations with an effortless way to track, version, and deploy database schema changes.

Liquibase uses commands and Change Types (changes to database schemas) that allow you to specify what you need Liquibase to do and how you want it to be done.

Liquibase uses changelogs and tracking tables to determine what is deployed to the database after the commands have been run.

<b>Features of Liquibase</b>
Liquibase is <b>compatible with a broad range of databases</b>. For a complete list of supported databases, see Liquibase Getting Started.
A <b>flexible extension framework</b> that allows for seamless additions of newly released platforms and integrations.
Full control of when, where, and how database changes are deployed.

<b>Liquibase Supports</b>
Ability to merge changes from multiple developers.
Code branches.
Multiple databases.
Cluster-safe database upgrades.
Generation of starting changelogs from existing databases.
Generation of database change documentation.
Automated updates or generation of SQL.
<b>Database Schema Changes Supported Files</b>
-> SQL
-> XML
-> YAML
-> JSON
Changes are specified as <b>changelogs, changesets, and Change Types.</b>

<b>How Liquibase Works</b>
There are two main mechanisms, or concepts, that are the foundation of Liquibase. These two concepts are:
-> <b>Schema Changes</b> which consist of changelogs, changesets, and Change Types.
-> <b>Tracking tables</b> that record database changes.

<b>Schema Changes</b>
In SQL, schema changes are written using SQL statements that
create,
modify, or
drop database objects.

`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "DATABASECHANGELOG",
      note: [
        {
          text1: `The DATABASECHANGELOG table is a metadata table created by Liquibase in your database to track which database changesets have been executed. It serves as a single source of truth for the database's schema version history, ensuring that each change is applied only once.
          
          Liquibase tracks which changesets have been run by using the DATABASECHANGELOG (DBCL) table. If the table does not exist in the database, Liquibase creates one automatically.

The default name of the DBCL is DATABASECHANGELOG. You can specify a different name with the <b>--database-changelog-table-name</b> parameter.

<b>How it works</b>
When you run a Liquibase <b>update</b> command, it performs the following process: 
<b>Reads the changelog</b>: Liquibase reads the changelog file that contains all your database changesets.
<b>Checks the DATABASECHANGELOG table</b>: For each changeset in the file, Liquibase queries the DATABASECHANGELOG table to see if a record for that specific changeset already exists.
<b>Executes new changes</b>: If Liquibase does not find a record for a changeset, it executes the change against your database.
<b>Records the execution</b>: After a changeset successfully runs, Liquibase inserts a new row into the DATABASECHANGELOG table to mark it as having been deployed. This prevents the same changeset from being run again on future updates. 

<b>Table structure</b>
The <b>DATABASECHANGELOG</b> table contains several key columns that provide an audit trail of changes: 
<b>ID</b>: The identifier from the changeset in your changelog file.
<b>AUTHOR</b>: The author of the changeset, as specified in the changelog file.
<b>FILENAME</b>: The path to the changelog file where the changeset is defined.
<b>DATEEXECUTED</b>: The timestamp when the changeset was executed.
<b>ORDEREXECUTED</b>: The order in which the changesets were executed.
<b>EXECTYPE</b>: The execution status of the changeset, such as EXECUTED, FAILED, or SKIPPED.
<b>MD5SUM</b>: A checksum value to detect if a changeset has been changed since it was last executed. 

<b>Example scenario</b>
Imagine you have a changelog file with two changesets:
<b>Changeset 1</b>: Creates a <b>users</b> table.
<b>Changeset 2</b>: Adds an <b>email</b> column to the <b>users</b> table.
When you run <b>liquibase update</b> for the first time on an empty database:
Liquibase creates the <b>DATABASECHANGELOG</b> table.
It executes Changeset 1 and adds a row for it to the <b>DATABASECHANGELOG</b> table.
It executes Changeset 2 and adds a row for it to the <b>DATABASECHANGELOG</b> table.
If you run the <b>update</b> command again, Liquibase will see that both changesets already exist in the <b>DATABASECHANGELOG</b> table and will do nothing. This reliable tracking is fundamental to Liquibase's ability to manage database changes across different environments and development team members. 


<table>
    <thead>
      <tr>
        <th>Column</th>
        <th>Standard data type</th>
        <th>Description</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>ID</strong></td>
        <td>VARCHAR(255)</td>
        <td>Value from the changeset <code>id</code> attribute. Part of the composite identifier (<code>id</code>, <code>author</code>, <code>filename</code>).</td>
      </tr>
      <tr>
        <td><strong>AUTHOR</strong></td>
        <td>VARCHAR(255)</td>
        <td>Value from the changeset <code>author</code> attribute. Part of the composite identifier.</td>
      </tr>
      <tr>
        <td><strong>FILENAME</strong></td>
        <td>VARCHAR(255)</td>
        <td>Path to the changelog that contains the changeset. Prefer a relative path for portability. The <code>logicalFilePath</code> attribute can also be used.</td>
      </tr>
      <tr>
        <td><strong>DATEEXECUTED</strong></td>
        <td>DATETIME</td>
        <td>Date/time when the changeset was executed. Used together with <code>ORDEREXECUTED</code> to determine rollback order.</td>
      </tr>
      <tr>
        <td><strong>ORDEREXECUTED</strong></td>
        <td>INT</td>
        <td>Numeric order of execution within a run. Ensures correct ordering even if timestamps have low resolution. Values are guaranteed to increase only within a single update run.</td>
      </tr>
      <tr>
        <td><strong>EXECTYPE</strong></td>
        <td>VARCHAR(10)</td>
        <td>How the changeset was executed: possible values include <code>EXECUTED</code>, <code>FAILED</code>, <code>SKIPPED</code>, <code>RERAN</code>, and <code>MARK_RAN</code>.</td>
      </tr>
      <tr>
        <td><strong>MD5SUM</strong></td>
        <td>VARCHAR(35)</td>
        <td>Checksum (MD5) of the changeset at the time it was executed. Liquibase uses this to detect unexpected modifications.</td>
      </tr>
      <tr>
        <td><strong>DESCRIPTION</strong></td>
        <td>VARCHAR(255)</td>
        <td>Auto-generated short, human-readable description of the changeset (e.g., "Create Table users").</td>
      </tr>
      <tr>
        <td><strong>COMMENTS</strong></td>
        <td>VARCHAR(255)</td>
        <td>Value from a changeset's <code>comment</code> attribute (if provided).</td>
      </tr>
      <tr>
        <td><strong>TAG</strong></td>
        <td>VARCHAR(255)</td>
        <td>Records tag names created by <code>liquibase tag</code>. Used for tag-based rollbacks.</td>
      </tr>
      <tr>
        <td><strong>LIQUIBASE</strong></td>
        <td>VARCHAR(20)</td>
        <td>Version of Liquibase used to execute the changeset (e.g., <code>4.29.2</code>).</td>
      </tr>
      <tr>
        <td><strong>CONTEXTS</strong></td>
        <td>VARCHAR(255)</td>
        <td>Contexts applied when executing the changeset (useful for environment-specific execution like <code>dev</code>, <code>prod</code>).</td>
      </tr>
      <tr>
        <td><strong>LABELS</strong></td>
        <td>VARCHAR(255)</td>
        <td>Labels used to select or filter changesets during execution.</td>
      </tr>
      <tr>
        <td><strong>DEPLOYMENT_ID</strong></td>
        <td>VARCHAR(10)</td>
        <td>Identifier assigned to all changesets executed in the same Liquibase run — useful to group a deployment batch.</td>
      </tr>
    </tbody>
  </table>

`,
          code1: ``
        }
      ]
    },
    {
      id: 1,
      title: "liquibase.properties",
      note: [
        {
          text1: `A liquibase.properties file is a configuration file used by the Liquibase database change management tool. It is a simple key-value file that stores information needed to connect to and run operations against a database, such as connection details, driver classpath, and other properties. 
By using a liquibase.properties file, you can avoid repeatedly typing parameters on the command line, which saves time and reduces errors. For projects integrated with Maven or Spring Boot, the liquibase.properties file is often placed in the src/main/resources directory, where it is automatically picked up by Liquibase during execution. 

<b>Purpose</b>
-> Provides Liquibase with all required configuration for database migrations.
-> Can be used by the <b>Liquibase CLI, Maven plugin</b>, or <b>Gradle plugin</b>.
-> Avoids relying on Spring Boot’s <b>application.properties</b> when running Liquibase commands outside the app.
`,
          code1: `# Database connection
url=jdbc:postgresql://localhost:5432/testdb
username=postgres
password=123
driver=org.postgresql.Driver

# Changelog file
changeLogFile=src/main/resources/db/changelog/db.changelog-master.xml

# Optional settings
defaultSchemaName=public
logLevel=info

`
        }
      ]
    },
    {
      id: 1,
      title: "db.changelog-master.xml - (main or root changelog.)",
      note: [
        {
          text1: `This file (db.changelog-master.xml) acts like the “main script” — it controls and organizes all your versioned database changes.
          
          In Liquibase, the <b>db.changelog-master.xml</b> file is the main or "root" changelog. It serves as the starting point and blueprint for all database changes managed by Liquibase for an application. 
Instead of containing every database change directly, the master file typically acts as a hub that includes other, more granular changelog files using the &lt;include&gt; or &lt;includeAll&gt; tags. This approach helps keep your database changes organized, especially as projects grow in complexity. 

changeLogFile in liquibase.properties
The line:
changeLogFile=src/main/resources/db/changelog/db.changelog-master.xml
tells Liquibase <b>where your main changelog file is located.</b>

Liquibase will:
1) Read <b>liquibase.properties</b>
2) Find your <b>changeLogFile</b>
3) Open <b>db.changelog-master.xml</b>
4) Execute the included changelogs in order
  &nbsp;&nbsp; &nbsp; v1.0 → create <b>users</b> table
  &nbsp;&nbsp; &nbsp; v1.1 → create <b>posts</b> table
  &nbsp;&nbsp; &nbsp; v1.2 → add <b>created_at</b> column
5) Track all applied changes in the <b>DATABASECHANGELOG</b> table.
`,
          code1: `//db.changelog-master.xml
          &lt;databaseChangeLog
    xmlns=&quot;http://www.liquibase.org/xml/ns/dbchangelog&quot;
    xmlns:xsi=&quot;http://www.w3.org/2001/XMLSchema-instance&quot;
    xsi:schemaLocation=&quot;http://www.liquibase.org/xml/ns/dbchangelog http://www.liquibase.org/xml/ns/dbchangelog/dbchangelog-4.18.xsd&quot;&gt;

    &lt;!-- Version 1.0 --&gt;
    &lt;include file=&quot;db/changelog/version/v1.0/create-users-table.xml&quot; /&gt;

    &lt;!-- Version 1.1 --&gt;
    &lt;include file=&quot;db/changelog/version/v1.1/add-posts-table.xml&quot; /&gt;

    &lt;!-- Version 1.2 --&gt;
    &lt;include file=&quot;db/changelog/version/v1.2/add-created-at-column.xml&quot; /&gt;

    &lt;!-- &lt;changeSet id=&quot;1&quot; author=&quot;anand&quot;&gt;
        &lt;createTable tableName=&quot;users&quot;&gt;
            &lt;column name=&quot;id&quot; type=&quot;SERIAL&quot;&gt;
                &lt;constraints primaryKey=&quot;true&quot;/&gt;
            &lt;/column&gt;
            &lt;column name=&quot;name&quot; type=&quot;VARCHAR(100)&quot;/&gt;
            &lt;column name=&quot;email&quot; type=&quot;VARCHAR(100)&quot;/&gt;
        &lt;/createTable&gt;
    &lt;/changeSet&gt; --&gt;
&lt;/databaseChangeLog&gt;
`
        }
      ]
    },
  ]
}

export { springBootData };
export default springBootData;


