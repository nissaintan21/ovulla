import 'package:flutter/material.dart';

class OvullaMascotAvatar extends StatelessWidget {
  final double size;
  final String assetPath;
  final BoxFit fit;

  const OvullaMascotAvatar({
    super.key,
    required this.size,
    this.assetPath = 'assets/image/ovulla_mascot.png',
    this.fit = BoxFit.contain,
  });

  static const Color _navy = Color(0xFF011837);
  static const Color _pink = Color(0xFFFD36AB);

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: size,
      height: size,
      child: Image.asset(
        assetPath,
        width: size,
        height: size,
        fit: fit,
        errorBuilder: (_, __, ___) => _FallbackMascot(size: size),
      ),
    );
  }
}

class _FallbackMascot extends StatelessWidget {
  final double size;

  const _FallbackMascot({required this.size});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: const BoxDecoration(
        shape: BoxShape.circle,
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFFFFD6EC), OvullaMascotAvatar._pink],
        ),
      ),
      child: Center(
        child: Container(
          width: size * 0.72,
          height: size * 0.72,
          decoration: BoxDecoration(
            color: Colors.white,
            shape: BoxShape.circle,
            border: Border.all(color: OvullaMascotAvatar._navy, width: 1.8),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  _eyeDot(size),
                  SizedBox(width: size * 0.14),
                  _eyeDot(size),
                ],
              ),
              SizedBox(height: size * 0.06),
              Container(
                width: size * 0.22,
                height: size * 0.09,
                decoration: BoxDecoration(
                  color: OvullaMascotAvatar._pink,
                  borderRadius: BorderRadius.circular(999),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _eyeDot(double size) => Container(
        width: size * 0.09,
        height: size * 0.09,
        decoration: const BoxDecoration(
          color: OvullaMascotAvatar._navy,
          shape: BoxShape.circle,
        ),
      );
}

/// Maskot besar melayang di pojok kanan bawah dengan alas setengah lingkaran di bawah.
class OvullaFloatingMascot extends StatelessWidget {
  final VoidCallback onTap;
  final Widget? mascotWidget;
  final String assetPath;
  final double mascotSize;

  const OvullaFloatingMascot({
    super.key,
    required this.onTap,
    this.mascotWidget,
    this.assetPath = 'assets/image/ovulla_mascot.png',
    this.mascotSize = 114,
  });

  static const Color _navy = Color(0xFF011837);
  static const Color _pink = Color(0xFFFD36AB);

  @override
  Widget build(BuildContext context) {
    final double baseDiameter = mascotSize * 0.84;
    final double baseHeight = baseDiameter / 2;

    return GestureDetector(
      behavior: HitTestBehavior.opaque,
      onTap: onTap,
      child: SizedBox(
        width: mascotSize,
        height: mascotSize + (baseHeight * 0.25),
        child: Stack(
          alignment: Alignment.bottomCenter,
          clipBehavior: Clip.none,
          children: [
            Positioned(
              bottom: 0,
              child: Container(
                width: baseDiameter,
                height: baseHeight,
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.vertical(
                    bottom: Radius.circular(baseDiameter / 2),
                  ),
                  border: Border.all(color: _navy, width: 2.2),
                  boxShadow: [
                    BoxShadow(
                      color: _pink.withValues(alpha: 0.3),
                      blurRadius: 14,
                      offset: const Offset(0, 6),
                    ),
                  ],
                ),
              ),
            ),
            Positioned(
              bottom: baseHeight * 0.12,
              child: mascotWidget ??
                  OvullaMascotAvatar(
                    size: mascotSize,
                    assetPath: assetPath,
                    fit: BoxFit.contain,
                  ),
            ),
          ],
        ),
      ),
    );
  }
}