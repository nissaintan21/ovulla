import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/contraception/daily_guide/model/pencegahan_daily_guidance.dart';

enum _Risk {
  low('Rendah', 'Peluang lebih kecil', Color(0xFF0B6B62), 0.17),
  medium('Sedang', 'Mulai waspada', Color(0xFF80500A), 0.50),
  high('Tinggi', 'Masa subur', Color(0xFFAD2F3B), 0.83);

  const _Risk(this.label, this.caption, this.color, this.position);

  final String label;
  final String caption;
  final Color color;
  final double position;
}

class PencegahanDailyGuidanceCard extends StatelessWidget {
  final PencegahanDailyGuidance guidance;
  final int cycleDay;
  final int cycleLength;

  const PencegahanDailyGuidanceCard({
    super.key,
    required this.guidance,
    required this.cycleDay,
    this.cycleLength = 28,
  });

  static const Color _ink = Color(0xFF0B1028);
  static const Color _soft = Color(0xFF3D4A63);

  /// Perkiraan kalender: ovulasi sekitar 14 hari sebelum haid berikutnya.
  /// Sperma bisa bertahan sampai 5 hari, jadi jendela suburnya dilebarkan.
  _Risk get _risk {
    final fromOvulation = cycleDay - (cycleLength - 14);
    if (fromOvulation >= -5 && fromOvulation <= 1) return _Risk.high;
    if (fromOvulation >= -8 && fromOvulation <= 4) return _Risk.medium;
    return _Risk.low;
  }

  TextStyle _text(double size, FontWeight weight, [Color color = _ink]) =>
      GoogleFonts.plusJakartaSans(
        fontSize: size,
        fontWeight: weight,
        color: color,
      );

  @override
  Widget build(BuildContext context) {
    final risk = _risk;

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(28),
        border: Border.all(color: const Color(0xFFE6ECF5), width: 1.5),
        boxShadow: [
          BoxShadow(
            color: _ink.withValues(alpha: 0.05),
            blurRadius: 20,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Risiko Kehamilan',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 18,
              fontWeight: FontWeight.w700,
              letterSpacing: 0.8,
              color: Colors.black,
            ),
          ),
          const SizedBox(height: 12),
          Semantics(
            label: 'Perkiraan risiko kehamilan: ${risk.label}',
            child: _RiskBar(position: risk.position),
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              for (final level in _Risk.values)
                Expanded(
                  child: Text(
                    level.label,
                    textAlign: TextAlign.center,
                    style: _text(
                      11,
                      level == risk ? FontWeight.w800 : FontWeight.w600,
                      level == risk ? level.color : _soft,
                    ),
                  ),
                ),
            ],
          ),
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 10),
            child: Divider(height: 1, color: _ink.withValues(alpha: 0.12)),
          ),
          Text(
            guidance.summary,
            style: _text(13, FontWeight.w500, _soft).copyWith(height: 1.5),
          ),
          const SizedBox(height: 14),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Icon(Icons.info_outline_rounded, size: 15, color: _soft),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  'Ini perkiraan kalender, bukan jaminan aman. Tetap gunakan kontrasepsi, termasuk saat risiko rendah.',
                  style: _text(
                    11,
                    FontWeight.w600,
                    _soft,
                  ).copyWith(height: 1.45),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// Bar gradasi yang lebih ringkas dengan garis skala dan penunjuk putih.
class _RiskBar extends StatelessWidget {
  const _RiskBar({required this.position});

  final double position;

  static const _colors = [
    Color(0xFF6F7BF7),
    Color(0xFF52CDBF),
    Color(0xFFE9C443),
    Color(0xFFF5995F),
    Color(0xFFF06B70),
  ];

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 30,
      child: LayoutBuilder(
        builder: (context, constraints) => Stack(
          alignment: Alignment.centerLeft,
          children: [
            Container(
              height: 20,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(10),
                gradient: const LinearGradient(colors: _colors),
                border: Border.all(color: Colors.white70),
                boxShadow: const [
                  BoxShadow(color: Color(0x306F7BF7), blurRadius: 8),
                ],
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: List.generate(
                  7,
                  (_) => Container(width: 1, height: 10, color: Colors.white60),
                ),
              ),
            ),
            TweenAnimationBuilder<double>(
              tween: Tween(begin: 0, end: position),
              duration: const Duration(milliseconds: 700),
              curve: Curves.easeOutCubic,
              builder: (_, value, child) => Transform.translate(
                offset: Offset(value * constraints.maxWidth - 3, 0),
                child: child,
              ),
              child: Container(
                width: 6,
                height: 30,
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(3),
                  boxShadow: const [
                    BoxShadow(color: Color(0x800B1028), blurRadius: 5),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
