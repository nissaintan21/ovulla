import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/shared_features/profile/theme/profile_palette.dart';

class GantiKataSandiScreen extends StatefulWidget {
  const GantiKataSandiScreen({super.key});

  @override
  State<GantiKataSandiScreen> createState() => _GantiKataSandiScreenState();
}

class _GantiKataSandiScreenState extends State<GantiKataSandiScreen> {
  final _oldCtrl = TextEditingController();
  final _newCtrl = TextEditingController();
  final _confirmCtrl = TextEditingController();

  bool _hasInput = false;

  @override
  void initState() {
    super.initState();
    _oldCtrl.addListener(_onFieldChanged);
    _newCtrl.addListener(_onFieldChanged);
    _confirmCtrl.addListener(_onFieldChanged);
  }

  void _onFieldChanged() {
    final anyFilled =
        _oldCtrl.text.isNotEmpty ||
        _newCtrl.text.isNotEmpty ||
        _confirmCtrl.text.isNotEmpty;
    if (anyFilled != _hasInput && mounted) {
      setState(() => _hasInput = anyFilled);
    }
  }

  @override
  void dispose() {
    _oldCtrl.removeListener(_onFieldChanged);
    _newCtrl.removeListener(_onFieldChanged);
    _confirmCtrl.removeListener(_onFieldChanged);
    _oldCtrl.dispose();
    _newCtrl.dispose();
    _confirmCtrl.dispose();
    super.dispose();
  }

  void _handleSubmit() {
    if (!_hasInput) return;

    if (_newCtrl.text != _confirmCtrl.text) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Konfirmasi kata sandi baru belum sama.'),
        ),
      );
      return;
    }

    Navigator.pop(context);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: ProfilePalette.pageBg,
      appBar: AppBar(
        backgroundColor: ProfilePalette.pageBg,
        surfaceTintColor: Colors.transparent,
        elevation: 0,
        title: Text(
          'Ganti Kata Sandi',
          style: GoogleFonts.plusJakartaSans(
            fontSize: 17,
            fontWeight: FontWeight.w800,
            color: ProfilePalette.navyCard,
          ),
        ),
      ),
      body: ListView(
        physics: const BouncingScrollPhysics(),
        padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
        children: [
          _PasswordBox(
            label: 'Kata sandi saat ini',
            hintText: 'Masukkan kata sandi saat ini',
            controller: _oldCtrl,
          ),
          const SizedBox(height: 16),
          _PasswordBox(
            label: 'Kata sandi baru',
            hintText: 'Minimal 8 karakter',
            controller: _newCtrl,
          ),
          const SizedBox(height: 16),
          _PasswordBox(
            label: 'Konfirmasi kata sandi baru',
            hintText: 'Ulangi kata sandi baru',
            controller: _confirmCtrl,
          ),
          const SizedBox(height: 28),
          SizedBox(
            height: 54,
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 200),
              decoration: BoxDecoration(
                color: _hasInput
                    ? ProfilePalette.pinkAccent
                    : const Color(0xFFE5ECF6),
                borderRadius: BorderRadius.circular(999),
                border: Border.all(
                  color: _hasInput
                      ? ProfilePalette.pinkAccent
                      : const Color(0xFFD2DDF0),
                ),
              ),
              child: ElevatedButton(
                onPressed: _hasInput ? _handleSubmit : null,
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.transparent,
                  disabledBackgroundColor: Colors.transparent,
                  shadowColor: Colors.transparent,
                  foregroundColor: Colors.white,
                  disabledForegroundColor: ProfilePalette.navyCard.withValues(
                    alpha: 0.45,
                  ),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(999),
                  ),
                ),
                child: Text(
                  'Perbarui Kata Sandi',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _PasswordBox extends StatefulWidget {
  final String label;
  final String hintText;
  final TextEditingController controller;

  const _PasswordBox({
    required this.label,
    required this.hintText,
    required this.controller,
  });

  @override
  State<_PasswordBox> createState() => _PasswordBoxState();
}

class _PasswordBoxState extends State<_PasswordBox> {
  bool _obscure = true;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          widget.label,
          style: GoogleFonts.plusJakartaSans(
            fontSize: 13,
            fontWeight: FontWeight.w700,
            color: ProfilePalette.navyCard.withValues(alpha: 0.62),
          ),
        ),
        const SizedBox(height: 8),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: const Color(0xFFDCE7F7)),
          ),
          child: TextField(
            controller: widget.controller,
            obscureText: _obscure,
            style: GoogleFonts.plusJakartaSans(
              color: ProfilePalette.navyCard,
              fontSize: 15,
              fontWeight: FontWeight.w600,
            ),
            decoration: InputDecoration(
              hintText: widget.hintText,
              hintStyle: GoogleFonts.plusJakartaSans(
                color: ProfilePalette.navyCard.withValues(alpha: 0.42),
                fontSize: 14,
                fontWeight: FontWeight.w500,
              ),
              border: InputBorder.none,
              suffixIcon: IconButton(
                onPressed: () => setState(() => _obscure = !_obscure),
                icon: Icon(
                  _obscure
                      ? Icons.visibility_off_outlined
                      : Icons.visibility_outlined,
                  size: 20,
                  color: ProfilePalette.navyCard.withValues(alpha: 0.55),
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }
}