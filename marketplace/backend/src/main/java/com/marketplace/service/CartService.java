package com.marketplace.service;

import com.marketplace.dto.*;
import com.marketplace.entity.*;
import com.marketplace.exception.*;
import com.marketplace.repository.*;
import org.springframework.stereotype.Service;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository,
                       ProductRepository productRepository, UserRepository userRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public CartResponse getCart(String email) {
        Cart cart = getOrCreateCart(email);
        return CartResponse.from(cart);
    }

    public CartResponse addItem(CartItemRequest request, String email) {
        Cart cart = getOrCreateCart(email);
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (product.getStock() < request.getQuantity()) {
            throw new BadRequestException("Insufficient stock");
        }

        CartItem existing = cart.getItems().stream()
                .filter(i -> i.getProduct().getId().equals(request.getProductId()))
                .findFirst().orElse(null);

        if (existing != null) {
            int newQty = existing.getQuantity() + request.getQuantity();
            if (product.getStock() < newQty) throw new BadRequestException("Insufficient stock");
            existing.setQuantity(newQty);
            cartItemRepository.save(existing);
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(request.getQuantity());
            cart.getItems().add(item);
            cartItemRepository.save(item);
        }
        return CartResponse.from(cartRepository.save(cart));
    }

    public CartResponse updateItem(Long itemId, CartItemRequest request, String email) {
        Cart cart = getOrCreateCart(email);
        CartItem item = cart.getItems().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst().orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));

        if (item.getProduct().getStock() < request.getQuantity()) {
            throw new BadRequestException("Insufficient stock");
        }
        item.setQuantity(request.getQuantity());
        cartItemRepository.save(item);
        return CartResponse.from(cart);
    }

    public CartResponse removeItem(Long itemId, String email) {
        Cart cart = getOrCreateCart(email);
        CartItem item = cart.getItems().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst().orElseThrow(() -> new ResourceNotFoundException("Cart item not found"));
        cart.getItems().remove(item);
        cartItemRepository.delete(item);
        return CartResponse.from(cart);
    }

    public Cart getOrCreateCart(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return cartRepository.findByCustomer(user).orElseGet(() -> {
            Cart cart = new Cart();
            cart.setCustomer(user);
            return cartRepository.save(cart);
        });
    }
}
