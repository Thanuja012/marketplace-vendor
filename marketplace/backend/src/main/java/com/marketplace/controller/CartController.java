package com.marketplace.controller;

import com.marketplace.dto.*;
import com.marketplace.service.CartService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<CartResponse> getCart(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(cartService.getCart(user.getUsername()));
    }

    @PostMapping("/items")
    public ResponseEntity<CartResponse> addItem(@Valid @RequestBody CartItemRequest request,
                                                 @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(cartService.addItem(request, user.getUsername()));
    }

    @PutMapping("/items/{id}")
    public ResponseEntity<CartResponse> updateItem(@PathVariable Long id,
                                                    @Valid @RequestBody CartItemRequest request,
                                                    @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(cartService.updateItem(id, request, user.getUsername()));
    }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<CartResponse> removeItem(@PathVariable Long id,
                                                    @AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(cartService.removeItem(id, user.getUsername()));
    }
}
