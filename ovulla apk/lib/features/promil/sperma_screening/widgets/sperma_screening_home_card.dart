import 'package:flutter/material.dart';
import 'package:ovulla/features/promil/pcos_screening/widgets/screening_globe_shortcut.dart';
import 'package:ovulla/features/promil/sperma_screening/models/sperma_screening_result.dart';
import 'package:ovulla/features/promil/sperma_screening/screens/sperma_screening_screen.dart';

class SpermaScreeningHomeCard extends StatelessWidget {
  final SpermaScreeningResult? latestResult;
  final ValueChanged<SpermaScreeningResult>? onResultSaved;
  final String imageAsset;

  const SpermaScreeningHomeCard({
    super.key,
    this.latestResult,
    this.onResultSaved,
    this.imageAsset = 'assets/image/fertility.png',
  });

  Future<void> _openScreening(BuildContext context) async {
    final response = await Navigator.push<Object?>(
      context,
      MaterialPageRoute(builder: (_) => const SpermaScreeningScreen()),
    );

    if (response is SpermaScreeningResult) {
      onResultSaved?.call(response);
    } else if (response is Map && response['result'] is SpermaScreeningResult) {
      onResultSaved?.call(response['result'] as SpermaScreeningResult);
    }
  }

  @override
  Widget build(BuildContext context) {
    final statusBadge = latestResult == null
        ? null
        : switch (latestResult!.riskLevel) {
            SpermaRiskLevel.tinggi => 'Beresiko',
            SpermaRiskLevel.sedang => 'Perlu Perhatian',
            SpermaRiskLevel.rendah => 'Normal',
          };

    return ScreeningGlobeShortcut(
      imageAsset: imageAsset,
      buttonLabel: 'Cek Kesuburan',
      buttonGradient: const [Color(0xFF133666), Color(0xFF011837)],
      arrowColor: const Color(0xFF011837),
      ringColor: const Color(0xFF011837),
      statusBadge: statusBadge,
      onTap: () => _openScreening(context),
    );
  }
}
