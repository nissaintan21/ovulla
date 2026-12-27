import 'dart:io';

import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:ovulla/features/promil/jadwal_promil/model/jadwal_promil_models.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/hcg/promil_hcg_palette.dart';

class PromilHcgCycleStepper extends StatelessWidget {
  final DateTime cycleStart;
  final DateTime cycleEnd;
  final bool isCurrentCycle;
  final bool canGoPrevious;
  final bool canGoNext;
  final VoidCallback onPrevious;
  final VoidCallback onNext;

  const PromilHcgCycleStepper({
    super.key,
    required this.cycleStart,
    required this.cycleEnd,
    required this.isCurrentCycle,
    required this.canGoPrevious,
    required this.canGoNext,
    required this.onPrevious,
    required this.onNext,
  });

  String _formatRangeLabel() {
    final startLabel = PromilHcgPalette.formatShortDate(cycleStart);
    final endLabel = isCurrentCycle
        ? 'Hari ini'
        : PromilHcgPalette.formatShortDate(cycleEnd);
    return '$startLabel—$endLabel';
  }

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Container(
        constraints: const BoxConstraints(minWidth: 240, maxWidth: 340),
        height: 46,
        padding: const EdgeInsets.symmetric(horizontal: 10),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(999),
          border: Border.all(color: PromilHcgPalette.cardBorder),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.max,
          children: [
            _CycleArrowButton(
              icon: Icons.chevron_left_rounded,
              enabled: canGoPrevious,
              onTap: onPrevious,
            ),
            Expanded(
              child: Text(
                _formatRangeLabel(),
                textAlign: TextAlign.center,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: PromilHcgPalette.font(
                  14.5,
                  FontWeight.w600,
                  color: const Color(0xFF4B5563),
                ),
              ),
            ),
            _CycleArrowButton(
              icon: Icons.chevron_right_rounded,
              enabled: canGoNext,
              onTap: onNext,
            ),
          ],
        ),
      ),
    );
  }
}

class _CycleArrowButton extends StatelessWidget {
  final IconData icon;
  final bool enabled;
  final VoidCallback onTap;

  const _CycleArrowButton({
    required this.icon,
    required this.enabled,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: enabled ? onTap : null,
      borderRadius: BorderRadius.circular(999),
      child: SizedBox(
        width: 34,
        height: 34,
        child: Icon(
          icon,
          size: 20,
          color: enabled
              ? const Color(0xFF6B7280)
              : const Color(0xFF9CA3AF).withValues(alpha: 0.35),
        ),
      ),
    );
  }
}

class PromilHcgEmptyCard extends StatelessWidget {
  final VoidCallback onOpenScanner;

  const PromilHcgEmptyCard({super.key, required this.onOpenScanner});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: PromilHcgPalette.cardBorder),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Scan Hasil Tes hCG',
            style: PromilHcgPalette.font(15.5, FontWeight.w800),
          ),
          const SizedBox(height: 4),
          Text(
            'Posisikan strip tes hCG sejajar dengan frame kamera memanjang.',
            style: PromilHcgPalette.font(
              12.5,
              FontWeight.w500,
              color: PromilHcgPalette.mutedGrey,
              height: 1.4,
            ),
          ),
          const SizedBox(height: 12),
          InkWell(
            onTap: onOpenScanner,
            borderRadius: BorderRadius.circular(18),
            child: Container(
              width: double.infinity,
              height: 148,
              decoration: BoxDecoration(
                color: PromilHcgPalette.surfaceSoft,
                borderRadius: BorderRadius.circular(18),
                border: Border.all(
                  color: PromilHcgPalette.cardBorder,
                  width: 1.3,
                ),
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const _TestPackIcon(size: 46, color: PromilHcgPalette.peakPink),
                  const SizedBox(height: 6),
                  Text(
                    'Ketuk untuk scan hasil tes hCG',
                    style: PromilHcgPalette.font(13, FontWeight.w700),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class PromilHcgLogCard extends StatelessWidget {
  final HcgTestLog log;

  const PromilHcgLogCard({super.key, required this.log});

  @override
  Widget build(BuildContext context) {
    final isPositive = log.result == TestResultStatus.positif;

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: PromilHcgPalette.cardBorder),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          SizedBox(
            width: 82,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  PromilHcgPalette.formatShortDate(log.dateTime),
                  style: PromilHcgPalette.font(12.5, FontWeight.w800),
                ),
                const SizedBox(height: 2),
                Text(
                  log.timeLabel,
                  style: PromilHcgPalette.font(
                    11,
                    FontWeight.w600,
                    color: PromilHcgPalette.mutedGrey,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Container(
              height: 44,
              decoration: BoxDecoration(
                color: PromilHcgPalette.surfaceSoft,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: PromilHcgPalette.cardBorder),
              ),
              child: log.imagePath != null
                  ? ClipRRect(
                      borderRadius: BorderRadius.circular(9),
                      child: Image.file(
                        File(log.imagePath!),
                        fit: BoxFit.cover,
                      ),
                    )
                  : Center(
                      child: Text(
                        'Strip hCG',
                        style: PromilHcgPalette.font(
                          11,
                          FontWeight.w600,
                          color: PromilHcgPalette.mutedGrey,
                        ),
                      ),
                    ),
            ),
          ),
          const SizedBox(width: 10),
          Text(
            log.result.label,
            style: PromilHcgPalette.font(
              12.5,
              FontWeight.w800,
              color: isPositive
                  ? PromilHcgPalette.positiveGreen
                  : PromilHcgPalette.peakPink,
            ),
          ),
        ],
      ),
    );
  }
}

class _TestPackIcon extends StatelessWidget {
  final double size;
  final Color color;

  const _TestPackIcon({required this.size, required this.color});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: size,
      height: size,
      child: CustomPaint(painter: _TestPackPainter(color: color)),
    );
  }
}

class _TestPackPainter extends CustomPainter {
  final Color color;
  const _TestPackPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    final stroke = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = (w * 0.055).clamp(1.6, 3.0);

    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTWH(w * 0.12, h * 0.34, w * 0.76, h * 0.32),
        Radius.circular(h * 0.16),
      ),
      stroke,
    );
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTWH(w * 0.12, h * 0.34, w * 0.22, h * 0.32),
        Radius.circular(h * 0.14),
      ),
      Paint()..color = color.withValues(alpha: 0.18),
    );
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        Rect.fromLTWH(w * 0.44, h * 0.41, w * 0.34, h * 0.18),
        Radius.circular(h * 0.05),
      ),
      stroke,
    );
    final line = Paint()
      ..color = color
      ..strokeWidth = (w * 0.05).clamp(1.5, 2.6)
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(
      Offset(w * 0.55, h * 0.45),
      Offset(w * 0.55, h * 0.55),
      line,
    );
    canvas.drawLine(
      Offset(w * 0.67, h * 0.45),
      Offset(w * 0.67, h * 0.55),
      line,
    );
  }

  @override
  bool shouldRepaint(covariant _TestPackPainter oldDelegate) =>
      oldDelegate.color != color;
}

class HcgStripCameraPage extends StatefulWidget {
  const HcgStripCameraPage({super.key});

  @override
  State<HcgStripCameraPage> createState() => _HcgStripCameraPageState();
}

class _HcgStripCameraPageState extends State<HcgStripCameraPage> {
  final ImagePicker _picker = ImagePicker();
  bool _capturing = false;

  Future<void> _capturePhoto() async {
    if (_capturing) return;
    setState(() => _capturing = true);
    try {
      final XFile? file = await _picker.pickImage(
        source: ImageSource.camera,
        imageQuality: 85,
      );
      if (!mounted) return;
      if (file != null) {
        Navigator.pop(context, file.path);
      } else {
        setState(() => _capturing = false);
      }
    } catch (_) {
      if (mounted) setState(() => _capturing = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0E131B),
      appBar: AppBar(
        backgroundColor: const Color(0xFF0E131B),
        foregroundColor: Colors.white,
        elevation: 0,
        title: Text(
          'Scan Tes hCG',
          style: PromilHcgPalette.font(17, FontWeight.w700, color: Colors.white),
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
        child: Column(
          children: [
            Text(
              'Posisikan strip tes hCG di dalam bingkai memanjang berikut',
              textAlign: TextAlign.center,
              style: PromilHcgPalette.font(
                13,
                FontWeight.w600,
                color: Colors.white.withValues(alpha: 0.85),
              ),
            ),
            const SizedBox(height: 18),
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
              decoration: BoxDecoration(
                color: Colors.white.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: Colors.white24),
              ),
              child: Row(
                children: [
                  Text(
                    'MAX',
                    style: PromilHcgPalette.font(
                      10,
                      FontWeight.w800,
                      color: Colors.white70,
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Container(
                      height: 22,
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                        children: [
                          Container(
                            width: 3,
                            height: 16,
                            color: PromilHcgPalette.peakPink,
                          ),
                          Container(
                            width: 3,
                            height: 16,
                            color: PromilHcgPalette.peakPink,
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Text(
                    'hCG',
                    style: PromilHcgPalette.font(
                      10,
                      FontWeight.w800,
                      color: const Color(0xFFFF9EC8),
                    ),
                  ),
                ],
              ),
            ),
            const Spacer(),
            GestureDetector(
              onTap: _capturePhoto,
              child: Container(
                width: double.infinity,
                height: 78,
                decoration: BoxDecoration(
                  color: const Color(0xFF1C2534),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(
                    color: PromilHcgPalette.peakPink,
                    width: 2,
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    const Icon(
                      Icons.camera_alt_rounded,
                      color: Color(0xFFFF9EC8),
                      size: 22,
                    ),
                    const SizedBox(width: 8),
                    Text(
                      _capturing
                          ? 'Membuka kamera...'
                          : 'Ketuk bingkai untuk ambil foto',
                      style: PromilHcgPalette.font(
                        12.5,
                        FontWeight.w700,
                        color: Colors.white,
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const Spacer(),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton.icon(
                onPressed: _capturePhoto,
                icon: const Icon(Icons.photo_camera_rounded, size: 18),
                label: Text(
                  'Ambil Foto Strip',
                  style: PromilHcgPalette.font(
                    13.5,
                    FontWeight.w700,
                    color: Colors.white,
                  ),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: PromilHcgPalette.peakPink,
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}