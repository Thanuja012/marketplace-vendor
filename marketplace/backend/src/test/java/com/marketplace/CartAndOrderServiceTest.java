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
class CartAndOrderServiceTest {

    @Autowired CartService cartService;
    @Autowired OrderService orderService;
    @Autowired UserRepository userRepository;
    @Autowired ProductRepository productRepository;
    @Autowired PasswordEncoder encoder;

    private User customer;
    private User vendor;
    private Product product;

    @BeforeEach
    void setup() {
        vendor = new User();
        vendor.setName("Vendor");
        vendor.setEmail("vendor@cart.test");
        vendor.setPassword(encoder.encode("pass"));
        vendor.setRole(User.Role.VENDOR);
        userRepository.save(vendor);

        customer = new User();
        customer.setName("Customer");
        customer.setEmail("customer@cart.test");
        customer.setPassword(encoder.encode("pass"));
        customer.setRole(User.Role.CUSTOMER);
        userRepository.save(customer);

        product = new Product();
        product.setName("Test Product");
        product.setDescription("desc");
        product.setPrice(new BigDecimal("25.00"));
        product.setStock(10);
        product.setVendor(vendor);
        productRepository.save(product);
    }

    @Test
    void addItemToCart() {
        CartItemRequest req = new CartItemRequest();
        req.setProductId(product.getId());
        req.setQuantity(2);

        CartResponse cart = cartService.addItem(req, customer.getEmail());
        assertThat(cart.getItems()).hasSize(1);
        assertThat(cart.getItems().get(0).getQuantity()).isEqualTo(2);
        assertThat(cart.getTotal()).isEqualByComparingTo(new BigDecimal("50.00"));
    }

    @Test
    void addItemFailsWhenInsufficientStock() {
        CartItemRequest req = new CartItemRequest();
        req.setProductId(product.getId());
        req.setQuantity(999);

        assertThatThrownBy(() -> cartService.addItem(req, customer.getEmail()))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("stock");
    }

    @Test
    void checkoutCreatesOrderAndReducesStock() {
        CartItemRequest req = new CartItemRequest();
        req.setProductId(product.getId());
        req.setQuantity(3);
        cartService.addItem(req, customer.getEmail());

        OrderResponse order = orderService.checkout(customer.getEmail());

        assertThat(order.getId()).isNotNull();
        assertThat(order.getTotalAmount()).isEqualByComparingTo(new BigDecimal("75.00"));
        assertThat(order.getStatus()).isEqualTo("PENDING");

        Product updated = productRepository.findById(product.getId()).orElseThrow();
        assertThat(updated.getStock()).isEqualTo(7);
    }

    @Test
    void checkoutFailsOnEmptyCart() {
        assertThatThrownBy(() -> orderService.checkout(customer.getEmail()))
                .isInstanceOf(BadRequestException.class)
                .hasMessageContaining("empty");
    }

    @Test
    void checkoutFailsWhenStockRunsOut() {
        product.setStock(1);
        productRepository.save(product);

        CartItemRequest req = new CartItemRequest();
        req.setProductId(product.getId());
        req.setQuantity(1);
        cartService.addItem(req, customer.getEmail());

        // Simulate stock being bought by someone else
        product.setStock(0);
        productRepository.save(product);

        assertThatThrownBy(() -> orderService.checkout(customer.getEmail()))
                .isInstanceOf(BadRequestException.class);
    }

    @Test
    void removeItemFromCart() {
        CartItemRequest req = new CartItemRequest();
        req.setProductId(product.getId());
        req.setQuantity(1);
        CartResponse cart = cartService.addItem(req, customer.getEmail());

        Long itemId = cart.getItems().get(0).getId();
        CartResponse updated = cartService.removeItem(itemId, customer.getEmail());
        assertThat(updated.getItems()).isEmpty();
    }
}
