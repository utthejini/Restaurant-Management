
package com.restaurant.servlet;

import java.io.IOException;
import java.sql.SQLException;

import com.restaurant.util.PasswordUtil;
import com.restaurant.util.UserDAO;
import com.restaurant.util.UserDAO.User;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

@WebServlet("/api/login")
public class LoginServlet extends HttpServlet {

    private final UserDAO userDAO = new UserDAO();

    @Override
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws IOException {

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        String username = request.getParameter("username");
        String password = request.getParameter("password");

        if (username == null || password == null
                || username.isBlank() || password.isEmpty()) {

            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            response.getWriter().write(
                "{\"message\":\"Username and password are required.\"}"
            );
            return;
        }

        try {
            User user = userDAO.findByUsername(username.trim());

            if (user != null &&
                    PasswordUtil.verifyPassword(
                            password, user.getPasswordHash())) {

                HttpSession session = request.getSession(true);

// Change session ID after successful authentication
request.changeSessionId();

session.setAttribute("username", user.getUsername());
session.setAttribute("role", user.getRole());

                response.setStatus(HttpServletResponse.SC_OK);
                response.getWriter().write(
                    "{\"message\":\"Login successful!\"}"
                );

            } else {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.getWriter().write(
                    "{\"message\":\"Invalid username or password.\"}"
                );
            }

        } catch (SQLException e) {
            getServletContext().log(
                "Database error during login.", e);

            response.setStatus(
                HttpServletResponse.SC_INTERNAL_SERVER_ERROR);

            response.getWriter().write(
                "{\"message\":\"Unable to process login currently.\"}"
            );
        }
    }
}
