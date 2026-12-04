package com.marketplace.controller;

import com.marketplace.dto.*;
import com.marketplace.service.OrderService;
import com.marketplace.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/vendor")
public class VendorController {

    private final ProductService productService;
    private final OrderService orderService;

    public VendorController(ProductService productService, OrderService orderService) {
        this.productService = productService;
        this.orderService = orderService;
    }

    @GetMapping("/products")
    public ResponseEntity<List<ProductResponse>> myProducts(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(productService.getVendorProducts(user.getUsername()));
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderResponse>> myOrders(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(orderService.getVendorOrders(user.getUsername()));
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<OrderResponse> updateStatus(@PathVariable Long id,
                                                       @RequestBody Map<String, String> body,
                                                       @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, body.get("status"), user.getUsername()));
    }
}
