package com.marketplace.service;

import com.marketplace.dto.*;
import com.marketplace.entity.User;
import com.marketplace.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    public AdminService(UserRepository userRepository, ProductRepository productRepository,
                        OrderRepository orderRepository) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
    }

    public DashboardResponse getDashboard() {
        return new DashboardResponse(
                userRepository.count(),
                userRepository.countByRole(User.Role.VENDOR),
                productRepository.count(),
                orderRepository.count(),
                orderRepository.getTotalSales()
        );
    }

    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream().map(UserResponse::from).toList();
    }

    public List<UserResponse> getVendors() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.VENDOR)
                .map(UserResponse::from).toList();
    }
}
