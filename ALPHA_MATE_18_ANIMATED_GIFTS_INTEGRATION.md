# Alpha Mate — 18 Animated Gifts Integration

This source package adds 18 animated gifts to the existing Unified Gift Catalog.

## Gift behavior
- Every new gift costs exactly 10,000 Coins.
- Each card uses its matching PNG thumbnail in the existing Fast Gift Drawer.
- Sending the selected gift uses its matching WebM animation through the existing `UniversalGiftPlayer` / `GiftAnimationOverlay` pipeline.
- Existing sticker gifts and all other catalog gifts remain intact.
- Existing Alpha Mate animated gifts are retained; the catalog now contains those existing gifts plus these 18 new entries.

## New gifts
- Phoenix Ascension — 10,000 Coins (`11562.png` + `11562.webm`)
- Ice Dragon — 10,000 Coins (`10653.png` + `10653.webm`)
- Royal Lion — 10,000 Coins (`10648.png` + `10648.webm`)
- Unicorn Princess — 10,000 Coins (`10622.png` + `10622.webm`)
- Blue Yeti — 10,000 Coins (`10592.png` + `10592.webm`)
- Teddy Bear — 10,000 Coins (`10586.png` + `10586.webm`)
- Rainbow Unicorn — 10,000 Coins (`10577.png` + `10577.webm`)
- Warrior Guardian — 10,000 Coins (`10583.png` + `10583.webm`)
- Golden Tiger — 10,000 Coins (`10604.png` + `10604.webm`)
- Lightning Whale — 10,000 Coins (`10615.png` + `10615.webm`)
- Love Fountain — 10,000 Coins (`9649.png` + `9649.webm`)
- Diamond Proposal — 10,000 Coins (`9643.png` + `9643.webm`)
- Royal Peacock — 10,000 Coins (`9646.png` + `9646.webm`)
- Royal Purple Car — 10,000 Coins (`9640.png` + `9640.webm`)
- Royal Helicopter — 10,000 Coins (`9655.png` + `9655.webm`)
- Golden Couple Dance — 10,000 Coins (`9652.png` + `9652.webm`)
- Neon Dance Duo — 10,000 Coins (`9658.png` + `9658.webm`)
- Fantasy Battle Stage — 10,000 Coins (`10580.png` + `10580.webm`)

## Deployment
1. Push the complete source ZIP contents to the same GitHub repository/branch used by the Alpha Mate frontend build.
2. Run the normal production build and Android sync/build pipeline. `public/assets/gifts/alphamate_18/` is copied into the generated web build during Vite build.
3. The official gift catalog is included in the app's local unified catalog and the existing admin auto-sync path. The existing verified admin account can publish missing catalog documents to Firestore using the current gift catalog sync.
4. Test one send for each of the 18 gifts in a real Party Room and confirm all room participants see the matching animation.

## Media note
The provided WebM files are VP9 videos and the PNGs are representative extracted frames. The source clips do not contain alpha transparency; the existing semi-transparent/soft-edge presentation is retained. Audio tracks are kept where present.
