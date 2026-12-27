import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';

class AppColors {
  static const navy = Color(0xFF22283A);
  static const blue = Color(0xFF3F6390);
  static const sky = Color(0xFF7FB2E5);
  static const ice = Color(0xFFBADCFF);
}

class WelcomeScreen extends StatefulWidget {
  const WelcomeScreen({super.key});

  @override
  State<WelcomeScreen> createState() => _WelcomeScreenState();
}

class _WelcomeScreenState extends State<WelcomeScreen>
    with SingleTickerProviderStateMixin {
  late final AnimationController _float = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 3),
  );

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (MediaQuery.of(context).disableAnimations) {
      _float.stop();
    } else if (!_float.isAnimating) {
      _float.repeat(reverse: true);
    }
  }

  @override
  void dispose() {
    _float.dispose();
    super.dispose();
  }

  void _open(String route) => Navigator.pushNamed(context, route);

  TextStyle _font(double size, FontWeight weight, Color color) =>
      GoogleFonts.plusJakartaSans(
        fontSize: size,
        fontWeight: weight,
        color: color,
      );

  @override
  Widget build(BuildContext context) {
    const soft = Color(0xCCDCEBFF);

    return AnnotatedRegion<SystemUiOverlayStyle>(
      value: SystemUiOverlayStyle.light,
      child: Scaffold(
        backgroundColor: AppColors.navy,
        body: CustomPaint(
          painter: SkyPainter(),
          child: SafeArea(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(26, 20, 26, 16),
              child: Column(
                children: [
                  // Bulan siklus melayang di atas awan.
                  Expanded(
                    child: FittedBox(
                      child: SizedBox(
                        width: 390,
                        height: 480,
                        child: Stack(
                          clipBehavior: Clip.none,
                          children: [
                            Positioned(
                              top: -200,
                              left: 0,
                              width: 390,
                              height: 800,
                              child: CustomPaint(painter: CloudPainter()),
                            ),
                            Positioned(
                              top: 20,
                              left: 45,
                              child: AnimatedBuilder(
                                animation: _float,
                                child: const _CycleMoon(),
                                builder: (_, child) => Transform.translate(
                                  offset: Offset(
                                    0,
                                    -10 *
                                        Curves.easeInOut.transform(
                                          _float.value,
                                        ),
                                  ),
                                  child: child,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                  FittedBox(
                    fit: BoxFit.scaleDown,
                    child: Text.rich(
                      const TextSpan(
                        text: 'Ketahui ',
                        children: [
                          TextSpan(
                            text: 'siklusmu',
                            style: TextStyle(color: AppColors.ice),
                          ),
                          TextSpan(text: '\ndengan mudah'),
                        ],
                      ),
                      textAlign: TextAlign.center,
                      style: _font(
                        32,
                        FontWeight.w800,
                        Colors.white,
                      ).copyWith(height: 1.18, letterSpacing: -0.6),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    'Ovulla membantu memantau siklus dan masa suburmu, tanpa perlu menebak-nebak lagi.',
                    textAlign: TextAlign.center,
                    style: _font(
                      14,
                      FontWeight.w500,
                      soft,
                    ).copyWith(height: 1.55),
                  ),
                  const SizedBox(height: 24),
                  SizedBox(
                    width: double.infinity,
                    height: 52,
                    child: ElevatedButton(
                      onPressed: () => _open('register'),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppColors.ice,
                        foregroundColor: AppColors.navy,
                        elevation: 0,
                        shape: const StadiumBorder(),
                      ),
                      child: Text(
                        'Mulai sekarang',
                        style: _font(15.5, FontWeight.w800, AppColors.navy),
                      ),
                    ),
                  ),
                  const SizedBox(height: 4),
                  TextButton(
                    onPressed: () => _open('login'),
                    child: Text.rich(
                      TextSpan(
                        text: 'Sudah punya akun? ',
                        style: _font(14, FontWeight.w600, soft),
                        children: [
                          TextSpan(
                            text: 'Masuk',
                            style: _font(14, FontWeight.w800, Colors.white),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _MoonColors {
  static const period = Color(0xFFFF8FB1);
  static const fertile = Color(0xFF9FF0D8);
}

class _Legend extends StatelessWidget {
  const _Legend(this.color, this.label);

  final Color color;
  final String label;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(Icons.circle, size: 9, color: color),
        const SizedBox(width: 6),
        Text(label, style: const TextStyle(color: Colors.white, fontSize: 12)),
      ],
    );
  }
}

/// Bulan sebagai pusat siklus menstruasi 28 hari.
class _CycleMoon extends StatelessWidget {
  const _CycleMoon();

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      painter: _MoonPainter(),
      child: const SizedBox.square(
        dimension: 300,
        child: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(Icons.water_drop_rounded, color: Color(0xFFE0557F)),
              SizedBox(height: 4),
              Text(
                'Hari ke-14',
                style: TextStyle(
                  color: AppColors.navy,
                  fontSize: 30,
                  fontWeight: FontWeight.w800,
                ),
              ),
              Text(
                'siklus menstruasimu',
                style: TextStyle(
                  color: AppColors.blue,
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Lingkar luar: menstruasi (hari 1–5), masa subur (10–15), ovulasi (14).
class _MoonPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final center = size.center(Offset.zero);
    const moonRadius = 112.0;
    final orbit = size.width / 2 - 10;
    final moonRect = Rect.fromCircle(center: center, radius: moonRadius);

    // Cahaya bulan.
    canvas.drawCircle(
      center,
      moonRadius + 8,
      Paint()
        ..color = AppColors.ice.withValues(alpha: 0.6)
        ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 30),
    );

    // Badan bulan.
    canvas.drawCircle(
      center,
      moonRadius,
      Paint()
        ..shader = const RadialGradient(
          center: Alignment(-0.3, -0.35),
          radius: 0.95,
          colors: [Colors.white, Color(0xFFDDEEFF), Color(0xFF9CC4EC)],
        ).createShader(moonRect),
    );

    // Kawah, diletakkan di tepi supaya teks tetap terbaca.
    final crater = Paint()..color = AppColors.sky.withValues(alpha: 0.28);
    const craters = [
      (Offset(-62, -52), 18.0),
      (Offset(48, -70), 10.0),
      (Offset(72, 40), 20.0),
      (Offset(-50, 68), 13.0),
      (Offset(-86, 14), 8.0),
    ];
    for (final (offset, radius) in craters) {
      canvas.drawCircle(center + offset, radius, crater);
    }

    // 28 hari mengelilingi bulan.
    for (var day = 1; day <= 28; day++) {
      final a = -math.pi / 2 + (day - 1) * 2 * math.pi / 28;
      final p = center + Offset(math.cos(a), math.sin(a)) * orbit;

      if (day == 14) {
        canvas.drawCircle(
          p,
          12,
          Paint()
            ..color = Colors.white
            ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 6),
        );
        canvas.drawCircle(p, 8, Paint()..color = Colors.white);
        continue;
      }

      final isPeriod = day <= 5;
      final isFertile = day >= 10 && day <= 15;
      canvas.drawCircle(
        p,
        isPeriod || isFertile ? 6.5 : 3.5,
        Paint()
          ..color = isPeriod
              ? _MoonColors.period
              : isFertile
              ? _MoonColors.fertile
              : Colors.white.withValues(alpha: 0.5),
      );
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

class SkyPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    canvas.drawRect(
      rect,
      Paint()
        ..shader = const LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [AppColors.blue, Color(0xFF334A6E), AppColors.navy],
          stops: [0, 0.5, 1],
        ).createShader(rect),
    );

    // Sorot lampu dari atas.
    final beam = Path()
      ..moveTo(size.width * 0.38, -20)
      ..lineTo(size.width * 0.62, -20)
      ..lineTo(size.width * 0.9, size.height * 0.5)
      ..lineTo(size.width * 0.1, size.height * 0.5)
      ..close();
    canvas.drawPath(
      beam,
      Paint()
        ..shader = LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.center,
          colors: [
            AppColors.ice.withValues(alpha: 0.35),
            AppColors.ice.withValues(alpha: 0),
          ],
        ).createShader(rect)
        ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 30),
    );

    // Bintang.
    final random = math.Random(7);
    final star = Paint()..color = Colors.white.withValues(alpha: 0.35);
    for (var i = 0; i < 60; i++) {
      canvas.drawCircle(
        Offset(
          random.nextDouble() * size.width,
          random.nextDouble() * size.height * 0.7,
        ),
        random.nextDouble() * 1.2 + 0.3,
        star,
      );
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Awan lembut berlapis, digambar langsung tanpa aset.
class CloudPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    void cloud(Rect r, double opacity) {
      final w = r.width;
      final h = r.height;
      Rect puff(double x, double y, double radius) => Rect.fromCircle(
        center: Offset(r.left + w * x, r.top + h * y),
        radius: h * radius,
      );

      final path = Path()
        ..addOval(puff(0.22, 0.62, 0.30))
        ..addOval(puff(0.43, 0.42, 0.42))
        ..addOval(puff(0.66, 0.50, 0.36))
        ..addOval(puff(0.82, 0.67, 0.26))
        ..addRRect(
          RRect.fromLTRBR(
            r.left,
            r.top + h * 0.55,
            r.right,
            r.bottom,
            Radius.circular(h * 0.23),
          ),
        );

      canvas.drawPath(
        path,
        Paint()
          ..shader = LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Colors.white.withValues(alpha: opacity),
              AppColors.sky.withValues(alpha: opacity * 0.55),
            ],
          ).createShader(r)
          ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 2),
      );
    }

    // Belakang (lebih transparan) lalu depan.
    cloud(const Rect.fromLTWH(-30, 505, 170, 105), 0.45);
    cloud(const Rect.fromLTWH(260, 520, 170, 100), 0.45);
    cloud(const Rect.fromLTWH(65, 535, 260, 130), 0.95);
    cloud(const Rect.fromLTWH(-45, 590, 180, 90), 0.75);
    cloud(const Rect.fromLTWH(255, 595, 180, 90), 0.75);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
