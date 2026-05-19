package com.store.service;

import java.util.List;
import com.store.model.Product;

public interface ProductServiceI {

    Product addProduct(Product product);

    List<Product> getAllProducts();

    Product getsingleProduct(int id);

    Product updateProduct(int id, Product product);

    void deleteProduct(int id);
}
