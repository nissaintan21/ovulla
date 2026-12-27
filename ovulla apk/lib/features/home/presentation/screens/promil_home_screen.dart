import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/core/enums/app_mode.dart';
import 'package:ovulla/features/chatbot/ovulla_chatbot.dart';
import 'package:ovulla/features/home/presentation/widgets/cycle_hero_header.dart';
import 'package:ovulla/features/promil/jadwal_promil/model/jadwal_promil_models.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/pages/jadwal_promil_detail_page.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/jadwal_promil_card.dart';
import 'package:ovulla/features/promil/pcos_screening/widgets/pcos_screening_home_card.dart';
import 'package:ovulla/features/promil/sperma_screening/widgets/sperma_screening_home_card.dart';
import 'package:ovulla/features/shared_features/articles/screens/article_list_screen.dart';

class PromilHomeScreen extends StatefulWidget {
  final Map<String, dynamic>? questionnaireData;
  final VoidCallback? onNotificationTap;
  final VoidCallback? onFertilityTap;
  final VoidCallback? onOpenLhSchedule;
  final VoidCallback? onOpenIntercourseSchedule;
  final VoidCallback? onOpenHcgSchedule;
  final String mascotAssetPath;

  const PromilHomeScreen({
    super.key,
    this.questionnaireData,
    this.onNotificationTap,
    this.onFertilityTap,
    this.onOpenLhSchedule,
    this.onOpenIntercourseSchedule,
    this.onOpenHcgSchedule,
    this.mascotAssetPath = 'assets/image/ovulla_mascot.png',
  });

  static const Color _navyBg = Color(0xFF4942E4);
  static const Color _sheetWhite = Color(0xFFFFFFFF);
  static const Color _textBlack = Color(0xFF111111);

  @override
  State<PromilHomeScreen> createState() => _PromilHomeScreenState();
}

class _PromilHomeScreenState extends State<PromilHomeScreen> {
  late DateTime _selectedDate;

  @override
  void initState() {
    super.initState();
    final now = DateTime.now();
    _selectedDate = DateTime(now.year, now.month, now.day);
  }

  DateTime _normalizeDate(DateTime d) => DateTime(d.year, d.month, d.day);

  int _parseCycleDays(dynamic rawCycle) {
    if (rawCycle is int && rawCycle > 0) return rawCycle;
    final text = rawCycle?.toString() ?? '';
    if (text.contains('21-28')) return 28;
    if (text.contains('21')) return 21;
    if (text.contains('35')) return 35;
    return 28;
  }

  int _parsePeriodDays(dynamic rawPeriod) {
    if (rawPeriod is int && rawPeriod > 0) return rawPeriod;
    final text = rawPeriod?.toString() ?? '';
    if (text.contains('1-2')) return 2;
    if (text.contains('3-5')) return 4;
    if (text.contains('6-7')) return 7;
    if (text.contains('7')) return 7;
    return 5;
  }

  void _openJadwalDetail(
    BuildContext context, {
    required PromilScheduleData schedule,
    required int initialTabIndex,
  }) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => JadwalPromilDetailPage(
          schedule: schedule,
          initialTabIndex: initialTabIndex,
        ),
      ),
    );
  }

  void _openChatbot(BuildContext context) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => OvullaChatbotScreen(
          mascotWidget: OvullaMascotAvatar(
            size: 38,
            assetPath: widget.mascotAssetPath,
          ),
        ),
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Text(
        title,
        style: GoogleFonts.plusJakartaSans(
          fontSize: 18,
          fontWeight: FontWeight.w800,
          color: PromilHomeScreen._textBlack,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final activeDate = _normalizeDate(_selectedDate);

    final rawLastPeriod =
        widget.questionnaireData?['lastPeriodDate'] is DateTime
        ? widget.questionnaireData!['lastPeriodDate'] as DateTime
        : today;
    final normalizedLastPeriod = _normalizeDate(rawLastPeriod);

    final cycleLength = _parseCycleDays(
      widget.questionnaireData?['cycleLength'],
    );
    final periodLength = _parsePeriodDays(
      widget.questionnaireData?['periodDuration'],
    );

    final promilSchedule = JadwalPromilCalculator.calculate(
      cycleStartDate: normalizedLastPeriod,
      cycleLength: cycleLength,
      periodLength: periodLength,
    );

    final bottomInset = MediaQuery.of(context).padding.bottom;

    return Stack(
      children: [
        ColoredBox(
          color: PromilHomeScreen._navyBg,
          child: SingleChildScrollView(
            physics: const BouncingScrollPhysics(),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                CycleHeroHeader(
                  mode: AppMode.promil,
                  questionnaireData: widget.questionnaireData,
                  onFertilityTap: widget.onFertilityTap,
                  onNotificationTap: widget.onNotificationTap,
                  onDateSelected: (pickedDate) {
                    setState(() => _selectedDate = _normalizeDate(pickedDate));
                  },
                ),
                Transform.translate(
                  offset: const Offset(0, -30),
                  child: Container(
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: PromilHomeScreen._sheetWhite,
                      borderRadius: const BorderRadius.only(
                        topLeft: Radius.circular(30),
                        topRight: Radius.circular(30),
                      ),
                      boxShadow: [
                        BoxShadow(
                          color: PromilHomeScreen._navyBg.withValues(
                            alpha: 0.12,
                          ),
                          blurRadius: 20,
                          offset: const Offset(0, -4),
                        ),
                      ],
                    ),
                    child: Padding(
                      padding: const EdgeInsets.fromLTRB(18, 24, 18, 112),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          JadwalPromilCard(
                            schedule: promilSchedule,
                            onTap: () => _openJadwalDetail(
                              context,
                              schedule: promilSchedule,
                              initialTabIndex: 0,
                            ),
                            onIntercourseTap:
                                widget.onOpenIntercourseSchedule ??
                                () => _openJadwalDetail(
                                  context,
                                  schedule: promilSchedule,
                                  initialTabIndex: 0,
                                ),
                            onPeakFertileTap: () => _openJadwalDetail(
                              context,
                              schedule: promilSchedule,
                              initialTabIndex: 0,
                            ),
                            onLhTestTap:
                                widget.onOpenLhSchedule ??
                                () => _openJadwalDetail(
                                  context,
                                  schedule: promilSchedule,
                                  initialTabIndex: 1,
                                ),
                            onHcgTestTap:
                                widget.onOpenHcgSchedule ??
                                () => _openJadwalDetail(
                                  context,
                                  schedule: promilSchedule,
                                  initialTabIndex: 2,
                                ),
                          ),
                          const SizedBox(height: 18),
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.all(14),
                            decoration: BoxDecoration(
                              color: PromilHomeScreen._sheetWhite,
                              borderRadius: BorderRadius.circular(22),
                              border: Border.all(
                                color: const Color(0xFFE9ECF5),
                                width: 1,
                              ),
                              boxShadow: [
                                BoxShadow(
                                  color: PromilHomeScreen._navyBg.withValues(
                                    alpha: 0.06,
                                  ),
                                  blurRadius: 14,
                                  offset: const Offset(0, 4),
                                ),
                              ],
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                _buildSectionTitle('Screening PCOS'),
                                IntrinsicHeight(
                                  child: Row(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.stretch,
                                    children: const [
                                      Expanded(child: PcosScreeningHomeCard()),
                                      SizedBox(width: 12),
                                      Expanded(
                                        child: SpermaScreeningHomeCard(),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 18),
                          const WawasanUntukAndaCard(mode: AppMode.promil),
                        ],
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
        Positioned(
          right: 18,
          bottom: 20 + bottomInset,
          child: OvullaFloatingMascot(
            assetPath: widget.mascotAssetPath,
            onTap: () => _openChatbot(context),
          ),
        ),
      ],
    );
  }
}
