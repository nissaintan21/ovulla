import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class PromilIntercoursePalette {
  static const Color navy = Color(0xFF0B1E3B);
  static const Color slateBlue = Color(0xFF3E5879);
  static const Color peakPink = Color(0xFFFD36AB);
  static const Color fertilePinkSoft = Color(0xFFFFC7E8);
  static const Color cardBorder = Color(0xFFD6E2F0);

  static const PromilCardPalette intercourse = PromilCardPalette(
    bgStart: Color(0xFFDDF6FF),
    bgEnd: Color(0xFFBDEBFF),
    outerBorder: Color(0xFF68B5D8),
    innerBorder: Color(0xFFE7C767),
    accent: Color(0xFF1B6B93),
  );

  static const PromilCardPalette vitamin = PromilCardPalette(
    bgStart: Color(0xFFFFFBE0),
    bgEnd: Color(0xFFFFF1B8),
    outerBorder: Color(0xFFE4C05B),
    innerBorder: Color(0xFFF6A8C8),
    accent: Color(0xFF9A6B12),
  );

  static const PromilCardPalette exercise = PromilCardPalette(
    bgStart: Color(0xFFFFE7F3),
    bgEnd: Color(0xFFFFCFE6),
    outerBorder: Color(0xFFE07DB0),
    innerBorder: Color(0xFFE7C767),
    accent: Color(0xFFB92D7A),
  );

  static TextStyle font(
    double size,
    FontWeight weight, {
    Color color = navy,
    double? height,
  }) {
    return GoogleFonts.plusJakartaSans(
      fontSize: size,
      fontWeight: weight,
      color: color,
      height: height,
    );
  }
}

class PromilCardPalette {
  final Color bgStart;
  final Color bgEnd;
  final Color outerBorder;
  final Color innerBorder;
  final Color accent;

  const PromilCardPalette({
    required this.bgStart,
    required this.bgEnd,
    required this.outerBorder,
    required this.innerBorder,
    required this.accent,
  });
}

class PromilFramedExpandableCard extends StatelessWidget {
  final PromilCardPalette palette;
  final String title;
  final String subtitle;
  final bool isExpanded;
  final VoidCallback onToggle;
  final Widget child;

  const PromilFramedExpandableCard({
    super.key,
    required this.palette,
    required this.title,
    required this.subtitle,
    required this.isExpanded,
    required this.onToggle,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [palette.bgStart, palette.bgEnd],
        ),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: palette.outerBorder, width: 2),
        boxShadow: [
          BoxShadow(
            color: palette.outerBorder.withValues(alpha: 0.22),
            blurRadius: 14,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(5),
        child: CustomPaint(
          painter: _OrnateInnerFramePainter(
            borderColor: palette.innerBorder,
            radius: 19,
          ),
          child: Column(
            children: [
              InkWell(
                onTap: onToggle,
                borderRadius: BorderRadius.circular(19),
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(16, 15, 14, 15),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.center,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              title,
                              style: PromilIntercoursePalette.font(
                                15,
                                FontWeight.w800,
                              ),
                            ),
                            const SizedBox(height: 3),
                            Text(
                              subtitle,
                              style: PromilIntercoursePalette.font(
                                12,
                                FontWeight.w500,
                                color: PromilIntercoursePalette.slateBlue,
                                height: 1.35,
                              ),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(width: 10),
                      AnimatedRotation(
                        turns: isExpanded ? 0.5 : 0.0,
                        duration: const Duration(milliseconds: 200),
                        child: const Icon(
                          Icons.keyboard_arrow_down_rounded,
                          color: PromilIntercoursePalette.navy,
                          size: 24,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              AnimatedCrossFade(
                firstChild: const SizedBox.shrink(),
                secondChild: Padding(
                  padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  child: Column(
                    children: [
                      Divider(
                        height: 1,
                        color: palette.innerBorder.withValues(alpha: 0.65),
                      ),
                      const SizedBox(height: 12),
                      child,
                    ],
                  ),
                ),
                crossFadeState: isExpanded
                    ? CrossFadeState.showSecond
                    : CrossFadeState.showFirst,
                duration: const Duration(milliseconds: 220),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _OrnateInnerFramePainter extends CustomPainter {
  final Color borderColor;
  final double radius;

  const _OrnateInnerFramePainter({
    required this.borderColor,
    required this.radius,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final rect = Rect.fromLTWH(0, 0, size.width, size.height);
    final rrect = RRect.fromRectAndRadius(rect, Radius.circular(radius));

    final paint = Paint()
      ..color = borderColor.withValues(alpha: 0.85)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.4;

    canvas.drawRRect(rrect, paint);

    final dotPaint = Paint()
      ..color = borderColor
      ..style = PaintingStyle.fill;

    const inset = 7.0;
    final corners = [
      Offset(inset, inset),
      Offset(size.width - inset, inset),
      Offset(inset, size.height - inset),
      Offset(size.width - inset, size.height - inset),
    ];
    for (final c in corners) {
      canvas.drawCircle(c, 2.4, dotPaint);
    }
  }

  @override
  bool shouldRepaint(covariant _OrnateInnerFramePainter oldDelegate) =>
      borderColor != oldDelegate.borderColor || radius != oldDelegate.radius;
}

class PromilChoicePill extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const PromilChoicePill({
    super.key,
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 8),
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: selected ? PromilIntercoursePalette.navy : Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: selected
                ? PromilIntercoursePalette.navy
                : PromilIntercoursePalette.cardBorder,
          ),
        ),
        child: Text(
          label,
          style: PromilIntercoursePalette.font(
            12,
            FontWeight.w700,
            color: selected ? Colors.white : PromilIntercoursePalette.navy,
          ),
        ),
      ),
    );
  }
}

class PromilLegendVerticalOval extends StatelessWidget {
  final Color color;
  final String label;
  final TextStyle textStyle;

  const PromilLegendVerticalOval({
    super.key,
    required this.color,
    required this.label,
    required this.textStyle,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 12,
          height: 18,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(999),
            color: color,
          ),
        ),
        const SizedBox(width: 6),
        Text(label, style: textStyle),
      ],
    );
  }
}