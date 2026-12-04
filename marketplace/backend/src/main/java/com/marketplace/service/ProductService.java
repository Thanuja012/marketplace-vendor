package com.marketplace.service;

import com.marketplace.dto.*;
import com.marketplace.entity.*;
import com.marketplace.exception.*;
import com.marketplace.repository.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository,
                          UserRepository userRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    public List<ProductResponse> getAllProducts(String name, Long categoryId) {
        return productRepository.searchProducts(name, categoryId)
                .stream().map(ProductResponse::from).toList();
    }

    public ProductResponse getProduct(Long id) {
        return ProductResponse.from(findById(id));
    }

    public ProductResponse createProduct(ProductRequest request, String vendorEmail) {
        User vendor = userRepository.findByEmail(vendorEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
        Product product = buildProduct(request, vendor);
        return ProductResponse.from(productRepository.save(product));
    }

    public ProductResponse updateProduct(Long id, ProductRequest request, String vendorEmail) {
        Product product = findById(id);
        assertOwnership(product, vendorEmail);
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setImageUrl(request.getImageUrl());
        if (request.getCategoryId() != null) {
            product.setCategory(categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found")));
        }
        return ProductResponse.from(productRepository.save(product));
    }

    public void deleteProduct(Long id, String vendorEmail) {
        Product product = findById(id);
        assertOwnership(product, vendorEmail);
        productRepository.delete(product);
    }

    public List<ProductResponse> getVendorProducts(String vendorEmail) {
        User vendor = userRepository.findByEmail(vendorEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
        return productRepository.findByVendor(vendor).stream().map(ProductResponse::from).toList();
    }

    private Product buildProduct(ProductRequest request, User vendor) {
        Product product = new Product();
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setImageUrl(request.getImageUrl());
        product.setVendor(vendor);
        if (request.getCategoryId() != null) {
            product.setCategory(categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found")));
        }
        return product;
    }

    private Product findById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    private void assertOwnership(Product product, String vendorEmail) {
        if (!product.getVendor().getEmail().equals(vendorEmail)) {
            throw new UnauthorizedException("You do not own this product");
        }
    }
}
