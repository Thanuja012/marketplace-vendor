package com.marketplace.config;

import com.marketplace.entity.*;
import com.marketplace.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    @Profile("!test")
    CommandLineRunner seedData(UserRepository userRepo,
                               CategoryRepository categoryRepo,
                               ProductRepository productRepo,
                               PasswordEncoder encoder) {
        return args -> {
            if (userRepo.count() > 0) return; // already seeded

            // ── Users ──────────────────────────────────────────────────────
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@marketplace.com");
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole(User.Role.ADMIN);

            User vendor1 = new User();
            vendor1.setName("Tech Vendor");
            vendor1.setEmail("vendor1@marketplace.com");
            vendor1.setPassword(encoder.encode("vendor123"));
            vendor1.setRole(User.Role.VENDOR);

            User vendor2 = new User();
            vendor2.setName("Fashion Vendor");
            vendor2.setEmail("vendor2@marketplace.com");
            vendor2.setPassword(encoder.encode("vendor123"));
            vendor2.setRole(User.Role.VENDOR);

            User customer1 = new User();
            customer1.setName("Alice Customer");
            customer1.setEmail("alice@example.com");
            customer1.setPassword(encoder.encode("customer123"));
            customer1.setRole(User.Role.CUSTOMER);

            User customer2 = new User();
            customer2.setName("Bob Customer");
            customer2.setEmail("bob@example.com");
            customer2.setPassword(encoder.encode("customer123"));
            customer2.setRole(User.Role.CUSTOMER);

            userRepo.saveAll(List.of(admin, vendor1, vendor2, customer1, customer2));

            // ── Categories ─────────────────────────────────────────────────
            Category electronics = new Category();
            electronics.setName("Electronics");
            electronics.setDescription("Gadgets and electronic devices");

            Category fashion = new Category();
            fashion.setName("Fashion");
            fashion.setDescription("Clothing and accessories");

            Category books = new Category();
            books.setName("Books");
            books.setDescription("Books and educational materials");

            Category home = new Category();
            home.setName("Home & Garden");
            home.setDescription("Home improvement and garden supplies");

            Category sports = new Category();
            sports.setName("Sports");
            sports.setDescription("Sports and outdoor equipment");

            categoryRepo.saveAll(List.of(electronics, fashion, books, home, sports));

            // ── Products ───────────────────────────────────────────────────
            List<Object[]> products = List.of(
                new Object[]{"Wireless Headphones", "Premium noise-cancelling headphones", new BigDecimal("89.99"), 50, vendor1, electronics, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"},
                new Object[]{"Mechanical Keyboard", "RGB mechanical gaming keyboard", new BigDecimal("129.99"), 30, vendor1, electronics, "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"},
                new Object[]{"USB-C Hub", "7-in-1 USB-C multiport adapter", new BigDecimal("45.99"), 75, vendor1, electronics, "https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400"},
                new Object[]{"Smartphone Stand", "Adjustable aluminum phone stand", new BigDecimal("19.99"), 100, vendor1, electronics, "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400"},
                new Object[]{"Webcam HD", "1080p HD webcam with microphone", new BigDecimal("69.99"), 40, vendor1, electronics, "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400"},
                new Object[]{"Classic T-Shirt", "100% cotton unisex t-shirt", new BigDecimal("24.99"), 200, vendor2, fashion, "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"},
                new Object[]{"Denim Jeans", "Slim fit denim jeans", new BigDecimal("59.99"), 80, vendor2, fashion, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400"},
                new Object[]{"Running Shoes", "Lightweight running shoes", new BigDecimal("79.99"), 60, vendor2, sports, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"},
                new Object[]{"Leather Wallet", "Genuine leather bifold wallet", new BigDecimal("34.99"), 120, vendor2, fashion, "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400"},
                new Object[]{"Yoga Mat", "Non-slip premium yoga mat", new BigDecimal("39.99"), 90, vendor2, sports, "https://images.unsplash.com/photo-1601925228008-f5e4c5e5e5e5?w=400"}
            );

            for (Object[] p : products) {
                Product product = new Product();
                product.setName((String) p[0]);
                product.setDescription((String) p[1]);
                product.setPrice((BigDecimal) p[2]);
                product.setStock((Integer) p[3]);
                product.setVendor((User) p[4]);
                product.setCategory((Category) p[5]);
                product.setImageUrl((String) p[6]);
                productRepo.save(product);
            }

            System.out.println("✅ Seed data loaded successfully");
        };
    }
}
