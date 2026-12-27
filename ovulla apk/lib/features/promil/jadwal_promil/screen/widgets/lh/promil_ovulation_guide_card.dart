import 'package:flutter/material.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/lh/promil_ovulation_palette.dart';

class PromilOvulationGuideCard extends StatelessWidget {
  final bool expanded;
  final VoidCallback onToggle;
  final List<OvulationGuideStepItem> steps;

  const PromilOvulationGuideCard({
    super.key,
    required this.expanded,
    required this.onToggle,
    required this.steps,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: PromilOvulationPalette.cardNavy,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Column(
        children: [
          InkWell(
            onTap: onToggle,
            borderRadius: BorderRadius.circular(20),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 16),
              child: Row(
                children: [
                  Expanded(
                    child: Text(
                      'Panduan Tes Ovulasi',
                      style: PromilOvulationPalette.font(
                        15,
                        FontWeight.w800,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  AnimatedRotation(
                    turns: expanded ? 0.5 : 0.0,
                    duration: const Duration(milliseconds: 200),
                    child: const Icon(
                      Icons.keyboard_arrow_down_rounded,
                      color: Colors.white,
                      size: 24,
                    ),
                  ),
                ],
              ),
            ),
          ),
          AnimatedCrossFade(
            firstChild: const SizedBox(width: double.infinity),
            secondChild: Column(
              children: [
                Divider(
                  height: 1,
                  indent: 14,
                  endIndent: 14,
                  color: Colors.white.withValues(alpha: 0.14),
                ),
                _GuideStepRow(steps: steps),
              ],
            ),
            crossFadeState: expanded
                ? CrossFadeState.showSecond
                : CrossFadeState.showFirst,
            duration: const Duration(milliseconds: 220),
          ),
        ],
      ),
    );
  }
}

/// Satu baris kartu langkah yang bisa digeser ke samping.
class _GuideStepRow extends StatelessWidget {
  final List<OvulationGuideStepItem> steps;

  const _GuideStepRow({required this.steps});

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.fromLTRB(14, 16, 14, 18),
      // Semua kartu setinggi kartu dengan teks terpanjang.
      child: IntrinsicHeight(
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (var i = 0; i < steps.length; i++) ...[
              if (i > 0) const SizedBox(width: 10),
              _GuideStepCard(stepNumber: i + 1, item: steps[i]),
            ],
          ],
        ),
      ),
    );
  }
}

class _GuideStepCard extends StatelessWidget {
  final int stepNumber;
  final OvulationGuideStepItem item;

  const _GuideStepCard({required this.stepNumber, required this.item});

  static const Color _textPlum = Color(0xFF7A1048);

  @override
  Widget build(BuildContext context) {
    const pink = PromilOvulationPalette.peakPink;

    return Container(
      width: 92,
      padding: const EdgeInsets.fromLTRB(5, 7, 5, 7),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFE6F2), Color(0xFFFFC2DD)],
        ),
        borderRadius: BorderRadius.circular(13),
        border: Border.all(color: Colors.white, width: 1.5),
      ),
      child: Column(
        children: [
          Container(
            width: 18,
            height: 18,
            alignment: Alignment.center,
            decoration: const BoxDecoration(
              color: PromilOvulationPalette.cardNavy,
              shape: BoxShape.circle,
              boxShadow: [BoxShadow(color: pink, spreadRadius: 1.5)],
            ),
            child: Text(
              '$stepNumber',
              style: PromilOvulationPalette.font(
                9.5,
                FontWeight.w800,
                color: Colors.white,
              ),
            ),
          ),
          const SizedBox(height: 5),
          CustomPaint(
            size: const Size(40, 40),
            painter: _StepArtPainter(_StepArt.fromText(item.text)),
          ),
          const SizedBox(height: 5),
          Text(
            item.text,
            textAlign: TextAlign.center,
            style: PromilOvulationPalette.font(
              9.5,
              FontWeight.w700,
              color: _textPlum,
              height: 1.2,
            ),
          ),
        ],
      ),
    );
  }
}

/// Jenis ilustrasi, dipilih dari isi teks langkah.
enum _StepArt {
  calendar,
  clock,
  noDrink,
  timer,
  hearts,
  stop,
  strip;

  static _StepArt fromText(String text) {
    final t = text.toLowerCase();
    if (t.contains('mulai tes')) return calendar;
    if (t.contains('puasa')) return noDrink;
    if (t.contains('baca')) return timer;
    if (t.contains('lanjut')) return hearts;
    if (t.contains('stop')) return stop;
    if (RegExp(r'\bhb\b').hasMatch(t)) return hearts;
    if (t.contains('jam')) return clock;
    return strip;
  }
}

/// Ikon dua warna, digambar pada kanvas acuan 40 x 40.
class _StepArtPainter extends CustomPainter {
  final _StepArt art;

  const _StepArtPainter(this.art);

  static const Color _pink = PromilOvulationPalette.peakPink;
  static const Color _navy = PromilOvulationPalette.cardNavy;
  static const Color _soft = Color(0xFFFF9CCB);

  Paint _fill(Color c) => Paint()..color = c;

  Paint _line(Color c, double w) => Paint()
    ..color = c
    ..style = PaintingStyle.stroke
    ..strokeWidth = w
    ..strokeCap = StrokeCap.round
    ..strokeJoin = StrokeJoin.round;

  RRect _rr(double l, double t, double w, double h, double r) =>
      RRect.fromLTRBR(l, t, l + w, t + h, Radius.circular(r));

  Path _heart(double cx, double cy, double s) => Path()
    ..moveTo(cx, cy + s * 0.85)
    ..cubicTo(
      cx - s * 1.5,
      cy - s * 0.1,
      cx - s * 0.7,
      cy - s * 1.2,
      cx,
      cy - s * 0.4,
    )
    ..cubicTo(
      cx + s * 0.7,
      cy - s * 1.2,
      cx + s * 1.5,
      cy - s * 0.1,
      cx,
      cy + s * 0.85,
    )
    ..close();

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 40, size.height / 40);
    switch (art) {
      case _StepArt.calendar:
        canvas.drawRRect(_rr(5, 7, 30, 29, 6), _fill(Colors.white));
        canvas.drawRRect(
          RRect.fromLTRBAndCorners(
            5,
            7,
            35,
            16,
            topLeft: const Radius.circular(6),
            topRight: const Radius.circular(6),
          ),
          _fill(_pink),
        );
        for (final x in [13.0, 27.0]) {
          canvas.drawLine(Offset(x, 4), Offset(x, 10), _line(_navy, 3));
        }
        canvas.drawPath(_heart(20, 25.5, 7), _fill(_pink));

      case _StepArt.clock:
        canvas.drawCircle(const Offset(20, 20), 17, _fill(_pink));
        canvas.drawCircle(const Offset(20, 20), 13, _fill(Colors.white));
        for (final p in const [
          Offset(20, 9.5),
          Offset(30.5, 20),
          Offset(20, 30.5),
          Offset(9.5, 20),
        ]) {
          canvas.drawCircle(p, 1.2, _fill(_soft));
        }
        canvas.drawLine(
          const Offset(20, 20),
          const Offset(20, 12),
          _line(_navy, 2.6),
        );
        canvas.drawLine(
          const Offset(20, 20),
          const Offset(26, 23),
          _line(_navy, 2.6),
        );
        canvas.drawCircle(const Offset(20, 20), 2, _fill(_pink));

      case _StepArt.noDrink:
        final glass = Path()
          ..moveTo(9, 6)
          ..lineTo(29, 6)
          ..lineTo(26, 35)
          ..lineTo(12, 35)
          ..close();
        canvas.drawPath(glass, _fill(Colors.white));
        canvas.drawPath(
          Path()
            ..moveTo(10.5, 19)
            ..quadraticBezierTo(15, 15, 19, 19)
            ..quadraticBezierTo(23, 23, 27.5, 19)
            ..lineTo(26, 35)
            ..lineTo(12, 35)
            ..close(),
          _fill(_soft),
        );
        canvas.drawPath(glass, _line(_navy, 2));
        canvas.drawCircle(const Offset(29, 29), 9, _fill(Colors.white));
        canvas.drawCircle(const Offset(29, 29), 8, _line(_pink, 3));
        canvas.drawLine(
          const Offset(23.5, 23.5),
          const Offset(34.5, 34.5),
          _line(_pink, 3),
        );

      case _StepArt.timer:
        canvas.drawLine(
          const Offset(20, 4),
          const Offset(20, 9),
          _line(_navy, 3.5),
        );
        canvas.drawLine(
          const Offset(15, 4),
          const Offset(25, 4),
          _line(_navy, 3.5),
        );
        canvas.drawLine(
          const Offset(31, 10),
          const Offset(33.5, 12.5),
          _line(_navy, 3),
        );
        canvas.drawCircle(const Offset(20, 23), 15, _fill(Colors.white));
        // Irisan waktu tunggu
        canvas.drawArc(
          Rect.fromCircle(center: const Offset(20, 23), radius: 11),
          -1.5708,
          2.0944,
          true,
          _fill(_pink),
        );
        canvas.drawCircle(const Offset(20, 23), 15, _line(_navy, 2.4));
        canvas.drawCircle(const Offset(20, 23), 2.2, _fill(_navy));

      case _StepArt.hearts:
        canvas.drawPath(_heart(15, 18, 11), _fill(_pink));
        final front = _heart(27, 26, 9);
        canvas.drawPath(front, _fill(_soft));
        canvas.drawPath(front, _line(Colors.white, 2.4));

      case _StepArt.stop:
        final octagon = Path()
          ..addPolygon(const [
            Offset(13, 4),
            Offset(27, 4),
            Offset(36, 13),
            Offset(36, 27),
            Offset(27, 36),
            Offset(13, 36),
            Offset(4, 27),
            Offset(4, 13),
          ], true);
        canvas.drawPath(octagon, _fill(_pink));
        canvas.drawPath(octagon, _line(Colors.white, 2));
        canvas.drawRRect(_rr(10, 17, 20, 6, 3), _fill(Colors.white));

      case _StepArt.strip:
        canvas.drawRRect(_rr(3, 11, 34, 18, 5), _fill(Colors.white));
        canvas.drawRRect(_rr(3, 11, 34, 18, 5), _line(_navy, 2));
        canvas.drawLine(
          const Offset(17, 15),
          const Offset(17, 25),
          _line(_pink, 3.5),
        );
        canvas.drawLine(
          const Offset(26, 15),
          const Offset(26, 25),
          _line(_pink, 3.5),
        );
    }
  }

  @override
  bool shouldRepaint(_StepArtPainter old) => old.art != art;
}
