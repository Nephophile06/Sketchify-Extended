package com.sketchify.dao;

import com.sketchify.model.User;
import com.sketchify.util.DBConnectionUtil;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HexFormat;

public class UserDao {

    public static String hashPassword(String plain) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(("sketchify_salt:" + plain).getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    public User authenticate(String email, String plainPassword) throws SQLException {
        String sql = "SELECT user_id, full_name, email, phone, role, skill_level, budget_range, interests, password_hash "
                + "FROM users WHERE LOWER(email) = ? AND is_active = 1";
        try (Connection conn = DBConnectionUtil.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, email.trim().toLowerCase());
            try (ResultSet rs = ps.executeQuery()) {
                if (!rs.next()) return null;
                String stored = rs.getString("password_hash");
                if (!hashPassword(plainPassword).equals(stored)) return null;
                return mapUser(rs);
            }
        }
    }

    public User register(String fullName, String email, String plainPassword, String phone) throws SQLException {
        String sql = "INSERT INTO users (full_name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, 'CUSTOMER')";
        try (Connection conn = DBConnectionUtil.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, fullName.trim());
            ps.setString(2, email.trim().toLowerCase());
            ps.setString(3, hashPassword(plainPassword));
            ps.setString(4, phone);
            ps.executeUpdate();
        }
        return findByEmail(email);
    }

    public User findByEmail(String email) throws SQLException {
        String sql = "SELECT user_id, full_name, email, phone, role, skill_level, budget_range, interests "
                + "FROM users WHERE LOWER(email) = ?";
        try (Connection conn = DBConnectionUtil.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setString(1, email.trim().toLowerCase());
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? mapUser(rs) : null;
            }
        }
    }

    private User mapUser(ResultSet rs) throws SQLException {
        User u = new User();
        u.setUserId(rs.getInt("user_id"));
        u.setFullName(rs.getString("full_name"));
        u.setEmail(rs.getString("email"));
        u.setPhone(rs.getString("phone"));
        u.setRole(rs.getString("role"));
        u.setSkillLevel(rs.getString("skill_level"));
        u.setBudgetRange(rs.getString("budget_range"));
        u.setInterests(rs.getString("interests"));
        return u;
    }
}
