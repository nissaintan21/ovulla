class ReminderNotificationItem {
  final String id;
  final String title;
  final String subtitle;
  final String timeLabel;
  final bool isEnabled;

  const ReminderNotificationItem({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.timeLabel,
    required this.isEnabled,
  });

  ReminderNotificationItem copyWith({
    String? id,
    String? title,
    String? subtitle,
    String? timeLabel,
    bool? isEnabled,
  }) {
    return ReminderNotificationItem(
      id: id ?? this.id,
      title: title ?? this.title,
      subtitle: subtitle ?? this.subtitle,
      timeLabel: timeLabel ?? this.timeLabel,
      isEnabled: isEnabled ?? this.isEnabled,
    );
  }
}

class ReminderSettings {
  final List<ReminderNotificationItem> items;

  const ReminderSettings({required this.items});

  bool get anyEnabled => items.any((item) => item.isEnabled);

  factory ReminderSettings.defaults({bool masterEnabled = true}) {
    return ReminderSettings(
      items: [
        ReminderNotificationItem(
          id: 'haid_mendatang',
          title: 'Prediksi haid & masa subur',
          subtitle: 'Pengingat H-2 sebelum siklus dimulai dan puncak ovulasi',
          timeLabel: '08.00',
          isEnabled: masterEnabled,
        ),
        ReminderNotificationItem(
          id: 'pil_kb',
          title: 'Minum pil KB / suplemen',
          subtitle: 'Pengingat harian sesuai jadwal pencegahan atau promil',
          timeLabel: '20.00',
          isEnabled: masterEnabled,
        ),
        ReminderNotificationItem(
          id: 'catat_gejala',
          title: 'Catat gejala & mood harian',
          subtitle: 'Jurnal singkat nyeri haid, stres, dan kualitas tidur',
          timeLabel: '21.00',
          isEnabled: masterEnabled,
        ),
        ReminderNotificationItem(
          id: 'screening_rutin',
          title: 'Evaluasi skrining PCOS & kesuburan',
          subtitle: 'Ajakan cek ulang berkala setiap bulan',
          timeLabel: '09.00',
          isEnabled: false,
        ),
        ReminderNotificationItem(
          id: 'jadwal_konsultasi',
          title: 'Jadwal konsultasi dokter',
          subtitle: 'Notifikasi sebelum sesi konsultasi dimulai',
          timeLabel: 'H-1',
          isEnabled: masterEnabled,
        ),
      ],
    );
  }

  ReminderSettings toggleItem(String id, bool value) {
    return ReminderSettings(
      items: items
          .map((item) => item.id == id ? item.copyWith(isEnabled: value) : item)
          .toList(),
    );
  }

  ReminderSettings setAll(bool value) {
    return ReminderSettings(
      items: items.map((item) => item.copyWith(isEnabled: value)).toList(),
    );
  }
}