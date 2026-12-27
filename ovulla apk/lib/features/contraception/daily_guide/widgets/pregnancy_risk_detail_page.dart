import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/contraception/daily_guide/model/pencegahan_daily_guidance.dart';

enum PregnancyRiskLevel {
  low(
    label: 'Rendah',
    badgeText: 'Risiko Rendah',
    bubbleMessage: 'Peluang kehamilan relatif lebih rendah hari ini. Tetap gunakan pengaman untuk perlindungan maksimal.',
    accent: Color(0xFF0B6B62),
  ),
  medium(
    label: 'Sedang',
    badgeText: 'Mulai Waspada',
    bubbleMessage: 'Mendekati jendela subur. Pertimbangkan tunda berhubungan atau gunakan pengaman secara konsisten.',
    accent: Color(0xFFB4690E),
  ),
  high(
    label: 'Tinggi',
    badgeText: 'Masa Subur',
    bubbleMessage: 'Saat ini kamu sedang dalam masa subur. Tunda berhubungan atau gunakan pengaman.',
    accent: Color(0xFFFD36AB),
  );

  const PregnancyRiskLevel({
    required this.label,
    required this.badgeText,
    required this.bubbleMessage,
    required this.accent,
  });

  final String label;
  final String badgeText;
  final String bubbleMessage;
  final Color accent;

  static PregnancyRiskLevel fromCycle({
    required int cycleDay,
    required int cycleLength,
  }) {
    final safeLength = cycleLength.clamp(16, 45);
    final safeDay = cycleDay.clamp(1, safeLength);
    final ovulationDay = (safeLength - 14).clamp(1, safeLength);
    final diff = safeDay - ovulationDay;

    if (diff >= -5 && diff <= 1) return PregnancyRiskLevel.high;
    if (diff >= -8 && diff <= 4) return PregnancyRiskLevel.medium;
    return PregnancyRiskLevel.low;
  }
}

class PregnancyRiskDetailPage extends StatelessWidget {
  final PencegahanDailyGuidance guidance;
  final int cycleDay;
  final int cycleLength;

  const PregnancyRiskDetailPage({
    super.key,
    required this.guidance,
    required this.cycleDay,
    this.cycleLength = 28,
  });

  static const Color _navy = Color(0xFF0B1E3B);
  static const Color _slate = Color(0xFF3E5879);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _pinkSoft = Color(0xFFFFEAF5);
  static const Color _yellowWarning = Color(0xFFFFC928);
  static const Color _bg = Color(0xFFF6F9FD);

  int get _safeCycleLength => cycleLength.clamp(16, 45);
  int get _safeCycleDay => cycleDay.clamp(1, _safeCycleLength);

  bool _isFertileDay(int day) {
    final ovulationDay = (_safeCycleLength - 14).clamp(1, _safeCycleLength);
    return day >= (ovulationDay - 5) && day <= (ovulationDay + 1);
  }

  String _phaseDescription(PregnancyRiskLevel risk) {
    if (_safeCycleDay <= 5) {
      return 'Hari ke-$_safeCycleDay berada di fase menstruasi awal. Peluang ovulasi umumnya rendah, namun sperma tetap bisa bertahan beberapa hari sehingga perlindungan tetap dianjurkan.';
    }
    return switch (risk) {
      PregnancyRiskLevel.high =>
        'Hari ke-$_safeCycleDay masuk jendela subur/ovulasi (siklus $_safeCycleLength hari). Sel telur paling berpeluang dilepaskan dan sperma dapat bertahan hingga ±5 hari di saluran reproduksi.',
      PregnancyRiskLevel.medium =>
        'Hari ke-$_safeCycleDay berada di masa transisi menjelang atau setelah ovulasi (siklus $_safeCycleLength hari). Variasi panjang siklus bisa menggeser waktu subur lebih cepat atau lebih lambat.',
      PregnancyRiskLevel.low =>
        'Hari ke-$_safeCycleDay berada di luar puncak masa subur berdasarkan kalender (siklus $_safeCycleLength hari). Meski peluangnya lebih kecil, ovulasi tetap bisa terjadi tak terduga.',
    };
  }

  TextStyle _font(
    double size,
    FontWeight weight, {
    Color color = _navy,
    double? height,
  }) {
    return GoogleFonts.plusJakartaSans(
      fontSize: size,
      fontWeight: weight,
      color: color,
      height: height,
    );
  }

  @override
  Widget build(BuildContext context) {
    final risk = PregnancyRiskLevel.fromCycle(
      cycleDay: _safeCycleDay,
      cycleLength: _safeCycleLength,
    );

    return Scaffold(
      backgroundColor: _bg,
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        foregroundColor: _navy,
        centerTitle: true,
        title: Text(
          'Detail Risiko Kehamilan',
          style: _font(16.5, FontWeight.w800),
        ),
      ),
      body: ListView(
        physics: const BouncingScrollPhysics(),
        padding: const EdgeInsets.fromLTRB(18, 8, 18, 32),
        children: [
          // 1. Bubble peringatan di atas & tengah dengan segitiga kuning
          Center(
            child: _WarningBubbleCard(
              badgeText: risk.badgeText,
              message: risk.bubbleMessage,
            ),
          ),
          const SizedBox(height: 24),

          // 2. Judul + card rounded satu baris bulatan siklus
          Text('Siklus saat ini', style: _font(17, FontWeight.w800)),
          const SizedBox(height: 10),
          _CycleDotsCard(
            cycleLength: _safeCycleLength,
            currentDay: _safeCycleDay,
            isFertileDay: _isFertileDay,
          ),
          const SizedBox(height: 16),

          // 3. Card penjelasan singkat siklus saat ini
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(24),
              border: Border.all(color: const Color(0xFFD6E2F0), width: 1.5),
              boxShadow: [
                BoxShadow(
                  color: _navy.withValues(alpha: 0.05),
                  blurRadius: 16,
                  offset: const Offset(0, 6),
                ),
              ],
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 10,
                        vertical: 5,
                      ),
                      decoration: BoxDecoration(
                        color: risk == PregnancyRiskLevel.high
                            ? _pinkSoft
                            : const Color(0xFFEAF0F8),
                        borderRadius: BorderRadius.circular(999),
                      ),
                      child: Text(
                        'Hari ke-$_safeCycleDay / $_safeCycleLength',
                        style: _font(
                          11.5,
                          FontWeight.w800,
                          color: risk == PregnancyRiskLevel.high
                              ? _pink
                              : _navy,
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      'Risiko ${risk.label}',
                      style: _font(13, FontWeight.w800, color: risk.accent),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  _phaseDescription(risk),
                  style: _font(
                    13.5,
                    FontWeight.w500,
                    color: _slate,
                    height: 1.55,
                  ),
                ),
                if (guidance.summary.trim().isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: _bg,
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Text(
                      guidance.summary,
                      style: _font(
                        12.5,
                        FontWeight.w600,
                        color: _navy,
                        height: 1.45,
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
          const SizedBox(height: 16),

          // 4. Disclaimer di paling bawah
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: const Color(0xFFFFF8E6),
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: _yellowWarning.withValues(alpha: 0.7)),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(
                  Icons.warning_amber_rounded,
                  size: 18,
                  color: Color(0xFF9A6700),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Disclaimer: Informasi ini merupakan perkiraan berbasis kalender siklus dari kuesioner dan bukan jaminan medis atau metode kontrasepsi pasti. Konsultasikan dengan tenaga kesehatan untuk pilihan perlindungan yang paling sesuai.',
                    style: _font(
                      11.5,
                      FontWeight.w600,
                      color: const Color(0xFF5C4308),
                      height: 1.45,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Bubble pesan singkat di atas ilustrasi alarm.
class _WarningBubbleCard extends StatelessWidget {
  final String badgeText;
  final String message;

  const _WarningBubbleCard({required this.badgeText, required this.message});

  static const Color _navy = Color(0xFF0B1E3B);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _bubble = Color(0xFFFFEAF5);

  @override
  Widget build(BuildContext context) {
    return ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 320),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 16),
            decoration: BoxDecoration(
              color: _bubble,
              borderRadius: BorderRadius.circular(34),
            ),
            child: Column(
              children: [
                Text(
                  badgeText,
                  textAlign: TextAlign.center,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 17,
                    fontWeight: FontWeight.w900,
                    color: _pink,
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  message,
                  textAlign: TextAlign.center,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: _navy,
                    height: 1.45,
                  ),
                ),
              ],
            ),
          ),
          // Ekor bubble mengarah ke alarm
          const CustomPaint(
            size: Size(26, 14),
            painter: _BubbleTailPainter(color: _bubble),
          ),
          const SizedBox(height: 2),
          const FittedBox(
            fit: BoxFit.scaleDown,
            child: CustomPaint(size: Size(260, 204), painter: _SirenPainter()),
          ),
        ],
      ),
    );
  }
}

/// Lampu alarm dengan segitiga peringatan, digambar di kanvas 260 x 204.
class _SirenPainter extends CustomPainter {
  const _SirenPainter();

  static const Color _ink = Color(0xFF0B1E3B);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _dome = Color(0xFFFF97CD);
  static const Color _base = Color(0xFF8FB6C9);
  static const Color _yellow = Color(0xFFFFD84D);
  static const Color _yellowDeep = Color(0xFFFFBE0B);
  static const Color _star = Color(0xFF45B7FF);

  Paint _fill(Color c) => Paint()..color = c;

  Paint _line(Color c, double w) => Paint()
    ..color = c
    ..style = PaintingStyle.stroke
    ..strokeWidth = w
    ..strokeCap = StrokeCap.round
    ..strokeJoin = StrokeJoin.round;

  /// Bintang dengan [points] sudut.
  Path _burst(Offset c, double outer, double inner, int points) {
    final path = Path();
    for (var i = 0; i < points * 2; i++) {
      final r = i.isEven ? outer : inner;
      final a = -math.pi / 2 + i * math.pi / points;
      final p = c + Offset(math.cos(a) * r, math.sin(a) * r);
      i == 0 ? path.moveTo(p.dx, p.dy) : path.lineTo(p.dx, p.dy);
    }
    return path..close();
  }

  @override
  void paint(Canvas canvas, Size size) {
    // Gelombang bunyi
    for (var i = 0; i < 3; i++) {
      final r = 14.0 + i * 11;
      canvas.drawArc(
        Rect.fromCircle(center: const Offset(66, 62), radius: r),
        math.pi * 0.95,
        math.pi * 0.45,
        false,
        _line(_pink.withValues(alpha: 0.75), 4),
      );
      canvas.drawArc(
        Rect.fromCircle(center: const Offset(196, 148), radius: r),
        -math.pi * 0.05,
        math.pi * 0.45,
        false,
        _line(_pink.withValues(alpha: 0.75), 4),
      );
    }

    // Badan alas
    final body = Path()
      ..moveTo(45, 160)
      ..lineTo(49, 185)
      ..quadraticBezierTo(130, 214, 211, 185)
      ..lineTo(215, 160)
      ..close();
    canvas.drawPath(body, _fill(_base));
    canvas.drawPath(body, _line(_ink, 2.5));

    // Permukaan atas alas
    final top = Rect.fromCenter(
      center: const Offset(130, 160),
      width: 170,
      height: 28,
    );
    canvas.drawOval(top, _fill(const Color(0xFFEAF1F4)));
    canvas.drawOval(top, _line(_ink, 2.5));

    // Kubah lampu
    final dome = Path()
      ..moveTo(63, 160)
      ..lineTo(74, 48)
      ..quadraticBezierTo(79, 12, 130, 12)
      ..quadraticBezierTo(181, 12, 186, 48)
      ..lineTo(197, 160)
      ..quadraticBezierTo(130, 176, 63, 160)
      ..close();
    canvas.drawPath(dome, _fill(_dome));

    canvas.save();
    canvas.clipPath(dome);
    canvas.drawOval(
      Rect.fromCenter(center: const Offset(130, 162), width: 140, height: 30),
      _fill(_pink),
    );
    canvas.drawPath(
      _burst(const Offset(130, 92), 62, 30, 14),
      _fill(Colors.white.withValues(alpha: 0.6)),
    );
    canvas.restore();

    canvas.drawPath(dome, _line(_ink, 2.5));
    // Kilap kaca
    canvas.drawLine(
      const Offset(83, 52),
      const Offset(77, 118),
      _line(Colors.white.withValues(alpha: 0.85), 7),
    );

    // Segitiga kuning pengganti hati
    final triangle = Path()
      ..moveTo(122, 66)
      ..quadraticBezierTo(130, 54, 138, 66)
      ..lineTo(165, 110)
      ..quadraticBezierTo(171, 122, 157, 122)
      ..lineTo(103, 122)
      ..quadraticBezierTo(89, 122, 95, 110)
      ..close();
    canvas.drawPath(triangle, _fill(_yellow));
    canvas.drawPath(triangle, _line(_yellowDeep, 6));
    canvas.drawPath(triangle, _line(_ink, 2));
    canvas.drawRRect(
      RRect.fromLTRBR(126, 78, 134, 103, const Radius.circular(4)),
      _fill(_ink),
    );
    canvas.drawCircle(const Offset(130, 112), 4.5, _fill(_ink));

    // Bintang kecil biru
    for (final (center, r) in const [
      (Offset(188, 36), 12.0),
      (Offset(52, 132), 11.0),
      (Offset(220, 96), 7.0),
      (Offset(56, 20), 6.0),
    ]) {
      final star = _burst(center, r, r * 0.45, 5);
      canvas.drawPath(star, _fill(_star));
      canvas.drawPath(star, _line(_ink, 1.5));
    }
  }

  @override
  bool shouldRepaint(covariant _SirenPainter oldDelegate) => false;
}

class _BubbleTailPainter extends CustomPainter {
  final Color color;

  const _BubbleTailPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final path = Path()
      ..moveTo(0, 0)
      ..lineTo(size.width, 0)
      ..lineTo(size.width * 0.5, size.height)
      ..close();
    canvas.drawPath(path, Paint()..color = color);
  }

  @override
  bool shouldRepaint(covariant _BubbleTailPainter oldDelegate) =>
      color != oldDelegate.color;
}

/// Satu baris bulatan sejumlah hari siklus, selalu muat tanpa digeser.
class _CycleDotsCard extends StatelessWidget {
  final int cycleLength;
  final int currentDay;
  final bool Function(int day) isFertileDay;

  const _CycleDotsCard({
    required this.cycleLength,
    required this.currentDay,
    required this.isFertileDay,
  });

  static const Color _navy = Color(0xFF0B1E3B);
  static const Color _pink = Color(0xFFFD36AB);
  static const double _labelWidth = 84;
  static const double _currentSize = 18;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: const Color(0xFFD6E2F0), width: 1.5),
      ),
      child: Column(
        children: [
          LayoutBuilder(
            builder: (context, constraints) {
              final width = constraints.maxWidth;
              final slot = width / cycleLength;
              final dot = (slot * 0.72).clamp(3.0, 11.0);
              final activeX = (currentDay - 0.5) * slot;
              final activeColor = isFertileDay(currentDay) ? _pink : _navy;

              return SizedBox(
                height: 54,
                child: Stack(
                  clipBehavior: Clip.none,
                  children: [
                    for (var day = 1; day <= cycleLength; day++)
                      if (day != currentDay)
                        Positioned(
                          left: (day - 0.5) * slot - dot / 2,
                          top: 42 - dot / 2,
                          child: Container(
                            width: dot,
                            height: dot,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: (isFertileDay(day) ? _pink : _navy)
                                  .withValues(alpha: 0.38),
                            ),
                          ),
                        ),
                    // Posisi saat ini: lebih besar, pekat, dan bercahaya
                    Positioned(
                      left: activeX - _currentSize / 2,
                      top: 42 - _currentSize / 2,
                      child: Container(
                        width: _currentSize,
                        height: _currentSize,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: activeColor,
                          border: Border.all(color: Colors.white, width: 2.5),
                          boxShadow: [
                            BoxShadow(
                              color: activeColor.withValues(alpha: 0.55),
                              blurRadius: 8,
                              spreadRadius: 2,
                            ),
                          ],
                        ),
                      ),
                    ),
                    Positioned(
                      left: (activeX - _labelWidth / 2).clamp(
                        0.0,
                        width - _labelWidth,
                      ),
                      top: 0,
                      width: _labelWidth,
                      child: Container(
                        height: 21,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: _navy,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: FittedBox(
                          fit: BoxFit.scaleDown,
                          child: Text(
                            'Kamu disini',
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 10,
                              fontWeight: FontWeight.w800,
                              color: Colors.white,
                            ),
                          ),
                        ),
                      ),
                    ),
                    Positioned(
                      left: activeX - 5,
                      top: 21,
                      child: const CustomPaint(
                        size: Size(10, 6),
                        painter: _BubbleTailPainter(color: _navy),
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
          const SizedBox(height: 8),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              _legend(_pink, 'Masa subur'),
              const SizedBox(width: 16),
              _legend(_navy, 'Hari lainnya'),
            ],
          ),
        ],
      ),
    );
  }

  Widget _legend(Color color, String label) {
    return Row(
      children: [
        Container(
          width: 8,
          height: 8,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(width: 5),
        Text(
          label,
          style: GoogleFonts.plusJakartaSans(
            fontSize: 10.5,
            fontWeight: FontWeight.w700,
            color: _navy,
          ),
        ),
      ],
    );
  }
}
