package com.sketchify.dao;

import com.sketchify.model.Category;
import com.sketchify.model.Product;
import com.sketchify.util.DBConnectionUtil;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class ProductDao {

    public List<Category> findAllCategories() throws SQLException {
        String sql = "SELECT c.category_id, c.slug, c.display_name, c.group_name, c.sort_order, "
                + "COUNT(p.product_id) AS product_count "
                + "FROM categories c LEFT JOIN products p ON p.category_id = c.category_id "
                + "GROUP BY c.category_id, c.slug, c.display_name, c.group_name, c.sort_order "
                + "ORDER BY c.sort_order ASC, c.category_id ASC";
        List<Category> list = new ArrayList<>();
        try (Connection conn = DBConnectionUtil.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                Category c = new Category();
                c.setCategoryId(rs.getInt("category_id"));
                c.setSlug(rs.getString("slug"));
                c.setDisplayName(rs.getString("display_name"));
                c.setGroupName(rs.getString("group_name"));
                c.setSortOrder(rs.getInt("sort_order"));
                c.setProductCount(rs.getInt("product_count"));
                list.add(c);
            }
        }
        return list;
    }

    public List<Product> findProducts(String categorySlug, String skillLevel, String search) throws SQLException {
        StringBuilder sql = new StringBuilder(
                "SELECT p.*, c.slug AS category_slug, c.display_name AS category_name "
                + "FROM products p JOIN categories c ON c.category_id = p.category_id WHERE 1=1 ");
        List<Object> params = new ArrayList<>();

        if (categorySlug != null && !categorySlug.isBlank() && !"all".equalsIgnoreCase(categorySlug)) {
            sql.append("AND LOWER(c.slug) = ? ");
            params.add(categorySlug.trim().toLowerCase());
        }
        if (skillLevel != null && !skillLevel.isBlank() && !"all".equalsIgnoreCase(skillLevel)) {
            sql.append("AND (LOWER(p.skill_level) = ? OR LOWER(p.skill_level) = 'all') ");
            params.add(skillLevel.trim().toLowerCase());
        }
        if (search != null && !search.isBlank()) {
            sql.append("AND (LOWER(p.title) LIKE ? OR LOWER(p.short_desc) LIKE ?) ");
            String q = "%" + search.trim().toLowerCase() + "%";
            params.add(q);
            params.add(q);
        }
        sql.append("ORDER BY p.product_id ASC");

        List<Product> list = new ArrayList<>();
        try (Connection conn = DBConnectionUtil.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql.toString())) {
            for (int i = 0; i < params.size(); i++) {
                ps.setObject(i + 1, params.get(i));
            }
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(mapProduct(rs));
                }
            }
        }
        return list;
    }

    public Product findBySlug(String slug) throws SQLException {
        String sql = "SELECT p.*, c.slug AS category_slug, c.display_name AS category_name "
                + "FROM products p JOIN categories c ON c.category_id = p.category_id WHERE p.slug = ?";
        try (Connection conn = DBConnectionUtil.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, slug);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? mapProduct(rs) : null;
            }
        }
    }

    private Product mapProduct(ResultSet rs) throws SQLException {
        Product p = new Product();
        p.setProductId(rs.getInt("product_id"));
        p.setCategoryId(rs.getInt("category_id"));
        p.setCategorySlug(rs.getString("category_slug"));
        p.setCategoryName(rs.getString("category_name"));
        p.setSlug(rs.getString("slug"));
        p.setTitle(rs.getString("title"));
        p.setShortDesc(rs.getString("short_desc"));
        p.setHowToUse(rs.getString("how_to_use"));
        p.setPriceBdt(rs.getDouble("price_bdt"));
        p.setStockQty(rs.getInt("stock_qty"));
        p.setInStock(rs.getInt("in_stock") == 1);
        p.setSkillLevel(rs.getString("skill_level"));
        p.setRating(rs.getDouble("rating"));
        p.setBadgeLabel(rs.getString("badge_label"));
        p.setImagePath(rs.getString("image_path"));
        p.setImageWidth(rs.getInt("image_width"));
        p.setImageHeight(rs.getInt("image_height"));
        p.setImageAlt(rs.getString("image_alt"));
        p.setToneClass(rs.getString("tone_class"));
        p.setFeatured(rs.getInt("is_featured") == 1);
        p.setStarterKit(rs.getInt("is_starter_kit") == 1);
        return p;
    }
}
