import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/promil/jadwal_promil/model/jadwal_promil_models.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/masa_subur/promil_exercise_section.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/masa_subur/promil_intercourse_shared.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/masa_subur/promil_vitamin_section.dart';

class PromilIntercourseTab extends StatefulWidget {
  final PromilScheduleData schedule;

  const PromilIntercourseTab({super.key, required this.schedule});

  @override
  State<PromilIntercourseTab> createState() => _PromilIntercourseTabState();
}

class _PromilIntercourseTabState extends State<PromilIntercourseTab> {
  static const List<String> _dayShort = [
    'Sen',
    'Sel',
    'Rab',
    'Kam',
    'Jum',
    'Sab',
    'Min',
  ];

  static const List<String> _fullMonths = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];

  bool _expandIntercourse = true;
  bool _expandVitamins = false;
  bool _expandExercises = false;

  bool _reminderEnabled = false;
  int _reminderIntervalDays = 2;
  TimeOfDay _reminderTime = const TimeOfDay(hour: 7, minute: 0);

  DateTime _norm(DateTime d) => DateTime(d.year, d.month, d.day);

  bool _isInRange(DateTime d, DateTime start, DateTime end) {
    final day = _norm(d);
    final s = _norm(start);
    final e = _norm(end);
    return !day.isBefore(s) && !day.isAfter(e);
  }

  String _formatTime(TimeOfDay t) {
    final hh = t.hour.toString().padLeft(2, '0');
    final mm = t.minute.toString().padLeft(2, '0');
    return '$hh:$mm';
  }

  Future<void> _pickReminderTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: _reminderTime,
    );
    if (picked != null && mounted) {
      setState(() {
        _reminderTime = picked;
        _reminderEnabled = true;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final schedule = widget.schedule;
    final fertileDates = schedule.recommendedIntercourseDates
        .map(_norm)
        .toList();

    final anchor = fertileDates.isNotEmpty
        ? fertileDates.first
        : _norm(schedule.fertileStart);

    const intercoursePalette = PromilIntercoursePalette.intercourse;

    return ListView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.fromLTRB(18, 12, 18, 32),
      children: [
        _buildSingleRowFertileNavyCard(
          schedule: schedule,
          anchor: anchor,
          fertileDates: fertileDates,
        ),
        const SizedBox(height: 20),
        Text(
          'Saran Promil',
          style: PromilIntercoursePalette.font(18, FontWeight.w800),
        ),
        const SizedBox(height: 12),

        // 1. Rekomendasi Waktu Berhubungan
        PromilFramedExpandableCard(
          palette: intercoursePalette,
          title: 'Rekomendasi Waktu Berhubungan',
          subtitle: 'Baiknya melakukan hubungan 1–2 hari sehari',
          isExpanded: _expandIntercourse,
          onToggle: () =>
              setState(() => _expandIntercourse = !_expandIntercourse),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: _SideBySideHighlightCard(
                      label: 'Frekuensi',
                      headline: '2–3x / minggu',
                      reason: 'Selang 1–3 hari agar kualitas tetap terjaga.',
                      accent: intercoursePalette.accent,
                      borderColor: intercoursePalette.outerBorder.withValues(
                        alpha: 0.45,
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: _SideBySideHighlightCard(
                      label: 'Waktu terbaik',
                      headline: 'Pagi Hari',
                      reason: 'Hormon sperma cenderung tinggi.',
                      accent: intercoursePalette.accent,
                      borderColor: intercoursePalette.outerBorder.withValues(
                        alpha: 0.45,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: 0.78),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(
                    color: intercoursePalette.outerBorder.withValues(
                      alpha: 0.45,
                    ),
                  ),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: Text(
                            'Notifikasi Pengingat',
                            style: PromilIntercoursePalette.font(
                              13.5,
                              FontWeight.w800,
                            ),
                          ),
                        ),
                        Switch.adaptive(
                          value: _reminderEnabled,
                          activeTrackColor: PromilIntercoursePalette.peakPink,
                          onChanged: (val) =>
                              setState(() => _reminderEnabled = val),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'Pilih jarak hari pengingat:',
                      style: PromilIntercoursePalette.font(
                        12,
                        FontWeight.w600,
                        color: PromilIntercoursePalette.slateBlue,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        for (final days in const [1, 2, 3]) ...[
                          Expanded(
                            child: PromilChoicePill(
                              label: '$days hari',
                              selected: _reminderIntervalDays == days,
                              onTap: () => setState(() {
                                _reminderIntervalDays = days;
                                _reminderEnabled = true;
                              }),
                            ),
                          ),
                          if (days != 3) const SizedBox(width: 8),
                        ],
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: Text(
                            'Jam pengingat',
                            style: PromilIntercoursePalette.font(
                              12,
                              FontWeight.w600,
                              color: PromilIntercoursePalette.slateBlue,
                            ),
                          ),
                        ),
                        OutlinedButton.icon(
                          onPressed: _pickReminderTime,
                          style: OutlinedButton.styleFrom(
                            foregroundColor: PromilIntercoursePalette.navy,
                            backgroundColor: Colors.white,
                            side: const BorderSide(
                              color: PromilIntercoursePalette.cardBorder,
                            ),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                            padding: const EdgeInsets.symmetric(
                              horizontal: 12,
                              vertical: 8,
                            ),
                          ),
                          icon: const Icon(Icons.schedule_rounded, size: 16),
                          label: Text(
                            _formatTime(_reminderTime),
                            style: PromilIntercoursePalette.font(
                              12.5,
                              FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                    ),
                    if (_reminderEnabled) ...[
                      const SizedBox(height: 8),
                      Text(
                        'Aktif: tiap $_reminderIntervalDays hari sekali jam ${_formatTime(_reminderTime)}.',
                        style: PromilIntercoursePalette.font(
                          11.5,
                          FontWeight.w700,
                          color: intercoursePalette.accent,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),

        // 2. Vitamin Pendukung
        PromilVitaminSection(
          isExpanded: _expandVitamins,
          onToggle: () => setState(() => _expandVitamins = !_expandVitamins),
        ),
        const SizedBox(height: 12),

        // 3. Senam Pendukung Promil
        PromilExerciseSection(
          isExpanded: _expandExercises,
          onToggle: () => setState(() => _expandExercises = !_expandExercises),
        ),
      ],
    );
  }

  Widget _buildSingleRowFertileNavyCard({
    required PromilScheduleData schedule,
    required DateTime anchor,
    required List<DateTime> fertileDates,
  }) {
    final monthTitle = _fullMonths[anchor.month - 1];
    const navy = PromilIntercoursePalette.navy;

    return Stack(
      clipBehavior: Clip.none,
      alignment: Alignment.topCenter,
      children: [
        Positioned(
          top: 0,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 30, vertical: 9),
            decoration: const BoxDecoration(
              color: navy,
              borderRadius: BorderRadius.vertical(top: Radius.circular(22)),
            ),
            child: Text(
              monthTitle,
              style: PromilIntercoursePalette.font(
                16,
                FontWeight.w800,
                color: Colors.white,
              ),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.only(top: 34),
          child: Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(12, 18, 12, 16),
            decoration: BoxDecoration(
              color: navy,
              borderRadius: BorderRadius.circular(28),
              boxShadow: [
                BoxShadow(
                  color: navy.withValues(alpha: 0.16),
                  blurRadius: 18,
                  offset: const Offset(0, 8),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                LayoutBuilder(
                  builder: (context, constraints) {
                    final count = fertileDates.isEmpty
                        ? 1
                        : fertileDates.length;
                    const gap = 6.0;
                    final totalGap = gap * (count - 1);
                    final itemWidth =
                        ((constraints.maxWidth - totalGap) / count).clamp(
                          36.0,
                          68.0,
                        );
                    final needsScroll =
                        (itemWidth * count + totalGap) > constraints.maxWidth;

                    final rowChildren = <Widget>[
                      for (int i = 0; i < fertileDates.length; i++) ...[
                        Builder(
                          builder: (context) {
                            final date = fertileDates[i];
                            final isPeak = _isInRange(
                              date,
                              schedule.peakFertileStart,
                              schedule.peakFertileEnd,
                            );
                            final dayName = _dayShort[date.weekday - 1];
                            final contentColor = isPeak ? Colors.white : navy;

                            return Container(
                              width: itemWidth,
                              height: 68,
                              alignment: Alignment.center,
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(999),
                                color: isPeak
                                    ? PromilIntercoursePalette.peakPink
                                    : PromilIntercoursePalette.fertilePinkSoft,
                              ),
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Text(
                                    dayName,
                                    style: PromilIntercoursePalette.font(
                                      10.5,
                                      FontWeight.w700,
                                      color: contentColor.withValues(
                                        alpha: 0.85,
                                      ),
                                      height: 1.1,
                                    ),
                                  ),
                                  const SizedBox(height: 3),
                                  Text(
                                    '${date.day}',
                                    style: PromilIntercoursePalette.font(
                                      14,
                                      FontWeight.w800,
                                      color: contentColor,
                                      height: 1.1,
                                    ),
                                  ),
                                ],
                              ),
                            );
                          },
                        ),
                        if (i < fertileDates.length - 1)
                          const SizedBox(width: gap),
                      ],
                    ];

                    if (needsScroll) {
                      return SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        physics: const BouncingScrollPhysics(),
                        child: Row(children: rowChildren),
                      );
                    }

                    return Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: rowChildren,
                    );
                  },
                ),
                const SizedBox(height: 16),
                Divider(height: 1, color: Colors.white.withValues(alpha: 0.14)),
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    PromilLegendVerticalOval(
                      color: PromilIntercoursePalette.fertilePinkSoft,
                      label: 'Masa subur',
                      textStyle: PromilIntercoursePalette.font(
                        11.5,
                        FontWeight.w600,
                        color: Colors.white,
                      ),
                    ),
                    const SizedBox(width: 18),
                    PromilLegendVerticalOval(
                      color: PromilIntercoursePalette.peakPink,
                      label: 'Puncak masa subur',
                      textStyle: PromilIntercoursePalette.font(
                        11.5,
                        FontWeight.w700,
                        color: Colors.white,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _SideBySideHighlightCard extends StatelessWidget {
  final String label;
  final String headline;
  final String reason;
  final Color accent;
  final Color borderColor;

  const _SideBySideHighlightCard({
    required this.label,
    required this.headline,
    required this.reason,
    required this.accent,
    required this.borderColor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.84),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: borderColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 10,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.5,
              color: accent,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            headline,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 15,
              fontWeight: FontWeight.w900,
              color: PromilIntercoursePalette.navy,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            reason,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 11.5,
              height: 1.35,
              color: PromilIntercoursePalette.slateBlue,
            ),
          ),
        ],
      ),
    );
  }
}
