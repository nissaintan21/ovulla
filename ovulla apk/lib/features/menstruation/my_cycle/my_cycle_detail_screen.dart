import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/menstruation/my_cycle/cycle_item_breakdown_screen.dart';
import 'package:ovulla/features/menstruation/my_cycle/my_cycle_home_section.dart';

class CycleHistoryItemCard extends StatelessWidget {
  final CycleSummaryRecord item;
  final VoidCallback? onTap;
  final bool showDividerBelow;
  final bool usePinkCardStyle;

  const CycleHistoryItemCard({
    super.key,
    required this.item,
    this.onTap,
    this.showDividerBelow = false,
    this.usePinkCardStyle = false,
  });

  static const Color _navy = Color(0xFF011837);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _textBlack = Color(0xFF111111);
  static const Color _textGrey = Color(0xFF6B7280);
  static const Color _ultraSoftDivider = Color(0xFFF1F4F9);
  static const Color _mensPink = Color(0xFFFF3B8D);
  static const Color _follicularSoftBlue = Color(0xFFDCE7FF);
  static const Color _ovulationPink = Color(0xFFFF85B8);
  static const Color _lutealSoftBlue = Color(0xFFEEF2FC);

  static String formatDayMonth(DateTime d) {
    final String day = d.day.toString().padLeft(2, '0');
    final String month = MyCycleDataHelper.shortMonthsId[d.month - 1];
    return '$day $month';
  }

  String _formatDateLabel(CycleSummaryRecord record) {
    if (record.isCurrent) {
      return 'Dimulai ${formatDayMonth(record.startDate)}';
    }

    final DateTime start = record.startDate;
    final DateTime end = record.endDate;
    final int currentYear = DateTime.now().year;
    final bool hasDifferentYear =
        start.year != end.year ||
        start.year != currentYear ||
        end.year != currentYear;

    if (!hasDifferentYear) {
      return '${formatDayMonth(start)} - ${formatDayMonth(end)}';
    }

    if (start.year == end.year) {
      return '${formatDayMonth(start)} - ${formatDayMonth(end)} ${end.year}';
    }

    return '${formatDayMonth(start)} ${start.year} - ${formatDayMonth(end)} ${end.year}';
  }

  @override
  Widget build(BuildContext context) {
    final String topTitle = item.isCurrent
        ? 'Siklus haid saat ini : ${item.cycleDurationDays} hari'
        : 'Siklus sebelumnya : ${item.cycleDurationDays} hari';

    final VoidCallback defaultTap = () {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => CycleItemBreakdownScreen(cycle: item),
        ),
      );
    };

    if (usePinkCardStyle) {
      return Container(
        margin: const EdgeInsets.only(bottom: 10),
        decoration: BoxDecoration(
          color: _pink,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: Colors.white.withValues(alpha: 0.35),
            width: 1.5,
          ),
        ),
        child: Material(
          color: Colors.transparent,
          child: InkWell(
            borderRadius: BorderRadius.circular(16),
            onTap: onTap ?? defaultTap,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              topTitle,
                              style: GoogleFonts.plusJakartaSans(
                                fontSize: 13.5,
                                fontWeight: FontWeight.w800,
                                color: Colors.white,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              _formatDateLabel(item),
                              style: GoogleFonts.plusJakartaSans(
                                fontSize: 12,
                                fontWeight: FontWeight.w600,
                                color: Colors.white.withValues(alpha: 0.9),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const Icon(
                        Icons.chevron_right_rounded,
                        color: Colors.white,
                        size: 20,
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  _PhaseBar(item: item, onPinkCard: true),
                ],
              ),
            ),
          ),
        ),
      );
    }

    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        InkWell(
          borderRadius: BorderRadius.circular(14),
          onTap: onTap ?? defaultTap,
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            topTitle,
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 14.5,
                              fontWeight: FontWeight.w800,
                              color: _textBlack,
                            ),
                          ),
                          const SizedBox(height: 3),
                          Text(
                            _formatDateLabel(item),
                            style: GoogleFonts.plusJakartaSans(
                              fontSize: 12.5,
                              fontWeight: FontWeight.w600,
                              color: _textGrey,
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 8),
                    const Icon(
                      Icons.chevron_right_rounded,
                      color: _textGrey,
                      size: 20,
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                _PhaseBar(item: item),
              ],
            ),
          ),
        ),
        if (showDividerBelow)
          const Divider(height: 1, thickness: 0.8, color: _ultraSoftDivider),
      ],
    );
  }
}

class _PhaseBar extends StatelessWidget {
  final CycleSummaryRecord item;
  final bool onPinkCard;

  const _PhaseBar({required this.item, this.onPinkCard = false});

  @override
  Widget build(BuildContext context) {
    final Color mensColor = onPinkCard
        ? const Color(0xFF011837)
        : CycleHistoryItemCard._mensPink;
    final Color follicularColor = onPinkCard
        ? const Color(0xFFFFD6E7)
        : CycleHistoryItemCard._follicularSoftBlue;
    final Color ovColor = onPinkCard
        ? Colors.white
        : CycleHistoryItemCard._ovulationPink;
    final Color lutealColor = onPinkCard
        ? const Color(0xFF1E3A66)
        : CycleHistoryItemCard._lutealSoftBlue;

    return Row(
      children: [
        Expanded(
          flex: math.max(1, item.periodDurationDays),
          child: Container(
            height: 5,
            decoration: BoxDecoration(
              color: mensColor,
              borderRadius: BorderRadius.circular(999),
            ),
          ),
        ),
        const SizedBox(width: 4),
        Expanded(
          flex: 9,
          child: Container(
            height: 5,
            decoration: BoxDecoration(
              color: follicularColor,
              borderRadius: BorderRadius.circular(999),
            ),
          ),
        ),
        const SizedBox(width: 4),
        Expanded(
          flex: 1,
          child: Container(
            height: 5,
            decoration: BoxDecoration(
              color: ovColor,
              borderRadius: BorderRadius.circular(999),
            ),
          ),
        ),
        const SizedBox(width: 4),
        Expanded(
          flex: math.max(
            2,
            item.cycleDurationDays - (item.periodDurationDays + 10),
          ),
          child: Container(
            height: 5,
            decoration: BoxDecoration(
              color: lutealColor,
              borderRadius: BorderRadius.circular(999),
            ),
          ),
        ),
      ],
    );
  }
}

class MyCycleDetailScreen extends StatefulWidget {
  final Map<String, dynamic>? questionnaireData;

  const MyCycleDetailScreen({super.key, this.questionnaireData});

  @override
  State<MyCycleDetailScreen> createState() => _MyCycleDetailScreenState();
}

class _MyCycleDetailScreenState extends State<MyCycleDetailScreen> {
  static const Color _bgTint = Color(0xFFF9FBFF);
  static const Color _navy = Color(0xFF011837);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _textBlack = Color(0xFF111111);
  static const Color _textGrey = Color(0xFF6B7280);

  static const Color _mensPink = Color(0xFFFF3B8D);
  static const Color _follicularSoftBlue = Color(0xFFDCE7FF);
  static const Color _ovulationPink = Color(0xFFFF85B8);
  static const Color _lutealSoftBlue = Color(0xFFEEF2FC);

  int? _parsePositiveInt(dynamic raw) {
    if (raw is int && raw > 0) return raw;
    if (raw is double && raw > 0) return raw.round();
    if (raw is String) {
      final match = RegExp(r'\d+').firstMatch(raw);
      if (match != null) {
        final parsed = int.tryParse(match.group(0)!);
        if (parsed != null && parsed > 0) return parsed;
      }
    }
    return null;
  }

  int _readQuestionnaireCycleDays(CycleSummaryRecord current) {
    final data = widget.questionnaireData;
    if (data != null) {
      for (final key in [
        'cycle_length',
        'cycleLength',
        'cycleDurationDays',
        'cycle_duration_days',
        'panjang_siklus',
        'durasi_siklus',
      ]) {
        final val = _parsePositiveInt(data[key]);
        if (val != null) return val.clamp(14, 90);
      }
    }
    return math.max(14, current.cycleDurationDays.clamp(1, 90));
  }

  int _readQuestionnairePeriodDays(CycleSummaryRecord current) {
    final data = widget.questionnaireData;
    if (data != null) {
      for (final key in [
        'period_length',
        'periodLength',
        'periodDurationDays',
        'period_duration_days',
        'durasi_haid',
        'panjang_haid',
      ]) {
        final val = _parsePositiveInt(data[key]);
        if (val != null) return val.clamp(1, 20);
      }
    }
    return current.periodDurationDays.clamp(1, 20);
  }

  (int dayInPhase, String phaseText) _resolvePhaseDayAndText(
    int activeDay,
    int periodDays,
    int follicularDays,
    int ovDay,
  ) {
    if (activeDay <= periodDays) {
      return (activeDay, 'siklus menstruasi');
    }
    if (activeDay < ovDay) {
      final int dayInFollicular = (activeDay - periodDays).clamp(
        1,
        follicularDays,
      );
      return (dayInFollicular, 'fase folikuler');
    }
    if (activeDay == ovDay) {
      return (1, 'hari ovulasi');
    }
    final int dayInLuteal = math.max(1, activeDay - ovDay);
    return (dayInLuteal, 'fase luteal');
  }

  @override
  Widget build(BuildContext context) {
    final cycles = MyCycleDataHelper.buildRecentCycles(
      widget.questionnaireData,
    );
    final current = cycles.firstWhere(
      (c) => c.isCurrent,
      orElse: () => cycles.first,
    );

    final int currentCycleDays = _readQuestionnaireCycleDays(current);
    final int currentPeriodDays = _readQuestionnairePeriodDays(current)
        .clamp(1, math.max(1, currentCycleDays - 11));
    const int follicularDays = 9;
    final int currentOvDay = currentPeriodDays + follicularDays + 1;

    final DateTime today = MyCycleDataHelper.normalizeDate(DateTime.now());
    final int elapsedDays = (today.difference(current.startDate).inDays + 1)
        .clamp(1, currentCycleDays);
    final int activeDay =
        (current.isCurrent ? elapsedDays : current.cycleDurationDays).clamp(
          1,
          currentCycleDays,
        );

    final (int dayInPhase, String phaseText) = _resolvePhaseDayAndText(
      activeDay,
      currentPeriodDays,
      follicularDays,
      currentOvDay,
    );

    final DateTime nextPeriodDate = MyCycleDataHelper.normalizeDate(
      current.startDate.add(Duration(days: currentCycleDays)),
    );
    final int daysUntilNextPeriod = nextPeriodDate.difference(today).inDays;
    final String remainingDaysText = daysUntilNextPeriod > 0
        ? '$daysUntilNextPeriod hari lagi'
        : daysUntilNextPeriod == 0
        ? 'Haid hari ini'
        : '${daysUntilNextPeriod.abs()} hr lalu';

    final List<CycleSummaryRecord> historyItems = cycles.take(6).toList();

    return Scaffold(
      backgroundColor: _bgTint,
      appBar: AppBar(
        backgroundColor: _bgTint,
        foregroundColor: _textBlack,
        elevation: 0,
        title: Text(
          'Siklus Haid Saya',
          style: GoogleFonts.plusJakartaSans(
            fontSize: 16.5,
            fontWeight: FontWeight.w800,
            color: _textBlack,
          ),
        ),
      ),
      body: ListView(
        physics: const BouncingScrollPhysics(),
        padding: const EdgeInsets.fromLTRB(18, 8, 18, 28),
        children: [
          // 1. Dial fase/hari saat ini (angka 1..totalDays, tanpa card putih)
          Text(
            'Siklus Saat Ini',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: _navy,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            'Hari ke-$dayInPhase dari $phaseText ($currentCycleDays hari)',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 12.5,
              fontWeight: FontWeight.w600,
              color: _textGrey,
            ),
          ),
          const SizedBox(height: 16),
          Center(
            child: _RotaryCycleDial(
              totalDays: currentCycleDays,
              periodDays: currentPeriodDays,
              ovulationDay: currentOvDay,
              activeDay: activeDay,
              phaseLabel: phaseText.toUpperCase(),
            ),
          ),
          const SizedBox(height: 14),
          Wrap(
            alignment: WrapAlignment.center,
            spacing: 14,
            runSpacing: 8,
            children: const [
              _LegendItem(color: _mensPink, label: 'Menstruasi'),
              _LegendItem(
                color: _follicularSoftBlue,
                label: 'Fase Folikuler',
                hasBorder: true,
              ),
              _LegendItem(color: _ovulationPink, label: 'Hari Ovulasi'),
              _LegendItem(
                color: _lutealSoftBlue,
                label: 'Fase Luteal',
                hasBorder: true,
              ),
            ],
          ),

          const SizedBox(height: 22),

          // 2. 3 card gantungan/charm berdampingan sebaris
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: _CharmMilestoneCard(
                  accentColor: _pink,
                  dateText:
                      '${CycleHistoryItemCard.formatDayMonth(current.fertileStartDate)}\n${CycleHistoryItemCard.formatDayMonth(current.fertileEndDate)}',
                  label: 'Masa subur',
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: _CharmMilestoneCard(
                  accentColor: _navy,
                  dateText: CycleHistoryItemCard.formatDayMonth(
                    current.ovulationDate,
                  ),
                  label: 'Tanggal ovulasi',
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: _CharmMilestoneCard(
                  accentColor: _mensPink,
                  dateText: CycleHistoryItemCard.formatDayMonth(nextPeriodDate),
                  label: 'Haid berikutnya\n($remainingDaysText)',
                ),
              ),
            ],
          ),

          const SizedBox(height: 22),

          // 3. Riwayat siklus: header pink di atas nyambung ke badan navy, item pink #FD36AB
          Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Container(
                width: double.infinity,
                padding: const EdgeInsets.symmetric(vertical: 12),
                decoration: BoxDecoration(
                  color: _pink,
                  borderRadius: const BorderRadius.vertical(
                    top: Radius.circular(22),
                  ),
                  border: Border.all(color: _navy, width: 2),
                ),
                child: Text(
                  'Riwayat siklus',
                  textAlign: TextAlign.center,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: Colors.white,
                  ),
                ),
              ),
              Container(
                decoration: BoxDecoration(
                  color: _navy,
                  borderRadius: const BorderRadius.vertical(
                    bottom: Radius.circular(22),
                  ),
                  border: const Border(
                    left: BorderSide(color: _navy, width: 2),
                    right: BorderSide(color: _navy, width: 2),
                    bottom: BorderSide(color: _navy, width: 2),
                  ),
                ),
                padding: const EdgeInsets.fromLTRB(12, 14, 12, 4),
                child: Column(
                  children: [
                    for (final item in historyItems)
                      CycleHistoryItemCard(item: item, usePinkCardStyle: true),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _RotaryCycleDial extends StatelessWidget {
  final int totalDays;
  final int periodDays;
  final int ovulationDay;
  final int activeDay;
  final String phaseLabel;

  const _RotaryCycleDial({
    required this.totalDays,
    required this.periodDays,
    required this.ovulationDay,
    required this.activeDay,
    required this.phaseLabel,
  });

  static const Color _navy = Color(0xFF011837);
  static const Color _pink = Color(0xFFFD36AB);
  static const Color _mensPink = Color(0xFFFF3B8D);
  static const Color _follicularSoftBlue = Color(0xFFDCE7FF);
  static const Color _ovulationPink = Color(0xFFFF85B8);
  static const Color _lutealSoftBlue = Color(0xFFEEF2FC);

  @override
  Widget build(BuildContext context) {
    final int count = math.max(1, totalDays);
    final int activeIndex = (activeDay - 1).clamp(0, count - 1);

    const double dialSize = 288;
    const double outerRingRadius = 136;
    const double innerRingRadius = 72;
    const double nodeRadius = 114;

    final double circumference = 2 * math.pi * nodeRadius;
    final double rawNodeSize = (circumference / count) * 0.78;
    final double nodeSize = rawNodeSize.clamp(14.0, 26.0);
    final double fontSize = (nodeSize * 0.44).clamp(7.0, 11.0);

    return SizedBox(
      width: dialSize,
      height: dialSize,
      child: Stack(
        alignment: Alignment.center,
        children: [
          CustomPaint(
            size: const Size(dialSize, dialSize),
            painter: _RotaryDialPainter(
              slotCount: count,
              activeSlot: activeIndex,
              outerRadius: outerRingRadius,
              innerRadius: innerRingRadius,
            ),
          ),
          for (var i = 0; i < count; i++)
            _buildDayNode(
              dayNumber: i + 1,
              index: i,
              count: count,
              radius: nodeRadius,
              size: nodeSize,
              fontSize: fontSize,
              isActive: i == activeIndex,
            ),
          Container(
            width: 112,
            height: 112,
            decoration: BoxDecoration(
              color: _navy,
              shape: BoxShape.circle,
              border: Border.all(color: _pink, width: 3),
            ),
            padding: const EdgeInsets.all(10),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  'HARI $activeDay',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 16,
                    fontWeight: FontWeight.w900,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 3),
                Text(
                  phaseLabel,
                  textAlign: TextAlign.center,
                  maxLines: 2,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 9.5,
                    fontWeight: FontWeight.w800,
                    color: const Color(0xFFFFD6E7),
                    height: 1.15,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Color _nodeFillColor(int dayNumber, bool isActive) {
    if (isActive) return _pink;
    if (dayNumber <= periodDays) return _mensPink;
    if (dayNumber == ovulationDay) return _ovulationPink;
    if (dayNumber < ovulationDay) return _follicularSoftBlue;
    return _lutealSoftBlue;
  }

  Color _nodeTextColor(int dayNumber, bool isActive) {
    if (isActive || dayNumber <= periodDays || dayNumber == ovulationDay) {
      return Colors.white;
    }
    return _navy;
  }

  Widget _buildDayNode({
    required int dayNumber,
    required int index,
    required int count,
    required double radius,
    required double size,
    required double fontSize,
    required bool isActive,
  }) {
    final double angle = -math.pi / 2 + (2 * math.pi * index / count);
    final double dx = math.cos(angle) * radius;
    final double dy = math.sin(angle) * radius;

    return Transform.translate(
      offset: Offset(dx, dy),
      child: Container(
        width: size,
        height: size,
        decoration: BoxDecoration(
          color: _nodeFillColor(dayNumber, isActive),
          shape: BoxShape.circle,
          border: Border.all(
            color: isActive ? Colors.white : _navy,
            width: isActive ? 2.0 : 1.0,
          ),
        ),
        alignment: Alignment.center,
        child: Text(
          '$dayNumber',
          style: GoogleFonts.plusJakartaSans(
            fontSize: fontSize,
            fontWeight: FontWeight.w900,
            color: _nodeTextColor(dayNumber, isActive),
            height: 1.0,
          ),
        ),
      ),
    );
  }
}

class _RotaryDialPainter extends CustomPainter {
  final int slotCount;
  final int activeSlot;
  final double outerRadius;
  final double innerRadius;

  const _RotaryDialPainter({
    required this.slotCount,
    required this.activeSlot,
    required this.outerRadius,
    required this.innerRadius,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    const navy = Color(0xFF011837);
    const pink = Color(0xFFFD36AB);

    canvas.drawCircle(
      center,
      outerRadius,
      Paint()
        ..color = pink.withValues(alpha: 0.14)
        ..style = PaintingStyle.fill,
    );
    canvas.drawCircle(
      center,
      outerRadius,
      Paint()
        ..color = navy
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.6,
    );
    canvas.drawCircle(
      center,
      innerRadius,
      Paint()
        ..color = const Color(0xFFF9FBFF)
        ..style = PaintingStyle.fill,
    );
    canvas.drawCircle(
      center,
      innerRadius,
      Paint()
        ..color = navy.withValues(alpha: 0.25)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.6,
    );

    final double angle = -math.pi / 2 + (2 * math.pi * activeSlot / slotCount);
    final Offset tip =
        center + Offset(math.cos(angle) * 86, math.sin(angle) * 86);
    final Offset baseLeft =
        center + Offset(math.cos(angle + 2.5) * 60, math.sin(angle + 2.5) * 60);
    final Offset baseRight =
        center + Offset(math.cos(angle - 2.5) * 60, math.sin(angle - 2.5) * 60);

    final pointer = Path()
      ..moveTo(tip.dx, tip.dy)
      ..lineTo(baseLeft.dx, baseLeft.dy)
      ..lineTo(baseRight.dx, baseRight.dy)
      ..close();

    canvas.drawPath(pointer, Paint()..color = pink);
    canvas.drawPath(
      pointer,
      Paint()
        ..color = navy
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.8,
    );
  }

  @override
  bool shouldRepaint(covariant _RotaryDialPainter oldDelegate) =>
      slotCount != oldDelegate.slotCount ||
      activeSlot != oldDelegate.activeSlot ||
      outerRadius != oldDelegate.outerRadius ||
      innerRadius != oldDelegate.innerRadius;
}

class _CharmMilestoneCard extends StatelessWidget {
  final Color accentColor;
  final String dateText;
  final String label;

  const _CharmMilestoneCard({
    required this.accentColor,
    required this.dateText,
    required this.label,
  });

  static const Color _navy = Color(0xFF011837);

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 14,
          height: 14,
          decoration: BoxDecoration(
            color: Colors.white,
            shape: BoxShape.circle,
            border: Border.all(color: _navy, width: 2.2),
          ),
        ),
        const SizedBox(height: 2),
        Container(
          width: double.infinity,
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: _navy, width: 1.8),
            boxShadow: const [
              BoxShadow(
                color: Color(0x18011837),
                offset: Offset(0, 3),
                blurRadius: 0,
              ),
            ],
          ),
          clipBehavior: Clip.antiAlias,
          child: Column(
            children: [
              Container(
                width: double.infinity,
                height: 66,
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
                decoration: BoxDecoration(
                  color: accentColor,
                  border: const Border(
                    bottom: BorderSide(color: _navy, width: 1.8),
                  ),
                ),
                alignment: Alignment.center,
                child: FittedBox(
                  fit: BoxFit.scaleDown,
                  child: Text(
                    dateText,
                    textAlign: TextAlign.center,
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 13,
                      fontWeight: FontWeight.w900,
                      color: Colors.white,
                      height: 1.15,
                    ),
                  ),
                ),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(8, 10, 8, 12),
                child: Text(
                  label,
                  textAlign: TextAlign.center,
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 11.5,
                    fontWeight: FontWeight.w800,
                    color: _navy,
                    height: 1.2,
                  ),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

class _LegendItem extends StatelessWidget {
  final Color color;
  final String label;
  final bool hasBorder;

  const _LegendItem({
    required this.color,
    required this.label,
    this.hasBorder = false,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 11,
          height: 11,
          decoration: BoxDecoration(
            color: color,
            borderRadius: BorderRadius.circular(3),
            border: hasBorder
                ? Border.all(color: const Color(0xFFD5DDF0), width: 0.8)
                : null,
          ),
        ),
        const SizedBox(width: 5),
        Text(
          label,
          style: GoogleFonts.plusJakartaSans(
            fontSize: 11,
            fontWeight: FontWeight.w600,
            color: const Color(0xFF374151),
          ),
        ),
      ],
    );
  }
}