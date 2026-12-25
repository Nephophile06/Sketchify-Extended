package com.sketchify.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * Oracle 21c XE JDBC connection helper used by all Sketchify DAOs.
 */
public final class DBConnectionUtil {

    private static final String URL = System.getenv().getOrDefault(
            "SKETCHIFY_JDBC_URL", "jdbc:oracle:thin:@localhost:1521:xe");
    private static final String USER = System.getenv().getOrDefault(
            "SKETCHIFY_DB_USER", "c##sketchify_admin");
    private static final String PASS = System.getenv().getOrDefault(
            "SKETCHIFY_DB_PASS", "sketchify");

    private DBConnectionUtil() {
    }

    public static Connection getConnection() throws SQLException {
        try {
            Class.forName("oracle.jdbc.OracleDriver");
        } catch (ClassNotFoundException e) {
            throw new SQLException("Oracle JDBC driver (ojdbc11.jar) not found on classpath", e);
        }
        return DriverManager.getConnection(URL, USER, PASS);
    }
}
