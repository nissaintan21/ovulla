import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/chatbot/models/ovulla_chat_message.dart';
import 'package:ovulla/features/chatbot/widgets/ovulla_floating_mascot.dart';

class ChatMessageBubble extends StatelessWidget {
  final OvullaChatMessage message;
  final Widget? mascotWidget;

  const ChatMessageBubble({
    super.key,
    required this.message,
    this.mascotWidget,
  });

  static const Color _navy = Color(0xFF011837);
  static const Color _bubblePinkSoft = Color(0xFFFFD8EE);
  static const Color _bubbleBlueSoft = Color(0xFFDDF0FF);

  @override
  Widget build(BuildContext context) {
    final bool isOvulla = message.sender == ChatSender.ovulla;

    if (!isOvulla) {
      // User: tanpa avatar/foto profil, bubble pink muda
      return Padding(
        padding: const EdgeInsets.only(bottom: 12, left: 48),
        child: Align(
          alignment: Alignment.centerRight,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 11),
            decoration: BoxDecoration(
              color: _bubblePinkSoft,
              borderRadius: const BorderRadius.only(
                topLeft: Radius.circular(18),
                topRight: Radius.circular(18),
                bottomLeft: Radius.circular(18),
                bottomRight: Radius.circular(6),
              ),
              border: Border.all(color: _navy, width: 1.6),
              boxShadow: [
                BoxShadow(
                  color: _navy.withValues(alpha: 0.14),
                  blurRadius: 8,
                  offset: const Offset(0, 3),
                ),
              ],
            ),
            child: Text(
              message.text,
              style: GoogleFonts.plusJakartaSans(
                fontSize: 13.5,
                fontWeight: FontWeight.w600,
                color: _navy,
                height: 1.38,
              ),
            ),
          ),
        ),
      );
    }

    // Ovulla: avatar maskot bulat + bubble biru muda
    return Padding(
      padding: const EdgeInsets.only(bottom: 12, right: 38),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.end,
        children: [
          Container(
            width: 38,
            height: 38,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              border: Border.all(color: _navy, width: 1.8),
              color: Colors.white,
            ),
            clipBehavior: Clip.antiAlias,
            child: mascotWidget ?? const OvullaMascotAvatar(size: 38),
          ),
          const SizedBox(width: 8),
          Flexible(
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 11),
              decoration: BoxDecoration(
                color: _bubbleBlueSoft,
                borderRadius: const BorderRadius.only(
                  topLeft: Radius.circular(18),
                  topRight: Radius.circular(18),
                  bottomRight: Radius.circular(18),
                  bottomLeft: Radius.circular(6),
                ),
                border: Border.all(color: _navy, width: 1.6),
                boxShadow: [
                  BoxShadow(
                    color: _navy.withValues(alpha: 0.14),
                    blurRadius: 8,
                    offset: const Offset(0, 3),
                  ),
                ],
              ),
              child: Text(
                message.text,
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 13.5,
                  fontWeight: FontWeight.w600,
                  color: _navy,
                  height: 1.38,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}