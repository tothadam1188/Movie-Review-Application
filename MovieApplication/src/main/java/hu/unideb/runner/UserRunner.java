package hu.unideb.runner;

import com.github.javafaker.Faker;
import hu.unideb.model.User;
import hu.unideb.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
@Order(1)
public class UserRunner implements CommandLineRunner {
    private static final Faker FAKER = new Faker();

    private final UserRepository repository;
    private final PasswordEncoder encoder;

    @Override
    public void run(String... args) throws Exception {
        final var admin = repository.save(User.builder().username("admin").password(encoder.encode("admin")).admin(true).build());
        for (int i = 1; i <= 10; i++) {
            final var username = FAKER.name().username();
            final var user = repository.save(
                    User.builder()
                            .username(username)
                            .password(encoder.encode(username.split("\\.")[0]))
                            .build()
            );
        }
    }
}
