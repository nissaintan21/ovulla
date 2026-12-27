import 'dart:async';

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/masa_subur/promil_intercourse_shared.dart';

class PromilExerciseStep {
  final String title;
  final String instruction;
  final int seconds;

  const PromilExerciseStep({
    required this.title,
    required this.instruction,
    required this.seconds,
  });
}

class PromilExerciseItem {
  final String title;
  final String imageAsset;
  final String description;
  final String durationLabel;
  final List<PromilExerciseStep> steps;

  const PromilExerciseItem({
    required this.title,
    required this.imageAsset,
    required this.description,
    required this.durationLabel,
    required this.steps,
  });
}

const List<PromilExerciseItem> kPromilExerciseItems = [
  PromilExerciseItem(
    title: 'Pelvic Tilt',
    imageAsset: 'assets/image/senam_pelvic_tilt.png',
    description: 'Latih otot inti bawah & panggul.',
    durationLabel: '± 3 menit',
    steps: [
      PromilExerciseStep(
        title: 'Posisi Awal',
        instruction:
            'Berbaring telentang dengan lutut ditekuk dan telapak kaki rata di lantai.',
        seconds: 10,
      ),
      PromilExerciseStep(
        title: 'Tarik Panggul ke Atas',
        instruction:
            'Kencangkan perut bawah perlahan hingga punggung bawah menempel ke lantai.',
        seconds: 10,
      ),
      PromilExerciseStep(
        title: 'Lepas & Rileks',
        instruction:
            'Buang napas pelan dan kembalikan panggul ke posisi netral.',
        seconds: 10,
      ),
    ],
  ),
  PromilExerciseItem(
    title: 'Butterfly Stretch',
    imageAsset: 'assets/image/senam_butterfly.png',
    description: 'Regangkan paha dalam & sirkulasi.',
    durationLabel: '± 3 menit',
    steps: [
      PromilExerciseStep(
        title: 'Satukan Telapak Kaki',
        instruction:
            'Duduk tegak, satukan kedua telapak kaki, biarkan lutut terbuka ke samping.',
        seconds: 15,
      ),
      PromilExerciseStep(
        title: 'Ayun Ringan',
        instruction:
            'Gerakkan lutut naik-turun perlahan tanpa memaksakan tekanan.',
        seconds: 15,
      ),
    ],
  ),
  PromilExerciseItem(
    title: 'Cat–Cow Stretch',
    imageAsset: 'assets/image/senam_cat_cow.png',
    description: 'Kurangi tegang punggung & panggul.',
    durationLabel: '± 4 menit',
    steps: [
      PromilExerciseStep(
        title: 'Cow Pose (Tarik Napas)',
        instruction:
            'Posisi merangkak; turunkan perut perlahan dan angkat dada sedikit.',
        seconds: 10,
      ),
      PromilExerciseStep(
        title: 'Cat Pose (Buang Napas)',
        instruction:
            'Lengkungkan punggung ke atas sambil menundukkan kepala rileks.',
        seconds: 10,
      ),
    ],
  ),
];

class PromilExerciseSection extends StatelessWidget {
  final bool isExpanded;
  final VoidCallback onToggle;
  final List<PromilExerciseItem> items;

  const PromilExerciseSection({
    super.key,
    required this.isExpanded,
    required this.onToggle,
    this.items = kPromilExerciseItems,
  });

  void _openGuide(BuildContext context, PromilExerciseItem item) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PromilExerciseGuidePage(exercise: item),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    const palette = PromilIntercoursePalette.exercise;

    return PromilFramedExpandableCard(
      palette: palette,
      title: 'Senam Pendukung Promil',
      subtitle: 'Geser untuk pilih gerakan & mulai hitungan',
      isExpanded: isExpanded,
      onToggle: onToggle,
      child: SizedBox(
        height: 184,
        child: ListView.separated(
          scrollDirection: Axis.horizontal,
          physics: const BouncingScrollPhysics(),
          itemCount: items.length,
          separatorBuilder: (_, __) => const SizedBox(width: 10),
          itemBuilder: (context, i) => _ExerciseHorizontalCard(
            item: items[i],
            onTryTap: () => _openGuide(context, items[i]),
          ),
        ),
      ),
    );
  }
}

class _ExerciseHorizontalCard extends StatelessWidget {
  final PromilExerciseItem item;
  final VoidCallback onTryTap;

  const _ExerciseHorizontalCard({
    required this.item,
    required this.onTryTap,
  });

  static const Color _navy = Color(0xFF0B1E3B);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _pinkSoft = Color(0xFFFFEAF5);

  TextStyle _jakarta(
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
    return SizedBox(
      width: 156,
      child: Stack(
        clipBehavior: Clip.none,
        children: [
          Padding(
            padding: const EdgeInsets.only(bottom: 16),
            child: Container(
              padding: const EdgeInsets.fromLTRB(7, 7, 7, 22),
              decoration: BoxDecoration(
                color: _pinkSoft,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: _navy, width: 1.8),
              ),
              child: Column(
                children: [
                  Expanded(
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(14),
                      child: Container(
                        width: double.infinity,
                        color: Colors.white,
                        child: Image.asset(
                          item.imageAsset,
                          fit: BoxFit.cover,
                          errorBuilder: (_, __, ___) => const Center(
                            child: Icon(
                              Icons.self_improvement_rounded,
                              size: 38,
                              color: _pink,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    item.title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    textAlign: TextAlign.center,
                    style: _jakarta(
                      12.5,
                      FontWeight.w800,
                      color: _navy,
                      height: 1.15,
                    ),
                  ),
                ],
              ),
            ),
          ),
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: Center(child: _button()),
          ),
        ],
      ),
    );
  }

  Widget _button() {
    return Semantics(
      button: true,
      label: 'Coba ${item.title}',
      child: GestureDetector(
        onTap: onTryTap,
        child: Container(
          width: 104,
          height: 33,
          padding: const EdgeInsets.all(2),
          decoration: BoxDecoration(
            color: _navy,
            borderRadius: BorderRadius.circular(999),
          ),
          child: Container(
            decoration: BoxDecoration(
              color: _pink,
              borderRadius: BorderRadius.circular(999),
            ),
            alignment: Alignment.center,
            child: Text(
              'Coba',
              style: _jakarta(12.5, FontWeight.w800, color: Colors.white),
            ),
          ),
        ),
      ),
    );
  }
}

class PromilExerciseGuidePage extends StatefulWidget {
  final PromilExerciseItem exercise;

  const PromilExerciseGuidePage({super.key, required this.exercise});

  @override
  State<PromilExerciseGuidePage> createState() =>
      _PromilExerciseGuidePageState();
}

class _PromilExerciseGuidePageState extends State<PromilExerciseGuidePage> {
  int _stepIndex = 0;
  int _remainingSeconds = 0;
  bool _isRunning = false;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _remainingSeconds = widget.exercise.steps.first.seconds;
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _toggleTimer() {
    if (_isRunning) {
      _timer?.cancel();
      setState(() => _isRunning = false);
      return;
    }

    setState(() => _isRunning = true);
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (!mounted) {
        timer.cancel();
        return;
      }
      if (_remainingSeconds > 1) {
        setState(() => _remainingSeconds--);
      } else {
        timer.cancel();
        if (_stepIndex < widget.exercise.steps.length - 1) {
          setState(() {
            _stepIndex++;
            _remainingSeconds = widget.exercise.steps[_stepIndex].seconds;
            _isRunning = false;
          });
        } else {
          setState(() {
            _remainingSeconds = 0;
            _isRunning = false;
          });
        }
      }
    });
  }

  void _selectStep(int index) {
    _timer?.cancel();
    setState(() {
      _stepIndex = index;
      _remainingSeconds = widget.exercise.steps[index].seconds;
      _isRunning = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    final steps = widget.exercise.steps;
    final current = steps[_stepIndex];

    return Scaffold(
      backgroundColor: const Color(0xFFF6F9FD),
      appBar: AppBar(
        backgroundColor: PromilIntercoursePalette.navy,
        foregroundColor: Colors.white,
        title: Text(
          widget.exercise.title,
          style: GoogleFonts.plusJakartaSans(
            fontSize: 16,
            fontWeight: FontWeight.w800,
          ),
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Container(
              padding: const EdgeInsets.all(22),
              decoration: BoxDecoration(
                color: PromilIntercoursePalette.navy,
                borderRadius: BorderRadius.circular(24),
              ),
              child: Column(
                children: [
                  Text(
                    'Gerakan ${_stepIndex + 1} dari ${steps.length} · ${current.title}',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      color: PromilIntercoursePalette.fertilePinkSoft,
                    ),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    '$_remainingSeconds',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 52,
                      fontWeight: FontWeight.w900,
                      color: Colors.white,
                    ),
                  ),
                  Text(
                    'hitungan detik',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 12.5,
                      color: Colors.white70,
                    ),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    current.instruction,
                    textAlign: TextAlign.center,
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 13.5,
                      height: 1.45,
                      color: Colors.white,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            ElevatedButton.icon(
              onPressed: _toggleTimer,
              style: ElevatedButton.styleFrom(
                backgroundColor: PromilIntercoursePalette.peakPink,
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 14),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                ),
              ),
              icon: Icon(
                _isRunning ? Icons.pause_rounded : Icons.play_arrow_rounded,
              ),
              label: Text(
                _isRunning ? 'Jeda Hitungan' : 'Mulai Hitungan',
                style: GoogleFonts.plusJakartaSans(
                  fontSize: 14,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
            const SizedBox(height: 18),
            Text(
              'Daftar Gerakan',
              style: GoogleFonts.plusJakartaSans(
                fontSize: 14,
                fontWeight: FontWeight.w800,
                color: PromilIntercoursePalette.navy,
              ),
            ),
            const SizedBox(height: 8),
            Expanded(
              child: ListView.separated(
                itemCount: steps.length,
                separatorBuilder: (_, __) => const SizedBox(height: 8),
                itemBuilder: (context, i) {
                  final s = steps[i];
                  final active = i == _stepIndex;
                  return ListTile(
                    onTap: () => _selectStep(i),
                    tileColor: active ? const Color(0xFFFFEFF6) : Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                      side: BorderSide(
                        color: active
                            ? PromilIntercoursePalette.peakPink
                            : PromilIntercoursePalette.cardBorder,
                      ),
                    ),
                    leading: CircleAvatar(
                      backgroundColor: active
                          ? PromilIntercoursePalette.peakPink
                          : PromilIntercoursePalette.navy,
                      child: Text(
                        '${i + 1}',
                        style: GoogleFonts.plusJakartaSans(
                          color: Colors.white,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    title: Text(
                      s.title,
                      style: GoogleFonts.plusJakartaSans(
                        fontSize: 13.5,
                        fontWeight: FontWeight.w800,
                        color: PromilIntercoursePalette.navy,
                      ),
                    ),
                    subtitle: Text(
                      '${s.seconds} hitungan · ${s.instruction}',
                      style: GoogleFonts.plusJakartaSans(
                        fontSize: 12,
                        color: PromilIntercoursePalette.slateBlue,
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}