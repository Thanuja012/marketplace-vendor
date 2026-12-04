package com.marketplace.dto;

import java.math.BigDecimal;

public class DashboardResponse {
    private long totalUsers;
    private long totalVendors;
    private long totalProducts;
    private long totalOrders;
    private BigDecimal totalSales;

    public DashboardResponse(long totalUsers, long totalVendors, long totalProducts,
                              long totalOrders, BigDecimal totalSales) {
        this.totalUsers = totalUsers;
        this.totalVendors = totalVendors;
        this.totalProducts = totalProducts;
        this.totalOrders = totalOrders;
        this.totalSales = totalSales;
    }

    public long getTotalUsers() { return totalUsers; }
    public long getTotalVendors() { return totalVendors; }
    public long getTotalProducts() { return totalProducts; }
    public long getTotalOrders() { return totalOrders; }
    public BigDecimal getTotalSales() { return totalSales; }
}
