import 'package:flutter/material.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/hcg/promil_hcg_palette.dart';

class PromilHcgGuideCard extends StatelessWidget {
  final bool expanded;
  final VoidCallback onToggle;
  final List<HcgGuideStepItem> steps;

  const PromilHcgGuideCard({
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
        color: PromilHcgPalette.cardNavy,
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
                      'Panduan Tes hCG',
                      style: PromilHcgPalette.font(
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
  final List<HcgGuideStepItem> steps;

  const _GuideStepRow({required this.steps});

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.fromLTRB(14, 14, 14, 16),
      child: IntrinsicHeight(
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (var i = 0; i < steps.length; i++) ...[
              if (i > 0) const SizedBox(width: 8),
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
  final HcgGuideStepItem item;

  const _GuideStepCard({required this.stepNumber, required this.item});

  static const Color _textPlum = Color(0xFF7A1048);

  @override
  Widget build(BuildContext context) {
    const pink = PromilHcgPalette.peakPink;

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
              color: PromilHcgPalette.cardNavy,
              shape: BoxShape.circle,
              boxShadow: [BoxShadow(color: pink, spreadRadius: 1.5)],
            ),
            child: Text(
              '$stepNumber',
              style: PromilHcgPalette.font(
                9.5,
                FontWeight.w800,
                color: Colors.white,
              ),
            ),
          ),
          const SizedBox(height: 5),
          CustomPaint(
            size: const Size(40, 40),
            painter: _HcgArtPainter(_HcgArt.fromText(item.text)),
          ),
          const SizedBox(height: 5),
          Text(
            item.text,
            textAlign: TextAlign.center,
            style: PromilHcgPalette.font(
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
enum _HcgArt {
  calendar,
  morningUrine,
  dip,
  timer,
  faintLine;

  static _HcgArt fromText(String text) {
    final t = text.toLowerCase();
    if (t.contains('samar')) return faintLine;
    if (t.contains('celup')) return dip;
    if (t.contains('urine')) return morningUrine;
    if (t.contains('baca')) return timer;
    return calendar;
  }
}

/// Ikon dua warna, digambar pada kanvas acuan 40 x 40.
class _HcgArtPainter extends CustomPainter {
  final _HcgArt art;

  const _HcgArtPainter(this.art);

  static const Color _pink = PromilHcgPalette.peakPink;
  static const Color _navy = PromilHcgPalette.cardNavy;
  static const Color _soft = Color(0xFFFF9CCB);
  static const Color _urine = Color(0xFFFFD66B);
  static const Color _sun = Color(0xFFFFB534);

  Paint _fill(Color c) => Paint()..color = c;

  Paint _line(Color c, double w) => Paint()
    ..color = c
    ..style = PaintingStyle.stroke
    ..strokeWidth = w
    ..strokeCap = StrokeCap.round
    ..strokeJoin = StrokeJoin.round;

  RRect _rr(double l, double t, double w, double h, double r) =>
      RRect.fromLTRBR(l, t, l + w, t + h, Radius.circular(r));

  /// Wadah urine dengan isi kuning.
  void _cup(Canvas canvas, double l, double t, double w, double h) {
    final cup = Path()
      ..moveTo(l, t)
      ..lineTo(l + w, t)
      ..lineTo(l + w - 2, t + h)
      ..lineTo(l + 2, t + h)
      ..close();
    canvas.drawPath(cup, _fill(Colors.white));
    canvas.drawPath(
      Path()
        ..moveTo(l + 1, t + h * 0.45)
        ..lineTo(l + w - 1, t + h * 0.45)
        ..lineTo(l + w - 2, t + h)
        ..lineTo(l + 2, t + h)
        ..close(),
      _fill(_urine),
    );
    canvas.drawPath(cup, _line(_navy, 2));
  }

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 40, size.height / 40);
    switch (art) {
      case _HcgArt.calendar:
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
        canvas.drawPath(
          Path()
            ..moveTo(13, 26)
            ..lineTo(18, 31)
            ..lineTo(27, 22),
          _line(_pink, 3.5),
        );

      case _HcgArt.morningUrine:
        // Matahari terbit di belakang wadah
        canvas.drawCircle(const Offset(13, 15), 7, _fill(_sun));
        for (final ray in const [
          [Offset(13, 2), Offset(13, 5)],
          [Offset(3, 6), Offset(5.5, 8.5)],
          [Offset(23, 6), Offset(20.5, 8.5)],
          [Offset(1, 15), Offset(3.5, 15)],
        ]) {
          canvas.drawLine(ray[0], ray[1], _line(_sun, 2.2));
        }
        _cup(canvas, 16, 18, 20, 19);
        canvas.drawRRect(_rr(14, 15, 24, 5, 2), _fill(_pink));

      case _HcgArt.dip:
        _cup(canvas, 6, 19, 28, 19);
        // Test pack tercelup, ujung bawah di dalam cairan
        canvas.drawRRect(_rr(15, 2, 10, 31, 3), _fill(Colors.white));
        canvas.drawRRect(_rr(15, 2, 10, 10, 3), _fill(_pink));
        canvas.drawRRect(_rr(15, 2, 10, 31, 3), _line(_navy, 1.8));
        // Garis batas MAX
        canvas.drawLine(
          const Offset(15, 24),
          const Offset(25, 24),
          _line(_pink, 2.4),
        );
        canvas.drawLine(
          const Offset(28, 24),
          const Offset(31, 24),
          _line(_navy, 1.6),
        );

      case _HcgArt.timer:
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
        canvas.drawArc(
          Rect.fromCircle(center: const Offset(20, 23), radius: 11),
          -1.5708,
          2.0944,
          true,
          _fill(_pink),
        );
        canvas.drawCircle(const Offset(20, 23), 15, _line(_navy, 2.4));
        canvas.drawCircle(const Offset(20, 23), 2.2, _fill(_navy));

      case _HcgArt.faintLine:
        // Strip: satu garis jelas, satu garis samar
        canvas.drawRRect(_rr(2, 6, 30, 16, 5), _fill(Colors.white));
        canvas.drawRRect(_rr(2, 6, 30, 16, 5), _line(_navy, 1.8));
        canvas.drawLine(
          const Offset(13, 10),
          const Offset(13, 18),
          _line(_pink, 3.2),
        );
        canvas.drawLine(
          const Offset(22, 10),
          const Offset(22, 18),
          _line(_soft.withValues(alpha: 0.5), 3.2),
        );
        // Panah ulangi
        canvas.drawCircle(const Offset(28, 28), 10.5, _fill(_pink));
        canvas.drawArc(
          Rect.fromCircle(center: const Offset(28, 28), radius: 5.5),
          -0.6,
          4.8,
          false,
          _line(Colors.white, 2.2),
        );
        canvas.drawPath(
          Path()
            ..moveTo(29.5, 22)
            ..lineTo(33.5, 25)
            ..lineTo(29, 27)
            ..close(),
          _fill(Colors.white),
        );
    }
  }

  @override
  bool shouldRepaint(_HcgArtPainter old) => old.art != art;
}
