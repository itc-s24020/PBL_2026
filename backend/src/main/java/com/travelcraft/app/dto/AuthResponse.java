package com.travelcraft.app.dto;

public class AuthResponse {

    private Long userId;
    private String userName;
    private String email;

    public AuthResponse(Long userId, String userName, String email) {
        this.userId = userId;
        this.userName = userName;
        this.email = email;
    }

    public Long getUserId() {
        return userId;
    }

    public String getUserName() {
        return userName;
    }

    public String getEmail() {
        return email;
    }
}

