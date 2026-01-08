import { asyncHandler } from '../utils/asyncHandler.js';
import { authService } from '../services/authService.js';

export const authController = {
  register: asyncHandler(async (req, res) => {
    const { email, password, name, department, batch, cgpa, phone, skills } = req.body;

    const user = await authService.registerStudent(
      { email, password },
      { name, department, batch, cgpa, phone, skills }
    );

    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  }),

  login: asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await authService.login(email, password);

    // Set refresh token as httpOnly cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user,
        accessToken,
      },
    });
  }),

  refresh: asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token not found',
      });
    }

    const { accessToken, refreshToken: newRefreshToken } =
      await authService.refreshAccessToken(refreshToken);

    // Set new refresh token
    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      data: {
        accessToken,
      },
    });
  }),

  logout: asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    await authService.logout(refreshToken);

    res.clearCookie('refreshToken');

    res.json({
      success: true,
      message: 'Logout successful',
    });
  }),
};
