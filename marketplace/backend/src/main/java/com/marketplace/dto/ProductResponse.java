package com.marketplace.dto;

import com.marketplace.entity.Product;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String imageUrl;
    private Long vendorId;
    private String vendorName;
    private Long categoryId;
    private String categoryName;
    private LocalDateTime createdAt;

    public static ProductResponse from(Product p) {
        ProductResponse r = new ProductResponse();
        r.id = p.getId();
        r.name = p.getName();
        r.description = p.getDescription();
        r.price = p.getPrice();
        r.stock = p.getStock();
        r.imageUrl = p.getImageUrl();
        r.vendorId = p.getVendor().getId();
        r.vendorName = p.getVendor().getName();
        r.categoryId = p.getCategory() != null ? p.getCategory().getId() : null;
        r.categoryName = p.getCategory() != null ? p.getCategory().getName() : null;
        r.createdAt = p.getCreatedAt();
        return r;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public BigDecimal getPrice() { return price; }
    public Integer getStock() { return stock; }
    public String getImageUrl() { return imageUrl; }
    public Long getVendorId() { return vendorId; }
    public String getVendorName() { return vendorName; }
    public Long getCategoryId() { return categoryId; }
    public String getCategoryName() { return categoryName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
