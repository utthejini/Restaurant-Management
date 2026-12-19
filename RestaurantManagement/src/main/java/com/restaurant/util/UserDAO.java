
package com.restaurant.util;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class UserDAO {

    public static class User {
        private final String username;
        private final String passwordHash;
        private final String role;

        public User(String username, String passwordHash, String role) {
            this.username = username;
            this.passwordHash = passwordHash;
            this.role = role;
        }

        public String getUsername() {
            return username;
        }

        public String getPasswordHash() {
            return passwordHash;
        }

        public String getRole() {
            return role;
        }
    }

    public User findByUsername(String username) throws SQLException {

        String sql = "SELECT username, password_hash, role "
                   + "FROM users WHERE username = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement =
                     connection.prepareStatement(sql)) {

            statement.setString(1, username);

            try (ResultSet result = statement.executeQuery()) {

                if (result.next()) {
                    return new User(
                            result.getString("username"),
                            result.getString("password_hash"),
                            result.getString("role")
                    );
                }
            }
        }

        return null;
    }
}
