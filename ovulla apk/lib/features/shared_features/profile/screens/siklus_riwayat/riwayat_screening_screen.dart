import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/shared_features/profile/screens/siklus_riwayat/riwayat_kesuburan_screen.dart';
import 'package:ovulla/features/shared_features/profile/screens/siklus_riwayat/riwayat_pcos_screen.dart';
import 'package:ovulla/features/shared_features/profile/theme/profile_palette.dart';

class RiwayatScreeningScreen extends StatelessWidget {
  const RiwayatScreeningScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        backgroundColor: ProfilePalette.pageBg,
        appBar: AppBar(
          backgroundColor: ProfilePalette.pageBg,
          surfaceTintColor: Colors.transparent,
          elevation: 0,
          title: Text(
            'Riwayat Screening',
            style: GoogleFonts.plusJakartaSans(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: ProfilePalette.navyCard,
            ),
          ),
          bottom: PreferredSize(
            preferredSize: const Size.fromHeight(52),
            child: Padding(
              padding: const EdgeInsets.fromLTRB(20, 0, 20, 8),
              child: Container(
                padding: const EdgeInsets.all(4),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(999),
                  border: Border.all(color: const Color(0xFFDCE7F7)),
                ),
                child: TabBar(
                  indicatorSize: TabBarIndicatorSize.tab,
                  dividerColor: Colors.transparent,
                  labelColor: Colors.white,
                  unselectedLabelColor: ProfilePalette.navyCard,
                  labelStyle: GoogleFonts.plusJakartaSans(
                    fontSize: 13,
                    fontWeight: FontWeight.w800,
                  ),
                  indicator: BoxDecoration(
                    color: ProfilePalette.pinkAccent,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  tabs: const [
                    Tab(text: 'PCOS'),
                    Tab(text: 'Kesuburan'),
                  ],
                ),
              ),
            ),
          ),
        ),
        body: const TabBarView(
          children: [
            RiwayatPcosScreen(showAppBar: false),
            RiwayatKesuburanScreen(showAppBar: false),
          ],
        ),
      ),
    );
  }
}