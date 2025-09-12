package com.product.sample.service;

import com.product.sample.model.Product;
import com.product.sample.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Create
    public Product createProduct(Product product) {
        if (productRepository.existsByProductCode(product.getProductCode())) {
            throw new RuntimeException("Product code already exists!");
        }
        return productRepository.save(product);
    }

    // Read
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    // Update
    public Product updateProduct(Long id, Product updatedProduct) {
        return productRepository.findById(id).map(product -> {
            product.setProductCode(updatedProduct.getProductCode());
            product.setProductName(updatedProduct.getProductName());
            product.setDescription(updatedProduct.getDescription());
            product.setCategoryId(updatedProduct.getCategoryId());
            product.setUnitOfMeasure(updatedProduct.getUnitOfMeasure());
            product.setCostPrice(updatedProduct.getCostPrice());
            product.setSellingPrice(updatedProduct.getSellingPrice());
            product.setBrand(updatedProduct.getBrand());
            product.setIsActive(updatedProduct.getIsActive());
            return productRepository.save(product);
        }).orElseThrow(() -> new RuntimeException("Product not found!"));
    }

    // Delete
    public boolean deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found!");
        }
        productRepository.deleteById(id);
        if (!productRepository.existsById(id)) {
            return true;
        }
		return false;
    }
}
