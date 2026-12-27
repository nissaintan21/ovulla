import 'package:flutter/material.dart';
import 'package:ovulla/features/onboarding/presentation/screens/welcome_screen.dart';

import 'auth_shell.dart';

class Register extends StatefulWidget {
  const Register({super.key});

  @override
  State<Register> createState() => _RegisterState();
}

class _RegisterState extends State<Register> {
  final nameController = TextEditingController();
  final emailController = TextEditingController();
  final passwordController = TextEditingController();

  String? nameError;
  String? emailError;
  String? passwordError;

  @override
  void initState() {
    super.initState();
    nameController.addListener(() {
      if (nameError != null) {
        setState(() => nameError = null);
      }
    });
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
    nameController.dispose();
    emailController.dispose();
    passwordController.dispose();
    super.dispose();
  }

  String? _validateName(String value) {
    if (value.trim().isEmpty) {
      return 'Nama lengkap wajib diisi.';
    }
    return null;
  }

  String? _validateEmail(String value) {
    final trimmed = value.trim();
    if (trimmed.isEmpty) {
      return 'Email wajib diisi.';
    }
    if (!trimmed.contains('@')) {
      return 'Email harus mengandung karakter @.';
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
    if (value.length < 8) {
      return 'Kata sandi minimal 8 karakter.';
    }
    return null;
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

  void _finish() {
    final nextNameError = _validateName(nameController.text);
    final nextEmailError = _validateEmail(emailController.text);
    final nextPasswordError = _validatePassword(passwordController.text);

    setState(() {
      nameError = nextNameError;
      emailError = nextEmailError;
      passwordError = nextPasswordError;
    });

    if (nextNameError != null ||
        nextEmailError != null ||
        nextPasswordError != null) {
      return;
    }

    Navigator.pushReplacementNamed(context, 'mode-selection');
  }

  @override
  Widget build(BuildContext context) {
    return AuthShell(
      title: 'Buat akunmu',
      subtitle: 'Pantau siklus dan masa suburmu dengan mudah.',
      onClose: () {
        Navigator.pushReplacement(
          context,
          MaterialPageRoute(builder: (_) => const WelcomeScreen()),
        );
      },
      children: [
        AuthField(
          label: 'Nama Lengkap',
          hint: 'Masukkan nama lengkap',
          icon: Icons.person_outline_rounded,
          controller: nameController,
          capitalization: TextCapitalization.words,
        ),
        _buildFieldError(nameError),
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
          hint: 'Masukkan kata sandi (min. 8 karakter)',
          icon: Icons.lock_outline_rounded,
          controller: passwordController,
          isPassword: true,
        ),
        _buildFieldError(passwordError),
        const SizedBox(height: 6),
        PrimaryButton(label: 'Daftar', onPressed: _finish),
        GoogleSection(label: 'Daftar dengan Google', onPressed: _finish),
        const SizedBox(height: 10),
        FooterLink(
          question: 'Sudah punya akun? ',
          action: 'Masuk',
          onTap: () => Navigator.pushReplacementNamed(context, 'login'),
        ),
      ],
    );
  }
}