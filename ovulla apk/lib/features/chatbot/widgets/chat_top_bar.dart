import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class ChatTopBar extends StatelessWidget {
  final String title;
  final VoidCallback? onBack;

  const ChatTopBar({
    super.key,
    this.title = 'Ovulla Chat',
    this.onBack,
  });

  static const Color _navy = Color(0xFF011837);
  static const Color _pink = Color(0xFFFD36AB);

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [_navy, Color(0xFF0A274E)],
        ),
        border: Border(bottom: BorderSide(color: _pink, width: 2)),
      ),
      child: Row(
        children: [
          InkWell(
            onTap: onBack ?? () => Navigator.of(context).pop(),
            borderRadius: BorderRadius.circular(999),
            child: Container(
              width: 38,
              height: 38,
              decoration: BoxDecoration(
                color: Colors.white,
                shape: BoxShape.circle,
                border: Border.all(color: _pink, width: 1.8),
              ),
              child: const Icon(
                Icons.chevron_left_rounded,
                color: _navy,
                size: 26,
              ),
            ),
          ),
          Expanded(
            child: Text(
              title,
              textAlign: TextAlign.center,
              style: GoogleFonts.plusJakartaSans(
                fontSize: 17,
                fontWeight: FontWeight.w800,
                color: Colors.white,
              ),
            ),
          ),
          const SizedBox(width: 38),
        ],
      ),
    );
  }
}