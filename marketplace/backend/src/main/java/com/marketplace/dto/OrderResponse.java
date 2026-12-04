package com.marketplace.dto;

import com.marketplace.entity.Order;
import com.marketplace.entity.OrderItem;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class OrderResponse {
    private Long id;
    private BigDecimal totalAmount;
    private String status;
    private LocalDateTime createdAt;
    private String customerName;
    private List<OrderItemResponse> items;

    public static OrderResponse from(Order order) {
        OrderResponse r = new OrderResponse();
        r.id = order.getId();
        r.totalAmount = order.getTotalAmount();
        r.status = order.getStatus().name();
        r.createdAt = order.getCreatedAt();
        r.customerName = order.getCustomer().getName();
        r.items = order.getItems().stream().map(OrderItemResponse::from).toList();
        return r;
    }

    public Long getId() { return id; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public String getCustomerName() { return customerName; }
    public List<OrderItemResponse> getItems() { return items; }

    public static class OrderItemResponse {
        private Long id;
        private Long productId;
        private String productName;
        private String vendorName;
        private Integer quantity;
        private BigDecimal unitPrice;

        public static OrderItemResponse from(OrderItem item) {
            OrderItemResponse r = new OrderItemResponse();
            r.id = item.getId();
            r.productId = item.getProduct().getId();
            r.productName = item.getProduct().getName();
            r.vendorName = item.getVendor().getName();
            r.quantity = item.getQuantity();
            r.unitPrice = item.getUnitPrice();
            return r;
        }

        public Long getId() { return id; }
        public Long getProductId() { return productId; }
        public String getProductName() { return productName; }
        public String getVendorName() { return vendorName; }
        public Integer getQuantity() { return quantity; }
        public BigDecimal getUnitPrice() { return unitPrice; }
    }
}
