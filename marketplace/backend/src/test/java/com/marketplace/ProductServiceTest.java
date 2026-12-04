package com.marketplace;

import com.marketplace.dto.*;
import com.marketplace.entity.*;
import com.marketplace.exception.*;
import com.marketplace.repository.*;
import com.marketplace.service.*;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class ProductServiceTest {

    @Autowired ProductService productService;
    @Autowired UserRepository userRepository;
    @Autowired CategoryRepository categoryRepository;
    @Autowired PasswordEncoder encoder;

    private User vendor;
    private User otherVendor;
    private Category category;

    @BeforeEach
    void setup() {
        vendor = new User();
        vendor.setName("Vendor A");
        vendor.setEmail("vendora@test.com");
        vendor.setPassword(encoder.encode("pass"));
        vendor.setRole(User.Role.VENDOR);
        userRepository.save(vendor);

        otherVendor = new User();
        otherVendor.setName("Vendor B");
        otherVendor.setEmail("vendorb@test.com");
        otherVendor.setPassword(encoder.encode("pass"));
        otherVendor.setRole(User.Role.VENDOR);
        userRepository.save(otherVendor);

        category = new Category();
        category.setName("Test Category");
        categoryRepository.save(category);
    }

    @Test
    void vendorCanCreateProduct() {
        ProductRequest req = buildRequest("Laptop", new BigDecimal("999.99"), 10);
        ProductResponse response = productService.createProduct(req, vendor.getEmail());

        assertThat(response.getId()).isNotNull();
        assertThat(response.getName()).isEqualTo("Laptop");
        assertThat(response.getVendorId()).isEqualTo(vendor.getId());
    }

    @Test
    void vendorCannotUpdateAnotherVendorsProduct() {
        ProductRequest req = buildRequest("Phone", new BigDecimal("499.99"), 5);
        ProductResponse created = productService.createProduct(req, vendor.getEmail());

        assertThatThrownBy(() ->
                productService.updateProduct(created.getId(), req, otherVendor.getEmail()))
                .isInstanceOf(UnauthorizedException.class);
    }

    @Test
    void vendorCannotDeleteAnotherVendorsProduct() {
        ProductRequest req = buildRequest("Tablet", new BigDecimal("299.99"), 8);
        ProductResponse created = productService.createProduct(req, vendor.getEmail());

        assertThatThrownBy(() ->
                productService.deleteProduct(created.getId(), otherVendor.getEmail()))
                .isInstanceOf(UnauthorizedException.class);
    }

    @Test
    void getProductReturnsCorrectData() {
        ProductRequest req = buildRequest("Monitor", new BigDecimal("349.99"), 15);
        ProductResponse created = productService.createProduct(req, vendor.getEmail());

        ProductResponse fetched = productService.getProduct(created.getId());
        assertThat(fetched.getName()).isEqualTo("Monitor");
        assertThat(fetched.getPrice()).isEqualByComparingTo(new BigDecimal("349.99"));
    }

    private ProductRequest buildRequest(String name, BigDecimal price, int stock) {
        ProductRequest req = new ProductRequest();
        req.setName(name);
        req.setDescription("Test description");
        req.setPrice(price);
        req.setStock(stock);
        req.setCategoryId(category.getId());
        return req;
    }
}
