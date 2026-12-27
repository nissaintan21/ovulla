import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:ovulla/features/promil/jadwal_promil/screen/widgets/masa_subur/promil_intercourse_shared.dart';

class PromilVitaminItem {
  final String name;
  final String imageAsset;
  final String summary;
  final String fitFor;

  const PromilVitaminItem({
    required this.name,
    required this.imageAsset,
    required this.summary,
    required this.fitFor,
  });
}

const List<PromilVitaminItem> kPromilVitaminItems = [
  PromilVitaminItem(
    name: 'Asam Folat (B9)',
    imageAsset: 'assets/image/vit_folat.png',
    summary: 'Dukung sel telur & awal kehamilan.',
    fitFor: 'Cocok untuk persiapan promil awal.',
  ),
  PromilVitaminItem(
    name: 'Vitamin D3',
    imageAsset: 'assets/image/vit_d3.png',
    summary: 'Bantu keseimbangan hormon & ovulasi.',
    fitFor: 'Cocok jika jarang kena matahari pagi.',
  ),
  PromilVitaminItem(
    name: 'CoQ10',
    imageAsset: 'assets/image/vit_coq10.png',
    summary: 'Antioksidan energi sel telur & sperma.',
    fitFor: 'Cocok untuk jaga kualitas sel.',
  ),
  PromilVitaminItem(
    name: 'Zinc & Zat Besi',
    imageAsset: 'assets/image/vit_zinc.png',
    summary: 'Dukung hormon & kadar Hb darah.',
    fitFor: 'Cocok jika mudah lelah/Hb rendah.',
  ),
];

class PromilVitaminSection extends StatelessWidget {
  final bool isExpanded;
  final VoidCallback onToggle;
  final List<PromilVitaminItem> items;

  const PromilVitaminSection({
    super.key,
    required this.isExpanded,
    required this.onToggle,
    this.items = kPromilVitaminItems,
  });

  @override
  Widget build(BuildContext context) {
    const palette = PromilIntercoursePalette.vitamin;

    return PromilFramedExpandableCard(
      palette: palette,
      title: 'Vitamin Pendukung',
      subtitle: 'Geser untuk lihat vitamin promil & kecocokannya',
      isExpanded: isExpanded,
      onToggle: onToggle,
      child: SizedBox(
        height: 222,
        child: ListView.separated(
          scrollDirection: Axis.horizontal,
          physics: const BouncingScrollPhysics(),
          itemCount: items.length,
          separatorBuilder: (_, __) => const SizedBox(width: 10),
          itemBuilder: (context, i) => _VitaminHorizontalCard(
            item: items[i],
            accentColor: palette.accent,
            borderColor: palette.outerBorder.withValues(alpha: 0.5),
          ),
        ),
      ),
    );
  }
}

class _VitaminHorizontalCard extends StatelessWidget {
  final PromilVitaminItem item;
  final Color accentColor;
  final Color borderColor;

  const _VitaminHorizontalCard({
    required this.item,
    required this.accentColor,
    required this.borderColor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 196,
      padding: const EdgeInsets.all(11),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.86),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: borderColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: Container(
              height: 82,
              width: double.infinity,
              color: const Color(0xFFFFF8DC),
              child: Image.asset(
                item.imageAsset,
                fit: BoxFit.cover,
                errorBuilder: (_, __, ___) => Center(
                  child: Text(
                    'Foto Vitamin',
                    style: GoogleFonts.plusJakartaSans(
                      fontSize: 11.5,
                      fontWeight: FontWeight.w700,
                      color: accentColor,
                    ),
                  ),
                ),
              ),
            ),
          ),
          const SizedBox(height: 9),
          Text(
            item.name,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 13.5,
              fontWeight: FontWeight.w800,
              color: PromilIntercoursePalette.navy,
            ),
          ),
          const SizedBox(height: 3),
          Text(
            item.summary,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 11.5,
              height: 1.35,
              color: PromilIntercoursePalette.slateBlue,
            ),
          ),
          const Spacer(),
          Text(
            item.fitFor,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: GoogleFonts.plusJakartaSans(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              color: accentColor,
            ),
          ),
        ],
      ),
    );
  }
}