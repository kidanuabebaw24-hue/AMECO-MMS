package com.amhara.media.service;

import com.amhara.media.dto.LoginDto;
import com.amhara.media.dto.RegisterDto;

public interface AuthService {
    String login(LoginDto loginDto);
    String register(RegisterDto registerDto);
}
