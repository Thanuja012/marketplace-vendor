package com.marketplace.dto;

import jakarta.validation.constraints.*;

public class CartItemRequest {
    // productId is required for addItem, optional for updateItem (quantity-only update)
    public Long productId;
    @NotNull @Min(1) public Integer quantity;

    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
}
