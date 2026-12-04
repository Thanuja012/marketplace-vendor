package com.marketplace;

import com.marketplace.dto.*;
import com.marketplace.entity.User;
import com.marketplace.exception.BadRequestException;
import com.marketplace.repository.*;
import com.marketplace.service.AuthService;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class AuthServiceTest {

    @Autowired AuthService authService;
    @Autowired UserRepository userRepository;
    @Autowired PasswordEncoder passwordEncoder;

    @Test
    void registerCreatesCustomerWithHashedPassword() {
        RegisterRequest req = new RegisterRequest();
        req.setName("Test User");
        req.setEmail("test@example.com");
        req.setPassword("password123");

        AuthResponse response = authService.register(req);

        assertThat(response.getToken()).isNotBlank();
        assertThat(response.getRole()).isEqualTo("CUSTOMER");

        User saved = userRepository.findByEmail("test@example.com").orElseThrow();
        assertThat(saved.getPassword()).isNotEqualTo("password123");
        assertThat(passwordEncoder.matches("password123", saved.getPassword())).isTrue();
    }

    @Test
    void registerThrowsOnDuplicateEmail() {
        RegisterRequest req = new RegisterRequest();
        req.setName("User One");
        req.setEmail("dup@example.com");
        req.setPassword("password123");
        authService.register(req);

        RegisterRequest req2 = new RegisterRequest();
        req2.setName("User Two");
        req2.setEmail("dup@example.com");
        req2.setPassword("password456");

        assertThatThrownBy(() -> authService.register(req2))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("already registered");
    }

    @Test
    void loginReturnsTokenForValidCredentials() {
        RegisterRequest reg = new RegisterRequest();
        reg.setName("Login User");
        reg.setEmail("login@example.com");
        reg.setPassword("mypassword");
        authService.register(reg);

        LoginRequest login = new LoginRequest();
        login.setEmail("login@example.com");
        login.setPassword("mypassword");

        AuthResponse response = authService.login(login);
        assertThat(response.getToken()).isNotBlank();
        assertThat(response.getName()).isEqualTo("Login User");
    }

    @Test
    void loginThrowsOnWrongPassword() {
        RegisterRequest reg = new RegisterRequest();
        reg.setName("Bad Login");
        reg.setEmail("badlogin@example.com");
        reg.setPassword("correctpass");
        authService.register(reg);

        LoginRequest login = new LoginRequest();
        login.setEmail("badlogin@example.com");
        login.setPassword("wrongpass");

        assertThatThrownBy(() -> authService.login(login))
                .isInstanceOf(BadRequestException.class);
    }

    @Test
    void registeredUserRoleIsCustomerNotAdmin() {
        RegisterRequest req = new RegisterRequest();
        req.setName("Not Admin");
        req.setEmail("notadmin@example.com");
        req.setPassword("password123");
        authService.register(req);

        User saved = userRepository.findByEmail("notadmin@example.com").orElseThrow();
        assertThat(saved.getRole()).isEqualTo(User.Role.CUSTOMER);
        assertThat(saved.getRole()).isNotEqualTo(User.Role.ADMIN);
    }
}
