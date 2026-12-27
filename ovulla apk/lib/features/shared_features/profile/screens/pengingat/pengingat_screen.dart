import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/shared_features/profile/models/reminder_settings.dart';
import 'package:ovulla/features/shared_features/profile/theme/profile_palette.dart';

class _ReminderEntry {
  final String id;
  final String title;
  final String subtitle;
  final IconData icon;
  final bool isEnabled;

  const _ReminderEntry({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.isEnabled,
  });

  _ReminderEntry copyWith({bool? isEnabled}) {
    return _ReminderEntry(
      id: id,
      title: title,
      subtitle: subtitle,
      icon: icon,
      isEnabled: isEnabled ?? this.isEnabled,
    );
  }
}

class PengingatScreen extends StatefulWidget {
  final ReminderSettings initialSettings;

  const PengingatScreen({super.key, required this.initialSettings});

  @override
  State<PengingatScreen> createState() => _PengingatScreenState();
}

class _PengingatScreenState extends State<PengingatScreen> {
  late List<_ReminderEntry> _entries;

  @override
  void initState() {
    super.initState();
    final masterDefault = widget.initialSettings.anyEnabled;

    bool findEnabled(List<String> ids, {required bool fallback}) {
      for (final item in widget.initialSettings.items) {
        if (ids.contains(item.id)) return item.isEnabled;
      }
      return fallback;
    }

    _entries = [
      _ReminderEntry(
        id: 'pengingat_mens',
        title: 'Pengingat mens',
        subtitle: 'Notifikasi sebelum siklus haid dimulai & masa subur',
        icon: Icons.calendar_today_outlined,
        isEnabled: findEnabled(
          ['pengingat_mens', 'haid_mendatang'],
          fallback: masterDefault,
        ),
      ),
      _ReminderEntry(
        id: 'pengingat_kontrasepsi',
        title: 'Pengingat kontrasepsi',
        subtitle: 'Pengingat minum pil KB atau jadwal kontrol kontrasepsi',
        icon: Icons.medication_outlined,
        isEnabled: findEnabled(
          ['pengingat_kontrasepsi', 'pil_kb'],
          fallback: masterDefault,
        ),
      ),
      _ReminderEntry(
        id: 'jadwal_pencegahan',
        title: 'Pengingat jadwal pencegahan',
        subtitle: 'Evaluasi rutin gejala, skrining, dan pencegahan risiko',
        icon: Icons.shield_outlined,
        isEnabled: findEnabled(
          ['jadwal_pencegahan', 'screening_rutin'],
          fallback: masterDefault,
        ),
      ),
      _ReminderEntry(
        id: 'jadwal_promil',
        title: 'Jadwal promil',
        subtitle: 'Pengingat catatan ovulasi, suplemen, dan rencana promil',
        icon: Icons.favorite_border_rounded,
        isEnabled: findEnabled(
          ['jadwal_promil', 'jadwal_konsultasi'],
          fallback: masterDefault,
        ),
      ),
    ];
  }

  ReminderSettings _toReminderSettings() {
    return ReminderSettings(
      items: _entries
          .map(
            (e) => ReminderNotificationItem(
              id: e.id,
              title: e.title,
              subtitle: e.subtitle,
              timeLabel: '',
              isEnabled: e.isEnabled,
            ),
          )
          .toList(),
    );
  }

  void _setAll(bool value) {
    setState(() {
      _entries = _entries.map((e) => e.copyWith(isEnabled: value)).toList();
    });
  }

  void _toggleEntry(String id, bool value) {
    setState(() {
      _entries = _entries
          .map((e) => e.id == id ? e.copyWith(isEnabled: value) : e)
          .toList();
    });
  }

  void _saveAndClose() {
    Navigator.pop(context, _toReminderSettings());
  }

  @override
  Widget build(BuildContext context) {
    final allEnabled = _entries.every((e) => e.isEnabled);

    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) _saveAndClose();
      },
      child: Scaffold(
        backgroundColor: ProfilePalette.pageBg,
        appBar: AppBar(
          backgroundColor: ProfilePalette.pageBg,
          surfaceTintColor: Colors.transparent,
          elevation: 0,
          centerTitle: true,
          leading: IconButton(
            onPressed: _saveAndClose,
            icon: const Icon(
              Icons.arrow_back_ios_new_rounded,
              size: 18,
              color: ProfilePalette.navyCard,
            ),
          ),
          title: Text(
            'Pengingat & Notifikasi',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: ProfilePalette.navyCard,
            ),
          ),
        ),
        body: ListView(
          physics: const BouncingScrollPhysics(),
          padding: const EdgeInsets.fromLTRB(20, 8, 20, 32),
          children: [
            // Master toggle semua notifikasi (card putih)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(22),
                border: Border.all(color: const Color(0xFFDCE7F7)),
              ),
              child: Row(
                children: [
                  Container(
                    width: 42,
                    height: 42,
                    decoration: BoxDecoration(
                      color: ProfilePalette.pinkAccent.withValues(alpha: 0.14),
                      borderRadius: BorderRadius.circular(14),
                    ),
                    child: const Icon(
                      Icons.notifications_active_outlined,
                      color: ProfilePalette.pinkAccent,
                      size: 22,
                    ),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Semua Notifikasi',
                          style: GoogleFonts.plusJakartaSans(
                            color: ProfilePalette.navyCard,
                            fontSize: 15,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        Text(
                          allEnabled
                              ? 'Seluruh pengingat aktif'
                              : 'Aktifkan atau matikan sekaligus',
                          style: GoogleFonts.plusJakartaSans(
                            color: ProfilePalette.navyCard.withValues(
                              alpha: 0.62,
                            ),
                            fontSize: 12,
                          ),
                        ),
                      ],
                    ),
                  ),
                  Switch(
                    value: allEnabled,
                    onChanged: _setAll,
                    activeThumbColor: Colors.white,
                    activeTrackColor: ProfilePalette.pinkAccent,
                    inactiveThumbColor: Colors.white,
                    inactiveTrackColor: const Color(0xFFD6E2F2),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 18),
            Text(
              'DAFTAR NOTIFIKASI APLIKASI',
              style: GoogleFonts.plusJakartaSans(
                fontSize: 12,
                fontWeight: FontWeight.w800,
                letterSpacing: 0.9,
                color: ProfilePalette.navyCard.withValues(alpha: 0.72),
              ),
            ),
            const SizedBox(height: 10),
            Container(
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(24),
                border: Border.all(color: const Color(0xFFDCE7F7)),
              ),
              child: Column(
                children: List.generate(_entries.length, (i) {
                  final item = _entries[i];
                  final isLast = i == _entries.length - 1;

                  return Column(
                    children: [
                      Padding(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 16,
                          vertical: 14,
                        ),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.center,
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: ProfilePalette.pageBg,
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Icon(
                                item.icon,
                                size: 20,
                                color: ProfilePalette.navyCard,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    item.title,
                                    style: GoogleFonts.plusJakartaSans(
                                      color: ProfilePalette.navyCard,
                                      fontSize: 14,
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                  const SizedBox(height: 2),
                                  Text(
                                    item.subtitle,
                                    style: GoogleFonts.plusJakartaSans(
                                      color: ProfilePalette.navyCard.withValues(
                                        alpha: 0.62,
                                      ),
                                      fontSize: 12,
                                      height: 1.35,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 8),
                            Switch(
                              value: item.isEnabled,
                              onChanged: (val) => _toggleEntry(item.id, val),
                              activeThumbColor: Colors.white,
                              activeTrackColor: ProfilePalette.pinkAccent,
                              inactiveThumbColor: Colors.white,
                              inactiveTrackColor: const Color(0xFFD6E2F2),
                            ),
                          ],
                        ),
                      ),
                      if (!isLast)
                        const Divider(
                          height: 1,
                          thickness: 1,
                          indent: 16,
                          endIndent: 16,
                          color: Color(0xFFE6EEF9),
                        ),
                    ],
                  );
                }),
              ),
            ),
            const SizedBox(height: 24),
            SizedBox(
              height: 54,
              child: ElevatedButton(
                onPressed: _saveAndClose,
                style: ElevatedButton.styleFrom(
                  backgroundColor: ProfilePalette.pinkAccent,
                  foregroundColor: Colors.white,
                  elevation: 0,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(999),
                  ),
                ),
                child: Text(
                  'Simpan Pengaturan',
                  style: GoogleFonts.plusJakartaSans(
                    fontSize: 14.5,
                    fontWeight: FontWeight.w800,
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