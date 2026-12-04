package com.marketplace.dto;

import com.marketplace.entity.Cart;
import com.marketplace.entity.CartItem;
import java.math.BigDecimal;
import java.util.List;

public class CartResponse {
    private Long id;
    private List<CartItemResponse> items;
    private BigDecimal total;

    public static CartResponse from(Cart cart) {
        CartResponse r = new CartResponse();
        r.id = cart.getId();
        r.items = cart.getItems().stream().map(CartItemResponse::from).toList();
        r.total = r.items.stream()
                .map(i -> i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return r;
    }

    public Long getId() { return id; }
    public List<CartItemResponse> getItems() { return items; }
    public BigDecimal getTotal() { return total; }

    public static class CartItemResponse {
        private Long id;
        private Long productId;
        private String productName;
        private String imageUrl;
        private Integer quantity;
        private BigDecimal unitPrice;
        private Integer availableStock;

        public static CartItemResponse from(CartItem item) {
            CartItemResponse r = new CartItemResponse();
            r.id = item.getId();
            r.productId = item.getProduct().getId();
            r.productName = item.getProduct().getName();
            r.imageUrl = item.getProduct().getImageUrl();
            r.quantity = item.getQuantity();
            r.unitPrice = item.getProduct().getPrice();
            r.availableStock = item.getProduct().getStock();
            return r;
        }

        public Long getId() { return id; }
        public Long getProductId() { return productId; }
        public String getProductName() { return productName; }
        public String getImageUrl() { return imageUrl; }
        public Integer getQuantity() { return quantity; }
        public BigDecimal getUnitPrice() { return unitPrice; }
        public Integer getAvailableStock() { return availableStock; }
    }
}
