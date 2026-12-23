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
          definition: `<b>Spring bean:</b> an object whose creation, dependency wiring, configuration, and lifecycle are managed by Spring's IoC container. Beans are registered through component scanning or configuration methods such as <code>@Bean</code>, then injected where needed.
          
  Recommended definition (Interview-ready)
A Spring Bean is a Java object that is created, configured, and managed by the Spring IoC(Inversion of Control) container. Spring manages its dependencies and lifecycle. We can use that object in other classes through Dependency Injection (DI) without manually creating it using the new keyword.
Key points
1. A Bean is a Java object managed by the Spring IoC container.
2. Spring manages the bean's lifecycle.
3. Spring handles dependency injection.
4. Beans can be registered using annotations such as @Component, @Service, @Repository, and @Controller, or through @Bean methods.
5. We can inject beans into other classes using constructor injection, setter injection, or field injection.
My recommendation: Use the recommended definition for Java/Spring Boot interview preparation. It is concise and covers the important concepts.
          
          A Bean is a Java object managed by the Spring IoC container, which can be used in other classes through dependency injection without manual object creation.`,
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
        },

        {
          interview: `Do we need to create Beans manually in Spring Boot? When should we use the @Bean annotation?`,

          definition: `In Spring Boot, we don't need to create every Bean manually because Spring automatically detects and manages objects using component scanning and auto-configuration.

However, in real-world applications, we sometimes need to explicitly register our own Beans using the @Bean annotation.

The @Bean annotation is generally used inside a @Configuration class to register an object in the Spring IoC container.

It is particularly useful when working with third-party libraries, customizing object creation, registering multiple implementations, or creating conditional Beans.`,

          text1: `
<b>1. When do we need to create our own Beans?</b>
There are several real-world situations where we explicitly create Beans using @Bean.

<b>A. Working with Third-Party Libraries</b>
Sometimes we use third-party classes that we cannot modify to add @Component.
For example:
- ObjectMapper from Jackson.
- RestTemplate from Spring Web.
- ModelMapper from ModelMapper library.

In this situation, we can register these objects using @Bean.
<b>B. Customizing Object Creation</b>
Sometimes we need to configure an object before Spring manages it.
For example:
- Configuring RestTemplate.
- Configuring ObjectMapper.
- Configuring a custom HTTP client.

<b>C. Conditional Bean Registration</b>
Sometimes we need different implementations based on application configuration.
For example:
- Razorpay payment provider.
- Stripe payment provider.

We can use @ConditionalOnProperty to register a particular Bean based on application.properties.

<b>D. Registering Multiple Implementations</b>
Sometimes an application needs multiple implementations of a particular functionality.
For example:
- EmailNotification.
- SmsNotification.
We can register both objects as Spring Beans using separate @Bean methods.

<b>2. Example 1: Working with Third-Party Libraries</b>
Suppose we are using Jackson's ObjectMapper class.
We cannot directly add @Component to this third-party class.
Therefore, we register it using @Bean.

@Configuration
public class AppConfig {

    @Bean
    public ObjectMapper objectMapper() {
        return new ObjectMapper();
    }
}

Here:
- @Configuration indicates that this class contains Bean definitions.
- @Bean tells Spring to manage the returned ObjectMapper object.
- Spring registers the object in the IoC container.
We can inject it into another class using constructor injection.

@Service
public class EmployeeService {

    private final ObjectMapper objectMapper;

    public EmployeeService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }
}

<b>3. Example 2: Customizing Object Creation</b>
Suppose we want to create a RestTemplate object.

@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate() {

        RestTemplate restTemplate = new RestTemplate();

        return restTemplate;
    }
}

Here, we create the RestTemplate object and return it.
Spring manages the returned object as a Bean.
We can inject this RestTemplate wherever required.

<b>4. Example 3: Conditional Bean Registration</b>
Suppose our application supports multiple payment providers.
We want to register RazorpayPaymentService only when the payment.provider property is set to razorpay.

@Configuration
public class AppConfig {

    @Bean
    @ConditionalOnProperty(
        name = "payment.provider",
        havingValue = "razorpay"
    )
    public PaymentService paymentService() {
        return new RazorpayPaymentService();
    }
}

application.properties:
payment.provider=razorpay

Here:
- @ConditionalOnProperty checks the application configuration.
- If the property matches, Spring registers the Bean.
- Otherwise, this Bean is not registered by this method.

<b>5. Example 4: Registering Multiple Implementations</b>
Suppose we have two notification classes.
public class EmailNotification {

    public void send() {
        System.out.println("Sending Email");
    }
}

public class SmsNotification {
    public void send() {
        System.out.println("Sending SMS");
    }
}
We can register both classes as Spring Beans.

@Configuration
public class AppConfig {

    @Bean
    public EmailNotification emailNotification() {
        return new EmailNotification();
    }

    @Bean
    public SmsNotification smsNotification() {
        return new SmsNotification();
    }
}
Here, Spring manages both objects independently.
We can inject them into other classes wherever required.

<b>6. Difference Between @Component and @Bean</b>
@Component:
- Applied directly to a class.
- Spring discovers the class through component scanning.
- Commonly used for our own application classes.
- Example: @Service, @Repository, @Controller.
@Bean:
- Applied to a method.
- Used to explicitly register the returned object.
- Commonly used for third-party classes and custom configurations.
- Generally declared inside a @Configuration class.
<b>7. Real-World Spring Boot Application Example</b>
Consider an Employee Management application.

EmployeeApplication
        |
        v
EmployeeController
        |
        v
EmployeeService
        |
        v
EmployeeRepository
        |
        v
Database

We can use:
- @RestController -> EmployeeController.
- @Service -> EmployeeService.
- @Repository -> EmployeeRepository.
- @Bean -> ObjectMapper, RestTemplate, or other custom configurations.
Spring automatically manages these Beans and injects their dependencies.

<b>8. Important Interview Questions</b>
<b>Q1. Do we need to create Beans manually in Spring Boot?</b>
Answer:
Not always. Spring Boot automatically detects and manages Beans using component scanning and auto-configuration.

However, we explicitly create Beans using @Bean when we need to register third-party objects, customize object creation, or configure specific implementations.

<b>Q2. Can we use the new keyword inside a @Bean method?</b>
Answer:
Yes. We can create an object using the new keyword inside a @Bean method. Spring manages the returned object as a Bean.

<b>Q3. Can we inject a @Bean object into another class?</b>
Answer:
Yes. We can inject it using constructor injection, setter injection, or field injection.

<b>Q4. What is the difference between @Component and @Bean?</b>
Answer:
@Component is applied directly to a class, whereas @Bean is applied to a method that returns an object managed by Spring.

<b>Q5. Does Spring Boot automatically create all Beans?</b>
Answer:
No. Spring Boot creates many Beans through component scanning and auto-configuration, but developers can also explicitly register Beans using @Bean.

<b>9. Important Points to Remember</b>
- @Component -> Spring discovers and manages our class.
- @Bean -> We explicitly tell Spring to manage the returned object.
- @Configuration -> Declares a configuration class containing Bean definitions.
- @Autowired -> Injects a Spring-managed dependency.
- Constructor Injection -> A recommended way to inject dependencies.
- @ConditionalOnProperty -> Registers a Bean based on application properties.

Final Conclusion:
We generally use @Component and its specialized annotations for our own application classes.

We use @Bean when we need more control over object creation and registration, especially for third-party libraries and custom configurations.
`,
          code1: `
// --------------- Ex1: Third-Party Library Bean (ObjectMapper) ---------------

@Configuration
public class AppConfig {

    @Bean
    public ObjectMapper objectMapper() {
        return new ObjectMapper();
    }
}

@Service
public class EmployeeService {

    private final ObjectMapper objectMapper;

    public EmployeeService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }
}


// --------------- Ex2: Custom Bean (RestTemplate) ---------------

@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

@Service
public class EmployeeService {

    private final RestTemplate restTemplate;

    public EmployeeService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }
}


// --------------- Ex3: Custom Bean (ModelMapper) ---------------

@Configuration
public class AppConfig {

    @Bean
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }
}

@Service
public class EmployeeService {

    private final ModelMapper modelMapper;

    public EmployeeService(ModelMapper modelMapper) {
        this.modelMapper = modelMapper;
    }
}


// --------------- Ex4: Custom Bean (PasswordEncoder) ---------------

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}

@Service
public class UserService {

    private final PasswordEncoder passwordEncoder;

    public UserService(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }
}


// --------------- Ex5: Custom Bean (Custom Object Configuration) ---------------

public class EmailConfig {

    private String host;
    private int port;

    public EmailConfig(String host, int port) {
        this.host = host;
        this.port = port;
    }
}

@Configuration
public class AppConfig {

    @Bean
    public EmailConfig emailConfig() {
        return new EmailConfig("smtp.gmail.com", 587);
    }
}

@Service
public class EmailService {

    private final EmailConfig emailConfig;

    public EmailService(EmailConfig emailConfig) {
        this.emailConfig = emailConfig;
    }
}


// --------------- Ex6: Custom Bean (Multiple Implementations) ---------------

public class EmailNotification {

    public void send() {
        System.out.println("Sending Email");
    }
}

public class SmsNotification {

    public void send() {
        System.out.println("Sending SMS");
    }
}

@Configuration
public class NotificationConfig {

    @Bean
    public EmailNotification emailNotification() {
        return new EmailNotification();
    }

    @Bean
    public SmsNotification smsNotification() {
        return new SmsNotification();
    }
}


// --------------- Ex7: Conditional Bean Registration ---------------

@Configuration
public class PaymentConfig {

    @Bean
    @ConditionalOnProperty(
        name = "payment.provider",
        havingValue = "razorpay"
    )
    public PaymentService paymentService() {
        return new RazorpayPaymentService();
    }
}

application.properties:

payment.provider=razorpay


// --------------- Ex8: Custom Bean with Dependency Injection ---------------

@Component
public class DatabaseConnection {

    public void connect() {
        System.out.println("Database connected");
    }
}

@Configuration
public class AppConfig {

    @Bean
    public EmployeeService employeeService(
            DatabaseConnection databaseConnection) {

        return new EmployeeService(databaseConnection);
    }
}

public class EmployeeService {

    private final DatabaseConnection databaseConnection;

    public EmployeeService(DatabaseConnection databaseConnection) {
        this.databaseConnection = databaseConnection;
    }

    public void getEmployee() {
        databaseConnection.connect();
        System.out.println("Fetching employee details");
    }
}
`
        },

      ]
    },
    {
      id: 1,
      title: "what is bean and how does it work",
      note: [
        {
          interview: `A <b>bean</b> is an object that is created, configured, and managed by the <b>Spring IoC container</b> instead of being created manually with <b>new</b>. The container controls its <b>lifecycle</b> and injects it wherever needed using <b>Dependency Injection (DI)</b>. By default, every bean is a <b>singleton</b> (one instance per container).`,
          definition: `A <b>Spring Bean</b> is any object that is instantiated, assembled, and managed by the <b>Spring IoC (Inversion of Control) container</b>. Beans are the <b>building blocks</b> of a Spring Boot application, and the container is responsible for <b>creating, wiring, and destroying</b> them.`,
          text1: `<b>How does it work?</b>
            1. On startup, Spring Boot performs <b>component scanning</b> (via <b>@SpringBootApplication</b>) and finds classes marked with <b>@Component, @Service, @Repository, @Controller</b>, plus methods marked with <b>@Bean</b> inside <b>@Configuration</b> classes.
            2. Spring creates a <b>BeanDefinition</b> for each one and instantiates them.
            3. It resolves dependencies and <b>injects</b> them (constructor injection is <b>recommended</b>).
            4. Beans are stored in the <b>ApplicationContext</b> and reused wherever needed.
            5. Lifecycle hooks: <b>@PostConstruct</b> runs after creation, <b>@PreDestroy</b> runs before destruction.
            <b>Default scope is singleton</b>. It can be changed with <b>@Scope("prototype")</b>, request, session, etc.
            Spring Boot <b>auto-configuration</b> also creates many beans automatically (e.g., DataSource) based on the dependencies on the classpath.`,
          code1: `// --------------- Ex1 : Defining beans with stereotype annotations ---------------
@Component
public class EmailService {
    public void send(String msg) {
        System.out.println("Email sent: " + msg);
    }
}

@Service
public class UserService { }

@Repository
public class UserRepository { }

// --------------- Ex2 : Defining a bean with @Bean (third-party classes) ---------------
@Configuration
public class AppConfig {
    @Bean
    public ObjectMapper objectMapper() {
        return new ObjectMapper();
    }
}

// --------------- Ex3 : Injecting a bean (Constructor Injection) ---------------
@Service
public class OrderService {
    private final EmailService emailService;

    // Spring finds the EmailService bean and passes it in
    public OrderService(EmailService emailService) {
        this.emailService = emailService;
    }

    public void placeOrder() {
        emailService.send("Order placed");
    }
}

// --------------- Ex4 : Scope and lifecycle ---------------
@Component
@Scope("prototype") // new instance every time it is requested
public class Report {

    @PostConstruct
    public void init() {
        System.out.println("Bean created");
    }

    @PreDestroy
    public void cleanup() {
        System.out.println("Bean destroyed");
    }
}`
        }
      ]
    },
    {
      id: 2,
      title: "what is bean lifecycle",
      note: [
        {
          interview: `Spring <b>bean lifecycle</b> is the sequence of steps a bean goes through inside the <b>Spring IoC container</b>: <b>creation, dependency injection, initialization, ready to use, and destruction</b>. The container manages the <b>full lifecycle</b>, provides <b>callback methods</b> (@PostConstruct, @PreDestroy, InitializingBean, DisposableBean), and helps in building <b>loosely coupled, easy to maintain</b> applications.`,
          definition: `The <b>Bean Lifecycle</b> defines how a Spring bean is <b>instantiated, populated with dependencies, initialized, used, and finally destroyed</b> by the <b>ApplicationContext</b>. Spring lets you <b>hook into</b> these phases using annotations, interfaces, or configuration so you can run custom logic at the right time.`,
          text1: `<b>1) Lifecycle at a glance</b>
            <b>create -> inject dependencies -> initialize -> ready to use -> destroy</b>

            <b>2) Detailed steps</b>
            1. <b>Instantiation</b>: Spring creates the object using the constructor.
            2. <b>Populate properties</b>: dependencies are injected (constructor, setter, or field injection).
            3. <b>Aware callbacks</b>: <b>BeanNameAware, ApplicationContextAware</b> etc. are called if implemented.
            4. <b>BeanPostProcessor (before init)</b>: <b>postProcessBeforeInitialization()</b> runs.
            5. <b>Initialization</b>: <b>@PostConstruct</b>, then <b>afterPropertiesSet()</b> (InitializingBean), then the custom <b>initMethod</b>.
            6. <b>BeanPostProcessor (after init)</b>: <b>postProcessAfterInitialization()</b> runs (AOP proxies are created here).
            7. <b>Bean is ready to use</b>: it lives in the container until the context closes.
            8. <b>Destruction</b>: <b>@PreDestroy</b>, then <b>destroy()</b> (DisposableBean), then the custom <b>destroyMethod</b>.

            <b>3) Without Spring vs With Spring</b>
            <b>Without Spring</b>: you create objects with <b>new</b>, pass dependencies manually, and must remember to <b>clean up resources yourself</b>. This leads to <b>tight coupling</b> and repeated boilerplate.
            <b>With Spring</b>: the container <b>creates, wires, initializes, and destroys</b> the objects for you. You only define <b>what</b> you need, and Spring decides <b>when and how</b>.

            <b>Important:</b> For <b>prototype</b> scope beans, Spring manages creation and initialization only. <b>It does NOT call destroy callbacks</b>, so you must clean up yourself.
            
            <b>When a singleton bean is destroyed</b>
->  When the ApplicationContext closes, which normally means the application is shutting down.
->  Examples: you stop the app (Ctrl+C, stop button in the IDE), a <b>SIGTERM</b> is sent by Docker or Kubernetes, or you call <b>SpringApplication.exit(...)</b> or <b>context.close()</b>.
->  At that moment Spring calls <b>@PreDestroy</b>, then <b>destroy()</b>, then the custom <b>destroyMethod</b>.

<b>What happens during an API call</b>
Your <b>@RestController, @Service</b>, and <b>@Repository</b> beans are all singletons by default. They are created at startup, then the same instance handles every request. Nothing is created or destroyed per request.

bean lifecycle :
<b>Container started -> Bean instantiated -> Dependencies injected -> Init method (@PostConstruct / custom init) -> Bean ready to use (business methods) -> Container closed -> Destroy method (@PreDestroy / custom destroy)</b>
`,
          code1: `// ----------- What happens during an API call ----------
@RestController
public class OrderController {

    @PostConstruct
    public void init() {
        System.out.println("Created once at startup");
    }

    @GetMapping("/orders")
    public String getOrders() {
        System.out.println("API called, bean NOT destroyed");
        return "orders";
    }

    @PreDestroy
    public void cleanup() {
        System.out.println("Called only when the app shuts down");
    }
}

            // --------------- Ex1 : Without Spring (manual lifecycle) ---------------
public class Main {
    public static void main(String[] args) {
        EmailService emailService = new EmailService();   // create
        OrderService orderService = new OrderService(emailService); // inject manually
        emailService.init();                              // initialize manually
        orderService.placeOrder();                        // use
        emailService.cleanup();                           // destroy manually
    }
}

// --------------- Ex2 : With Spring (@PostConstruct and @PreDestroy) ---------------
@Component
public class EmailService {

    public EmailService() {
        System.out.println("1. Constructor called (instantiation)");
    }

    @PostConstruct
    public void init() {
        System.out.println("2. @PostConstruct called (initialization)");
    }

    public void send(String msg) {
        System.out.println("3. Bean ready to use: " + msg);
    }

    @PreDestroy
    public void cleanup() {
        System.out.println("4. @PreDestroy called (destruction)");
    }
}

// --------------- Ex3 : InitializingBean and DisposableBean interfaces ---------------
@Component
public class PaymentService implements InitializingBean, DisposableBean {

    @Override
    public void afterPropertiesSet() {
        System.out.println("InitializingBean : afterPropertiesSet()");
    }

    @Override
    public void destroy() {
        System.out.println("DisposableBean : destroy()");
    }
}

// --------------- Ex4 : initMethod and destroyMethod in @Bean ---------------
@Configuration
public class AppConfig {

    @Bean(initMethod = "start", destroyMethod = "stop")
    public CacheManager cacheManager() {
        return new CacheManager();
    }
}

public class CacheManager {
    public void start() { System.out.println("Cache started"); }
    public void stop()  { System.out.println("Cache stopped"); }
}

// --------------- Ex5 : BeanPostProcessor (hook for all beans) ---------------
@Component
public class LoggingBeanPostProcessor implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(Object bean, String beanName) {
        System.out.println("Before init : " + beanName);
        return bean;
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        System.out.println("After init : " + beanName);
        return bean;
    }
}

// --------------- Ex6 : Output order for a singleton bean ---------------
// Constructor -> Dependency injection -> @PostConstruct -> afterPropertiesSet()
// -> custom initMethod -> Ready to use
// -> @PreDestroy -> destroy() -> custom destroyMethod (on context close)`
        }
      ]
    },
    {
      id: 3,
      title: "bean lifecycle with real time API example",
      note: [
        {
          interview: `<b>Container started -> Bean instantiated -> Dependencies injected -> Init method (@PostConstruct / custom init) -> Bean ready to use (business methods) -> Container closed -> Destroy method (@PreDestroy / custom destroy)</b>. <b>Init runs once</b> after the bean is created and its dependencies are injected. <b>Business methods run on every API call</b> using the same <b>singleton</b> instance. <b>Destroy runs once</b> when the container closes (application shutdown), not after an API call.`,
          definition: `The <b>Bean Lifecycle</b> is the sequence of phases a bean goes through inside the <b>Spring IoC container</b>: <b>instantiation, dependency injection, initialization, ready to use, and destruction</b>. For a <b>singleton</b> bean, the bean lives as long as the <b>ApplicationContext</b>, so init and destroy run <b>only once</b>, while business methods run <b>many times</b>.`,
          text1: `<b>Real time example: Order API</b> (saves an order and sends a confirmation email)
            <b>Beans used:</b>
            <b>OrderController</b> handles POST /orders
            <b>OrderService</b> contains the business logic
            <b>EmailService</b> connects to an SMTP server (the bean with the interesting lifecycle)

            <b>Step by step</b>
            1. <b>Container started</b>: the app starts with <b>SpringApplication.run</b>. Spring boots the <b>ApplicationContext</b> and scans for beans.
            2. <b>Bean instantiated</b>: Spring calls the <b>constructor</b> of EmailService, OrderService and OrderController. Nothing is connected yet.
            3. <b>Dependencies injected</b>: EmailService is injected into OrderService, and OrderService is injected into OrderController.
            4. <b>Init method</b>: <b>@PostConstruct</b> Used for <b>one-time</b> initialization after dependency injection. EmailService opens the <b>SMTP connection</b> here. This is the right place for <b>one-time setup</b> (load config, open connection pool, warm cache).
            5. <b>Bean ready to use</b>: the app is live. Every <b>POST /orders</b> call uses the <b>same</b> controller, service and email beans. <b>Nothing is created or destroyed per request.</b>
            6. <b>Container closed</b>: the app is stopped (Ctrl+C, Docker/Kubernetes sends <b>SIGTERM</b>, or a deployment restart).
            7. <b>Destroy method</b>: <b>@PreDestroy</b> runs <b>once</b>. EmailService <b>closes the SMTP connection</b> so no resources leak.

            <b>Console output</b>
            1. EmailService instantiated
            2. SMTP connection opened (init) <b>-> once, at startup</b>
            POST /orders -> Email sent (business method)
            POST /orders -> Email sent (business method) <b>-> repeats per API call</b>
            (app stopped) SMTP connection closed (destroy) <b>-> once, at shutdown</b>

            <b>Why this matters:</b> without the lifecycle, you would open a <b>new SMTP connection on every API call</b>, which is slow and wasteful. With it, the connection is <b>opened once in init, reused by all requests, and closed once on shutdown</b>.`,
          code1: `// --------------- Ex1 : EmailService (bean with lifecycle) ---------------
@Component
public class EmailService {

    private SmtpConnection connection;

    // Step 2 : Bean instantiated
    public EmailService() {
        System.out.println("1. EmailService instantiated");
    }

    // Step 4 : Init method (runs once at startup)
    @PostConstruct
    public void init() {
        connection = SmtpConnection.open("smtp.example.com");
        System.out.println("2. SMTP connection opened (init)");
    }

    // Step 5 : Business method (runs on every API call)
    public void sendConfirmation(String email, int orderId) {
        connection.send(email, "Order " + orderId + " confirmed");
        System.out.println("Email sent (business method)");
    }

    // Step 7 : Destroy method (runs once at shutdown)
    @PreDestroy
    public void cleanup() {
        connection.close();
        System.out.println("SMTP connection closed (destroy)");
    }
}

// --------------- Ex2 : OrderService (dependency injected) ---------------
@Service
public class OrderService {

    private final EmailService emailService;

    // Step 3 : Dependency injected by Spring
    public OrderService(EmailService emailService) {
        this.emailService = emailService;
    }

    public int placeOrder(String email) {
        int orderId = 101; // save to DB here
        emailService.sendConfirmation(email, orderId);
        return orderId;
    }
}

// --------------- Ex3 : OrderController (API entry point) ---------------
@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public String create(@RequestParam String email) {
        int id = orderService.placeOrder(email);
        return "Order placed: " + id;
    }
}

// --------------- Ex4 : Console output order ---------------
// 1. EmailService instantiated
// 2. SMTP connection opened (init)            <- once, at startup
// Email sent (business method)                <- POST /orders (call 1)
// Email sent (business method)                <- POST /orders (call 2)
// Email sent (business method)                <- POST /orders (call 3)
// SMTP connection closed (destroy)            <- once, when app stops`
        }
      ]
    },
    {
      id: 4,
      title: "what are @PostConstruct and @PreDestroy",
      note: [
        {
          interview: `<b>@PostConstruct</b> and <b>@PreDestroy</b> are <b>JSR-250</b> standard lifecycle annotations (<b>jakarta.annotation</b> in Spring Boot 3, <b>javax.annotation</b> earlier). We write the methods ourselves and place the annotation on them. Spring does not create the methods, it <b>detects the annotations and calls the methods automatically</b>: <b>@PostConstruct runs once after dependency injection</b>, and <b>@PreDestroy runs once before the bean is destroyed</b> (when the container closes).`,
          definition: `<b>@PostConstruct</b> marks a method that Spring calls <b>once, after the bean is created and its dependencies are injected</b>. It is used for <b>one-time setup</b> (open a connection, load config, warm a cache).
<b>@PreDestroy</b> marks a method that Spring calls <b>once, before the bean is destroyed</b>, when the <b>ApplicationContext closes</b>. It is used for <b>cleanup</b> (close connections, stop threads, flush data).`,
          text1: `<b>1) Who does what</b>
<b>You</b> write the method (any name, e.g. init(), cleanup()).
<b>You</b> add @PostConstruct or @PreDestroy on it.
<b>Spring</b> calls the method at the right time. You never call it yourself.

<b>2) JSR-250 and package</b>
These are <b>JSR-250 (Common Annotations)</b>, a <b>Java standard</b>, not Spring-specific.
<b>Spring Boot 2</b> uses <b>javax.annotation.PostConstruct</b>.
<b>Spring Boot 3</b> uses <b>jakarta.annotation.PostConstruct</b>.
Only the <b>package name changed</b> (Java EE became Jakarta EE), the annotations are the same.

<b>3) How Spring supports them</b>
A built-in <b>CommonAnnotationBeanPostProcessor</b> detects these annotations and calls the methods during the bean lifecycle.

<b>4) Rules</b>
They are <b>optional</b>. Skip them if the bean needs no setup or cleanup.
The method name can be anything, <b>only the annotation matters</b>.
The method should have <b>no parameters</b> and normally return <b>void</b>.
They work only on <b>Spring-managed beans</b>. If you create the object with <b>new</b>, Spring will not call them.
For <b>singleton</b> beans both run <b>only once</b>, not per API call.
For <b>prototype</b> beans, @PostConstruct runs but <b>@PreDestroy is NOT called</b>.

<b>5) Spring-specific alternatives</b>
<b>InitializingBean.afterPropertiesSet()</b> and <b>DisposableBean.destroy()</b> (Spring interfaces).
<b>@Bean(initMethod = "...", destroyMethod = "...")</b> (Spring configuration).`,
          code1: `// --------------- Ex1 : @PostConstruct and @PreDestroy ---------------
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;

@Component
public class EmailService {

    private SmtpConnection connection;

    // You write this method, Spring calls it once after the bean is ready
    @PostConstruct
    public void init() {
        connection = SmtpConnection.open("smtp.example.com");
        System.out.println("Init : SMTP connection opened");
    }

    // Business method (runs on every API call)
    public void send(String msg) {
        connection.send(msg);
    }

    // You write this method, Spring calls it once before the app shuts down
    @PreDestroy
    public void cleanup() {
        connection.close();
        System.out.println("Destroy : SMTP connection closed");
    }
}

// --------------- Ex2 : Spring Boot 2 import (older) ---------------
// import javax.annotation.PostConstruct;
// import javax.annotation.PreDestroy;

// --------------- Ex3 : Spring-specific alternative ---------------
@Component
public class PaymentService implements InitializingBean, DisposableBean {

    @Override
    public void afterPropertiesSet() {
        System.out.println("Init : afterPropertiesSet()");
    }

    @Override
    public void destroy() {
        System.out.println("Destroy : destroy()");
    }
}`
        }
      ]
    },
    {
      id: 5,
      title: "what is an IoC container in Spring Boot",
      note: [
        {
          interview: `The <b>IoC (Inversion of Control) container</b> is the core component of the Spring Framework that is responsible for <b>creating, configuring, and managing beans</b>, <b>injecting their dependencies</b>, and <b>managing their lifecycle</b> instead of requiring the developer to do these operations manually. Spring Boot uses <b>ApplicationContext</b> as its IoC container.`,
          definition: `The <b>IoC container</b> is the component that implements the <b>IoC principle</b>. Instead of the developer manually creating objects with <b>new</b> and managing their dependencies, the <b>Spring IoC container takes this responsibility</b>: it creates the objects (beans), registers them, injects dependencies, and controls their lifecycle.`,
          text1: `<b>1) Without IoC container</b>
In normal Java, we manually create objects and provide their dependencies.
The developer is responsible for <b>object creation and dependency management</b>, which leads to <b>tight coupling</b>.

<b>2) With IoC container</b>
The Spring IoC container:
<b>Detects</b> the @Service and @RestController annotations.
<b>Creates</b> the respective objects (beans).
<b>Registers</b> them in the IoC container.
<b>Injects</b> EmployeeService into EmployeeController.
<b>Manages their lifecycle</b>.
We don't need to create objects manually using the <b>new</b> keyword.

<b>3) How does the IoC container work?</b>
Spring Boot Application Starts
        ↓
Component Scanning
        ↓
Spring IoC Container (EmployeeController Bean, EmployeeService Bean, EmployeeRepository Bean, PasswordEncoder Bean)
        ↓
Dependency Injection
        ↓
Application Ready

<b>4) Responsibilities of IoC container</b>
<b>Bean Creation</b> : creates or obtains Java objects.
<b>Bean Registration</b> : registers beans in the container.
<b>Dependency Injection</b> : provides required dependencies to beans.
<b>Bean Configuration</b> : configures beans based on annotations or configuration.
<b>Bean Scope Management</b> : manages singleton, prototype and other scopes.
<b>Bean Lifecycle Management</b> : manages bean initialization and destruction.

<b>5) Types of IoC containers</b>
<b>BeanFactory</b> : basic IoC container that provides bean creation and dependency injection.
<b>ApplicationContext</b> : advanced IoC container that <b>extends BeanFactory</b> and provides additional features such as <b>event handling and internationalization</b>.
<b>Spring Boot uses ApplicationContext</b> as its IoC container.

<b>6) Difference between IoC, IoC container, Bean and DI</b>
<b>IoC</b> : a principle where the control of object creation and dependency management is transferred from the developer to the framework.
<b>IoC Container</b> : the component responsible for implementing IoC and managing beans.
<b>Bean</b> : a Java object managed by the IoC container.
<b>Dependency Injection (DI)</b> : the process of providing required dependencies to an object.

<b>7) Easy way to remember</b>
<b>IoC</b> -> Principle
<b>IoC Container</b> -> Object Manager
<b>Bean</b> -> Managed Object
<b>DI</b> -> Providing Dependencies

<a href="https://github.com/anand-developer01/java-programs/blob/notes/notes/IoC_Container.md" target="_blank">What is an IoC Container in Spring Boot?</a>`,
          code1: `// --------------- Ex1 : Without IoC container (manual object creation) ---------------
public class EmployeeController {

    EmployeeService employeeService = new EmployeeService();

}

// --------------- Ex2 : With IoC container ---------------
@Service
public class EmployeeService {

}

@RestController
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

}

// --------------- Ex3 : Constructor injection (recommended) ---------------
@RestController
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }
}

// --------------- Ex4 : Getting a bean from the container ---------------
@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        // run() returns the ApplicationContext (the IoC container)
        ApplicationContext context = SpringApplication.run(DemoApplication.class, args);

        EmployeeService service = context.getBean(EmployeeService.class);
        System.out.println("Bean fetched from container: " + service);
    }
}`
        }
      ]
    },
    {
      id: 6,
      title: "what are microservices and monolith vs microservices",
      note: [
        {
          interview: `<b>Microservices</b> is an architecture style where an application is split into <b>small, independent services</b>, each built around a <b>business capability</b>, owning its <b>own database</b>, deployed <b>independently</b>, and communicating over <b>REST, gRPC, or messaging (Kafka/RabbitMQ)</b>. Spring Boot is the most popular choice because it gives <b>fast setup, embedded server, auto-configuration</b>, and <b>Spring Cloud</b> adds discovery, gateway, config, and resilience.`,
          definition: `A <b>microservice</b> is a <b>single-purpose, independently deployable</b> service with a <b>well-defined API</b>, its <b>own data store</b>, and its <b>own release cycle</b>. A <b>monolith</b> is one deployable unit where all modules share one codebase and one database.`,
          text1: `<b>1) Real time example: E-commerce application</b>
<b>user-service</b> : registration, login, profile
<b>product-service</b> : catalog, stock
<b>order-service</b> : place and track orders
<b>payment-service</b> : payments and refunds
<b>notification-service</b> : email, SMS, push
<b>api-gateway</b> : single entry point
<b>eureka-server</b> : service registry
<b>config-server</b> : central configuration

<b>2) Monolith vs Microservices</b>
<b>Deployment</b> : monolith deploys everything together, microservices deploy <b>each service independently</b>.
<b>Scaling</b> : monolith scales as a whole, microservices scale <b>only the busy service</b> (e.g., order-service on a sale day).
<b>Database</b> : monolith uses one shared DB, microservices follow <b>database per service</b>.
<b>Failure</b> : in a monolith one bug can bring everything down, in microservices failures can be <b>isolated</b> (if resilience is designed).
<b>Technology</b> : microservices allow <b>polyglot</b> choices per service.
<b>Complexity</b> : microservices add <b>network failures, distributed transactions, observability and DevOps overhead</b>.

<b>3) When NOT to use microservices</b>
Small team, small app, unclear domain boundaries. Start with a <b>modular monolith</b> and split later. A senior answer always mentions this <b>trade-off</b>.

<b>4) Key design principles</b>
<b>Single Responsibility</b> per service, aligned to <b>Domain-Driven Design (bounded contexts)</b>.
<b>Database per service</b>, never share tables between services.
<b>Loose coupling, high cohesion</b>.
<b>Smart endpoints, dumb pipes</b>.
<b>Design for failure</b> : timeouts, retries, circuit breakers.
<b>Automate everything</b> : CI/CD, containers, monitoring.

<b>5) Spring Boot + Spring Cloud toolbox</b>
Service discovery : <b>Eureka</b> (or Kubernetes DNS)
API gateway : <b>Spring Cloud Gateway</b>
Config : <b>Spring Cloud Config</b> (or Kubernetes ConfigMap/Secret)
Sync calls : <b>OpenFeign / RestClient / WebClient</b>
Async messaging : <b>Spring Kafka / RabbitMQ</b>
Resilience : <b>Resilience4j</b>
Tracing and metrics : <b>Micrometer + Zipkin/OpenTelemetry + Prometheus</b>
Security : <b>Spring Security + OAuth2/JWT (Keycloak)</b>`,
          code1: `// --------------- Ex1 : Order microservice (owns its own data) ---------------
@SpringBootApplication
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}

@Entity
@Table(name = "orders")
public class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;          // only the ID of another service's data, no JOIN across services
    private Long productId;
    private int quantity;
    private BigDecimal amount;
    @Enumerated(EnumType.STRING)
    private OrderStatus status;   // PENDING, CONFIRMED, CANCELLED
    // getters and setters
}

public enum OrderStatus { PENDING, CONFIRMED, CANCELLED }

// --------------- Ex2 : REST API of order-service ---------------
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<OrderResponse> create(@Valid @RequestBody OrderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.placeOrder(request));
    }

    @GetMapping("/{id}")
    public OrderResponse get(@PathVariable Long id) {
        return orderService.getOrder(id);
    }
}

// --------------- Ex3 : application.yml of order-service (own DB, own port) ---------------
// spring:
//   application:
//     name: order-service
//   datasource:
//     url: jdbc:postgresql://localhost:5432/order_db
//     username: order_user
//     password: order_pass
// server:
//   port: 8082`
        }
      ]
    },
    {
      id: 7,
      title: "microservices architecture and request flow",
      note: [
        {
          interview: `In a Spring Boot microservices system, the client calls the <b>API Gateway</b>, which <b>authenticates</b> the request and <b>routes</b> it using <b>service discovery</b> to the right service. Services call each other <b>synchronously</b> (Feign/RestClient) or <b>asynchronously</b> (Kafka events). Configuration comes from <b>Config Server</b>, resilience from <b>Resilience4j</b>, and every request is traced with a <b>trace id</b> across services.`,
          definition: `The <b>microservices architecture</b> is a set of independent services plus <b>supporting infrastructure</b> (gateway, registry, config, messaging, monitoring) that together deliver one product. The infrastructure handles <b>cross-cutting concerns</b> so each service focuses only on <b>business logic</b>.`,
          text1: `<b>1) Request flow: Place an order</b>
Client (mobile/web)
        ↓
<b>API Gateway</b> (validates JWT, rate limits, routes)
        ↓
<b>order-service</b> (finds service through Eureka)
        ↓ sync call (Feign, with circuit breaker)
<b>product-service</b> (check and reserve stock)
        ↓
<b>order-service</b> saves order as PENDING and publishes <b>OrderCreated</b> event
        ↓ async (Kafka)
<b>payment-service</b> processes payment, publishes <b>PaymentCompleted</b> or <b>PaymentFailed</b>
        ↓ async (Kafka)
<b>order-service</b> marks order CONFIRMED or CANCELLED
<b>notification-service</b> sends email or SMS

<b>2) Synchronous vs Asynchronous</b>
<b>Sync (REST)</b> : caller waits for the response. Simple, but creates <b>temporal coupling</b> (if the callee is down, the caller is affected).
<b>Async (events)</b> : caller publishes and moves on. <b>Loosely coupled and resilient</b>, but eventual consistency and harder debugging.
Rule of thumb: use <b>sync when the response is needed now</b> (stock check), <b>async for side effects</b> (email, payment follow-up, analytics).

<b>3) Infrastructure components and their job</b>
<b>API Gateway</b> : single entry, security, routing, rate limiting.
<b>Service Registry</b> : tracks which instances are alive and their addresses.
<b>Config Server</b> : externalized, environment-specific configuration.
<b>Message Broker</b> : Kafka/RabbitMQ for event-driven communication.
<b>Distributed Tracing</b> : follows one request across services.
<b>Centralized Logging</b> : ELK/Loki so logs from all services are searchable.
<b>Container Orchestration</b> : Kubernetes for deployment, scaling, self-healing.

<b>4) Communication patterns</b>
<b>Request/Response</b> (REST, gRPC)
<b>Publish/Subscribe</b> (Kafka topics)
<b>API Composition</b> (gateway or BFF combines responses from several services)
<b>BFF (Backend For Frontend)</b> : separate gateway layer per client type (web, mobile).

<b>5) The 8 fallacies mindset</b>
The network is <b>not reliable</b>, latency is <b>not zero</b>, bandwidth is <b>not infinite</b>. Every remote call needs a <b>timeout, retry policy and fallback</b>.`,
          code1: `// --------------- Ex1 : Typical multi-module layout ---------------
// ecommerce-platform/
//   ├── eureka-server/
//   ├── config-server/
//   ├── api-gateway/
//   ├── user-service/
//   ├── product-service/
//   ├── order-service/
//   ├── payment-service/
//   ├── notification-service/
//   └── docker-compose.yml

// --------------- Ex2 : Parent pom with Spring Cloud BOM (version management) ---------------
// <dependencyManagement>
//   <dependencies>
//     <dependency>
//       <groupId>org.springframework.cloud</groupId>
//       <artifactId>spring-cloud-dependencies</artifactId>
//       <version>2023.0.3</version>   <!-- pick the release train that matches your Boot version -->
//       <type>pom</type>
//       <scope>import</scope>
//     </dependency>
//   </dependencies>
// </dependencyManagement>

// --------------- Ex3 : order-service orchestrating the flow ---------------
@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;                 // sync call (Feign)
    private final KafkaTemplate<String, OrderCreatedEvent> kafkaTemplate; // async event

    public OrderService(OrderRepository orderRepository,
                        ProductClient productClient,
                        KafkaTemplate<String, OrderCreatedEvent> kafkaTemplate) {
        this.orderRepository = orderRepository;
        this.productClient = productClient;
        this.kafkaTemplate = kafkaTemplate;
    }

    @Transactional
    public OrderResponse placeOrder(OrderRequest request) {
        // 1. sync : check stock from product-service
        ProductResponse product = productClient.getProduct(request.productId());
        if (product.stock() < request.quantity()) {
            throw new OutOfStockException(request.productId());
        }

        // 2. save order as PENDING in own database
        Order order = new Order();
        order.setUserId(request.userId());
        order.setProductId(request.productId());
        order.setQuantity(request.quantity());
        order.setAmount(product.price().multiply(BigDecimal.valueOf(request.quantity())));
        order.setStatus(OrderStatus.PENDING);
        order = orderRepository.save(order);

        // 3. async : publish event, payment-service reacts to it
        kafkaTemplate.send("order-created", order.getId().toString(),
                new OrderCreatedEvent(order.getId(), order.getUserId(), order.getAmount()));

        return OrderResponse.from(order);
    }
}`
        }
      ]
    },
    {
      id: 8,
      title: "service discovery with Eureka and client side load balancing",
      note: [
        {
          interview: `<b>Service discovery</b> lets services find each other <b>by name instead of hardcoded IP and port</b>, because instances in the cloud are dynamic. Each service <b>registers itself</b> with the <b>Eureka Server</b> and sends <b>heartbeats</b>. A caller fetches the registry and uses <b>Spring Cloud LoadBalancer</b> (client-side load balancing) to pick an instance. On <b>Kubernetes</b>, the platform's own DNS and Services can replace Eureka.`,
          definition: `A <b>Service Registry</b> (Eureka) is a database of <b>service names and their live instances</b>. <b>Client-side load balancing</b> means the caller itself chooses which instance to call (round-robin by default), as opposed to a central load balancer.`,
          text1: `<b>1) Why do we need it?</b>
Instances are created and destroyed by autoscaling, so <b>IPs keep changing</b>. Hardcoding <b>http://192.168.1.10:8081</b> breaks easily.

<b>2) How it works</b>
1. product-service starts and <b>registers</b> with Eureka as <b>PRODUCT-SERVICE</b>.
2. It sends a <b>heartbeat every 30 seconds</b> (default). If heartbeats stop, Eureka <b>removes</b> the instance after the lease expires.
3. order-service <b>fetches and caches</b> the registry locally.
4. When order-service calls <b>http://product-service/...</b>, <b>Spring Cloud LoadBalancer</b> picks one healthy instance.

<b>3) Important points</b>
Netflix <b>Ribbon</b> and <b>Hystrix</b> are removed. Use <b>Spring Cloud LoadBalancer</b> and <b>Resilience4j</b>.
Eureka is <b>AP in CAP</b> (availability over consistency), so the registry can be briefly stale. This is why <b>retries and timeouts</b> are still needed.
In production run <b>multiple Eureka servers</b> that replicate to each other.
<b>Self-preservation mode</b> : if too many heartbeats are missed at once, Eureka stops evicting instances to avoid wiping the registry during a network issue.
Alternatives: <b>Consul, Zookeeper, Kubernetes native discovery</b>.

<b>4) Dependencies</b>
Server : <b>spring-cloud-starter-netflix-eureka-server</b>
Client : <b>spring-cloud-starter-netflix-eureka-client</b>
Load balancer : <b>spring-cloud-starter-loadbalancer</b>`,
          code1: `// --------------- Ex1 : Eureka Server ---------------
@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}

// application.yml (eureka-server)
// server:
//   port: 8761
// eureka:
//   client:
//     register-with-eureka: false   # server should not register itself
//     fetch-registry: false

// --------------- Ex2 : Eureka Client (product-service) ---------------
// application.yml
// spring:
//   application:
//     name: product-service          # this name is used for discovery
// server:
//   port: 0                          # random port, so many instances can run on one machine
// eureka:
//   client:
//     service-url:
//       defaultZone: http://localhost:8761/eureka
//   instance:
//     instance-id: product-service:{{ '' }}random.value
//     prefer-ip-address: true

// --------------- Ex3 : Calling by service name with load balancing (RestClient) ---------------
@Configuration
public class RestClientConfig {

    @Bean
    @LoadBalanced                       // resolves "product-service" through the registry
    public RestClient.Builder restClientBuilder() {
        return RestClient.builder();
    }
}

@Component
public class ProductRestClient {

    private final RestClient restClient;

    public ProductRestClient(RestClient.Builder builder) {
        this.restClient = builder.baseUrl("http://product-service").build();
    }

    public ProductResponse getProduct(Long id) {
        return restClient.get()
                .uri("/api/products/{id}", id)
                .retrieve()
                .body(ProductResponse.class);
    }
}

// --------------- Ex4 : Discover instances manually ---------------
@RestController
public class DiscoveryDemoController {

    private final DiscoveryClient discoveryClient;

    public DiscoveryDemoController(DiscoveryClient discoveryClient) {
        this.discoveryClient = discoveryClient;
    }

    @GetMapping("/instances")
    public List<String> instances() {
        return discoveryClient.getInstances("product-service").stream()
                .map(i -> i.getHost() + ":" + i.getPort())
                .toList();
    }
}`
        }
      ]
    },
    {
      id: 9,
      title: "API gateway with Spring Cloud Gateway",
      note: [
        {
          interview: `The <b>API Gateway</b> is the <b>single entry point</b> for all clients. <b>Spring Cloud Gateway</b> (built on <b>Spring WebFlux / Netty, non-blocking</b>) handles <b>routing, authentication, rate limiting, CORS, logging, circuit breaking and request/response transformation</b>. It works with Eureka using the <b>lb://service-name</b> URI.`,
          definition: `Spring Cloud Gateway is built on three concepts: <b>Route</b> (id + destination URI + predicates + filters), <b>Predicate</b> (condition that matches a request, e.g., Path, Method, Header), and <b>Filter</b> (modifies the request or response before or after the call).`,
          text1: `<b>1) Why a gateway?</b>
Clients should not know about 10 different services and ports. The gateway gives <b>one URL</b> and handles <b>cross-cutting concerns</b> in one place.

<b>2) Responsibilities</b>
<b>Routing</b> : /api/orders/** goes to order-service.
<b>Security</b> : validate <b>JWT</b> once at the edge.
<b>Rate limiting</b> : protect services from abuse (Redis based).
<b>Circuit breaker and fallback</b> at the edge.
<b>CORS, SSL termination, request logging, correlation id</b>.
<b>Aggregation</b> (BFF pattern) when a screen needs data from several services.

<b>3) Types of filters</b>
<b>Gateway filters</b> : per route (AddRequestHeader, StripPrefix, CircuitBreaker, RequestRateLimiter, Retry).
<b>Global filters</b> : apply to <b>all routes</b> (authentication, logging).
Filters run in <b>pre</b> phase (before forwarding) and <b>post</b> phase (after response).

<b>4) Important points</b>
Gateway is <b>reactive</b>, so do not use blocking code (like JDBC or Thread.sleep) in its filters.
Do not put <b>business logic</b> in the gateway.
The gateway itself is a <b>single point of failure</b>, so run <b>multiple instances</b> behind a load balancer.
In recent Spring Cloud releases the property prefix moved under <b>spring.cloud.gateway.server.webflux</b>, so check the docs for your Spring Cloud version.

<b>5) Gateway vs Load balancer</b>
A load balancer only <b>distributes traffic</b>. A gateway understands <b>HTTP paths, security and business-level routing</b>.`,
          code1: `// --------------- Ex1 : Route configuration (application.yml) ---------------
// spring:
//   application:
//     name: api-gateway
//   cloud:
//     gateway:
//       routes:
//         - id: order-service
//           uri: lb://order-service              # resolved through Eureka
//           predicates:
//             - Path=/api/orders/**
//           filters:
//             - name: CircuitBreaker
//               args:
//                 name: orderCB
//                 fallbackUri: forward:/fallback/orders
//             - name: Retry
//               args:
//                 retries: 2
//                 methods: GET
//         - id: product-service
//           uri: lb://product-service
//           predicates:
//             - Path=/api/products/**
//           filters:
//             - AddRequestHeader=X-Gateway, api-gateway
// server:
//   port: 8080

// --------------- Ex2 : Fallback endpoint in gateway ---------------
@RestController
public class FallbackController {

    @GetMapping("/fallback/orders")
    public ResponseEntity<Map<String, String>> orderFallback() {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of("message", "Order service is busy, please try again later"));
    }
}

// --------------- Ex3 : Global filter (JWT check and correlation id) ---------------
@Component
public class AuthGlobalFilter implements GlobalFilter, Ordered {

    private final JwtUtil jwtUtil;

    public AuthGlobalFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        String path = exchange.getRequest().getURI().getPath();

        // public endpoints skip authentication
        if (path.startsWith("/api/auth/")) {
            return chain.filter(exchange);
        }

        String header = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
        if (header == null || !header.startsWith("Bearer ")) {
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }

        try {
            String userId = jwtUtil.validateAndGetUserId(header.substring(7));
            ServerHttpRequest mutated = exchange.getRequest().mutate()
                    .header("X-User-Id", userId)
                    .header("X-Correlation-Id", UUID.randomUUID().toString())
                    .build();
            return chain.filter(exchange.mutate().request(mutated).build());
        } catch (Exception e) {
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }
    }

    @Override
    public int getOrder() {
        return -1;   // run early
    }
}

// --------------- Ex4 : Route defined in Java (alternative to YAML) ---------------
@Configuration
public class GatewayRoutes {

    @Bean
    public RouteLocator routes(RouteLocatorBuilder builder) {
        return builder.routes()
                .route("user-service", r -> r.path("/api/users/**")
                        .filters(f -> f.addRequestHeader("X-Source", "gateway"))
                        .uri("lb://user-service"))
                .build();
    }
}`
        }
      ]
    },
    {
      id: 10,
      title: "inter service communication (Feign, RestClient, Kafka)",
      note: [
        {
          interview: `Microservices communicate <b>synchronously</b> using <b>REST (OpenFeign / RestClient / WebClient)</b> or <b>gRPC</b>, and <b>asynchronously</b> using a <b>message broker like Kafka or RabbitMQ</b>. Use <b>sync</b> when you need the answer immediately and <b>async</b> for decoupling, side effects, and high throughput. Always configure <b>timeouts</b>, because default timeouts can block threads and cause <b>cascading failures</b>.`,
          definition: `<b>OpenFeign</b> is a <b>declarative HTTP client</b>: you write an interface with annotations and Spring generates the implementation, integrated with Eureka, LoadBalancer and Resilience4j. <b>RestClient</b> (Spring 6.1 / Boot 3.2+) is the modern <b>synchronous fluent client</b> replacing RestTemplate. <b>WebClient</b> is the <b>reactive</b> client.`,
          text1: `<b>1) Choosing a client</b>
<b>OpenFeign</b> : most readable for service-to-service calls.
<b>RestClient</b> : modern, fluent, blocking. Good default in new Boot 3.2+ projects.
<b>RestTemplate</b> : legacy, in maintenance mode.
<b>WebClient</b> : non-blocking, for reactive stacks.
<b>gRPC</b> : binary, fast, contract-first, good for internal high-throughput calls.

<b>2) Synchronous communication problems</b>
<b>Temporal coupling</b> : if product-service is slow, order-service threads wait.
<b>Cascading failure</b> : slow service A exhausts threads of B, then C.
<b>Chatty calls</b> : too many small calls increase latency.
Fix with <b>timeouts, retries, circuit breaker, bulkhead, caching</b>, and reduce calls (batch APIs).

<b>3) Asynchronous communication with Kafka</b>
<b>Producer</b> publishes an event to a <b>topic</b>.
<b>Consumer group</b> processes it. Messages with the <b>same key go to the same partition</b>, which keeps <b>ordering per key</b>.
Consumers must be <b>idempotent</b> because delivery is usually <b>at-least-once</b>.
Use a <b>Dead Letter Topic (DLT)</b> for messages that keep failing.

<b>4) Event types</b>
<b>Event notification</b> : "OrderCreated" with minimal data.
<b>Event-carried state transfer</b> : event contains the data consumers need, so they do not call back.
<b>Command</b> : "ProcessPayment" (a request to do something).

<b>5) Best practices</b>
Always set <b>connect and read timeouts</b>.
Pass <b>correlation id and JWT</b> to downstream calls.
Use <b>DTOs</b>, never share entity classes between services.
Version your APIs (/v1/...) and events.
Prefer <b>backward-compatible</b> changes (add fields, do not remove).`,
          code1: `// --------------- Ex1 : OpenFeign client (order-service calls product-service) ---------------
@EnableFeignClients
@SpringBootApplication
public class OrderServiceApplication { }

@FeignClient(name = "product-service", fallbackFactory = ProductClientFallbackFactory.class)
public interface ProductClient {

    @GetMapping("/api/products/{id}")
    ProductResponse getProduct(@PathVariable("id") Long id);

    @PutMapping("/api/products/{id}/reserve")
    void reserveStock(@PathVariable("id") Long id, @RequestParam("qty") int qty);
}

@Component
public class ProductClientFallbackFactory implements FallbackFactory<ProductClient> {
    @Override
    public ProductClient create(Throwable cause) {
        return new ProductClient() {
            @Override
            public ProductResponse getProduct(Long id) {
                throw new ServiceUnavailableException("product-service unavailable: " + cause.getMessage());
            }
            @Override
            public void reserveStock(Long id, int qty) {
                throw new ServiceUnavailableException("cannot reserve stock now");
            }
        };
    }
}

// application.yml
// spring:
//   cloud:
//     openfeign:
//       circuitbreaker:
//         enabled: true
//       client:
//         config:
//           default:
//             connect-timeout: 2000
//             read-timeout: 3000

// --------------- Ex2 : Propagate JWT to downstream service ---------------
@Component
public class FeignAuthInterceptor implements RequestInterceptor {
    @Override
    public void apply(RequestTemplate template) {
        ServletRequestAttributes attrs =
                (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attrs != null) {
            String auth = attrs.getRequest().getHeader(HttpHeaders.AUTHORIZATION);
            if (auth != null) {
                template.header(HttpHeaders.AUTHORIZATION, auth);
            }
        }
    }
}

// --------------- Ex3 : Kafka producer (order-service) ---------------
public record OrderCreatedEvent(Long orderId, Long userId, BigDecimal amount) { }

// application.yml
// spring:
//   kafka:
//     bootstrap-servers: localhost:9092
//     producer:
//       key-serializer: org.apache.kafka.common.serialization.StringSerializer
//       value-serializer: org.springframework.kafka.support.serializer.JsonSerializer
//       acks: all
//       properties:
//         enable.idempotence: true

@Service
public class OrderEventPublisher {

    private final KafkaTemplate<String, OrderCreatedEvent> kafkaTemplate;

    public OrderEventPublisher(KafkaTemplate<String, OrderCreatedEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publish(OrderCreatedEvent event) {
        // key = orderId keeps all events of one order in the same partition (ordering)
        kafkaTemplate.send("order-created", event.orderId().toString(), event);
    }
}

// --------------- Ex4 : Kafka consumer (payment-service) with retry and DLT ---------------
@Service
public class PaymentEventListener {

    private final PaymentService paymentService;

    public PaymentEventListener(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @RetryableTopic(attempts = "4", backoff = @Backoff(delay = 1000, multiplier = 2.0))
    @KafkaListener(topics = "order-created", groupId = "payment-group")
    public void onOrderCreated(OrderCreatedEvent event) {
        paymentService.processPayment(event);   // must be idempotent
    }

    @DltHandler
    public void handleDlt(OrderCreatedEvent event) {
        // alert, store for manual replay
        System.out.println("Moved to DLT: " + event);
    }
}`
        }
      ]
    },
    {
      id: 11,
      title: "centralized configuration with Spring Cloud Config",
      note: [
        {
          interview: `<b>Spring Cloud Config Server</b> provides <b>centralized, externalized configuration</b> for all microservices, usually backed by a <b>Git repository</b>. Services fetch their config at startup using <b>spring.config.import</b>. It supports <b>profiles (dev, qa, prod)</b>, <b>encryption of secrets</b>, and <b>refresh without restart</b> using <b>@RefreshScope</b> and Spring Cloud Bus. On Kubernetes, <b>ConfigMaps and Secrets</b> or <b>Vault</b> are common alternatives.`,
          definition: `<b>Externalized configuration</b> means configuration lives <b>outside the application jar</b>, following the <b>12-factor app</b> principle (store config in the environment). The Config Server serves properties over HTTP as <b>/{application}/{profile}/{label}</b>.`,
          text1: `<b>1) Why do we need it?</b>
With 20 services across dev, QA and prod, editing <b>application.yml in each service</b> is error-prone. Central config gives <b>one place, versioned in Git, with audit history</b>.

<b>2) How it works</b>
1. Config repo contains files like <b>order-service.yml</b>, <b>order-service-prod.yml</b>, <b>application.yml</b> (common to all).
2. <b>Config Server</b> reads the Git repo.
3. At startup, <b>order-service</b> asks the server for <b>order-service + active profile</b> config.
4. Properties are merged with <b>profile-specific values overriding</b> general ones.

<b>3) Refresh without restart</b>
Annotate beans with <b>@RefreshScope</b>, then call <b>POST /actuator/refresh</b>. For all instances at once use <b>Spring Cloud Bus</b> (Kafka/RabbitMQ) with <b>/actuator/busrefresh</b>, or a Git webhook.

<b>4) Secrets</b>
Never store <b>plain passwords</b> in Git. Use <b>encrypted values ({cipher}...)</b>, <b>HashiCorp Vault</b>, or <b>Kubernetes Secrets</b>.

<b>5) Config precedence (high to low, simplified)</b>
Command line arguments, then <b>environment variables</b>, then external config files, then jar application.yml. This is why Docker or Kubernetes can <b>override</b> any property using environment variables.

<b>6) Senior notes</b>
Config Server is another component to keep <b>highly available</b>. Use <b>fail-fast and retry</b> so services do not start with wrong config. If you deploy on Kubernetes, ConfigMaps plus Secrets can <b>replace</b> Config Server and reduce infrastructure.`,
          code1: `// --------------- Ex1 : Config Server ---------------
@SpringBootApplication
@EnableConfigServer
public class ConfigServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApplication.class, args);
    }
}

// application.yml (config-server)
// server:
//   port: 8888
// spring:
//   cloud:
//     config:
//       server:
//         git:
//           uri: https://github.com/your-org/ecommerce-config
//           default-label: main
//           clone-on-start: true

// --------------- Ex2 : Config repository files ---------------
// application.yml              -> common for all services
// order-service.yml            -> default for order-service
// order-service-dev.yml
// order-service-prod.yml       -> prod overrides (pool size, URLs)

// order-service-prod.yml
// order:
//   max-items-per-order: 50
//   payment-timeout-seconds: 20
// spring:
//   datasource:
//     hikari:
//       maximum-pool-size: 30

// --------------- Ex3 : Config Client (order-service application.yml) ---------------
// spring:
//   application:
//     name: order-service
//   profiles:
//     active: dev
//   config:
//     import: "optional:configserver:http://localhost:8888"
//   cloud:
//     config:
//       fail-fast: true
// management:
//   endpoints:
//     web:
//       exposure:
//         include: health,info,refresh

// --------------- Ex4 : Using config values and refresh ---------------
@Component
@RefreshScope
public class OrderRules {

    @Value("\${order.max-items-per-order:10}")
    private int maxItemsPerOrder;

    public void validate(int items) {
        if (items > maxItemsPerOrder) {
            throw new IllegalArgumentException("Max items allowed: " + maxItemsPerOrder);
        }
    }
}

// Type-safe alternative (preferred)
@ConfigurationProperties(prefix = "order")
public record OrderProperties(int maxItemsPerOrder, int paymentTimeoutSeconds) { }

// Refresh at runtime:
// POST http://localhost:8082/actuator/refresh`
        }
      ]
    },
    {
      id: 12,
      title: "resilience patterns with Resilience4j",
      note: [
        {
          interview: `<b>Resilience4j</b> is the standard library for fault tolerance in Spring Boot microservices. Key patterns: <b>Circuit Breaker</b> (stop calling a failing service), <b>Retry</b> (retry transient failures with backoff), <b>Rate Limiter</b>, <b>Bulkhead</b> (isolate resources), <b>Time Limiter</b> (timeout), and <b>Fallback</b>. They prevent <b>cascading failures</b> and keep the system <b>partially available</b>.`,
          definition: `A <b>Circuit Breaker</b> monitors calls and has three states: <b>CLOSED</b> (normal), <b>OPEN</b> (calls fail fast without hitting the service), and <b>HALF_OPEN</b> (a few trial calls to test recovery). It opens when the <b>failure rate or slow-call rate crosses a threshold</b>.`,
          text1: `<b>1) Circuit breaker states</b>
<b>CLOSED</b> : requests pass. Failures are counted in a sliding window.
<b>OPEN</b> : failure rate above threshold, so calls <b>fail immediately</b> (fallback runs). Stays open for <b>waitDurationInOpenState</b>.
<b>HALF_OPEN</b> : allows <b>permittedNumberOfCallsInHalfOpenState</b> trial calls. If they succeed it goes <b>CLOSED</b>, otherwise <b>OPEN</b> again.

<b>2) Real time example</b>
Payment gateway is down. Without a circuit breaker every order request waits 30 seconds, threads pile up and <b>order-service dies too</b>. With it, after a few failures the circuit opens and users instantly get <b>"Payment temporarily unavailable, order saved, we will retry"</b>.

<b>3) Patterns summary</b>
<b>Retry</b> : for <b>transient</b> errors (timeouts, 503). Use <b>exponential backoff + jitter</b>. Only retry <b>idempotent</b> operations.
<b>Circuit Breaker</b> : protects from <b>sustained</b> failures.
<b>Bulkhead</b> : limits concurrent calls per dependency so one slow service cannot use all threads.
<b>Rate Limiter</b> : limits calls per time period.
<b>Time Limiter</b> : cancels calls that take too long.
<b>Fallback</b> : cached value, default value, or friendly error.

<b>4) Order of aspects</b>
By default: <b>Retry ( CircuitBreaker ( RateLimiter ( TimeLimiter ( Bulkhead ( function ) ) ) ) )</b>. Retry is outermost, so each retry attempt is counted by the circuit breaker.

<b>5) Senior notes</b>
Fallback method must have the <b>same return type</b> and an <b>extra Throwable parameter</b>.
Do not retry <b>non-idempotent</b> POST payments without an <b>idempotency key</b>.
Monitor circuit state using <b>Actuator and Micrometer metrics</b> (resilience4j_circuitbreaker_state).
Combine with <b>sensible timeouts</b>, because a circuit breaker without timeout still waits.`,
          code1: `// --------------- Ex1 : Dependency ---------------
// spring-boot-starter-aop
// spring-cloud-starter-circuitbreaker-resilience4j   (or resilience4j-spring-boot3)
// spring-boot-starter-actuator

// --------------- Ex2 : Configuration (application.yml) ---------------
// resilience4j:
//   circuitbreaker:
//     instances:
//       paymentService:
//         sliding-window-type: COUNT_BASED
//         sliding-window-size: 10
//         minimum-number-of-calls: 5
//         failure-rate-threshold: 50              # open if 50 percent fail
//         wait-duration-in-open-state: 10s
//         permitted-number-of-calls-in-half-open-state: 3
//         slow-call-duration-threshold: 2s
//         slow-call-rate-threshold: 80
//   retry:
//     instances:
//       paymentService:
//         max-attempts: 3
//         wait-duration: 500ms
//         enable-exponential-backoff: true
//         exponential-backoff-multiplier: 2
//         retry-exceptions:
//           - java.io.IOException
//           - java.util.concurrent.TimeoutException
//   bulkhead:
//     instances:
//       paymentService:
//         max-concurrent-calls: 20
//   ratelimiter:
//     instances:
//       paymentService:
//         limit-for-period: 50
//         limit-refresh-period: 1s
//         timeout-duration: 0

// --------------- Ex3 : Using annotations ---------------
@Service
public class PaymentGatewayClient {

    private final RestClient restClient;

    public PaymentGatewayClient(RestClient.Builder builder) {
        this.restClient = builder.baseUrl("https://payments.example.com").build();
    }

    @CircuitBreaker(name = "paymentService", fallbackMethod = "paymentFallback")
    @Retry(name = "paymentService")
    @Bulkhead(name = "paymentService")
    public PaymentResponse charge(PaymentRequest request) {
        return restClient.post()
                .uri("/charge")
                .header("Idempotency-Key", request.idempotencyKey())   // safe retries
                .body(request)
                .retrieve()
                .body(PaymentResponse.class);
    }

    // same return type + Throwable parameter
    private PaymentResponse paymentFallback(PaymentRequest request, Throwable ex) {
        return new PaymentResponse(request.orderId(), "PENDING",
                "Payment service unavailable, will retry later");
    }
}

// --------------- Ex4 : Listening to circuit breaker state changes ---------------
@Component
public class CircuitBreakerEventLogger {

    public CircuitBreakerEventLogger(CircuitBreakerRegistry registry) {
        registry.circuitBreaker("paymentService").getEventPublisher()
                .onStateTransition(e ->
                        System.out.println("Circuit state changed: " + e.getStateTransition()));
    }
}

// --------------- Ex5 : Expose health of circuit breakers ---------------
// management:
//   health:
//     circuitbreakers:
//       enabled: true
//   endpoints:
//     web:
//       exposure:
//         include: health,circuitbreakers,metrics`
        }
      ]
    },
    {
      id: 13,
      title: "data management, distributed transactions, saga and outbox pattern",
      note: [
        {
          interview: `In microservices each service has its <b>own database</b>, so a <b>local ACID @Transactional cannot span services</b>. We use <b>eventual consistency</b> with the <b>Saga pattern</b> (a sequence of local transactions with <b>compensating actions</b> on failure), the <b>Transactional Outbox pattern</b> (reliably publish events), and <b>idempotent consumers</b>. Two-phase commit (2PC/XA) is generally avoided because it is slow and reduces availability.`,
          definition: `<b>Saga</b> : a long-running business transaction made of <b>local transactions</b> in different services. If one step fails, previous steps are undone by <b>compensating transactions</b> (e.g., refund payment, release stock). Two styles: <b>Choreography</b> (services react to events) and <b>Orchestration</b> (a central coordinator tells services what to do).`,
          text1: `<b>1) Real time example: Place order saga</b>
1. order-service creates order as <b>PENDING</b> and publishes <b>OrderCreated</b>.
2. payment-service charges the user and publishes <b>PaymentCompleted</b> or <b>PaymentFailed</b>.
3. On PaymentCompleted, product-service <b>reduces stock</b> and publishes <b>StockReserved</b>.
4. order-service marks the order <b>CONFIRMED</b>.
<b>Failure case</b> : if stock reservation fails after payment, payment-service receives <b>StockFailed</b> and runs the compensation <b>refund</b>, then order becomes <b>CANCELLED</b>.

<b>2) Choreography vs Orchestration</b>
<b>Choreography</b> : no central brain, services listen to events. Simple for few steps, but hard to follow when flows grow.
<b>Orchestration</b> : one orchestrator (e.g., an OrderSagaOrchestrator, or tools like <b>Temporal, Camunda, Axon</b>) controls steps and compensation. Easier to monitor and change.

<b>3) The dual write problem</b>
Saving to DB and sending to Kafka are <b>two separate operations</b>. If the app crashes between them, the DB has the order but the event is lost. 

<b>4) Transactional Outbox pattern (solution)</b>
In the <b>same local DB transaction</b>, save the business data <b>and</b> an <b>outbox row</b>. A separate <b>relay</b> (a scheduler, or <b>CDC with Debezium</b>) reads the outbox and publishes to Kafka, then marks it sent. This gives <b>at-least-once</b> delivery without losing events.

<b>5) Idempotent consumer</b>
Because messages can be delivered <b>more than once</b>, store processed <b>event ids</b> (or use a unique constraint) so processing the same event twice has <b>no extra effect</b>. For REST payments use an <b>Idempotency-Key</b> header.

<b>6) Other data patterns</b>
<b>Database per service</b> : no shared tables, no cross-service JOINs.
<b>API composition</b> : fetch data from services and combine it in memory (gateway or BFF).
<b>CQRS</b> : separate <b>write model</b> and <b>read model</b> (read DB built from events) for fast queries across services.
<b>Event Sourcing</b> : store changes as a sequence of events instead of current state.
<b>Data duplication is acceptable</b> : e.g., order-service stores productName and price at order time (snapshot).

<b>7) Why not 2PC?</b>
Blocks resources, needs all participants available, poor scalability, and many brokers and NoSQL stores do not support XA.`,
          code1: `// --------------- Ex1 : Outbox entity ---------------
@Entity
@Table(name = "outbox_event")
public class OutboxEvent {
    @Id
    private UUID id = UUID.randomUUID();
    private String aggregateType;     // "ORDER"
    private String aggregateId;       // order id (used as Kafka key)
    private String eventType;         // "OrderCreated"
    @Column(columnDefinition = "TEXT")
    private String payload;           // JSON
    private boolean sent = false;
    private Instant createdAt = Instant.now();
    // getters and setters
}

// --------------- Ex2 : Save order and outbox in ONE local transaction ---------------
@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OutboxRepository outboxRepository;
    private final ObjectMapper objectMapper;

    public OrderService(OrderRepository orderRepository,
                        OutboxRepository outboxRepository,
                        ObjectMapper objectMapper) {
        this.orderRepository = orderRepository;
        this.outboxRepository = outboxRepository;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public Order createOrder(OrderRequest request) throws JsonProcessingException {
        Order order = new Order();
        order.setUserId(request.userId());
        order.setAmount(request.amount());
        order.setStatus(OrderStatus.PENDING);
        order = orderRepository.save(order);

        OutboxEvent event = new OutboxEvent();
        event.setAggregateType("ORDER");
        event.setAggregateId(order.getId().toString());
        event.setEventType("OrderCreated");
        event.setPayload(objectMapper.writeValueAsString(
                new OrderCreatedEvent(order.getId(), order.getUserId(), order.getAmount())));
        outboxRepository.save(event);       // same transaction, so both or neither

        return order;
    }
}

// --------------- Ex3 : Outbox relay (scheduler publishes pending events) ---------------
@Component
public class OutboxRelay {

    private final OutboxRepository outboxRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public OutboxRelay(OutboxRepository outboxRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.outboxRepository = outboxRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    @Scheduled(fixedDelay = 2000)
    @Transactional
    public void publishPending() {
        List<OutboxEvent> events = outboxRepository.findTop100BySentFalseOrderByCreatedAt();
        for (OutboxEvent e : events) {
            kafkaTemplate.send("order-events", e.getAggregateId(), e.getPayload());
            e.setSent(true);
        }
    }
}
// In production, prefer Debezium CDC or ShedLock so only one instance relays.

// --------------- Ex4 : Idempotent consumer (payment-service) ---------------
@Entity
@Table(name = "processed_event")
public class ProcessedEvent {
    @Id
    private String eventId;     // primary key makes duplicate insert fail
}

@Service
public class PaymentSagaHandler {

    private final ProcessedEventRepository processedRepo;
    private final PaymentService paymentService;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    public PaymentSagaHandler(ProcessedEventRepository processedRepo,
                              PaymentService paymentService,
                              KafkaTemplate<String, Object> kafkaTemplate) {
        this.processedRepo = processedRepo;
        this.paymentService = paymentService;
        this.kafkaTemplate = kafkaTemplate;
    }

    @KafkaListener(topics = "order-events", groupId = "payment-group")
    @Transactional
    public void handle(OrderCreatedEvent event) {
        String eventId = "order-created-" + event.orderId();
        if (processedRepo.existsById(eventId)) {
            return;                                   // duplicate, ignore
        }
        try {
            paymentService.charge(event.userId(), event.amount());
            kafkaTemplate.send("payment-events", event.orderId().toString(),
                    new PaymentCompletedEvent(event.orderId()));
        } catch (Exception ex) {
            kafkaTemplate.send("payment-events", event.orderId().toString(),
                    new PaymentFailedEvent(event.orderId(), ex.getMessage()));
        }
        ProcessedEvent processed = new ProcessedEvent();
        processed.setEventId(eventId);
        processedRepo.save(processed);
    }
}

// --------------- Ex5 : Order service reacts to saga result (compensation = cancel) ---------------
@Service
public class OrderSagaListener {

    private final OrderRepository orderRepository;

    public OrderSagaListener(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @KafkaListener(topics = "payment-events", groupId = "order-group")
    @Transactional
    public void onPaymentEvent(PaymentResultEvent event) {
        Order order = orderRepository.findById(event.orderId()).orElseThrow();
        order.setStatus(event.success() ? OrderStatus.CONFIRMED : OrderStatus.CANCELLED);
    }
}`
        }
      ]
    },
    {
      id: 14,
      title: "microservices security with JWT, OAuth2 and Keycloak",
      note: [
        {
          interview: `Microservices security uses <b>OAuth2 / OpenID Connect</b> with an <b>Identity Provider (Keycloak, Okta, Auth0)</b> that issues <b>JWT access tokens</b>. The <b>API Gateway</b> validates the token at the edge, and each service acts as an <b>OAuth2 Resource Server</b> that validates the JWT <b>again (zero trust)</b> and enforces <b>role/scope based authorization</b>. Tokens are <b>propagated</b> between services, and <b>service-to-service</b> calls can use the <b>client credentials</b> flow. Secrets live in <b>Vault or Kubernetes Secrets</b>.`,
          definition: `A <b>JWT (JSON Web Token)</b> has three parts, <b>header.payload.signature</b>. It is <b>stateless</b>: services verify the signature using the identity provider's <b>public key (JWKS endpoint)</b> without calling it for every request. The payload carries <b>claims</b> like subject (sub), roles, scopes and expiry (exp).`,
          text1: `<b>1) Authentication flow</b>
1. User logs in to <b>Keycloak</b> (Authorization Code flow with PKCE for web and mobile).
2. Keycloak returns an <b>access token (short lived, e.g., 5 to 15 min)</b> and a <b>refresh token</b>.
3. Client calls the gateway with <b>Authorization: Bearer token</b>.
4. Gateway and services validate <b>signature, expiry, issuer, audience</b>.
5. Service reads <b>roles/claims</b> and authorizes with <b>@PreAuthorize</b>.

<b>2) OAuth2 grant types to know</b>
<b>Authorization Code + PKCE</b> : user login for web, SPA, mobile.
<b>Client Credentials</b> : <b>service-to-service</b>, no user.
<b>Password grant</b> : deprecated, avoid.
<b>Refresh Token</b> : get a new access token without logging in again.

<b>3) Token propagation vs token exchange</b>
<b>Propagation</b> : forward the user's token to downstream services (simple).
<b>Client credentials</b> : service calls with its <b>own identity</b> for background jobs.
<b>Token exchange</b> : swap the user token for a narrower one for the downstream service.

<b>4) Best practices</b>
<b>Zero trust</b> : never trust a request just because it came from inside the network. Validate tokens in each service.
Use <b>HTTPS everywhere</b>, and <b>mTLS</b> between services (service mesh like Istio).
Keep tokens <b>short lived</b>, validate <b>aud and iss</b>.
Do <b>not</b> store sensitive data in JWT payload (it is only encoded, not encrypted).
Hide internal services from public, only the <b>gateway is exposed</b>.
<b>Rate limiting</b>, <b>input validation</b>, and <b>secrets management</b>.
Handle JWT <b>revocation</b> using short expiry, or a token blacklist for logout.

<b>5) Authentication vs Authorization</b>
<b>Authentication</b> : who are you? (login, token validity)
<b>Authorization</b> : what are you allowed to do? (roles, scopes, permissions)`,
          code1: `// --------------- Ex1 : Resource server dependency ---------------
// spring-boot-starter-oauth2-resource-server
// spring-boot-starter-security

// application.yml (each service)
// spring:
//   security:
//     oauth2:
//       resourceserver:
//         jwt:
//           issuer-uri: http://localhost:8180/realms/ecommerce   # Keycloak realm

// --------------- Ex2 : Security configuration (Boot 3, lambda DSL) ---------------
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())    // stateless API using bearer tokens
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health/**").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products/**").hasAnyRole("USER", "ADMIN")
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(oauth -> oauth
                .jwt(jwt -> jwt.jwtAuthenticationConverter(jwtAuthConverter())));
        return http.build();
    }

    // Keycloak puts roles in realm_access.roles, so map them to Spring authorities
    private Converter<Jwt, AbstractAuthenticationToken> jwtAuthConverter() {
        return jwt -> {
            Map<String, Object> realmAccess = jwt.getClaim("realm_access");
            Collection<String> roles = realmAccess == null
                    ? List.of()
                    : (Collection<String>) realmAccess.getOrDefault("roles", List.of());
            Collection<GrantedAuthority> authorities = roles.stream()
                    .map(r -> new SimpleGrantedAuthority("ROLE_" + r.toUpperCase()))
                    .collect(Collectors.toList());
            return new JwtAuthenticationToken(jwt, authorities);
        };
    }
}

// --------------- Ex3 : Method level authorization ---------------
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('USER')")
    public OrderResponse getMyOrder(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
        String userId = jwt.getSubject();          // user id from token
        return orderService.getOrderForUser(id, userId);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteOrder(@PathVariable Long id) {
        orderService.delete(id);
    }
}

// --------------- Ex4 : Service to service with client credentials ---------------
// spring:
//   security:
//     oauth2:
//       client:
//         registration:
//           order-service-client:
//             provider: keycloak
//             client-id: order-service
//             client-secret: change-me-use-vault
//             authorization-grant-type: client_credentials
//         provider:
//           keycloak:
//             token-uri: http://localhost:8180/realms/ecommerce/protocol/openid-connect/token

@Configuration
public class OAuthRestClientConfig {

    @Bean
    public RestClient inventoryClient(OAuth2AuthorizedClientManager manager) {
        return RestClient.builder()
                .baseUrl("http://inventory-service")
                .requestInterceptor((request, body, execution) -> {
                    OAuth2AuthorizeRequest authRequest = OAuth2AuthorizeRequest
                            .withClientRegistrationId("order-service-client")
                            .principal("order-service")
                            .build();
                    OAuth2AuthorizedClient client = manager.authorize(authRequest);
                    request.getHeaders().setBearerAuth(client.getAccessToken().getTokenValue());
                    return execution.execute(request, body);
                })
                .build();
    }
}`
        }
      ]
    },
    {
      id: 15,
      title: "observability: logging, metrics and distributed tracing",
      note: [
        {
          interview: `<b>Observability</b> has three pillars: <b>Logs</b> (what happened), <b>Metrics</b> (how the system is behaving, numbers over time), and <b>Traces</b> (the path of one request across services). In Spring Boot 3, <b>Actuator + Micrometer</b> expose metrics (Prometheus, Grafana), <b>Micrometer Tracing</b> (replacement of Spring Cloud Sleuth) with <b>OpenTelemetry/Zipkin</b> gives <b>traceId and spanId</b>, and logs are shipped to <b>ELK or Loki</b> with the traceId so one request can be followed across all services.`,
          definition: `A <b>trace</b> represents one end-to-end request and has a <b>traceId</b>. Each hop (service call, DB call) is a <b>span</b> with a <b>spanId</b>. The traceId is passed between services in HTTP headers (W3C <b>traceparent</b>) and Kafka headers, so logs and timing from different services can be <b>correlated</b>.`,
          text1: `<b>1) Three pillars</b>
<b>Logging</b> : structured (JSON) logs with traceId, userId, orderId. Centralized in <b>ELK (Elasticsearch, Logstash, Kibana)</b> or <b>Grafana Loki</b>.
<b>Metrics</b> : request rate, error rate, latency (p95, p99), JVM memory, GC, DB pool, Kafka consumer lag. Collected by <b>Prometheus</b>, shown in <b>Grafana</b>, alerts on thresholds.
<b>Tracing</b> : find <b>which service is slow</b> in a request chain. Tools: <b>Zipkin, Jaeger, Tempo</b>.

<b>2) The four golden signals</b>
<b>Latency, Traffic, Errors, Saturation</b>.

<b>3) Real time example</b>
User says "checkout is slow". In Zipkin, search the traceId, see that <b>order-service 40 ms, product-service 60 ms, payment-service 4.8 s</b>. Now you know where to look. Using the same traceId in Kibana you read the exact logs of payment-service for that request.

<b>4) Health checks</b>
<b>Liveness</b> : is the app alive? (restart if not)
<b>Readiness</b> : can it accept traffic? (remove from load balancer if not, e.g., DB down or still warming up)
Spring Boot supports these at <b>/actuator/health/liveness</b> and <b>/actuator/health/readiness</b> for Kubernetes probes.

<b>5) Best practices</b>
Log at the right level, never log <b>passwords, tokens, card numbers</b>.
Add a <b>correlation id</b> at the gateway and pass it everywhere.
Use <b>sampling</b> in production (e.g., 5 to 10 percent) to control cost, 100 percent only in dev.
Create <b>custom business metrics</b> (orders placed, payment failures).
Set <b>alerts</b> on error rate, latency and consumer lag, not only on CPU.
Secure actuator endpoints, expose only what is needed.`,
          code1: `// --------------- Ex1 : Dependencies ---------------
// spring-boot-starter-actuator
// micrometer-registry-prometheus
// micrometer-tracing-bridge-otel          (or micrometer-tracing-bridge-brave)
// opentelemetry-exporter-zipkin           (or zipkin-reporter-brave)

// --------------- Ex2 : application.yml ---------------
// management:
//   endpoints:
//     web:
//       exposure:
//         include: health,info,prometheus,metrics
//   endpoint:
//     health:
//       probes:
//         enabled: true
//       show-details: when-authorized
//   tracing:
//     sampling:
//       probability: 1.0          # 1.0 in dev, 0.05 to 0.1 in production
//   zipkin:
//     tracing:
//       endpoint: http://localhost:9411/api/v2/spans
// logging:
//   pattern:
//     level: "%5p [\${spring.application.name:},%X{traceId:-},%X{spanId:-}]"

// Log line example:
//  INFO [order-service,6f1c2a9d4b7e8a10,b3c4d5e6f7a81920] Order 101 created

// --------------- Ex3 : Custom business metric with Micrometer ---------------
@Service
public class OrderMetricsService {

    private final Counter ordersPlaced;
    private final Counter paymentFailures;
    private final Timer orderProcessingTimer;

    public OrderMetricsService(MeterRegistry registry) {
        this.ordersPlaced = Counter.builder("orders.placed")
                .description("Total orders placed")
                .register(registry);
        this.paymentFailures = Counter.builder("orders.payment.failed")
                .tag("service", "order-service")
                .register(registry);
        this.orderProcessingTimer = Timer.builder("orders.processing.time")
                .publishPercentiles(0.5, 0.95, 0.99)
                .register(registry);
    }

    public void recordOrderPlaced() { ordersPlaced.increment(); }
    public void recordPaymentFailure() { paymentFailures.increment(); }

    public <T> T timeOrder(Supplier<T> action) {
        return orderProcessingTimer.record(action);
    }
}

// --------------- Ex4 : Custom span and MDC context ---------------
@Service
public class InvoiceService {

    private final Tracer tracer;

    public InvoiceService(Tracer tracer) {
        this.tracer = tracer;
    }

    public void generateInvoice(Long orderId) {
        Span span = tracer.nextSpan().name("generate-invoice").start();
        try (Tracer.SpanInScope ws = tracer.withSpan(span)) {
            span.tag("orderId", String.valueOf(orderId));
            // heavy work here
        } finally {
            span.end();
        }
    }
}

// --------------- Ex5 : Custom health indicator (used by readiness) ---------------
@Component
public class PaymentGatewayHealthIndicator implements HealthIndicator {

    private final PaymentGatewayClient client;

    public PaymentGatewayHealthIndicator(PaymentGatewayClient client) {
        this.client = client;
    }

    @Override
    public Health health() {
        return client.ping()
                ? Health.up().withDetail("gateway", "reachable").build()
                : Health.down().withDetail("gateway", "unreachable").build();
    }
}`
        }
      ]
    },
    {
      id: 16,
      title: "containerization and deployment with Docker and Kubernetes",
      note: [
        {
          interview: `Each microservice is packaged as a <b>Docker image</b> and run on <b>Kubernetes</b>, which provides <b>deployment, scaling, self-healing, service discovery (Service + DNS), and config (ConfigMap/Secret)</b>. Use <b>multi-stage Dockerfiles</b>, <b>non-root users</b>, <b>liveness and readiness probes</b>, <b>resource limits</b>, <b>graceful shutdown</b>, and a <b>CI/CD pipeline</b> with <b>rolling or blue-green/canary deployments</b>.`,
          definition: `<b>Docker</b> packages the app with its runtime into an <b>immutable image</b>. <b>Kubernetes</b> runs containers as <b>Pods</b>, managed by a <b>Deployment</b> (replicas, rolling updates), exposed through a <b>Service</b> (stable name and load balancing), configured by <b>ConfigMap/Secret</b>, and scaled by <b>HPA (Horizontal Pod Autoscaler)</b>.`,
          text1: `<b>1) Build and image best practices</b>
<b>Multi-stage build</b> keeps the final image small.
Run as <b>non-root</b>.
Use <b>layered jars</b> or <b>Cloud Native Buildpacks</b> (mvn spring-boot:build-image) for better caching.
Tag with <b>version or git sha</b>, not only latest.
Consider <b>GraalVM native image</b> for fast startup and low memory (trade-off: longer build, some reflection limits).
Java 21 <b>virtual threads</b> (spring.threads.virtual.enabled=true) can improve throughput for blocking I/O services.

<b>2) Kubernetes objects</b>
<b>Deployment</b> : desired replicas and rolling update strategy.
<b>Service</b> : stable DNS name like <b>order-service</b> inside the cluster (this can replace Eureka).
<b>Ingress</b> : external HTTP entry (can sit in front of the API gateway).
<b>ConfigMap / Secret</b> : configuration and credentials (can replace Config Server).
<b>HPA</b> : autoscale on CPU or custom metrics.
<b>Probes</b> : liveness (restart), readiness (traffic), startup (slow boot).

<b>3) Graceful shutdown</b>
Set <b>server.shutdown=graceful</b> so in-flight requests finish before the pod stops. Also stop Kafka consumers cleanly, so no messages are half processed.

<b>4) Deployment strategies</b>
<b>Rolling</b> : replace pods gradually (default, zero downtime).
<b>Blue-Green</b> : two environments, switch traffic at once, quick rollback.
<b>Canary</b> : send 5 percent traffic to the new version first.

<b>5) CI/CD flow</b>
Commit -> build and unit tests -> static analysis (Sonar) -> <b>contract tests</b> -> build image -> scan image -> push to registry -> deploy to dev -> integration tests -> promote to prod.

<b>6) Testing microservices</b>
<b>Unit tests</b> (JUnit, Mockito), <b>slice tests</b> (@WebMvcTest, @DataJpaTest), <b>Testcontainers</b> (real Postgres/Kafka in tests), <b>contract tests</b> (Spring Cloud Contract or Pact) so consumers and providers do not break each other, and a few <b>end-to-end tests</b>.`,
          code1: `// --------------- Ex1 : Multi-stage Dockerfile ---------------
// FROM maven:3.9-eclipse-temurin-21 AS build
// WORKDIR /app
// COPY pom.xml .
// RUN mvn -q dependency:go-offline
// COPY src ./src
// RUN mvn -q clean package -DskipTests
//
// FROM eclipse-temurin:21-jre
// WORKDIR /app
// RUN useradd -r -u 1001 appuser
// COPY --from=build /app/target/order-service.jar app.jar
// USER appuser
// EXPOSE 8082
// ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]

// --------------- Ex2 : docker-compose.yml for local development ---------------
// services:
//   postgres-order:
//     image: postgres:16
//     environment:
//       POSTGRES_DB: order_db
//       POSTGRES_USER: order_user
//       POSTGRES_PASSWORD: order_pass
//   kafka:
//     image: apache/kafka:3.7.0
//     ports: ["9092:9092"]
//   eureka-server:
//     build: ./eureka-server
//     ports: ["8761:8761"]
//   order-service:
//     build: ./order-service
//     depends_on: [postgres-order, kafka, eureka-server]
//     environment:
//       SPRING_DATASOURCE_URL: jdbc:postgresql://postgres-order:5432/order_db
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//       SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092
//   api-gateway:
//     build: ./api-gateway
//     ports: ["8080:8080"]
//     depends_on: [order-service]

// --------------- Ex3 : Kubernetes Deployment and Service ---------------
// apiVersion: apps/v1
// kind: Deployment
// metadata:
//   name: order-service
// spec:
//   replicas: 3
//   strategy:
//     type: RollingUpdate
//     rollingUpdate:
//       maxUnavailable: 0
//       maxSurge: 1
//   selector:
//     matchLabels:
//       app: order-service
//   template:
//     metadata:
//       labels:
//         app: order-service
//     spec:
//       containers:
//         - name: order-service
//           image: myregistry/order-service:1.0.3
//           ports:
//             - containerPort: 8082
//           envFrom:
//             - configMapRef:
//                 name: order-service-config
//             - secretRef:
//                 name: order-service-secret
//           resources:
//             requests: { cpu: "250m", memory: "512Mi" }
//             limits:   { cpu: "1",    memory: "1Gi" }
//           readinessProbe:
//             httpGet: { path: /actuator/health/readiness, port: 8082 }
//             initialDelaySeconds: 20
//           livenessProbe:
//             httpGet: { path: /actuator/health/liveness, port: 8082 }
//             initialDelaySeconds: 40
// ---
// apiVersion: v1
// kind: Service
// metadata:
//   name: order-service
// spec:
//   selector:
//     app: order-service
//   ports:
//     - port: 80
//       targetPort: 8082

// --------------- Ex4 : Graceful shutdown and probes in application.yml ---------------
// server:
//   shutdown: graceful
// spring:
//   lifecycle:
//     timeout-per-shutdown-phase: 30s
// management:
//   endpoint:
//     health:
//       probes:
//         enabled: true

// --------------- Ex5 : Integration test using Testcontainers ---------------
@SpringBootTest
@Testcontainers
class OrderRepositoryIT {

    @Container
    @ServiceConnection                      // Boot 3.1+ wires the datasource automatically
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16");

    @Autowired
    OrderRepository orderRepository;

    @Test
    void shouldSaveOrder() {
        Order order = new Order();
        order.setUserId(1L);
        order.setAmount(new BigDecimal("499.00"));
        order.setStatus(OrderStatus.PENDING);

        Order saved = orderRepository.save(order);

        assertNotNull(saved.getId());
    }
}`
        }
      ]
    },
    {
      id: 17,
      title: "API design, error handling and best practices in microservices",
      note: [
        {
          interview: `Good microservice APIs are <b>versioned, consistent, backward compatible, and well documented (OpenAPI)</b>. Use <b>standard error responses (RFC 7807 ProblemDetail)</b> with a <b>@RestControllerAdvice</b>, make write operations <b>idempotent</b>, use <b>pagination</b>, validate input with <b>Bean Validation</b>, and never expose <b>entities</b>, only <b>DTOs</b>. Follow <b>DDD bounded contexts</b>, <b>database per service</b>, and automate with CI/CD.`,
          definition: `<b>ProblemDetail</b> (RFC 7807, supported in Spring 6 / Boot 3) is a <b>standard JSON error format</b> with fields <b>type, title, status, detail, instance</b>, so every service returns errors in the <b>same shape</b> and clients handle them uniformly.`,
          text1: `<b>1) API design rules</b>
Use <b>nouns and HTTP verbs</b> correctly: GET /orders/10, POST /orders.
Return correct <b>status codes</b>: 201 (created), 400, 401, 403, 404, 409 (conflict), 422, 429, 503.
<b>Version</b> APIs: /api/v1/orders (or header versioning).
<b>Pagination and filtering</b> for lists (page, size, sort).
<b>Idempotency</b> : PUT and DELETE are idempotent by design, add an <b>Idempotency-Key</b> for POST payments.
Keep APIs <b>backward compatible</b>: add fields, do not rename or remove. Use <b>consumer-driven contract tests</b>.
Document with <b>springdoc-openapi (Swagger UI)</b>.

<b>2) Common microservice anti-patterns</b>
<b>Distributed monolith</b> : services so tightly coupled they must be deployed together.
<b>Shared database</b> between services.
<b>Too many fine-grained services</b> (nano-services) and chatty calls.
<b>No timeouts</b> on remote calls.
<b>Sync chains</b> A -> B -> C -> D, where one slow service slows all.
<b>Business logic in the gateway</b>.
Sharing <b>entity or model libraries</b> across services (creates hidden coupling).

<b>3) Performance and scalability</b>
<b>Caching</b> with Redis (@Cacheable) for read-heavy data, plan <b>cache invalidation</b>.
<b>Connection pools</b> (HikariCP) sized correctly per instance.
<b>Async processing</b> for slow work (emails, reports).
<b>Pagination and projections</b> to avoid loading big data.
<b>Stateless services</b> so any instance can serve any request (store sessions in Redis or use JWT).

<b>4) Senior interview questions with short answers</b>
<b>How do you split a monolith?</b> Identify bounded contexts using DDD, use the <b>Strangler Fig pattern</b> (route features gradually to new services), split the database last.
<b>How to handle data consistency?</b> Saga + outbox + idempotent consumers, accept eventual consistency.
<b>How to avoid cascading failures?</b> Timeouts, circuit breaker, bulkhead, retries with backoff, fallbacks, async messaging.
<b>How do you find why a request is slow?</b> Distributed tracing (traceId), metrics (p99 latency), then logs for that traceId.
<b>How do you deploy without downtime?</b> Rolling update with readiness probes, backward compatible DB migrations (expand and contract), graceful shutdown.
<b>How do you version events?</b> Add optional fields only, keep old fields, use a schema registry (Avro/Protobuf) with compatibility rules.
<b>How to secure internal calls?</b> JWT validation in every service, mTLS, network policies, least privilege.
<b>Eureka vs Kubernetes?</b> On Kubernetes, Services and DNS already provide discovery and load balancing, so Eureka is often unnecessary.
<b>Synchronous vs asynchronous?</b> Sync when the caller needs the answer now, async for decoupling and side effects.
<b>How do you handle a failing consumer message?</b> Retry with backoff, then <b>Dead Letter Topic</b>, plus alerts and replay tools.

<b>5) Checklist before production</b>
Timeouts, retries, circuit breakers configured. Health probes and graceful shutdown set. Metrics, tracing and centralized logs working. Secrets outside code. Idempotent consumers. Backward compatible API and DB changes. Load tested. Runbooks and alerts ready.`,
          code1: `// --------------- Ex1 : Global exception handling with ProblemDetail ---------------
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(OrderNotFoundException.class)
    public ProblemDetail handleNotFound(OrderNotFoundException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
        pd.setTitle("Order not found");
        pd.setType(URI.create("https://api.example.com/errors/order-not-found"));
        return pd;
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ProblemDetail handleValidation(MethodArgumentNotValidException ex) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);
        pd.setTitle("Validation failed");
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors()
                .forEach(f -> errors.put(f.getField(), f.getDefaultMessage()));
        pd.setProperty("errors", errors);
        return pd;
    }

    @ExceptionHandler(ServiceUnavailableException.class)
    public ProblemDetail handleDownstream(ServiceUnavailableException ex) {
        ProblemDetail pd = ProblemDetail.forStatusAndDetail(HttpStatus.SERVICE_UNAVAILABLE, ex.getMessage());
        pd.setTitle("Dependency unavailable");
        return pd;
    }
}

// --------------- Ex2 : Request DTO with validation (never expose entity) ---------------
public record OrderRequest(
        @NotNull Long userId,
        @NotNull Long productId,
        @Min(1) @Max(100) int quantity) { }

public record OrderResponse(Long id, OrderStatus status, BigDecimal amount) {
    public static OrderResponse from(Order o) {
        return new OrderResponse(o.getId(), o.getStatus(), o.getAmount());
    }
}

// --------------- Ex3 : Paginated API ---------------
@GetMapping
public Page<OrderResponse> list(@RequestParam(defaultValue = "0") int page,
                                @RequestParam(defaultValue = "10") int size,
                                @AuthenticationPrincipal Jwt jwt) {
    Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
    return orderRepository.findByUserId(Long.valueOf(jwt.getSubject()), pageable)
            .map(OrderResponse::from);
}

// --------------- Ex4 : Idempotent POST using Idempotency-Key ---------------
@PostMapping("/payments")
public ResponseEntity<PaymentResponse> pay(@RequestHeader("Idempotency-Key") String key,
                                           @Valid @RequestBody PaymentRequest request) {
    return paymentService.findByKey(key)
            .map(ResponseEntity::ok)                          // same key, return the earlier result
            .orElseGet(() -> ResponseEntity.status(HttpStatus.CREATED)
                    .body(paymentService.process(key, request)));
}

// --------------- Ex5 : Caching read-heavy data ---------------
@Service
public class ProductService {

    @Cacheable(value = "products", key = "#id")
    public ProductResponse getProduct(Long id) {
        return productRepository.findById(id).map(ProductResponse::from)
                .orElseThrow(() -> new ProductNotFoundException(id));
    }

    @CacheEvict(value = "products", key = "#id")
    public void updateProduct(Long id, ProductUpdateRequest request) {
        // update and evict stale cache
    }
}

// --------------- Ex6 : OpenAPI documentation ---------------
// dependency: springdoc-openapi-starter-webmvc-ui
// Swagger UI : http://localhost:8082/swagger-ui.html
@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI orderServiceApi() {
        return new OpenAPI().info(new Info()
                .title("Order Service API")
                .version("v1")
                .description("Place and track orders"));
    }
}`
        }
      ]
    },
    {
    id: 22,
    title: "e-commerce microservices architecture with login, cart, order and payment services",
    note: [
        {
            interview: `Our e-commerce system has <b>login-service, cart-service, order-service and payment-service</b> as the core business services, supported by <b>product-service and notification-service</b>, and the infrastructure services <b>API Gateway, Eureka and Config Server</b>. Every service has its <b>own database</b> (login: PostgreSQL, cart: Redis, order: PostgreSQL, payment: PostgreSQL). The <b>gateway validates the JWT</b> issued by login-service. <b>Synchronous calls (Feign)</b> are used where an answer is needed immediately (cart to product, order to cart and product). <b>Asynchronous Kafka events</b> are used for the order and payment <b>saga</b>, with the <b>outbox pattern</b>, <b>idempotent consumers</b> and <b>refund as compensation</b>.`,
            definition: `This is a <b>hybrid architecture</b>: <b>request/response</b> for queries and validation, <b>event-driven choreography</b> for the long running business transaction (place order, pay, confirm). Each service <b>owns its data</b> and exposes it only through its <b>API or events</b>. Other services store only <b>ids and snapshots</b>, never join to another service's tables.`,
            text1: `<b>1) Architecture diagram</b>
Client (web / mobile)
        ↓
<b>API Gateway :8080</b> (JWT validation, routing, rate limiting, correlation id)
        ↓ lb:// through <b>Eureka :8761</b>
┌──────────────────────────────────────────────────────────┐
│ <b>login-service :8081</b>   PostgreSQL (user_db)            │
│ <b>order-service :8082</b>   PostgreSQL (order_db)           │
│ <b>cart-service :8083</b>    Redis                           │
│ <b>product-service :8084</b> PostgreSQL (product_db)         │
│ <b>payment-service :8085</b> PostgreSQL (payment_db)         │
│ <b>notification-service :8086</b> (email / SMS)              │
└──────────────────────────────────────────────────────────┘
        ↕ <b>Kafka</b> (order-events, payment-events)
Supporting: <b>Config Server :8888</b>, <b>Zipkin</b>, <b>Prometheus + Grafana</b>, <b>ELK / Loki</b>

<b>2) Service responsibilities and ownership</b>
<b>login-service</b> : register, login, refresh, logout. Owns <b>users and refresh tokens</b>. Issues <b>JWT</b>.
<b>cart-service</b> : add, update, remove items. Owns the <b>cart in Redis</b> (TTL 7 days).
<b>order-service</b> : checkout, order state machine, cancel. Owns <b>orders, order items, outbox</b>.
<b>payment-service</b> : charge, refund, webhook, reconciliation. Owns <b>payments, outbox</b>.
<b>product-service</b> : catalog, price, stock. <b>Source of truth</b> for price and stock.
<b>notification-service</b> : sends email and SMS from events. No business data of its own.

<b>3) Synchronous calls (Feign, with timeout and circuit breaker)</b>
<b>cart-service to product-service</b> : validate product, get name and price.
<b>order-service to cart-service</b> : read the cart (user's JWT is forwarded).
<b>order-service to product-service</b> : re-check price and stock at checkout.
<b>payment-service to payment gateway (Razorpay/Stripe)</b> : external charge, protected by Resilience4j.

<b>4) Asynchronous events (Kafka)</b>
<b>Topic order-events</b> (key = orderId, published by order-service through outbox)
        <b>OrderCreated</b> : consumed by <b>payment-service</b>
        <b>OrderConfirmed</b> : consumed by <b>cart-service</b> (clear cart), <b>notification-service</b> (email)
        <b>OrderCancelled</b> : consumed by <b>payment-service</b> (refund), <b>product-service</b> (release stock)
<b>Topic payment-events</b> (key = orderId, published by payment-service through outbox)
        <b>PaymentCompleted / PaymentFailed</b> : consumed by <b>order-service</b>
The <b>event type</b> travels in a Kafka header called <b>eventType</b>. The outbox relay sets it, and listeners filter on it.

<b>5) End to end flow: from login to confirmed order</b>
1. <b>POST /api/auth/login</b> goes through the gateway (no JWT needed) to <b>login-service</b>, which returns an <b>access token and a refresh token</b>.
2. <b>POST /api/cart/items</b> : gateway validates the JWT, <b>cart-service</b> reads the <b>userId from the token</b>, calls product-service, and stores the item in <b>Redis cart:userId</b>.
3. <b>POST /api/orders</b> with an <b>Idempotency-Key</b> : <b>order-service</b> reads the cart, re-validates every item with product-service, saves <b>Order (PENDING) + OrderItems + OutboxEvent</b> in <b>one local transaction</b>.
4. The relay publishes <b>OrderCreated</b>. <b>payment-service</b> saves the payment as <b>INITIATED</b> (unique orderId), calls the gateway, saves <b>SUCCESS or FAILED</b> plus an outbox event.
5. <b>order-service</b> consumes the payment result. On success the order becomes <b>CONFIRMED</b> and <b>OrderConfirmed</b> is published. On failure it becomes <b>CANCELLED</b> and <b>OrderCancelled</b> is published.
6. <b>cart-service</b> clears the cart, <b>notification-service</b> sends the confirmation, and on cancellation <b>payment-service refunds</b> and <b>product-service releases stock</b>.

<b>6) Failure scenarios (senior interview favourites)</b>
<b>Payment gateway down</b> : circuit opens, payment becomes <b>PENDING_GATEWAY</b>, webhook or reconciliation job decides later. The stale PENDING order job cancels the order after 15 minutes if nothing arrives.
<b>Stock fails after payment</b> : product-service publishes a failure, order is <b>CANCELLED</b>, payment-service <b>refunds</b> (compensation).
<b>Duplicate Kafka message</b> : unique orderId in payment, state check in order, so processing twice has no extra effect.
<b>User double clicks Pay</b> : the same <b>Idempotency-Key</b> returns the earlier order.
<b>cart-service down</b> : checkout fails fast with 503, nothing is saved. Other services keep working.
<b>Kafka down</b> : outbox rows stay in the DB and are published when Kafka is back, so no event is lost.

<b>7) Security rules across services</b>
<b>Gateway</b> validates the JWT and forwards it. <b>Every service validates it again</b> (zero trust).
<b>userId always comes from the token</b>, never from request body or URL, to prevent <b>IDOR</b>.
Only the <b>gateway is exposed</b> publicly. Services are reachable only inside the network.
<b>/api/auth/**</b> and the <b>payment webhook</b> are the only public paths (webhook is protected by an <b>HMAC signature</b>).
Roles: <b>ROLE_USER</b> for customers, <b>ROLE_ADMIN</b> for back office.

<b>8) Fixes to align the earlier service notes with this design</b>
The earlier note listed a generic <b>user-service</b>. In this design it is <b>login-service</b>.
<b>cart-service listener</b> must read the <b>order-events</b> topic and handle only the <b>OrderConfirmed</b> event type (instead of a separate order-confirmed topic).
The <b>outbox relay must set the eventType header</b>, which payment-service listener reads. The relay code is in Ex4 below.
<b>OrderCancelled</b> carries <b>orderId and userId</b>. Payment-service should read it with its own small event class, not OrderCreatedEvent.`,
            code1: `// --------------- Ex1 : Gateway routes for all services (application.yml of api-gateway) ---------------
// spring:
//   application:
//     name: api-gateway
//   cloud:
//     gateway:
//       routes:
//         - id: login-service
//           uri: lb://login-service
//           predicates:
//             - Path=/api/auth/**
//         - id: product-service
//           uri: lb://product-service
//           predicates:
//             - Path=/api/products/**
//         - id: cart-service
//           uri: lb://cart-service
//           predicates:
//             - Path=/api/cart/**
//         - id: order-service
//           uri: lb://order-service
//           predicates:
//             - Path=/api/orders/**
//           filters:
//             - name: CircuitBreaker
//               args:
//                 name: orderCB
//                 fallbackUri: forward:/fallback/orders
//         - id: payment-service
//           uri: lb://payment-service
//           predicates:
//             - Path=/api/payments/**
// server:
//   port: 8080
// Public paths (no JWT) in the AuthGlobalFilter : /api/auth/** and /api/payments/webhook

// --------------- Ex2 : Ports, names and databases (keep this table in your project README) ---------------
// eureka-server        8761   -
// config-server        8888   Git repo
// api-gateway          8080   -
// login-service        8081   PostgreSQL user_db
// order-service        8082   PostgreSQL order_db
// cart-service         8083   Redis
// product-service      8084   PostgreSQL product_db
// payment-service      8085   PostgreSQL payment_db
// notification-service 8086   -

// --------------- Ex3 : Kafka topics and event contract ---------------
@Configuration
public class KafkaTopicConfig {

    @Bean
    public NewTopic orderEventsTopic() {
        return TopicBuilder.name("order-events").partitions(3).replicas(1).build();
    }

    @Bean
    public NewTopic paymentEventsTopic() {
        return TopicBuilder.name("payment-events").partitions(3).replicas(1).build();
    }
}
// Key = orderId, so all events of one order go to the same partition and stay ordered.
//
// order-events    (producer: order-service)
//    eventType=OrderCreated    {orderId, userId, amount}      -> payment-service
//    eventType=OrderConfirmed  {orderId, userId}              -> cart-service, notification-service
//    eventType=OrderCancelled  {orderId, userId}              -> payment-service, product-service
// payment-events  (producer: payment-service)
//    eventType=PaymentCompleted {orderId, success=true}       -> order-service
//    eventType=PaymentFailed    {orderId, success=false, reason} -> order-service

// --------------- Ex4 : Outbox relay that sets the eventType header (used by order and payment service) ---------------
@Component
public class OutboxRelay {

    private final OutboxRepository outboxRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public OutboxRelay(OutboxRepository outboxRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.outboxRepository = outboxRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    @Scheduled(fixedDelay = 2000)
    @Transactional
    public void publishPending() {
        List<OutboxEvent> events = outboxRepository.findTop100BySentFalseOrderByCreatedAt();
        for (OutboxEvent e : events) {
            // order-service publishes to order-events, payment-service to payment-events
            String topic = "ORDER".equals(e.getAggregateType()) ? "order-events" : "payment-events";

            ProducerRecord<String, String> record =
                    new ProducerRecord<>(topic, e.getAggregateId(), e.getPayload());
            record.headers().add("eventType", e.getEventType().getBytes(StandardCharsets.UTF_8));

            kafkaTemplate.send(record);
            e.setSent(true);
        }
    }
}
// Production : use ShedLock or Debezium CDC so only one instance relays at a time.

// --------------- Ex5 : cart-service listener aligned with order-events ---------------
@Component
public class CartOrderEventListener {

    private final CartService cartService;
    private final ObjectMapper objectMapper;

    public CartOrderEventListener(CartService cartService, ObjectMapper objectMapper) {
        this.cartService = cartService;
        this.objectMapper = objectMapper;
    }

    @KafkaListener(topics = "order-events", groupId = "cart-group")
    public void onOrderEvent(ConsumerRecord<String, String> record) throws JsonProcessingException {
        Header header = record.headers().lastHeader("eventType");
        String type = header == null ? "" : new String(header.value(), StandardCharsets.UTF_8);

        if ("OrderConfirmed".equals(type)) {                 // ignore all other event types
            OrderConfirmedEvent event = objectMapper.readValue(record.value(), OrderConfirmedEvent.class);
            cartService.clearCart(event.userId());           // idempotent
        }
    }
}

// --------------- Ex6 : Payment service handling OrderCancelled with its own event class ---------------
public record OrderCancelledEvent(Long orderId, Long userId) { }

// inside PaymentEventListener.onOrderEvent(...)
// } else if ("OrderCancelled".equals(type)) {
//     OrderCancelledEvent e = mapper.readValue(record.value(), OrderCancelledEvent.class);
//     paymentService.refund(e.orderId());
// }

// --------------- Ex7 : Feign JWT forwarding (put in every service that calls another service) ---------------
@Component
public class FeignAuthInterceptor implements RequestInterceptor {

    @Override
    public void apply(RequestTemplate template) {
        ServletRequestAttributes attrs =
                (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attrs != null) {
            String auth = attrs.getRequest().getHeader(HttpHeaders.AUTHORIZATION);
            if (auth != null) {
                template.header(HttpHeaders.AUTHORIZATION, auth);
            }
        }
    }
}

// --------------- Ex8 : docker-compose.yml for the whole system (local development) ---------------
// services:
//   postgres:
//     image: postgres:16
//     environment:
//       POSTGRES_PASSWORD: postgres
//     volumes:
//       - ./init-db.sql:/docker-entrypoint-initdb.d/init.sql   # creates user_db, order_db, product_db, payment_db
//   redis:
//     image: redis:7
//   kafka:
//     image: apache/kafka:3.7.0
//     ports: ["9092:9092"]
//   zipkin:
//     image: openzipkin/zipkin
//     ports: ["9411:9411"]
//
//   eureka-server:
//     build: ./eureka-server
//     ports: ["8761:8761"]
//   config-server:
//     build: ./config-server
//     ports: ["8888:8888"]
//
//   api-gateway:
//     build: ./api-gateway
//     ports: ["8080:8080"]
//     depends_on: [eureka-server, config-server]
//     environment:
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//       JWT_SECRET: \${JWT_SECRET}
//
//   login-service:
//     build: ./login-service
//     depends_on: [postgres, eureka-server]
//     environment:
//       SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/user_db
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//       JWT_SECRET: \${JWT_SECRET}
//   cart-service:
//     build: ./cart-service
//     depends_on: [redis, kafka, eureka-server]
//     environment:
//       SPRING_DATA_REDIS_HOST: redis
//       SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//       JWT_SECRET: \${JWT_SECRET}
//   product-service:
//     build: ./product-service
//     depends_on: [postgres, kafka, eureka-server]
//     environment:
//       SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/product_db
//       SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//   order-service:
//     build: ./order-service
//     depends_on: [postgres, kafka, eureka-server]
//     environment:
//       SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/order_db
//       SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//       JWT_SECRET: \${JWT_SECRET}
//   payment-service:
//     build: ./payment-service
//     depends_on: [postgres, kafka, eureka-server]
//     environment:
//       SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/payment_db
//       SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092
//       GATEWAY_BASE_URL: https://api.payment-provider.example.com
//       EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://eureka-server:8761/eureka
//   notification-service:
//     build: ./notification-service
//     depends_on: [kafka, eureka-server]
//     environment:
//       SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:9092

// --------------- Ex9 : init-db.sql (one database per service, same Postgres server for local only) ---------------
// CREATE DATABASE user_db;
// CREATE DATABASE order_db;
// CREATE DATABASE product_db;
// CREATE DATABASE payment_db;
// In production each service gets its own database server or at least its own schema and user.

// --------------- Ex10 : Project layout ---------------
// ecommerce-platform/
//   ├── eureka-server/
//   ├── config-server/
//   ├── api-gateway/
//   ├── login-service/
//   ├── cart-service/
//   ├── product-service/
//   ├── order-service/
//   ├── payment-service/
//   ├── notification-service/
//   ├── init-db.sql
//   └── docker-compose.yml

// --------------- Ex11 : Request flow summary in code form (what each hop does) ---------------
// 1. POST /api/auth/login                -> login-service        returns JWT
// 2. POST /api/cart/items                -> cart-service         Feign -> product-service, saves to Redis
// 3. POST /api/orders (Idempotency-Key)  -> order-service        Feign -> cart-service, product-service
//                                                                 saves Order(PENDING) + outbox
// 4. Kafka order-events / OrderCreated   -> payment-service      charges gateway, saves outbox
// 5. Kafka payment-events / PaymentCompleted -> order-service    order CONFIRMED, outbox OrderConfirmed
// 6. Kafka order-events / OrderConfirmed -> cart-service clears cart, notification-service sends email
// 7. Kafka order-events / OrderCancelled -> payment-service refunds, product-service releases stock`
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
    id: 30,
    title: "N+1 problem in JPA: definition, why it happens and how to detect it (Customer -> Orders)",
    note: [
        {
            interview: `<b>What is the N+1 problem?</b> : One query loads <b>N parent rows</b> (1 query), then Hibernate fires <b>one extra query per parent</b> (N queries) to load a lazy association. Total is <b>N+1 queries</b> instead of 1 or 2.
<b>Real time example</b> : Load 100 customers, then print each customer's order count. Result is 1 query for customers + 100 queries for orders = <b>101 queries</b>.
<b>Why does it happen?</b> : Associations are <b>LAZY</b> (or EAGER via findAll/JPQL). Hibernate loads the parent first, and creates a <b>proxy or empty collection</b> for the child. When code touches it inside a loop, each parent triggers its own SELECT.
<b>Why is it dangerous?</b> : Each query is a <b>network round trip</b> and holds a <b>connection from the pool</b>. It looks fine with 10 rows in development and <b>kills the service with 10,000 rows</b> in production.
<b>Does it only happen with OneToMany?</b> : No. It happens with <b>ManyToOne</b> (Employee -> Department), <b>OneToOne</b>, <b>ManyToMany</b> (Student -> Courses) and with <b>nested levels</b> (Customer -> Orders -> Items).
<b>How do you detect it?</b> : Enable SQL logging, use <b>Hibernate statistics</b>, use <b>datasource-proxy</b>, write <b>tests that assert the query count</b>, and watch APM tools (many select statements per request).
<b>Is EAGER a fix?</b> : No. EAGER is applied at mapping time to <b>every query</b>, and with findAll() or JPQL it still causes N extra selects. It makes the problem <b>hidden and permanent</b>.
<b>Is LAZY the problem?</b> : No. LAZY is the <b>correct default</b>. The problem is <b>not fetching what the use case needs</b> in the query.
<b>Why does the same code work in a test and fail in production?</b> : Test data is tiny. N is 3 in tests, N is 50,000 in production.
<b>One line answer</b> : <b>N+1 = 1 query for parents + N queries for children, fix by fetching children together (JOIN FETCH / EntityGraph), in batches (batch size), or by projecting only needed columns (DTO)</b>.`,
            definition: `<b>N+1 select problem</b> is a performance anti-pattern of ORMs. The persistence provider executes <b>1 query to fetch a list of entities</b> and then <b>N additional queries to initialize a lazy association for each of them</b>. It is caused by <b>missing fetch planning</b>, and is solved by deciding per use case <b>what data is needed</b> and loading it in a <b>constant number of queries</b>.`,
            text1: `N+1 Queries are a performance problem in which the application makes database queries in a loop, instead of making a single query that returns or modifies all the information at once. Each database connection takes some amount of time, so querying the database in a loop can be many times slower than doing it just once. This problem often occurs when you use an object-relational mapping (ORM) tool in web frameworks like Django or Ruby on Rails.
            
            <b>1) Entities used in this example (Customer -> Orders)</b>
One <b>Customer</b> has many <b>Orders</b> (OneToMany). Each <b>Order</b> belongs to one customer (ManyToOne, owning side with the foreign key customer_id).

<b>2) The code that causes N+1</b>
A report service loads all customers and prints the number of orders for each. The call to <b>customer.getOrders().size()</b> is the trigger. Each call initializes the lazy collection with its own SELECT.

<b>3) What the SQL log looks like</b>
select ... from customer                                   <b>(1 query)</b>
select ... from orders where customer_id = 1               <b>(query 2)</b>
select ... from orders where customer_id = 2               <b>(query 3)</b>
select ... from orders where customer_id = 3               <b>(query 4)</b>
... repeated for every customer. The same SQL shape repeating with a different id is the <b>fingerprint of N+1</b>.

<b>4) Why Hibernate does this</b>
Hibernate cannot guess what you will use later. With LAZY it loads only the customer table. The first access to the collection runs one SELECT for that single owner. This is correct behaviour for one customer, and a disaster in a loop.

<b>5) Hidden places where N+1 appears</b>
<b>JSON serialization</b> of an entity (Jackson calls getters and loads lazy fields).
<b>Mapper code</b> (MapStruct or manual DTO mapping that touches child collections).
<b>toString()</b> that prints collections (Lombok @Data / @ToString).
<b>Stream/map in service code</b> after findAll().
<b>Thymeleaf or view rendering</b> with open-in-view enabled.
<b>@Formula or computed getters</b> that call lazy collections.
<b>Entity equals/hashCode</b> using collections.

<b>6) Ways to detect it (use all in a real project)</b>
<b>spring.jpa.show-sql / org.hibernate.SQL=DEBUG</b> : quick look during development.
<b>hibernate.generate_statistics=true</b> : counts prepared statements and shows warnings.
<b>datasource-proxy / p6spy</b> : counts queries per request, can fail tests when the count is too high.
<b>Automated test</b> : assert that the use case runs in at most 2 or 3 queries (see the code section).
<b>APM tools</b> (Datadog, New Relic, Elastic APM) : show one endpoint with 100+ DB calls.
<b>Slow endpoint with low DB time per query</b> : many tiny queries, each fast, the sum is slow.

<b>7) Impact numbers (explain in interviews)</b>
If each query costs 2 ms network + execution, 1001 queries cost about 2 seconds. A single JOIN query costs about 20 to 50 ms. At 200 requests per second the 1001-query version also needs <b>200,000 queries per second</b> and exhausts the Hikari pool (default 10 connections).

<b>8) Mental model</b>
Ask for every list endpoint : <b>"How many queries does this endpoint run if the list has 1 row, and if it has 1000 rows?"</b> The answer must be the same.`,
            code1: `// --------------- Ex1 : Entities (Customer -> Orders) ---------------
@Entity
@Table(name = "customer")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "customer_seq")
    @SequenceGenerator(name = "customer_seq", sequenceName = "customer_seq", allocationSize = 50)
    private Long id;

    private String name;
    private String email;
    private String city;

    // inverse side, LAZY by default
    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Order> orders = new ArrayList<>();

    public void addOrder(Order order) {
        orders.add(order);
        order.setCustomer(this);
    }
    // getters and setters
}

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "order_seq")
    @SequenceGenerator(name = "order_seq", sequenceName = "order_seq", allocationSize = 50)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)     // always LAZY explicitly
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    @Column(precision = 12, scale = 2)
    private BigDecimal totalAmount;

    private Instant createdAt = Instant.now();
    // getters and setters
}

// --------------- Ex2 : The N+1 code (BAD) ---------------
@Service
public class CustomerReportService {

    private final CustomerRepository customerRepository;

    public CustomerReportService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Transactional(readOnly = true)
    public List<CustomerSummary> summaries() {
        List<Customer> customers = customerRepository.findAll();             // 1 query
        return customers.stream()
                .map(c -> new CustomerSummary(
                        c.getId(),
                        c.getName(),
                        c.getOrders().size()))                               // 1 query PER customer (N queries)
                .toList();
    }
}

public record CustomerSummary(Long id, String name, int orderCount) { }

// --------------- Ex3 : Make the SQL visible (application.yml) ---------------
// spring:
//   jpa:
//     open-in-view: false
//     properties:
//       hibernate:
//         format_sql: true
//         generate_statistics: true
// logging:
//   level:
//     org.hibernate.SQL: DEBUG
//     org.hibernate.orm.jdbc.bind: TRACE      # bind parameter values (Hibernate 6)
//     org.hibernate.stat: DEBUG               # statistics summary per session

// --------------- Ex4 : Test that fails when N+1 is introduced ---------------
@SpringBootTest
class CustomerReportQueryCountTest {

    @Autowired CustomerReportService reportService;
    @Autowired EntityManagerFactory entityManagerFactory;
    @Autowired TestDataFactory testData;

    @Test
    void summariesRunInConstantNumberOfQueries() {
        testData.createCustomersWithOrders(50, 5);                           // 50 customers, 5 orders each

        Statistics stats = entityManagerFactory.unwrap(SessionFactory.class).getStatistics();
        stats.setStatisticsEnabled(true);
        stats.clear();

        reportService.summaries();

        long queries = stats.getPrepareStatementCount();
        assertThat(queries).as("number of SQL statements").isLessThanOrEqualTo(2);
    }
}
// With the BAD code this test fails with 51 statements, after the fix it passes.

// --------------- Ex5 : Hibernate statistics message you may see ---------------
// Session Metrics {
//     1250000 nanoseconds spent preparing 51 JDBC statements;
//     38000000 nanoseconds spent executing 51 JDBC statements;
// }
// 51 JDBC statements for a simple list is the signal.

// --------------- Ex6 : Jackson triggering N+1 by returning entities from a controller (BAD) ---------------
@GetMapping("/customers")
public List<Customer> all() {
    return customerRepository.findAll();      // serializer touches orders for each customer, or throws LazyInitializationException
}
// Fix : return DTOs built inside the service with the right fetch plan.`
        }
    ]
},
{
    id: 31,
    title: "fixing N+1: JOIN FETCH, EntityGraph, batch fetching, subselect and DTO projection (Customer -> Orders)",
    note: [
        {
            interview: `<b>What are the main solutions?</b> : <b>1) JOIN FETCH</b> (JPQL), <b>2) @EntityGraph</b> (declarative), <b>3) Batch fetching</b> (default_batch_fetch_size / @BatchSize), <b>4) @Fetch(SUBSELECT)</b>, <b>5) DTO projection</b> (select only needed columns).
<b>When to use JOIN FETCH?</b> : When you need the <b>parent and its children together</b> for one parent or a small, non-paginated list (order details page).
<b>When to use EntityGraph?</b> : Same as JOIN FETCH but declared on the <b>repository method</b>, great for derived queries such as findByCity without writing JPQL.
<b>When to use batch fetching?</b> : As a <b>global safety net</b>. It turns N+1 into <b>1 + N/batchSize</b> queries using IN (...), and works with pagination.
<b>When to use DTO projection?</b> : For <b>list screens, reports, dashboards and read APIs</b>. It selects only required columns, avoids entity tracking, avoids lazy loading entirely. This is the <b>best performance option</b> for read-only data.
<b>What is the difference between JOIN and JOIN FETCH?</b> : <b>JOIN</b> only uses the table in the where clause, the collection stays uninitialized. <b>JOIN FETCH</b> also <b>loads the association into the entity</b>.
<b>Can JOIN FETCH cause duplicates?</b> : In older Hibernate (5), the parent is repeated once per child row, so you used <b>DISTINCT</b>. In <b>Hibernate 6 (Spring Boot 3)</b> the parent entities are deduplicated automatically.
<b>What is the problem with JOIN FETCH and pagination?</b> : With a collection fetch, Hibernate cannot apply LIMIT in SQL (rows multiply), so it loads <b>everything into memory and paginates there</b> (warning HHH90003004). Use the <b>two-query approach</b> or <b>batch fetching</b>.
<b>Why not switch the mapping to EAGER?</b> : EAGER applies to every query and cannot be turned off per query. A LAZY mapping can always be made eager per query, the reverse is impossible.
<b>Which fix is best?</b> : <b>Read-only list -> DTO projection. Single aggregate for display -> JOIN FETCH / EntityGraph. Entity for modification -> JOIN FETCH only what you need. Always keep batch fetching as a global safety net.</b>`,
            definition: `<b>Fetch planning</b> is deciding, per use case, <b>which associations to load and how</b>. <b>JOIN FETCH</b> adds a SQL join and populates the association in the same query. <b>Batch fetching</b> loads lazy associations for <b>several parents at once</b>. A <b>DTO projection</b> maps query columns directly into a lightweight object, bypassing the persistence context.`,
            text1: `<b>1) JOIN FETCH (Customer with Orders)</b>
JPQL : select c from Customer c join fetch c.orders where c.id = :id
Result : <b>one SQL with an inner join</b>. Use <b>left join fetch</b> if customers without orders must still be returned (inner join drops them).
Limit : fetch <b>only one collection per query</b> (see MultipleBagFetchException in the next note).

<b>2) EntityGraph</b>
<b>@EntityGraph(attributePaths = "orders")</b> on a repository method adds the fetch join automatically. Works with derived queries and with Pageable for to-one paths. For collections, the same pagination warning applies.
Use <b>attributePaths</b> with dots for nested : "orders.items".

<b>3) Batch fetching</b>
Global : <b>spring.jpa.properties.hibernate.default_batch_fetch_size=50</b>.
Per association : <b>@BatchSize(size = 50)</b>.
For 100 customers the 100 order queries become <b>2 queries</b> : where customer_id in (?, ?, ... 50 values). The code stays unchanged, and pagination still works because the parent query stays simple.
Trade-off : still more than one query, but a tiny constant.

<b>4) @Fetch(FetchMode.SUBSELECT)</b>
Loads all children for all parents of the <b>original query</b> in one extra query : where customer_id in (select id from customer where ...). Good when you always iterate all parents. Be careful with big result sets.

<b>5) DTO projection</b>
<b>Constructor expression</b> in JPQL : select new com.shop.dto.CustomerOrderCount(c.id, c.name, count(o)) from Customer c left join c.orders o group by c.id, c.name. Database does the counting, <b>1 query, 3 columns, no entities</b>.
<b>Interface projection</b> : Spring creates a proxy exposing getters for selected columns only (closed projection).
<b>Records as DTO</b> work well with Spring Data (class-based projections).
Prefer DTOs for APIs that return lists.

<b>6) Counting children without loading them</b>
<b>Never call getOrders().size()</b> just to count. Use <b>count query</b>, <b>group by</b>, or <b>@Formula</b> (use carefully) or <b>@OneToMany(fetch = EXTRA_LAZY)</b> (Hibernate specific, size() runs count). A group by DTO query is cleanest.

<b>7) Which to choose (decision table)</b>
<b>Customer details page (1 customer + orders)</b> -> JOIN FETCH or EntityGraph.
<b>Customers list with order count</b> -> DTO with group by.
<b>Customers page of 20 with their orders (needs entities)</b> -> page of ids, then JOIN FETCH by ids (two queries), or batch fetching.
<b>Background job that updates many orders</b> -> batch fetching + flush and clear, or bulk update query.
<b>Unknown access paths in a big legacy code base</b> -> set default_batch_fetch_size first, then fix hot spots.

<b>8) Mistakes after fixing</b>
Using JOIN FETCH everywhere (large cartesian rows, slow). Selecting full entities when 3 columns are enough. Fixing one endpoint but leaving serialization of entities. Forgetting that <b>findById</b> ignores your EntityGraph unless it is declared on that method.`,
            code1: `// --------------- Ex1 : Fix 1 - JOIN FETCH ---------------
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    // one customer with all orders, ONE query
    @Query("select c from Customer c left join fetch c.orders where c.id = :id")
    Optional<Customer> findWithOrders(@Param("id") Long id);

    // list without pagination (small result set only)
    @Query("select c from Customer c left join fetch c.orders where c.city = :city")
    List<Customer> findByCityWithOrders(@Param("city") String city);
}

// --------------- Ex2 : Fix 2 - EntityGraph ---------------
public interface CustomerRepository2 extends JpaRepository<Customer, Long> {

    @EntityGraph(attributePaths = "orders")
    List<Customer> findByCity(String city);                 // derived query + fetch join

    @EntityGraph(attributePaths = "orders")
    @Override
    Optional<Customer> findById(Long id);

    @EntityGraph(attributePaths = {"orders", "orders.items"})   // nested path
    Optional<Customer> findDetailedById(Long id);
}

// --------------- Ex3 : Fix 3 - batch fetching (global safety net) ---------------
// application.yml
// spring:
//   jpa:
//     properties:
//       hibernate:
//         default_batch_fetch_size: 50

// or only on one association
@OneToMany(mappedBy = "customer")
@BatchSize(size = 50)
private List<Order> orders = new ArrayList<>();
// 100 customers -> select customers (1) + select orders where customer_id in (50 ids) (2 queries) = 3 queries total

// --------------- Ex4 : Fix 4 - subselect ---------------
@OneToMany(mappedBy = "customer")
@Fetch(FetchMode.SUBSELECT)
private List<Order> ordersLoadedBySubselect = new ArrayList<>();

// --------------- Ex5 : Fix 5 - DTO projection with aggregation (best for the report) ---------------
public record CustomerOrderCount(Long id, String name, long orderCount, BigDecimal totalSpent) { }

public interface CustomerRepository3 extends JpaRepository<Customer, Long> {

    @Query("""
           select new com.shop.customer.dto.CustomerOrderCount(
                  c.id, c.name, count(o), coalesce(sum(o.totalAmount), 0))
           from Customer c
           left join c.orders o
           group by c.id, c.name
           """)
    List<CustomerOrderCount> findOrderCounts();             // 1 query, 4 columns, no entities
}

// --------------- Ex6 : Interface (closed) projection ---------------
public interface CustomerView {
    Long getId();
    String getName();
    String getCity();
}
List<CustomerView> findByCity(String city);                  // selects only id, name, city

// --------------- Ex7 : The fixed report service ---------------
@Service
public class CustomerReportService {

    private final CustomerRepository3 customerRepository;

    public CustomerReportService(CustomerRepository3 customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Transactional(readOnly = true)
    public List<CustomerOrderCount> summaries() {
        return customerRepository.findOrderCounts();         // always 1 query, even for 1,000,000 customers
    }
}

// --------------- Ex8 : Details endpoint (entity needed, one customer) ---------------
@Transactional(readOnly = true)
public CustomerDetailsResponse details(Long id) {
    Customer c = customerRepository.findWithOrders(id)
            .orElseThrow(() -> new CustomerNotFoundException(id));
    return CustomerDetailsResponse.from(c);                  // mapping happens inside the transaction
}

// --------------- Ex9 : EXTRA_LAZY so size() runs a count query (Hibernate specific) ---------------
@OneToMany(mappedBy = "customer", fetch = FetchType.LAZY)
@org.hibernate.annotations.LazyCollection(org.hibernate.annotations.LazyCollectionOption.EXTRA)
private List<Order> orders;
// customer.getOrders().size() -> select count(*) from orders where customer_id = ?
// Still one query per customer in a loop, so a group by DTO query remains the best answer for lists.

// --------------- Ex10 : JOIN vs JOIN FETCH ---------------
// select c from Customer c join c.orders o where o.status = 'PAID'          -> filters customers, orders stay LAZY (N+1 later)
// select c from Customer c join fetch c.orders o where o.status = 'PAID'    -> filters AND loads orders
// Caution : a fetch join with a where on the child loads only the matching children, so the collection is PARTIAL.
// Do not modify or reuse such a collection as if it contained all orders.`
        }
    ]
},
{
    id: 32,
    title: "N+1 with ManyToOne: Employee -> Department (EAGER trap, findAll vs findById, ToOne fixes)",
    note: [
        {
            interview: `<b>Does N+1 happen with ManyToOne?</b> : Yes. Loading 500 employees, then reading <b>employee.getDepartment().getName()</b> triggers one SELECT per distinct department (the persistence context caches by id, so repeated departments are loaded once).
<b>What is the default fetch type of @ManyToOne?</b> : <b>EAGER</b>. Same for @OneToOne. @OneToMany and @ManyToMany default to LAZY.
<b>Why is default EAGER on ManyToOne dangerous?</b> : <b>employeeRepository.findById(id)</b> uses an outer join and loads the department in one query, but <b>findAll() and JPQL/derived queries ignore the EAGER join</b> and run <b>N extra selects</b> right after the main query, even if you never use the department.
<b>How do you fix it?</b> : <b>1)</b> Declare <b>fetch = FetchType.LAZY</b> on every to-one mapping. <b>2)</b> Fetch the department only where needed with <b>JOIN FETCH</b> or <b>@EntityGraph</b>. <b>3)</b> For lists use a <b>DTO projection</b> joining the department columns.
<b>Why is JOIN FETCH on a ManyToOne safe with pagination?</b> : A to-one join does <b>not multiply rows</b> (each employee has exactly one department), so LIMIT is applied in SQL normally.
<b>What does a LAZY ManyToOne contain?</b> : A <b>Hibernate proxy</b> (subclass) holding only the id. Accessing the id does not hit the DB, accessing any other field does.
<b>getReferenceById vs findById?</b> : <b>getReferenceById</b> returns a proxy without a SELECT, perfect to set a foreign key (employee.setDepartment(ref)). <b>findById</b> loads the row.
<b>Can LAZY ManyToOne fail?</b> : Yes, accessing the proxy after the session closed gives <b>LazyInitializationException</b>. Map to DTO inside the transaction.
<b>What about OneToOne lazy?</b> : The inverse side of OneToOne (without the foreign key) cannot be lazy reliably because Hibernate must query to know if it is null. Use <b>@MapsId</b> (shared key) or model it as ManyToOne from the owning side.
<b>Interview one liner</b> : <b>Make all to-one associations LAZY, fetch them explicitly per query, never rely on EAGER.</b>`,
            definition: `A <b>to-one association</b> (@ManyToOne, @OneToOne) holds a single reference. Hibernate treats <b>EAGER</b> as a mapping-level instruction to load the target with the owner. For <b>find by id</b> it can use a join, but for queries it must run <b>separate selects</b> for the targets, creating N+1. <b>LAZY</b> replaces the target with a <b>proxy</b> until first use.`,
            text1: `<b>1) Model</b>
<b>Department</b> (id, name, location) has many <b>Employees</b>. <b>Employee</b> (id, name, salary, department_id, manager_id).
Employee -> Department is <b>ManyToOne</b> (foreign key in employee table). Employee -> Manager is a <b>self reference ManyToOne</b>.

<b>2) What happens with default EAGER</b>
employeeRepository.findAll() produces :
select ... from employee                                        <b>(1)</b>
select ... from department where id = 10                        <b>(2)</b>
select ... from department where id = 20                        <b>(3)</b>
select ... from department where id = 30                        <b>(4)</b>
One select per <b>distinct</b> department (not per employee, because of the first-level cache). With a self reference manager mapping, the same pattern repeats for managers.
Result : an innocent findAll() on employees runs 1 + D + M queries.

<b>3) Why developers do not notice</b>
Department count is small in test data. The extra queries are fast. Nothing in the code looks like a loop.

<b>4) After switching to LAZY</b>
findAll() runs <b>1 query</b>. Accessing department fields in a loop runs the same D extra selects (smaller problem but still N+1 style). So you must still <b>fetch what you display</b>.

<b>5) Best fixes for the Employee list screen</b>
<b>List with department name</b> -> <b>DTO projection with join</b> (1 query, only needed columns).
<b>Employee entity with department for editing</b> -> <b>JOIN FETCH</b> / <b>EntityGraph(attributePaths = "department")</b>.
<b>Employees of one department</b> -> filter by <b>department.id</b> (uses the foreign key column, no join needed).
<b>Departments with employee count</b> -> group by DTO query from the Department side.

<b>6) Filtering by a to-one field without loading it</b>
<b>findByDepartmentId(Long id)</b> or <b>department.id = :id</b> in JPQL uses the employee.department_id column directly, no join and no department load.
<b>findByDepartmentName(String name)</b> needs a join (still does not load the department entity unless fetched).

<b>7) Setting relationships cheaply</b>
When creating an employee with a known department id, use <b>departmentRepository.getReferenceById(id)</b>. This avoids a SELECT. If the id does not exist, a foreign key violation occurs at flush.

<b>8) Self reference (manager)</b>
A manager is also an Employee. LAZY mapping + fetch the manager only when displaying it. Recursive structures (org chart) should use a <b>recursive CTE native query</b> or load all employees of the tree in one query and build the tree in memory.

<b>9) Cache effect</b>
Within one transaction a department is loaded once and reused (first level cache). Across requests nothing is shared unless you use the second level cache, which is good for rarely changing reference data like departments.

<b>10) Common mistakes</b>
Leaving defaults on @ManyToOne. Using EAGER to avoid LazyInitializationException. Returning the Employee entity from a controller. Calling employee.getDepartment().getName() in a stream after findAll(). Using FetchType.EAGER on both sides of a bidirectional mapping (loops of loading).`,
            code1: `// --------------- Ex1 : Entities (note the explicit LAZY) ---------------
@Entity
@Table(name = "department")
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "dept_seq")
    @SequenceGenerator(name = "dept_seq", sequenceName = "dept_seq", allocationSize = 20)
    private Long id;

    private String name;
    private String location;

    @OneToMany(mappedBy = "department")
    private List<Employee> employees = new ArrayList<>();
    // getters and setters
}

@Entity
@Table(name = "employee")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "emp_seq")
    @SequenceGenerator(name = "emp_seq", sequenceName = "emp_seq", allocationSize = 50)
    private Long id;

    private String name;

    @Column(precision = 12, scale = 2)
    private BigDecimal salary;

    // DEFAULT would be EAGER. Always declare LAZY explicitly.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "manager_id")
    private Employee manager;
    // getters and setters
}

// --------------- Ex2 : EAGER trap, SQL generated by findAll() ---------------
// @ManyToOne                                  (default EAGER)
// private Department department;
//
// employeeRepository.findAll();
// select e.* from employee e
// select d.* from department d where d.id = ?     (repeated per distinct department)
// employeeRepository.findById(1L)  -> ONE query with left join to department (looks fine, hides the problem)

// --------------- Ex3 : BAD service code (N+1 even with LAZY) ---------------
@Transactional(readOnly = true)
public List<EmployeeRow> listBad() {
    return employeeRepository.findAll().stream()
            .map(e -> new EmployeeRow(e.getId(), e.getName(),
                    e.getDepartment().getName()))                 // department proxy initialized one by one
            .toList();
}

public record EmployeeRow(Long id, String name, String departmentName) { }

// --------------- Ex4 : Fix A - DTO projection with join (best for list screens) ---------------
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    @Query("""
           select new com.shop.hr.dto.EmployeeRow(e.id, e.name, d.name)
           from Employee e join e.department d
           where (:departmentId is null or d.id = :departmentId)
           """)
    Page<EmployeeRow> findRows(@Param("departmentId") Long departmentId, Pageable pageable);   // pagination is safe, to-one join
}

// --------------- Ex5 : Fix B - JOIN FETCH / EntityGraph when the entity is needed ---------------
@Query("select e from Employee e join fetch e.department where e.salary > :min")
List<Employee> findHighPaid(@Param("min") BigDecimal min);

@EntityGraph(attributePaths = {"department", "manager"})
List<Employee> findByDepartmentId(Long departmentId);                // filter on FK column, fetch both to-one

// pagination with a to-one fetch is fine
@EntityGraph(attributePaths = "department")
Page<Employee> findBySalaryGreaterThan(BigDecimal min, Pageable pageable);

// --------------- Ex6 : Set a relationship without a SELECT ---------------
@Transactional
public Employee hire(HireRequest request) {
    Employee e = new Employee();
    e.setName(request.name());
    e.setSalary(request.salary());
    e.setDepartment(departmentRepository.getReferenceById(request.departmentId()));   // proxy, no query
    return employeeRepository.save(e);                                                // only INSERT
}

// --------------- Ex7 : Departments with employee count (aggregate from the parent side) ---------------
public record DepartmentStats(Long id, String name, long employeeCount, BigDecimal avgSalary) { }

@Query("""
       select new com.shop.hr.dto.DepartmentStats(d.id, d.name, count(e), coalesce(avg(e.salary), 0))
       from Department d left join d.employees e
       group by d.id, d.name
       order by d.name
       """)
List<DepartmentStats> departmentStats();

// --------------- Ex8 : Org chart with a recursive CTE (one query for the whole hierarchy) ---------------
@Query(value = """
        with recursive tree as (
            select id, name, manager_id, 1 as level from employee where id = :rootId
            union all
            select e.id, e.name, e.manager_id, t.level + 1
            from employee e join tree t on e.manager_id = t.id
        )
        select id, name, manager_id as managerId, level from tree order by level
        """, nativeQuery = true)
List<OrgNode> findTeam(@Param("rootId") Long rootId);

public interface OrgNode {
    Long getId();
    String getName();
    Long getManagerId();
    Integer getLevel();
}

// --------------- Ex9 : Second level cache for rarely changing reference data ---------------
@Entity
@Cacheable
@org.hibernate.annotations.Cache(usage = CacheConcurrencyStrategy.READ_ONLY)
public class Designation {
    @Id private Long id;
    private String title;
}`
        }
    ]
},
{
    id: 33,
    title: "N+1 with pagination and nested collections: Customer -> Loans -> Repayments (MultipleBagFetchException, two query pattern)",
    note: [
        {
            interview: `<b>Why does JOIN FETCH with pagination warn?</b> : Joining a collection multiplies rows (1 customer with 5 loans = 5 rows). SQL LIMIT would cut rows, not customers, so Hibernate <b>fetches all rows and paginates in memory</b> (warning HHH90003004). With a big table this causes <b>OutOfMemoryError and slow responses</b>.
<b>What is the correct pattern for paginated parent + children?</b> : <b>Two queries</b>. Query 1 : <b>page of parent ids</b> (pagination in the database). Query 2 : load those parents with <b>JOIN FETCH children where id in :ids</b>. Or use <b>batch fetching</b> so children load with IN queries automatically.
<b>What is MultipleBagFetchException?</b> : Thrown when one query tries to JOIN FETCH <b>two List collections (bags)</b>, for example customer.loans and customer.cards. Hibernate cannot distinguish duplicates in a Cartesian product of bags.
<b>How do you fix it?</b> : <b>1)</b> Fetch <b>one collection per query</b> (several queries, same persistence context, Hibernate merges them). <b>2)</b> Use <b>Set</b> instead of List (works but creates a large cartesian product). <b>3)</b> Use <b>batch fetching</b>. <b>4)</b> Use <b>DTO queries</b> per collection. Do <b>not</b> fix it by adding @OrderColumn or EAGER blindly.
<b>What is a Cartesian product problem?</b> : Fetching loans (10) and cards (10) together returns 10 x 10 = 100 rows per customer. It grows multiplicatively and hurts memory and network.
<b>How do you load three levels (Customer -> Loans -> Repayments)?</b> : Query 1 : customers page ids. Query 2 : customers JOIN FETCH loans by ids. Query 3 : loans JOIN FETCH repayments where loan.customer.id in :ids. Hibernate fills the same entity instances. Total 3 queries regardless of N.
<b>What about counting?</b> : A paginated endpoint needs <b>total elements</b>. Spring Data runs a <b>count query</b> for Page. For heavy queries use <b>Slice</b> (no count) or a cheaper separate count.
<b>Customer -> Loans real time use</b> : Loan officer screen shows 20 customers per page with loan amounts and outstanding balance. A DTO with group by returns this in 1 query, no entity graph needed.
<b>What about @OneToMany unidirectional with @JoinColumn?</b> : Works, but Hibernate issues extra UPDATE statements to set the foreign key. Prefer bidirectional with the owning ManyToOne.
<b>One line answer</b> : <b>Paginate on ids, fetch children for those ids, one collection per query, or let batch fetching do it.</b>`,
            definition: `A <b>bag</b> is an unordered <b>List</b> without an order column that may contain duplicates. Hibernate refuses to fetch two bags in one query (<b>MultipleBagFetchException</b>). <b>In-memory pagination</b> happens when a collection fetch is combined with firstResult/maxResults, which forces Hibernate to apply the limit after loading all joined rows.`,
            text1: `<b>1) Model</b>
<b>Customer</b> 1 -> * <b>Loan</b> (loanNumber, principal, interestRate, status, startDate). <b>Loan</b> 1 -> * <b>Repayment</b> (dueDate, amount, paid). A customer also has <b>Cards</b> (second collection to demonstrate the bag problem).

<b>2) Naive code behaviour</b>
findAll customers page (1), then for each customer loans (N), then for each loan repayments (N x M). For 20 customers with 5 loans: 1 + 20 + 100 = <b>121 queries</b> for one page. This is the <b>nested N+1</b>, it multiplies per level.

<b>3) Page of parents and children (two query pattern step by step)</b>
Step 1 : select c.id from Customer c where c.status = :status order by c.name (with Pageable). <b>Pagination is done by the database.</b>
Step 2 : select distinct c from Customer c left join fetch c.loans where c.id in :ids. Re-sort in the service in the order of the ids.
Step 3 (optional third level) : select l from Loan l left join fetch l.repayments where l.customer.id in :ids. Because the loans are already in the persistence context, Hibernate fills the repayments of the <b>same Loan instances</b>.

<b>4) Why this works</b>
The persistence context guarantees <b>one instance per id</b>. Later queries <b>initialize collections</b> on the already loaded entities. You pay 3 queries and no cartesian product between sibling collections.

<b>5) Alternative : batch fetching</b>
Keep the parent page query simple (pagination works), then with default_batch_fetch_size=50 loans load by IN (50 ids) on first access, repayments the same way. Code stays natural, queries stay low (about 1 + 1 + 1 for a page of 20).

<b>6) Alternative : DTO / report queries</b>
For summary screens (outstanding balance, next due date) compute in SQL :
select c.id, c.name, count(l), sum(l.outstanding) from Customer c left join c.loans l group by c.id, c.name. No collections are loaded at all.

<b>7) Sorting and stability</b>
Always include a <b>unique tie-breaker (id)</b> in the sort so pages do not repeat or skip rows.

<b>8) Detecting in-memory pagination</b>
Log shows a Hibernate warning HHH90003004 "firstResultOrMaxResults specified with collection fetch; applying in memory" and the SQL has <b>no limit/offset</b>.

<b>9) Large exports</b>
For exporting all customers with loans, use <b>Stream/ScrollableResults or pagination by id range</b> and <b>flush + clear</b> the persistence context per chunk to keep memory flat.

<b>10) Hibernate 6 notes</b>
Duplicate parent rows from a fetch join are removed automatically, DISTINCT is no longer needed for that purpose (it still sends DISTINCT to the database unless you use the hint to pass it through only to Hibernate). Use <b>Set</b> when order is irrelevant and <b>@OrderBy</b> when order matters.`,
            code1: `// --------------- Ex1 : Entities ---------------
@Entity
public class Customer {
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "customer_seq")
    @SequenceGenerator(name = "customer_seq", sequenceName = "customer_seq", allocationSize = 50)
    private Long id;
    private String name;

    @Enumerated(EnumType.STRING)
    private CustomerStatus status;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("startDate desc")
    private List<Loan> loans = new ArrayList<>();

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Card> cards = new ArrayList<>();        // second bag

    public void addLoan(Loan loan) { loans.add(loan); loan.setCustomer(this); }
}

@Entity
public class Loan {
    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "loan_seq")
    @SequenceGenerator(name = "loan_seq", sequenceName = "loan_seq", allocationSize = 50)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    private String loanNumber;
    @Column(precision = 14, scale = 2) private BigDecimal principal;
    @Column(precision = 5, scale = 2)  private BigDecimal interestRate;
    @Column(precision = 14, scale = 2) private BigDecimal outstanding;
    private LocalDate startDate;

    @Enumerated(EnumType.STRING)
    private LoanStatus status;

    @OneToMany(mappedBy = "loan", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<Repayment> repayments = new LinkedHashSet<>();
}

@Entity
public class Repayment {
    @Id @GeneratedValue private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "loan_id", nullable = false)
    private Loan loan;

    private LocalDate dueDate;
    @Column(precision = 12, scale = 2) private BigDecimal amount;
    private boolean paid;
}

// --------------- Ex2 : Nested N+1 (BAD) : 1 + N + N*M queries ---------------
@Transactional(readOnly = true)
public List<CustomerLoanView> badPage(Pageable pageable) {
    return customerRepository.findAll(pageable).stream()
            .map(c -> new CustomerLoanView(c.getName(),
                    c.getLoans().stream()                                       // query per customer
                            .map(l -> l.getRepayments().size())                 // query per loan
                            .reduce(0, Integer::sum)))
            .toList();
}

// --------------- Ex3 : Pagination with collection JOIN FETCH (BAD, in-memory paging) ---------------
@Query("select c from Customer c left join fetch c.loans where c.status = :status")
Page<Customer> pageWithLoansBad(@Param("status") CustomerStatus status, Pageable pageable);
// WARN HHH90003004: firstResultOrMaxResults specified with collection fetch; applying in memory

// --------------- Ex4 : MultipleBagFetchException (BAD) ---------------
@Query("select c from Customer c left join fetch c.loans left join fetch c.cards")
List<Customer> loansAndCardsBad();           // throws MultipleBagFetchException (two List collections)

// --------------- Ex5 : Two query pattern (GOOD, pagination in the database) ---------------
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    @Query("select c.id from Customer c where c.status = :status")
    Page<Long> findIdsByStatus(@Param("status") CustomerStatus status, Pageable pageable);

    @Query("select distinct c from Customer c left join fetch c.loans where c.id in :ids")
    List<Customer> findWithLoansByIdIn(@Param("ids") List<Long> ids);
}

public interface LoanRepository extends JpaRepository<Loan, Long> {

    @Query("select distinct l from Loan l left join fetch l.repayments where l.customer.id in :customerIds")
    List<Loan> findWithRepaymentsByCustomerIds(@Param("customerIds") List<Long> customerIds);
}

@Service
public class LoanPortfolioService {

    private final CustomerRepository customerRepository;
    private final LoanRepository loanRepository;

    public LoanPortfolioService(CustomerRepository customerRepository, LoanRepository loanRepository) {
        this.customerRepository = customerRepository;
        this.loanRepository = loanRepository;
    }

    @Transactional(readOnly = true)
    public Page<CustomerPortfolioDto> page(CustomerStatus status, Pageable pageable) {
        Page<Long> idPage = customerRepository.findIdsByStatus(status, pageable);      // query 1 (LIMIT in SQL)
        List<Long> ids = idPage.getContent();
        if (ids.isEmpty()) return Page.empty(pageable);

        List<Customer> customers = customerRepository.findWithLoansByIdIn(ids);         // query 2
        loanRepository.findWithRepaymentsByCustomerIds(ids);                            // query 3 (fills repayments on the SAME Loan objects)

        Map<Long, Customer> byId = customers.stream().collect(Collectors.toMap(Customer::getId, c -> c));
        List<CustomerPortfolioDto> dtos = ids.stream()                                   // keep the page order
                .map(byId::get)
                .map(CustomerPortfolioDto::from)
                .toList();
        return new PageImpl<>(dtos, pageable, idPage.getTotalElements());
    }
}

// --------------- Ex6 : Batch fetching alternative (simple code, few queries) ---------------
// spring.jpa.properties.hibernate.default_batch_fetch_size = 50
@Transactional(readOnly = true)
public List<CustomerPortfolioDto> pageWithBatch(CustomerStatus status, Pageable pageable) {
    Page<Customer> page = customerRepository.findByStatus(status, pageable);     // simple, paginated
    return page.stream().map(CustomerPortfolioDto::from).toList();               // loans and repayments load in IN batches
}

// --------------- Ex7 : DTO aggregate for the loan officer screen (1 query, no collections) ---------------
public record CustomerLoanSummary(Long customerId, String name, long activeLoans,
                                  BigDecimal totalOutstanding, LocalDate nextDueDate) { }

@Query("""
       select new com.shop.loan.dto.CustomerLoanSummary(
              c.id, c.name, count(l), coalesce(sum(l.outstanding), 0), min(r.dueDate))
       from Customer c
       left join c.loans l on l.status = com.shop.loan.LoanStatus.ACTIVE
       left join l.repayments r on r.paid = false
       where c.status = :status
       group by c.id, c.name
       """)
Page<CustomerLoanSummary> loanSummaries(@Param("status") CustomerStatus status, Pageable pageable);
// add a countQuery attribute if Spring cannot derive the count for a group by query

// --------------- Ex8 : Two collections without cartesian product (one collection per query) ---------------
@Transactional(readOnly = true)
public Customer loadFull(Long id) {
    Customer c = customerRepository.findWithLoans(id).orElseThrow();      // join fetch loans
    customerRepository.findWithCards(id);                                  // join fetch cards (same instance, now initialized)
    return c;
}

// --------------- Ex9 : Large export in chunks (flat memory) ---------------
@Transactional(readOnly = true)
public void exportAll(Consumer<CustomerPortfolioDto> sink) {
    Long lastId = 0L;
    while (true) {
        List<Long> ids = customerRepository.findNextIds(lastId, PageRequest.of(0, 500));   // where id > :lastId order by id
        if (ids.isEmpty()) break;
        customerRepository.findWithLoansByIdIn(ids).forEach(c -> sink.accept(CustomerPortfolioDto.from(c)));
        entityManager.clear();                                                              // detach, free memory
        lastId = ids.get(ids.size() - 1);
    }
}`
        }
    ]
},
{
    id: 34,
    title: "more N+1 examples: Order -> Items -> Product, Student <-> Course, Author -> Books, Product -> Reviews, OneToOne and Spring Data REST/serialization",
    note: [
        {
            interview: `<b>Order -> OrderItems -> Product (3 levels)</b> : Listing orders with item names causes <b>1 + N (items) + N x M (products)</b> queries. Fix with <b>@EntityGraph(attributePaths = {"items", "items.product"})</b> for a single order, <b>batch fetching</b> for pages, <b>DTO join query</b> for flat reports.
<b>Student <-> Course (ManyToMany)</b> : Accessing student.getCourses() per student runs a join table query per student. Fix with <b>JOIN FETCH</b>, <b>batch size</b>, or by modeling the <b>join entity (Enrollment)</b> and querying it directly with a DTO.
<b>Author -> Books</b> : Classic example. Showing author names with book titles in a list needs a <b>DTO join</b> or <b>JOIN FETCH</b>. If you only need the count, use <b>group by</b>.
<b>Product -> Reviews</b> : Reviews can be thousands per product. Do <b>not map a huge OneToMany</b> or fetch it. Use <b>a paged query on the Review repository (findByProductId(pageable))</b> and keep <b>avgRating and reviewCount</b> as columns on Product.
<b>OneToOne (User -> Profile)</b> : On the inverse side Hibernate loads eagerly with extra selects. Use <b>@MapsId</b> with a lazy owning side, or query the profile directly by user id.
<b>Employee -> Projects (ManyToMany with extra data)</b> : Use an explicit <b>ProjectAssignment entity</b> (role, allocation percent), not @ManyToMany.
<b>Spring Data REST / Jackson N+1</b> : Returning entities from controllers makes Jackson call getters and load lazy data (or crash with LazyInitializationException). Always return <b>DTOs</b>.
<b>@Formula / computed fields</b> : A @Formula with a subselect runs for every row loaded, check its cost.
<b>@ElementCollection N+1</b> : Collections of basic values (phone numbers, tags) also load lazily per owner. Use fetch join or batch size.
<b>Inheritance and N+1</b> : Polymorphic queries with TABLE_PER_CLASS or JOINED can create unions or many joins. Prefer SINGLE_TABLE for hot read paths, or query concrete subclasses.
<b>How do you review a project for N+1 quickly?</b> : Turn on statistics, set default_batch_fetch_size, scan for <b>EAGER</b>, <b>entities in controllers</b>, <b>loops calling getters</b>, then add <b>query count assertions</b> to integration tests of key endpoints.
<b>Is N+1 only a Hibernate problem?</b> : No. Any ORM or even hand written loops of repository calls (calling a microservice or repository per row) produce the same pattern.`,
            definition: `The N+1 pattern appears <b>wherever a loop touches a relationship that is not already loaded</b>. The cure is always the same idea: <b>load related data for many parents in a constant number of queries</b> (join, IN list, subselect, or aggregate) and expose <b>DTOs</b> that contain only the data the screen needs.`,
            text1: `<b>1) Order -> OrderItems -> Product (e-commerce)</b>
Order list page shows order number, status and the first product names.
Naive : orders (1), items per order (N), product per item (N x M).
Better : DTO query joining items and products for the page ids, or EntityGraph for one order details page. For a product name in an order item, remember <b>snapshot the product name and price in OrderItem</b> so the list page needs no product join at all. This is also correct business modeling.

<b>2) Student <-> Course (ManyToMany)</b>
Join table student_course. Reading courses of 100 students : 1 + 100 queries.
<b>Set</b> instead of List for @ManyToMany avoids delete all + reinsert on modification.
When the relationship has attributes (grade, enrolledOn) create <b>Enrollment</b> with two ManyToOne fields and query <b>Enrollment</b> directly : select new EnrollmentRow(s.name, c.title, e.grade) from Enrollment e join e.student s join e.course c.

<b>3) Author -> Books</b>
Authors page showing "number of books" and "latest book title". Use one query with <b>count(b)</b> and <b>max(b.publishedOn)</b> grouped by author. For latest title you can use a window function or a correlated subquery in a native query.

<b>4) Product -> Reviews</b>
Product page needs product + first 10 reviews + rating summary. Three small queries are fine : product by id, reviews page (<b>findByProductId with PageRequest and sort by createdAt desc</b>), rating summary stored on the product. Never fetch the whole reviews collection.

<b>5) User -> Profile (OneToOne)</b>
Use <b>@MapsId</b> so the profile primary key equals the user id. Load profile by id directly, no join needed. Alternatively merge small profile columns into the user table.

<b>6) Where hidden N+1 loves to live</b>
<b>Mapper libraries</b> (MapStruct) calling collection getters. <b>Stream.map</b> after findAll. <b>Validation or security code</b> that checks ownership by loading a lazy parent for each row. <b>Auditing listeners</b>. <b>toString/equals/hashCode</b> with collections. <b>Swagger/Jackson</b> serialization of entities.

<b>7) Authorization checks causing N+1</b>
Filtering a list of orders by "belongs to current customer" in Java after loading all orders and their customers is both an N+1 and a security smell. Filter in the query : where o.customer.id = :customerId.

<b>8) N+1 across services (microservices)</b>
A loop calling product-service for each cart item is the <b>distributed N+1</b>. Provide a <b>batch endpoint</b> (GET /products?ids=1,2,3) and call it once (as in the Spring Cloud notes with Feign).

<b>9) Good defaults checklist</b>
All to-one mappings LAZY. All collections LAZY. default_batch_fetch_size set. open-in-view false. Controllers return DTOs. List endpoints use DTO projections and pagination. Count queries for sizes. Integration tests assert query counts.

<b>10) Trade-off remark for interviews</b>
Perfect elimination of every extra query is not the goal. The goal is a <b>bounded, predictable number of queries per endpoint</b> that does not grow with data size.`,
            code1: `// --------------- Ex1 : Order -> OrderItem -> Product, flat DTO query (no entities, no N+1) ---------------
public record OrderLineRow(Long orderId, String status, Instant createdAt,
                           String productName, int quantity, BigDecimal unitPrice) { }

@Query("""
       select new com.shop.order.dto.OrderLineRow(
              o.id, str(o.status), o.createdAt, i.productName, i.quantity, i.unitPrice)
       from Order o join o.items i
       where o.id in :orderIds
       order by o.createdAt desc, o.id desc
       """)
List<OrderLineRow> findLines(@Param("orderIds") List<Long> orderIds);

// single order details with nested EntityGraph
@EntityGraph(attributePaths = {"items", "items.product"})
Optional<Order> findDetailedById(Long id);

// --------------- Ex2 : Student <-> Course with explicit Enrollment entity ---------------
@Entity
public class Enrollment {
    @Id @GeneratedValue private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Course course;

    private LocalDate enrolledOn;
    private String grade;
}

public record EnrollmentRow(String studentName, String courseTitle, String grade) { }

@Query("""
       select new com.shop.school.dto.EnrollmentRow(s.name, c.title, e.grade)
       from Enrollment e join e.student s join e.course c
       where c.id = :courseId
       """)
Page<EnrollmentRow> findByCourse(@Param("courseId") Long courseId, Pageable pageable);

// plain @ManyToMany with Set and a fetch join (when you really need entities)
@ManyToMany
@JoinTable(name = "student_course",
           joinColumns = @JoinColumn(name = "student_id"),
           inverseJoinColumns = @JoinColumn(name = "course_id"))
private Set<Course> courses = new HashSet<>();

@Query("select distinct s from Student s left join fetch s.courses where s.id in :ids")
List<Student> findWithCourses(@Param("ids") List<Long> ids);

// --------------- Ex3 : Author -> Books count and latest date ---------------
public record AuthorStats(Long id, String name, long bookCount, LocalDate lastPublished) { }

@Query("""
       select new com.shop.library.dto.AuthorStats(a.id, a.name, count(b), max(b.publishedOn))
       from Author a left join a.books b
       group by a.id, a.name
       """)
List<AuthorStats> authorStats();

// --------------- Ex4 : Product -> Reviews with paging (never map a giant collection) ---------------
public interface ReviewRepository extends JpaRepository<Review, Long> {
    Page<Review> findByProductId(Long productId, Pageable pageable);

    @Query("select avg(r.stars), count(r) from Review r where r.productId = :productId")
    Object[] summary(@Param("productId") Long productId);
}

@Service
public class ProductPageService {
    @Transactional(readOnly = true)
    public ProductPageDto get(Long productId) {
        Product p = productRepository.findById(productId).orElseThrow();
        Page<Review> reviews = reviewRepository.findByProductId(productId,
                PageRequest.of(0, 10, Sort.by(Sort.Direction.DESC, "createdAt")));
        return ProductPageDto.of(p, reviews.map(ReviewDto::from).getContent());   // 2 queries
    }
}

// --------------- Ex5 : OneToOne with @MapsId (profile loaded directly by user id) ---------------
@Entity
public class UserProfile {
    @Id
    private Long id;                       // same value as user id

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "id")
    private AppUser user;

    private String phone;
    private String bio;
}
Optional<UserProfile> profile = userProfileRepository.findById(userId);   // 1 query, no join on the user needed

// --------------- Ex6 : Batch endpoint to avoid a distributed N+1 (Feign) ---------------
@FeignClient(name = "product-service")
public interface ProductClient {
    @GetMapping("/api/products")
    List<ProductResponse> getByIds(@RequestParam("ids") List<Long> ids);       // ONE remote call for the whole cart
}

public List<CartLine> enrich(List<CartItem> items) {
    Map<Long, ProductResponse> products = productClient.getByIds(items.stream().map(CartItem::productId).toList())
            .stream().collect(Collectors.toMap(ProductResponse::id, p -> p));
    return items.stream().map(i -> CartLine.of(i, products.get(i.productId()))).toList();
}
// BAD : items.forEach(i -> productClient.getProduct(i.productId()));   // N remote calls

// --------------- Ex7 : Security filter in the query, not in Java ---------------
// BAD : orderRepository.findAll().stream().filter(o -> o.getCustomer().getId().equals(currentId))...
// GOOD
Page<Order> findByCustomerId(Long customerId, Pageable pageable);

// --------------- Ex8 : @ElementCollection tags with batch size ---------------
@ElementCollection
@CollectionTable(name = "product_tag", joinColumns = @JoinColumn(name = "product_id"))
@Column(name = "tag")
@BatchSize(size = 50)
private Set<String> tags = new HashSet<>();

// --------------- Ex9 : Controller returns DTO, never the entity ---------------
@GetMapping("/orders/{id}")
public OrderDetailsResponse get(@PathVariable Long id, @AuthenticationPrincipal Jwt jwt) {
    return orderQueryService.getDetails(id, Long.valueOf(jwt.getSubject()));   // mapping done inside @Transactional(readOnly = true)
}`
        }
    ]
},
{
    id: 35,
    title: "JPA query performance tuning checklist and interview questions (indexes, projections, batching, locking, caching)",
    note: [
        {
            interview: `<b>How do you approach a slow JPA endpoint?</b> : <b>1)</b> Measure (APM, logs). <b>2)</b> Count queries (N+1?). <b>3)</b> Read the generated SQL. <b>4)</b> Run <b>EXPLAIN ANALYZE</b> on slow SQL. <b>5)</b> Fix fetch plan (JOIN FETCH / batch / DTO). <b>6)</b> Add or fix <b>indexes</b>. <b>7)</b> Add <b>pagination</b>. <b>8)</b> Cache if read-heavy. <b>9)</b> Re-measure and add a regression test.
<b>Entity vs DTO projection?</b> : Entity when you <b>modify</b> data (dirty checking, cascades). DTO projection when you only <b>read</b>, it selects fewer columns, skips persistence context and dirty checking.
<b>What does @Transactional(readOnly = true) do?</b> : Spring marks the transaction read-only, Hibernate sets <b>FlushMode.MANUAL</b> (no dirty check or flush) and the driver/DB may optimize or route to a replica. It does not stop a native query from writing, it is a hint.
<b>Why is findAll() on a big table dangerous?</b> : Loads every row as entities into memory. Always paginate or stream.
<b>Page vs Slice?</b> : Page runs an extra <b>count query</b> (total pages), Slice only checks if a next page exists (cheaper, infinite scroll).
<b>Offset vs keyset pagination?</b> : Offset gets slower with page number (database skips rows). Keyset ("where id < :lastId") stays fast with an index.
<b>exists vs count vs findFirst?</b> : Use <b>existsBy</b> (stops at first match) instead of count > 0 or loading an entity.
<b>Why SEQUENCE over IDENTITY?</b> : IDENTITY forces an immediate INSERT to get the id, so <b>JDBC batch inserts are disabled</b>. SEQUENCE with allocationSize allows batching.
<b>How do you do fast bulk inserts?</b> : SEQUENCE ids, <b>hibernate.jdbc.batch_size=50</b>, <b>order_inserts=true</b>, saveAll in chunks, <b>flush and clear</b> per chunk. For PostgreSQL add <b>reWriteBatchedInserts=true</b>.
<b>Bulk update 100,000 rows?</b> : One JPQL/native UPDATE with @Modifying (clearAutomatically), not loading entities.
<b>What is the cartesian product problem?</b> : Fetching several collections in one query multiplies rows. Use separate queries.
<b>Optimistic vs pessimistic lock?</b> : Optimistic (@Version) for rare conflicts, retry on failure. Pessimistic (SELECT FOR UPDATE) for hot rows, short transactions, lock timeout.
<b>First vs second level cache?</b> : First is per session, always on. Second is shared, optional, for rarely changing reference data. Query cache rarely helps.
<b>What is the open-in-view anti-pattern?</b> : Keeps the EntityManager open until the view is rendered, so lazy loading works in controllers and hides N+1 and holds DB connections longer. Set <b>spring.jpa.open-in-view=false</b>.
<b>What is the effect of a missing index?</b> : Full table scan for every query on that column, response time grows linearly with table size.
<b>Fetch type best practice in one sentence</b> : <b>LAZY everywhere, fetch explicitly per use case, DTOs for reads, batch size as safety net, pagination always.</b>`,
            definition: `<b>Query performance tuning</b> in JPA is the process of reducing <b>number of queries</b> (N+1, batching), <b>amount of data per query</b> (projections, pagination), and <b>cost of each query</b> (indexes, good SQL), while keeping <b>transactions short</b> and <b>connection use low</b>. It is measured with <b>query counts, SQL logs, EXPLAIN plans and latency percentiles</b>.`,
            text1: `<b>1) Tuning checklist in order of impact</b>
<b>A) Number of queries</b> : remove N+1, set default_batch_fetch_size, avoid per row repository calls in loops.
<b>B) Amount of data</b> : DTO projections, select only needed columns, pagination, no findAll on large tables, avoid loading big LOB columns (use @Basic(fetch = LAZY) with bytecode enhancement or separate table).
<b>C) Database side</b> : indexes on foreign keys, filter and sort columns, composite indexes in the right order, EXPLAIN ANALYZE, avoid functions on indexed columns (lower(email) needs a functional index), avoid leading wildcard LIKE '%x'.
<b>D) Transactions</b> : short, read-only for queries, no remote calls inside, correct isolation.
<b>E) Connections</b> : HikariCP pool size (often 10 to 30 per instance), connection timeout, leak detection. Bigger pools do not fix slow queries.
<b>F) Caching</b> : Redis/Spring Cache for read-heavy data, second level cache for reference data.
<b>G) Batch writes</b> : JDBC batching, sequence ids, flush/clear.

<b>2) Always index</b>
Foreign key columns (customer_id on orders, department_id on employee, loan_id on repayment). Columns used in where, join, order by. Unique business keys (email, order idempotency key). Composite index example : (customer_id, created_at desc) for "my latest orders".
PostgreSQL does <b>not</b> automatically index foreign keys. MySQL InnoDB does.

<b>3) Reading EXPLAIN</b>
Look for <b>Seq Scan</b> (full scan) on large tables, big <b>rows estimate differences</b>, <b>Sort</b> nodes without index, <b>Nested Loop</b> with huge outer rows. After adding an index run EXPLAIN again to confirm it is used.

<b>4) count queries</b>
Page requires a count. For joins with group by, give a <b>custom countQuery</b>. For huge tables use approximate counts, cached counts, or Slice.

<b>5) Locking and concurrency</b>
Optimistic locking with @Version + retry for typical updates. Atomic update queries (update ... set stock = stock - :q where id = :id and stock >= :q) for counters. Pessimistic write lock for scarce resources with timeout. Keep lock order consistent to avoid deadlocks.

<b>6) Avoiding common write performance problems</b>
<b>CascadeType.ALL on huge collections</b> (loads and merges everything). <b>List with remove(index)</b> on @ManyToMany (delete all and reinsert). <b>merge() in loops</b> (SELECT per row). <b>Spring Data save() with assigned ids</b> (extra SELECT). <b>Flushing too often</b> (saveAndFlush in loops).

<b>7) Hibernate statistics and tools</b>
<b>hibernate.generate_statistics</b>, <b>hibernate.session.events.log.LOG_QUERIES_SLOWER_THAN_MS</b>, <b>p6spy / datasource-proxy</b>, <b>Spring Boot Actuator + Micrometer (hikaricp metrics)</b>, <b>Hypersistence Optimizer</b> (commercial tool that detects mapping problems), <b>pg_stat_statements</b> in PostgreSQL.

<b>8) Production configuration reference</b>
open-in-view false, ddl-auto validate, default_batch_fetch_size 50, jdbc.batch_size 50, order_inserts/updates true, Hikari maximum-pool-size tuned, slow query logging on, Flyway for schema.

<b>9) Real incident story format (use in interviews)</b>
Symptom : order list API p95 3 s at peak. Diagnosis : statistics showed 102 statements per request (N+1 on items and products + EAGER ManyToOne). Fix : DTO projection with join + index on orders(customer_id, created_at) + pagination. Result : 2 queries, p95 80 ms, DB CPU dropped 60 percent. Prevention : query count assertion in integration tests.

<b>10) Anti-patterns summary</b>
EAGER everywhere. Entities as API responses. findAll().stream().filter(). Calling repositories in loops. Big OneToMany collections mapped just in case. Lombok @Data on entities. Long transactions around remote calls. No indexes on foreign keys. No pagination limits (page size unbounded).`,
            code1: `// --------------- Ex1 : Recommended production JPA configuration ---------------
// spring:
//   datasource:
//     hikari:
//       maximum-pool-size: 20
//       connection-timeout: 3000
//       leak-detection-threshold: 20000
//   jpa:
//     open-in-view: false
//     hibernate:
//       ddl-auto: validate
//     properties:
//       hibernate:
//         default_batch_fetch_size: 50
//         jdbc:
//           batch_size: 50
//         order_inserts: true
//         order_updates: true
//         generate_statistics: false            # true only in dev/test
//         session.events.log.LOG_QUERIES_SLOWER_THAN_MS: 200
// logging:
//   level:
//     org.hibernate.SQL_SLOW: INFO

// --------------- Ex2 : Indexes for the examples (Flyway migration V5__indexes.sql) ---------------
// CREATE INDEX idx_orders_customer_created ON orders (customer_id, created_at DESC);
// CREATE INDEX idx_order_item_order ON order_item (order_id);
// CREATE INDEX idx_employee_department ON employee (department_id);
// CREATE INDEX idx_loan_customer_status ON loan (customer_id, status);
// CREATE INDEX idx_repayment_loan_due ON repayment (loan_id, due_date) WHERE paid = false;
// CREATE UNIQUE INDEX uk_customer_email ON customer (lower(email));

// --------------- Ex3 : exists, count and limited queries ---------------
boolean existsByEmail(String email);                              // stops at the first row
Optional<Order> findFirstByCustomerIdOrderByCreatedAtDesc(Long customerId);
long countByCustomerIdAndStatus(Long customerId, OrderStatus status);

// --------------- Ex4 : Custom countQuery for a grouped Page query ---------------
@Query(value = """
               select new com.shop.dto.CustomerOrderCount(c.id, c.name, count(o), coalesce(sum(o.totalAmount), 0))
               from Customer c left join c.orders o group by c.id, c.name
               """,
       countQuery = "select count(c) from Customer c")
Page<CustomerOrderCount> pageOrderCounts(Pageable pageable);

// --------------- Ex5 : Bulk update without loading entities ---------------
@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("update Loan l set l.status = com.shop.loan.LoanStatus.OVERDUE where l.status = com.shop.loan.LoanStatus.ACTIVE and l.nextDueDate < :today")
int markOverdue(@Param("today") LocalDate today);

// --------------- Ex6 : Batch insert in chunks with flush and clear ---------------
@Transactional
public void importCustomers(List<Customer> customers) {
    int batchSize = 50;
    for (int i = 0; i < customers.size(); i++) {
        entityManager.persist(customers.get(i));
        if ((i + 1) % batchSize == 0) {
            entityManager.flush();
            entityManager.clear();
        }
    }
}

// --------------- Ex7 : Stream a large result set (low memory) ---------------
@QueryHints(@QueryHint(name = org.hibernate.jpa.HibernateHints.HINT_FETCH_SIZE, value = "500"))
@Query("select o from Order o where o.createdAt >= :from")
Stream<Order> streamOrders(@Param("from") Instant from);

@Transactional(readOnly = true)
public void exportOrders(Instant from, Consumer<OrderRow> sink) {
    try (Stream<Order> stream = orderRepository.streamOrders(from)) {         // must be closed
        stream.forEach(o -> {
            sink.accept(OrderRow.from(o));
            entityManager.detach(o);                                          // keep persistence context small
        });
    }
}

// --------------- Ex8 : Query count assertion helper for integration tests ---------------
@Component
public class QueryCounter {

    private final Statistics statistics;

    public QueryCounter(EntityManagerFactory emf) {
        this.statistics = emf.unwrap(SessionFactory.class).getStatistics();
        this.statistics.setStatisticsEnabled(true);
    }

    public long countQueries(Runnable action) {
        statistics.clear();
        action.run();
        return statistics.getPrepareStatementCount();
    }
}

@SpringBootTest
class OrderListQueryCountTest {

    @Autowired OrderQueryService service;
    @Autowired QueryCounter counter;

    @Test
    void orderPageUsesAtMostThreeQueries() {
        long queries = counter.countQueries(() -> service.page(1L, PageRequest.of(0, 20)));
        assertThat(queries).isLessThanOrEqualTo(3);        // same limit for 20 rows or 2000 rows
    }
}

// --------------- Ex9 : Using the right projection for each screen ---------------
// Customer list (read only)     -> record CustomerRow(id, name, city) via JPQL constructor expression
// Customer details (read only)  -> EntityGraph("orders") + mapper inside @Transactional(readOnly = true)
// Customer edit (modify)        -> findById (entity) + dirty checking, no save() needed
// Customer export               -> Stream or id-range chunks with flush/clear
// Customer search autocomplete  -> interface projection with 2 columns + index on lower(name)

// --------------- Ex10 : Native query only for what JPQL cannot do (window function ranking) ---------------
@Query(value = """
        select customer_id as customerId, id as orderId, total_amount as totalAmount,
               rank() over (partition by customer_id order by total_amount desc) as rnk
        from orders
        where created_at >= :from
        """, nativeQuery = true)
List<OrderRankView> rankOrders(@Param("from") Instant from);

public interface OrderRankView {
    Long getCustomerId();
    Long getOrderId();
    BigDecimal getTotalAmount();
    Integer getRnk();
}`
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


