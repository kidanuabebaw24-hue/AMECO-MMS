package com.amhara.media.config;

import com.amhara.media.entity.Role;
import com.amhara.media.entity.User;
import com.amhara.media.entity.UserStatus;
import com.amhara.media.entity.Category;
import com.amhara.media.repository.UserRepository;
import com.amhara.media.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) {
        // Force schema update for roles if hibernate fails to do it
        try {
            jdbcTemplate.execute("ALTER TABLE users MODIFY COLUMN role VARCHAR(50)");
            jdbcTemplate.execute("ALTER TABLE users MODIFY COLUMN status VARCHAR(50)");
            System.out.println("Database schema manually updated: users.role/status increased to 50 chars.");
        } catch (Exception e) {
            System.err.println("Note: Manual schema update for 'users' table column length ignored or failed: " + e.getMessage());
        }

        // Create initial Admin if not exists
        if (userRepository.findByEmail("admin@example.com").isEmpty()) {
            User admin = User.builder()
                    .name("System Admin")
                    .email("admin@example.com")
                    .password(passwordEncoder.encode("password"))
                    .role(Role.ROLE_ADMIN)
                    .status(UserStatus.ACTIVE)
                    .build();
            userRepository.save(admin);
            System.out.println("Default admin user created: admin@example.com / password");
        }

        // Create initial Categories if empty
        if (categoryRepository.count() == 0) {
            categoryRepository.save(Category.builder().name("News").build());
            categoryRepository.save(Category.builder().name("Technology").build());
            categoryRepository.save(Category.builder().name("Culture").build());
            System.out.println("Sample categories created.");
        }
    }
}
