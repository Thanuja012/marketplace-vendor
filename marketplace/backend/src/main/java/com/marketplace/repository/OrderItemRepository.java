package com.marketplace.repository;

import com.marketplace.entity.OrderItem;
import com.marketplace.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByVendor(User vendor);
}
