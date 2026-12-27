import 'package:flutter/material.dart';
import 'package:ovulla/features/onboarding/presentation/screens/welcome_screen.dart';

import 'auth_shell.dart';

class Login extends StatefulWidget {
  const Login({super.key});

  @override
  State<Login> createState() => _LoginState();
}

class _LoginState extends State<Login> {
  final emailController = TextEditingController();
  final passwordController = TextEditingController();

  bool rememberMe = false;
  String? emailError;
  String? passwordError;

  @override
  void initState() {
    super.initState();
    emailController.addListener(() {
      if (emailError != null) {
        setState(() => emailError = null);
      }
    });
    passwordController.addListener(() {
      if (passwordError != null) {
        setState(() => passwordError = null);
      }
    });
  }

  @override
  void dispose() {
    emailController.dispose();
    passwordController.dispose();
    super.dispose();
  }

  String? _validateEmail(String value) {
    final trimmed = value.trim();
    if (trimmed.isEmpty) {
      return 'Email wajib diisi.';
    }
    final emailRegex = RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$');
    if (!emailRegex.hasMatch(trimmed)) {
      return 'Format email tidak valid.';
    }
    return null;
  }

  String? _validatePassword(String value) {
    if (value.isEmpty) {
      return 'Kata sandi wajib diisi.';
    }
    if (value.length < 6) {
      return 'Kata sandi minimal 6 karakter.';
    }
    return null;
  }

  void _submitLogin() {
    final nextEmailError = _validateEmail(emailController.text);
    final nextPasswordError = _validatePassword(passwordController.text);

    setState(() {
      emailError = nextEmailError;
      passwordError = nextPasswordError;
    });

    if (nextEmailError != null || nextPasswordError != null) {
      return;
    }

    Navigator.pushReplacementNamed(context, 'mode-selection');
  }

  Widget _buildFieldError(String? message) {
    if (message == null) return const SizedBox(height: 8);
    return Padding(
      padding: const EdgeInsets.only(top: 4, bottom: 8, left: 4),
      child: Text(
        message,
        style: appFont(12, FontWeight.w600, Colors.redAccent),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return AuthShell(
      title: 'Selamat datang',
      subtitle: 'Masuk untuk lanjut mengetahui siklusmu.',
      onClose: () {
        Navigator.pushReplacement(
          context,
          MaterialPageRoute(builder: (_) => const WelcomeScreen()),
        );
      },
      children: [
        AuthField(
          label: 'Email',
          hint: 'Masukkan alamat email',
          icon: Icons.mail_outline_rounded,
          controller: emailController,
          keyboardType: TextInputType.emailAddress,
        ),
        _buildFieldError(emailError),
        AuthField(
          label: 'Password',
          hint: 'Masukkan kata sandi',
          icon: Icons.lock_outline_rounded,
          controller: passwordController,
          isPassword: true,
        ),
        _buildFieldError(passwordError),
        Wrap(
          alignment: WrapAlignment.spaceBetween,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Checkbox(
                  value: rememberMe,
                  activeColor: AppColors.blue,
                  onChanged: (v) => setState(() => rememberMe = v ?? false),
                ),
                Text('Remember Me', style: appFont(13, FontWeight.w700)),
              ],
            ),
            TextButton(
              onPressed: () => Navigator.pushNamed(context, 'forgot-password'),
              child: Text(
                'Forgot Password',
                style: appFont(13, FontWeight.w700, AppColors.blue),
              ),
            ),
          ],
        ),
        const SizedBox(height: 14),
        PrimaryButton(
          label: 'Login',
          onPressed: _submitLogin,
        ),
        GoogleSection(
          label: 'Masuk dengan Google',
          onPressed: () {
            // Tambahkan logika Google Sign-In di sini
          },
        ),
        const SizedBox(height: 10),
        FooterLink(
          question: 'Belum punya akun? ',
          action: 'Daftar',
          onTap: () => Navigator.pushReplacementNamed(context, 'register'),
        ),
      ],
    );
  }
}