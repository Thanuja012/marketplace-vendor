package com.marketplace.repository;

import com.marketplace.entity.Order;
import com.marketplace.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerOrderByCreatedAtDesc(User customer);

    @Query("SELECT DISTINCT o FROM Order o JOIN o.items i WHERE i.vendor = :vendor ORDER BY o.createdAt DESC")
    List<Order> findOrdersByVendor(@Param("vendor") User vendor);

    @Query("SELECT COALESCE(SUM(o.totalAmount), 0) FROM Order o WHERE o.status = 'DELIVERED'")
    BigDecimal getTotalSales();
}
