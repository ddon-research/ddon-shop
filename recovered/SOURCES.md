# Recovered Shop Assets (`D:\ddon-shop\recovered`)

Files under `recovered/` are derived strictly from official Capcom assets: (1) Dragon's Dogma Online Season 3.4 PC client textures (`DDON_03040008/nativePC`), and (2) exact original Capcom shop banners and icons recovered verbatim by filename from archived wiki mirrors (`wikidot.7z`, `h1g-dd-on.7z`).
Original Wayback captures in `archive/` remain untouched.

- Client build: `03040008`
- Extractor: `ddon-client-explorer.exe`
- Tables: `base.arc -> base/etc/itemlist.ipa` (v68), `ui/gui_cmn.arc -> ui/00_message/common/item_name.gmd`
- Decoded item icons: **227**
- Composited item backgrounds: **3**

## Composited Item Background Tiles

Derived from archived `archive/common/img/item/bg/80.png`, `82.png` (for exact silhouette, bevel, and drop-shadow alpha) and `ui/gui_cmn.arc -> ui/00_common/icon_item_ID.tex`:

| File | Notes |
| :--- | :--- |
| `common/img/item/bg/83.png` | Silver/platinum grade tile (`82.png` curved highlight mask lifted to cool platinum-silver) |
| `common/img/item/bg/84.png` | Gold/ivory grade tile (`82.png` curved mask + `icon_item_ID.png` tile (1,2) gold tint) |
| `common/img/item/bg/85.png` | High gold grade tile (`80.png`/`82.png` mask + `icon_item_ID.png` tile (1,2) rich gold sheen) |

## Recovered Item Icons

| Shop Icon | Item Name | Matched Name ID | Icon No | Client Archive | Inner Texture | Source Page |
| :--- | :--- | ---: | ---: | :--- | :--- | :--- |
| `shop/img/payment/icon_lot1_007.png` | 退魔のソリッドスイング | 6851 | 884 | `ui/00_common/Item/ii000884.arc` | `ii000884/ui/00_common/Item/icon_wp302021_ID.tex` | `shop/payment/lot/10/index.html` |
| `shop/img/payment/icon_lot1_008.png` | 退魔のソウルランペイジ | 6855 | 993 | `ui/00_common/Item/ii000993.arc` | `ii000993/ui/00_common/Item/icon_wp308005_ID.tex` | `shop/payment/lot/11/index.html` |
| `shop/img/payment/icon_lot14_001.png` | 古種族戦士の鎧【雅】 | 20616 | 1172 | `ui/00_common/Item/ii001172.arc` | `ii001172/ui/00_common/Item/icon_ao270001_0_5_ID.tex` | `shop/payment/lot/14/index.html` |
| `shop/img/payment/icon_lot14_002.png` | 古種族戦士の鎧【零】 | 20621 | 1171 | `ui/00_common/Item/ii001171.arc` | `ii001171/ui/00_common/Item/icon_ao270001_0_4_ID.tex` | `shop/payment/lot/14/index.html` |
| `shop/img/payment/icon_lot14_003.png` | 執行者の聖鎧【紅蓮】 | 14179 | 1085 | `ui/00_common/Item/ii001085.arc` | `ii001085/ui/00_common/Item/icon_ab210072_0_04_ID.tex` | `shop/payment/lot/14/index.html` |
| `shop/img/payment/icon_lot14_004.png` | 執行者の聖衣【紅蓮】 | 15561 | 1114 | `ui/00_common/Item/ii001114.arc` | `ii001114/ui/00_common/Item/icon_wb240072_0_04_ID.tex` | `shop/payment/lot/14/index.html` |
| `shop/img/payment/icon_lot14_005.png` | 執行者のブーツ【紅蓮】 | 18241 | 1089 | `ui/00_common/Item/ii001089.arc` | `ii001089/ui/00_common/Item/icon_al230072_0_04_ID.tex` | `shop/payment/lot/14/index.html` |
| `shop/img/payment/icon_lot14_006.png` | 執行者の脚衣【紅蓮】 | 19304 | 1118 | `ui/00_common/Item/ii001118.arc` | `ii001118/ui/00_common/Item/icon_wl250072_0_04_ID.tex` | `shop/payment/lot/14/index.html` |
| `shop/img/payment/icon_lot15_001.png` | 古種族少女の服【雅】 | 20656 | 1182 | `ui/00_common/Item/ii001182.arc` | `ii001182/ui/00_common/Item/icon_ao270005_0_5_ID.tex` | `shop/payment/lot/15/index.html` |
| `shop/img/payment/icon_lot15_002.png` | 古種族少女の服【零】 | 20661 | 1181 | `ui/00_common/Item/ii001181.arc` | `ii001181/ui/00_common/Item/icon_ao270005_0_4_ID.tex` | `shop/payment/lot/15/index.html` |
| `shop/img/payment/icon_lot2_001.png` | 邪印のモーニングスター | 5626 | 838 | `ui/00_common/Item/ii000838.arc` | `ii000838/ui/00_common/Item/icon_wp300021_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot2_002.png` | 邪印のヴァインストーク | 5716 | 960 | `ui/00_common/Item/ii000960.arc` | `ii000960/ui/00_common/Item/icon_wp306017_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot2_003.png` | 邪印のカーストゥーム | 5681 | 892 | `ui/00_common/Item/ii000892.arc` | `ii000892/ui/00_common/Item/icon_wp303002_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot2_004.png` | 邪印のブラッドスタッフ | 5751 | 1014 | `ui/00_common/Item/ii001014.arc` | `ii001014/ui/00_common/Item/icon_wp310005_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot2_005.png` | 邪印のレラジェケーン | 5766 | 1032 | `ui/00_common/Item/ii001032.arc` | `ii001032/ui/00_common/Item/icon_wp311004_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot2_006.png` | 邪印のスパートゥリア | 5696 | 925 | `ui/00_common/Item/ii000925.arc` | `ii000925/ui/00_common/Item/icon_wp305002_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot2_007.png` | 邪印のソウルランペイジ | 5731 | 993 | `ui/00_common/Item/ii000993.arc` | `ii000993/ui/00_common/Item/icon_wp308005_ID.tex` | `shop/payment/lot/2/index.html` |
| `shop/img/payment/icon_lot22_001.png` | サルヴェーションソード | 6888 | 1224 | `ui/00_common/Item/ii001224.arc` | `ii001224/ui/00_common/Item/icon_wp300044_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_002.png` | サルヴェーションブレード | 6900 | 1228 | `ui/00_common/Item/ii001228.arc` | `ii001228/ui/00_common/Item/icon_wp302042_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_003.png` | サルヴェーションガード | 6912 | 1236 | `ui/00_common/Item/ii001236.arc` | `ii001236/ui/00_common/Item/icon_wp303027_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_004.png` | サルヴェーションダガー | 6924 | 1246 | `ui/00_common/Item/ii001246.arc` | `ii001246/ui/00_common/Item/icon_wp305025_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_005.png` | サルヴェーションボウ | 6936 | 1254 | `ui/00_common/Item/ii001254.arc` | `ii001254/ui/00_common/Item/icon_wp306034_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_006.png` | サルヴェーションガントレット | 6948 | 1256 | `ui/00_common/Item/ii001256.arc` | `ii001256/ui/00_common/Item/icon_wp307023_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_007.png` | サルヴェーションスペル | 6960 | 1258 | `ui/00_common/Item/ii001258.arc` | `ii001258/ui/00_common/Item/icon_wp308026_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_008.png` | サルヴェーションスタッフ | 6972 | 1260 | `ui/00_common/Item/ii001260.arc` | `ii001260/ui/00_common/Item/icon_wp310028_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot22_009.png` | サルヴェーションワンズ | 6984 | 1262 | `ui/00_common/Item/ii001262.arc` | `ii001262/ui/00_common/Item/icon_wp311025_ID.tex` | `shop/payment/lot/22/index.html` |
| `shop/img/payment/icon_lot25_001.png` | 銀灰の水着【上】 | 15624 | 1442 | `ui/00_common/Item/ii001442.arc` | `ii001442/ui/00_common/Item/icon_wb240022_0_04_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_002.png` | 銀灰の水着【下】 | 19365 | 1448 | `ui/00_common/Item/ii001448.arc` | `ii001448/ui/00_common/Item/icon_wl250022_04_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_003.png` | 紫紺の水着【上】 | 15622 | 1440 | `ui/00_common/Item/ii001440.arc` | `ii001440/ui/00_common/Item/icon_wb240022_0_02_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_004.png` | 紫紺の水着【下】 | 19363 | 1446 | `ui/00_common/Item/ii001446.arc` | `ii001446/ui/00_common/Item/icon_wl250022_02_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_005.png` | 翠緑の水着【上】 | 15620 | 1438 | `ui/00_common/Item/ii001438.arc` | `ii001438/ui/00_common/Item/icon_wb240022_0_00_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_006.png` | 翠緑の水着【下】 | 19361 | 1444 | `ui/00_common/Item/ii001444.arc` | `ii001444/ui/00_common/Item/icon_wl250022_00_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_007.png` | 夜闇の水着【上】 | 15623 | 1441 | `ui/00_common/Item/ii001441.arc` | `ii001441/ui/00_common/Item/icon_wb240022_0_03_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_008.png` | 夜闇の水着【下】 | 19364 | 1447 | `ui/00_common/Item/ii001447.arc` | `ii001447/ui/00_common/Item/icon_wl250022_03_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_009.png` | 夕陽の水着【上】 | 15625 | 1443 | `ui/00_common/Item/ii001443.arc` | `ii001443/ui/00_common/Item/icon_wb240022_0_05_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_010.png` | 夕陽の水着【下】 | 19366 | 1449 | `ui/00_common/Item/ii001449.arc` | `ii001449/ui/00_common/Item/icon_wl250022_05_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_011.png` | 藍青の水着【上】 | 15621 | 1439 | `ui/00_common/Item/ii001439.arc` | `ii001439/ui/00_common/Item/icon_wb240022_0_01_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot25_012.png` | 藍青の水着【下】 | 19362 | 1445 | `ui/00_common/Item/ii001445.arc` | `ii001445/ui/00_common/Item/icon_wl250022_01_ID.tex` | `shop/payment/lot/54/index.html` |
| `shop/img/payment/icon_lot27_001.png` | 豪傑のチンクエディア | 6893 | 828 | `ui/00_common/Item/ii000828.arc` | `ii000828/ui/00_common/Item/icon_wp300011_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_002.png` | 豪傑のディナスティス | 6905 | 866 | `ui/00_common/Item/ii000866.arc` | `ii000866/ui/00_common/Item/icon_wp302003_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_003.png` | 豪傑のタワーシールド | 6917 | 907 | `ui/00_common/Item/ii000907.arc` | `ii000907/ui/00_common/Item/icon_wp303017_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_004.png` | 豪傑のスピアーダガー | 6929 | 932 | `ui/00_common/Item/ii000932.arc` | `ii000932/ui/00_common/Item/icon_wp305009_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_005.png` | 豪傑のスターディネス | 6941 | 957 | `ui/00_common/Item/ii000957.arc` | `ii000957/ui/00_common/Item/icon_wp306014_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_006.png` | 豪傑のデュアルハンズ | 6953 | 973 | `ui/00_common/Item/ii000973.arc` | `ii000973/ui/00_common/Item/icon_wp307006_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_007.png` | 豪傑のシャープストリング | 6965 | 996 | `ui/00_common/Item/ii000996.arc` | `ii000996/ui/00_common/Item/icon_wp308008_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_008.png` | 豪傑のコランダムケイン | 6977 | 1020 | `ui/00_common/Item/ii001020.arc` | `ii001020/ui/00_common/Item/icon_wp310011_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_009.png` | 豪傑のソートワンズ | 6989 | 1038 | `ui/00_common/Item/ii001038.arc` | `ii001038/ui/00_common/Item/icon_wp311010_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_010.png` | 執行者の聖鎧【月花】 | 14184 | 1083 | `ui/00_common/Item/ii001083.arc` | `ii001083/ui/00_common/Item/icon_ab210072_0_01_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_011.png` | 執行者の聖衣【月花】 | 15566 | 1112 | `ui/00_common/Item/ii001112.arc` | `ii001112/ui/00_common/Item/icon_wb240072_0_01_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_012.png` | 執行者のブーツ【月花】 | 18246 | 1087 | `ui/00_common/Item/ii001087.arc` | `ii001087/ui/00_common/Item/icon_al230072_0_01_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot27_013.png` | 執行者の脚衣【月花】 | 19309 | 1116 | `ui/00_common/Item/ii001116.arc` | `ii001116/ui/00_common/Item/icon_wl250072_0_01_ID.tex` | `shop/payment/lot/27/index.html` |
| `shop/img/payment/icon_lot37_001.png` | オブシディアンセイヴァー | 6894 | 1224 | `ui/00_common/Item/ii001224.arc` | `ii001224/ui/00_common/Item/icon_wp300044_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_002.png` | オブシディアンシールド | 10762 | 1226 | `ui/00_common/Item/ii001226.arc` | `ii001226/ui/00_common/Item/icon_wp301024_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_003.png` | オブシディアンブレード | 6906 | 1228 | `ui/00_common/Item/ii001228.arc` | `ii001228/ui/00_common/Item/icon_wp302042_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_004.png` | オブシディアンガード | 6918 | 1236 | `ui/00_common/Item/ii001236.arc` | `ii001236/ui/00_common/Item/icon_wp303027_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_005.png` | オブシディアンロッド | 10772 | 1244 | `ui/00_common/Item/ii001244.arc` | `ii001244/ui/00_common/Item/icon_wp304024_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_006.png` | オブシディアンダガー | 6930 | 1246 | `ui/00_common/Item/ii001246.arc` | `ii001246/ui/00_common/Item/icon_wp305025_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_007.png` | オブシディアンボウ | 6942 | 1254 | `ui/00_common/Item/ii001254.arc` | `ii001254/ui/00_common/Item/icon_wp306034_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_008.png` | オブシディアンガントレット | 6954 | 1256 | `ui/00_common/Item/ii001256.arc` | `ii001256/ui/00_common/Item/icon_wp307023_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_009.png` | オブシディアンスペル | 6966 | 1258 | `ui/00_common/Item/ii001258.arc` | `ii001258/ui/00_common/Item/icon_wp308026_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_010.png` | オブシディアンスタッフ | 6978 | 1260 | `ui/00_common/Item/ii001260.arc` | `ii001260/ui/00_common/Item/icon_wp310028_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot37_011.png` | オブシディアンワンズ | 6990 | 1262 | `ui/00_common/Item/ii001262.arc` | `ii001262/ui/00_common/Item/icon_wp311025_ID.tex` | `shop/payment/lot/37/index.html` |
| `shop/img/payment/icon_lot41_001.png` | 遺宝のレイスソード | 6899 | 825 | `ui/00_common/Item/ii000825.arc` | `ii000825/ui/00_common/Item/icon_wp300008_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_002.png` | 遺宝のセイビングソード | 6911 | 873 | `ui/00_common/Item/ii000873.arc` | `ii000873/ui/00_common/Item/icon_wp302010_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_003.png` | 遺宝のヘキサシールド | 6923 | 900 | `ui/00_common/Item/ii000900.arc` | `ii000900/ui/00_common/Item/icon_wp303010_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_004.png` | 遺宝のライジングダガー | 6935 | 942 | `ui/00_common/Item/ii000942.arc` | `ii000942/ui/00_common/Item/icon_wp305019_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_005.png` | 遺宝のウイングボウ | 6947 | 945 | `ui/00_common/Item/ii000945.arc` | `ii000945/ui/00_common/Item/icon_wp306002_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_006.png` | 遺宝のカバードアーム | 6959 | 972 | `ui/00_common/Item/ii000972.arc` | `ii000972/ui/00_common/Item/icon_wp307005_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_007.png` | 遺宝のツインスペル | 6971 | 1006 | `ui/00_common/Item/ii001006.arc` | `ii001006/ui/00_common/Item/icon_wp308018_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_008.png` | 遺宝のトライキャスター | 6983 | 1012 | `ui/00_common/Item/ii001012.arc` | `ii001012/ui/00_common/Item/icon_wp310003_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_009.png` | 遺宝のハートワンズ | 6995 | 1036 | `ui/00_common/Item/ii001036.arc` | `ii001036/ui/00_common/Item/icon_wp311008_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_010.png` | 執行者の聖鎧【闇夜】 | 14185 | 1084 | `ui/00_common/Item/ii001084.arc` | `ii001084/ui/00_common/Item/icon_ab210072_0_03_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_011.png` | 執行者の聖衣【闇夜】 | 15567 | 1113 | `ui/00_common/Item/ii001113.arc` | `ii001113/ui/00_common/Item/icon_wb240072_0_03_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_012.png` | 執行者のブーツ【闇夜】 | 18247 | 1088 | `ui/00_common/Item/ii001088.arc` | `ii001088/ui/00_common/Item/icon_al230072_0_03_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot41_013.png` | 執行者の脚衣【闇夜】 | 19310 | 1117 | `ui/00_common/Item/ii001117.arc` | `ii001117/ui/00_common/Item/icon_wl250072_0_03_ID.tex` | `shop/payment/lot/41/index.html` |
| `shop/img/payment/icon_lot44_001.png` | アリズンズディフィーター | 7506 | 1613 | `ui/00_common/Item/ii001613.arc` | `ii001613/ui/00_common/Item/icon_wp300049_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_002.png` | アリズンズリペーラー | 10857 | 1621 | `ui/00_common/Item/ii001621.arc` | `ii001621/ui/00_common/Item/icon_wp301030_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_003.png` | アリズンズセイバー | 7526 | 1629 | `ui/00_common/Item/ii001629.arc` | `ii001629/ui/00_common/Item/icon_wp302047_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_004.png` | アリズンズアブソーバー | 7546 | 1637 | `ui/00_common/Item/ii001637.arc` | `ii001637/ui/00_common/Item/icon_wp303032_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_005.png` | アリズンズインダクター | 10867 | 1645 | `ui/00_common/Item/ii001645.arc` | `ii001645/ui/00_common/Item/icon_wp304029_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_006.png` | アリズンズクリーヴァー | 7566 | 1653 | `ui/00_common/Item/ii001653.arc` | `ii001653/ui/00_common/Item/icon_wp305032_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_007.png` | アリズンズピアサー | 7586 | 1661 | `ui/00_common/Item/ii001661.arc` | `ii001661/ui/00_common/Item/icon_wp306039_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_008.png` | アリズンズシーザー | 7606 | 1666 | `ui/00_common/Item/ii001666.arc` | `ii001666/ui/00_common/Item/icon_wp307028_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_009.png` | アリズンズディスターバー | 7626 | 1675 | `ui/00_common/Item/ii001675.arc` | `ii001675/ui/00_common/Item/icon_wp308032_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_010.png` | アリズンズディスペラー | 7646 | 1387 | `ui/00_common/Item/ii001387.arc` | `ii001387/ui/00_common/Item/icon_wp310033_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_011.png` | アリズンズアニヒレイター | 7666 | 1690 | `ui/00_common/Item/ii001690.arc` | `ii001690/ui/00_common/Item/icon_wp311031_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot44_012.png` | アリズンズペネトレイター | 7686 | 1707 | `ui/00_common/Item/ii001707.arc` | `ii001707/ui/00_common/Item/icon_wp312014_ID.tex` | `shop/payment/lot/44/index.html` |
| `shop/img/payment/icon_lot45_001.png` | 騎士団長の鎧【零】 | 20753 | 1603 | `ui/00_common/Item/ii001603.arc` | `ii001603/ui/00_common/Item/icon_ao270014_m_0_3_ID.tex` | `shop/payment/lot/45/index.html` |
| `shop/img/payment/icon_lot45_002.png` | 騎士団長の鎧【雅】 | 20748 | 1602 | `ui/00_common/Item/ii001602.arc` | `ii001602/ui/00_common/Item/icon_ao270014_m_0_1_ID.tex` | `shop/payment/lot/45/index.html` |
| `shop/img/payment/icon_lot46_001.png` | 副団長の装束【零】 | 20763 | 1601 | `ui/00_common/Item/ii001601.arc` | `ii001601/ui/00_common/Item/icon_ao270014_f_0_3_ID.tex` | `shop/payment/lot/46/index.html` |
| `shop/img/payment/icon_lot46_002.png` | 副団長の装束【雅】 | 20758 | 1600 | `ui/00_common/Item/ii001600.arc` | `ii001600/ui/00_common/Item/icon_ao270014_f_0_1_ID.tex` | `shop/payment/lot/46/index.html` |
| `shop/img/payment/icon_lot48_001.png` | スピアオブラディアンス | 7691 | 1706 | `ui/00_common/Item/ii001706.arc` | `ii001706/ui/00_common/Item/icon_wp312013_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_002.png` | ソードオブラディアンス | 7511 | 1612 | `ui/00_common/Item/ii001612.arc` | `ii001612/ui/00_common/Item/icon_wp300048_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_003.png` | ブレードオブラディアンス | 7531 | 1628 | `ui/00_common/Item/ii001628.arc` | `ii001628/ui/00_common/Item/icon_wp302046_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_004.png` | ウォールオブラディアンス | 7551 | 1636 | `ui/00_common/Item/ii001636.arc` | `ii001636/ui/00_common/Item/icon_wp303031_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_005.png` | ダガーオブラディアンス | 7571 | 1652 | `ui/00_common/Item/ii001652.arc` | `ii001652/ui/00_common/Item/icon_wp305031_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_006.png` | ボウオブラディアンス | 7591 | 1660 | `ui/00_common/Item/ii001660.arc` | `ii001660/ui/00_common/Item/icon_wp306038_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_007.png` | ハンズオブラディアンス | 7611 | 1665 | `ui/00_common/Item/ii001665.arc` | `ii001665/ui/00_common/Item/icon_wp307027_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_008.png` | スペルオブラディアンス | 7631 | 1674 | `ui/00_common/Item/ii001674.arc` | `ii001674/ui/00_common/Item/icon_wp308031_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_009.png` | スタッフオブラディアンス | 7651 | 1682 | `ui/00_common/Item/ii001682.arc` | `ii001682/ui/00_common/Item/icon_wp310032_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_010.png` | ワンズオブラディアンス | 7671 | 1689 | `ui/00_common/Item/ii001689.arc` | `ii001689/ui/00_common/Item/icon_wp311030_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_011.png` | シールドオブラディアンス | 10862 | 1620 | `ui/00_common/Item/ii001620.arc` | `ii001620/ui/00_common/Item/icon_wp301029_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot48_012.png` | ロッドオブラディアンス | 10872 | 1644 | `ui/00_common/Item/ii001644.arc` | `ii001644/ui/00_common/Item/icon_wp304028_ID.tex` | `shop/payment/lot/48/index.html` |
| `shop/img/payment/icon_lot49_001.png` | 古種族戦士の鎧 | 20780 | 1582 | `ui/00_common/Item/ii001582.arc` | `ii001582/ui/00_common/Item/icon_ao270001_0_20_ID.tex` | `shop/payment/lot/49/index.html` |
| `shop/img/payment/icon_lot49_002.png` | 古種族戦士の鎧【麗】 | 20785 | 1583 | `ui/00_common/Item/ii001583.arc` | `ii001583/ui/00_common/Item/icon_ao270001_0_3_ID.tex` | `shop/payment/lot/49/index.html` |
| `shop/img/payment/icon_lot5_001.png` | ドラゴンズドグマ | 5611 | 1120 | `ui/00_common/Item/ii001120.arc` | `ii001120/ui/00_common/Item/icon_wp300030_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_003.png` | ドラゴンズドグマギガ | 5661 | 1137 | `ui/00_common/Item/ii001137.arc` | `ii001137/ui/00_common/Item/icon_wp302028_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_004.png` | ドラゴンズスケイル | 5671 | 1138 | `ui/00_common/Item/ii001138.arc` | `ii001138/ui/00_common/Item/icon_wp303020_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_005.png` | クリスナーガアーテリー | 5686 | 1142 | `ui/00_common/Item/ii001142.arc` | `ii001142/ui/00_common/Item/icon_wp305021_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_006.png` | ドラゴンズボウ | 5706 | 1143 | `ui/00_common/Item/ii001143.arc` | `ii001143/ui/00_common/Item/icon_wp306024_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_007.png` | ドラゴンズスペル | 5726 | 1146 | `ui/00_common/Item/ii001146.arc` | `ii001146/ui/00_common/Item/icon_wp308022_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_008.png` | ドラゴンズスタッフ | 5741 | 1147 | `ui/00_common/Item/ii001147.arc` | `ii001147/ui/00_common/Item/icon_wp310020_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_009.png` | ドラゴンズワンズ | 5756 | 1155 | `ui/00_common/Item/ii001155.arc` | `ii001155/ui/00_common/Item/icon_wp311020_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_010.png` | ドラゴンズトール | 5616 | 1121 | `ui/00_common/Item/ii001121.arc` | `ii001121/ui/00_common/Item/icon_wp300036_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_011.png` | ドラゴンズシールド | 10536 | 1129 | `ui/00_common/Item/ii001129.arc` | `ii001129/ui/00_common/Item/icon_wp301016_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_012.png` | ドラゴンズハウル | 10586 | 1140 | `ui/00_common/Item/ii001140.arc` | `ii001140/ui/00_common/Item/icon_wp304016_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_013.png` | ドラゴンズヘッド | 5802 | 1168 | `ui/00_common/Item/ii001168.arc` | `ii001168/ui/00_common/Item/icon_wp302034_ID.tex` | `shop/payment/lot/12/index.html` |
| `shop/img/payment/icon_lot5_014.png` | アルケミーシーザー | 6271 | 1145 | `ui/00_common/Item/ii001145.arc` | `ii001145/ui/00_common/Item/icon_wp307022_ID.tex` | `shop/payment/lot/13/index.html` |
| `shop/img/payment/icon_lot50_001.png` | 古種族少女の服 | 20790 | 1585 | `ui/00_common/Item/ii001585.arc` | `ii001585/ui/00_common/Item/icon_ao270005_0_20_ID.tex` | `shop/payment/lot/50/index.html` |
| `shop/img/payment/icon_lot50_002.png` | 古種族少女の服【麗】 | 20795 | 1586 | `ui/00_common/Item/ii001586.arc` | `ii001586/ui/00_common/Item/icon_ao270005_0_3_ID.tex` | `shop/payment/lot/50/index.html` |
| `shop/img/payment/icon_lot52_armor0.png` | ジャスティス学園 一文字伐A | 20810 | 1834 | `ui/00_common/Item/ii001834.arc` | `ii001834/ui/00_common/Item/icon_ao270029_0_ID.tex` | `shop/payment/lot/52/index.html` |
| `shop/img/payment/icon_lot52_armor1.png` | ジャスティス学園 一文字伐B | 20815 | 1841 | `ui/00_common/Item/ii001841.arc` | `ii001841/ui/00_common/Item/icon_ao270029_1_ID.tex` | `shop/payment/lot/52/index.html` |
| `shop/img/payment/icon_lot52_armor2.png` | ジャスティス学園 若葉ひなたA | 20820 | 1835 | `ui/00_common/Item/ii001835.arc` | `ii001835/ui/00_common/Item/icon_ao270030_0_ID.tex` | `shop/payment/lot/52/index.html` |
| `shop/img/payment/icon_lot52_armor3.png` | ジャスティス学園 若葉ひなたB | 20825 | 1842 | `ui/00_common/Item/ii001842.arc` | `ii001842/ui/00_common/Item/icon_ao270030_1_ID.tex` | `shop/payment/lot/52/index.html` |
| `shop/img/payment/icon_lot53_001.png` | 魅惑の水着・上【銀灰】 | 15716 | 2066 | `ui/00_common/Item/ii002066.arc` | `ii002066/ui/00_common/Item/icon_wb240023_0_04_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_002.png` | 魅惑の水着・下【銀灰】 | 19457 | 2073 | `ui/00_common/Item/ii002073.arc` | `ii002073/ui/00_common/Item/icon_wl250023_0_04_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_003.png` | 魅惑の水着・上【紫紺】 | 15714 | 2064 | `ui/00_common/Item/ii002064.arc` | `ii002064/ui/00_common/Item/icon_wb240023_0_02_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_004.png` | 魅惑の水着・下【紫紺】 | 19455 | 2071 | `ui/00_common/Item/ii002071.arc` | `ii002071/ui/00_common/Item/icon_wl250023_0_02_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_005.png` | 魅惑の水着・下【翠緑】 | 19453 | 2069 | `ui/00_common/Item/ii002069.arc` | `ii002069/ui/00_common/Item/icon_wl250023_0_00_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_006.png` | 魅惑の水着・上【翠緑】 | 15712 | 2062 | `ui/00_common/Item/ii002062.arc` | `ii002062/ui/00_common/Item/icon_wb240023_0_00_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_007.png` | 魅惑の水着・上【夜闇】 | 15715 | 2065 | `ui/00_common/Item/ii002065.arc` | `ii002065/ui/00_common/Item/icon_wb240023_0_03_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_008.png` | 魅惑の水着・下【夜闇】 | 19456 | 2072 | `ui/00_common/Item/ii002072.arc` | `ii002072/ui/00_common/Item/icon_wl250023_0_03_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_009.png` | 魅惑の水着・上【夕陽】 | 15717 | 2067 | `ui/00_common/Item/ii002067.arc` | `ii002067/ui/00_common/Item/icon_wb240023_0_05_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_010.png` | 魅惑の水着・下【夕陽】 | 19458 | 2074 | `ui/00_common/Item/ii002074.arc` | `ii002074/ui/00_common/Item/icon_wl250023_0_05_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_011.png` | 魅惑の水着・上【藍青】 | 15713 | 2063 | `ui/00_common/Item/ii002063.arc` | `ii002063/ui/00_common/Item/icon_wb240023_0_01_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot53_012.png` | 魅惑の水着・下【藍青】 | 19454 | 2070 | `ui/00_common/Item/ii002070.arc` | `ii002070/ui/00_common/Item/icon_wl250023_0_01_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_lot55_001.png` | エッジオブバンガード | 8789 | 2122 | `ui/00_common/Item/ii002122.arc` | `ii002122/ui/00_common/Item/icon_wp300060_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_002.png` | アロウオブバンガード | 8790 | 2152 | `ui/00_common/Item/ii002152.arc` | `ii002152/ui/00_common/Item/icon_wp306049_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_003.png` | ウォールオブバンガード | 8791 | 2137 | `ui/00_common/Item/ii002137.arc` | `ii002137/ui/00_common/Item/icon_wp303044_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_004.png` | スタッフオブバンガード | 8792 | 2161 | `ui/00_common/Item/ii002161.arc` | `ii002161/ui/00_common/Item/icon_wp310043_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_005.png` | ダガーオブバンガード | 8793 | 2151 | `ui/00_common/Item/ii002151.arc` | `ii002151/ui/00_common/Item/icon_wp305045_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_006.png` | ワンズオブバンガード | 8794 | 2168 | `ui/00_common/Item/ii002168.arc` | `ii002168/ui/00_common/Item/icon_wp311042_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_007.png` | スペルオブバンガード | 8795 | 2160 | `ui/00_common/Item/ii002160.arc` | `ii002160/ui/00_common/Item/icon_wp308043_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_008.png` | ブレイドオブバンガード | 8796 | 2136 | `ui/00_common/Item/ii002136.arc` | `ii002136/ui/00_common/Item/icon_wp302059_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_009.png` | ハンズオブバンガード | 8797 | 2159 | `ui/00_common/Item/ii002159.arc` | `ii002159/ui/00_common/Item/icon_wp307040_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_010.png` | ランスオブバンガード | 8798 | 2169 | `ui/00_common/Item/ii002169.arc` | `ii002169/ui/00_common/Item/icon_wp312024_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_011.png` | シールドオブバンガード | 11024 | 2129 | `ui/00_common/Item/ii002129.arc` | `ii002129/ui/00_common/Item/icon_wp301040_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot55_012.png` | ロッドオブバンガード | 11026 | 2144 | `ui/00_common/Item/ii002144.arc` | `ii002144/ui/00_common/Item/icon_wp304041_ID.tex` | `shop/payment/lot/55/index.html` |
| `shop/img/payment/icon_lot6_001.png` | 放蕩覚者の服【雅】 | 20606 | 1170 | `ui/00_common/Item/ii001170.arc` | `ii001170/ui/00_common/Item/icon_ao270000_0_5_ID.tex` | `shop/payment/lot/6/index.html` |
| `shop/img/payment/icon_lot6_002.png` | 放蕩覚者の服【零】 | 20611 | 1169 | `ui/00_common/Item/ii001169.arc` | `ii001169/ui/00_common/Item/icon_ao270000_0_4_ID.tex` | `shop/payment/lot/6/index.html` |
| `shop/img/payment/icon_lot61_001.png` | ヴィルトゥオーソアーマー | 15076 | 1921 | `ui/00_common/Item/ii001921.arc` | `ii001921/ui/00_common/Item/icon_ab210097_1_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_002.png` | ヴィルトゥオーソウェア | 15776 | 2016 | `ui/00_common/Item/ii002016.arc` | `ii002016/ui/00_common/Item/icon_wb240097_0_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_003.png` | ヴィルトゥオーソグローブ | 17216 | 1908 | `ui/00_common/Item/ii001908.arc` | `ii001908/ui/00_common/Item/icon_aa200097_1_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_004.png` | ヴィルトゥオーソキュイス | 18825 | 1955 | `ui/00_common/Item/ii001955.arc` | `ii001955/ui/00_common/Item/icon_al230097_0_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_005.png` | ヴィルトゥオーソレッグス | 19520 | 2023 | `ui/00_common/Item/ii002023.arc` | `ii002023/ui/00_common/Item/icon_wl250097_0_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_006.png` | ヴィルトゥオーソヘルム | 12804 | 2372 | `ui/00_common/Item/ii002372.arc` | `ii002372/ui/00_common/Item/icon_ah220066_0_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_007.png` | ヴィルトゥオーソマント | 20182 | 2371 | `ui/00_common/Item/ii002371.arc` | `ii002371/ui/00_common/Item/icon_ac260103_0_01_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot61_008.png` | カスタムメイドサービス券 | 428 | 2092 | `ui/00_common/Item/ii002092.arc` | `ii002092/ui/00_common/Item/icon_item000019_ID.tex` | `shop/payment/lot/61/index.html` |
| `shop/img/payment/icon_lot62_001.png` | ソードオブストライフ | 8829 | 1610 | `ui/00_common/Item/ii001610.arc` | `ii001610/ui/00_common/Item/icon_wp300034_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_002.png` | ボウオブストライフ | 8830 | 1658 | `ui/00_common/Item/ii001658.arc` | `ii001658/ui/00_common/Item/icon_wp306030_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_003.png` | ウォールオブストライフ | 8831 | 1634 | `ui/00_common/Item/ii001634.arc` | `ii001634/ui/00_common/Item/icon_wp303023_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_004.png` | スタッフオブストライフ | 8832 | 1680 | `ui/00_common/Item/ii001680.arc` | `ii001680/ui/00_common/Item/icon_wp310024_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_005.png` | クロウオブストライフ | 8833 | 1649 | `ui/00_common/Item/ii001649.arc` | `ii001649/ui/00_common/Item/icon_wp305023_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_006.png` | ワンズオブストライフ | 8834 | 1686 | `ui/00_common/Item/ii001686.arc` | `ii001686/ui/00_common/Item/icon_wp311023_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_007.png` | スペルオブストライフ | 8835 | 1672 | `ui/00_common/Item/ii001672.arc` | `ii001672/ui/00_common/Item/icon_wp308024_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_008.png` | ブレイドオブストライフ | 8836 | 1626 | `ui/00_common/Item/ii001626.arc` | `ii001626/ui/00_common/Item/icon_wp302032_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_009.png` | アームオブストライフ | 8837 | 981 | `ui/00_common/Item/ii000981.arc` | `ii000981/ui/00_common/Item/icon_wp307014_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot62_010.png` | ランスオブストライフ | 8838 | 1705 | `ui/00_common/Item/ii001705.arc` | `ii001705/ui/00_common/Item/icon_wp312012_ID.tex` | `shop/payment/lot/62/index.html` |
| `shop/img/payment/icon_lot63_001.png` | 至高・神官見習いの服【華】 | 20894 | 1966 | `ui/00_common/Item/ii001966.arc` | `ii001966/ui/00_common/Item/icon_ao270012_0_0_ID.tex` | `shop/payment/lot/63/index.html` |
| `shop/img/payment/icon_lot63_002.png` | 至高・神官見習いの服【源】 | 20893 | 1967 | `ui/00_common/Item/ii001967.arc` | `ii001967/ui/00_common/Item/icon_ao270012_0_20_ID.tex` | `shop/payment/lot/63/index.html` |
| `shop/img/payment/icon_lot64_001.png` | 至高・おてんば覚者の服【華】 | 20896 | 1968 | `ui/00_common/Item/ii001968.arc` | `ii001968/ui/00_common/Item/icon_ao270013_0_0_ID.tex` | `shop/payment/lot/64/index.html` |
| `shop/img/payment/icon_lot64_002.png` | 至高・おてんば覚者の服【源】 | 20895 | 1969 | `ui/00_common/Item/ii001969.arc` | `ii001969/ui/00_common/Item/icon_ao270013_0_20_ID.tex` | `shop/payment/lot/64/index.html` |
| `shop/img/payment/icon_lot65_001.png` | エッジオブケントニス | 8946 | 2298 | `ui/00_common/Item/ii002298.arc` | `ii002298/ui/00_common/Item/icon_wp300061_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_002.png` | ボウオブケントニス | 9166 | 2323 | `ui/00_common/Item/ii002323.arc` | `ii002323/ui/00_common/Item/icon_wp306050_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_003.png` | ウォールオブケントニス | 9056 | 2311 | `ui/00_common/Item/ii002311.arc` | `ii002311/ui/00_common/Item/icon_wp303045_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_004.png` | スタッフオブケントニス | 9331 | 2335 | `ui/00_common/Item/ii002335.arc` | `ii002335/ui/00_common/Item/icon_wp310044_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_005.png` | クロウオブケントニス | 9111 | 2319 | `ui/00_common/Item/ii002319.arc` | `ii002319/ui/00_common/Item/icon_wp305046_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_006.png` | ワンズオブケントニス | 9386 | 2339 | `ui/00_common/Item/ii002339.arc` | `ii002339/ui/00_common/Item/icon_wp311043_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_007.png` | スペルオブケントニス | 9276 | 2331 | `ui/00_common/Item/ii002331.arc` | `ii002331/ui/00_common/Item/icon_wp308044_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_008.png` | セイバーオブケントニス | 9001 | 2306 | `ui/00_common/Item/ii002306.arc` | `ii002306/ui/00_common/Item/icon_wp302060_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_009.png` | ハンズオブケントニス | 9221 | 2327 | `ui/00_common/Item/ii002327.arc` | `ii002327/ui/00_common/Item/icon_wp307041_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_010.png` | ランスオブケントニス | 9441 | 2344 | `ui/00_common/Item/ii002344.arc` | `ii002344/ui/00_common/Item/icon_wp312025_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_011.png` | サイフオブケントニス | 9539 | 2361 | `ui/00_common/Item/ii002361.arc` | `ii002361/ui/00_common/Item/icon_wp314013_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_012.png` | シールドオブケントニス | 11055 | 2302 | `ui/00_common/Item/ii002302.arc` | `ii002302/ui/00_common/Item/icon_wp301041_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot65_013.png` | ロッドオブケントニス | 11106 | 2315 | `ui/00_common/Item/ii002315.arc` | `ii002315/ui/00_common/Item/icon_wp304042_ID.tex` | `shop/payment/lot/65/index.html` |
| `shop/img/payment/icon_lot66_001.png` | 至高・若き智将の戦装束【零】 | 20897 | 2272 | `ui/00_common/Item/ii002272.arc` | `ii002272/ui/00_common/Item/icon_ao270017_0_3_ID.tex` | `shop/payment/lot/66/index.html` |
| `shop/img/payment/icon_lot66_002.png` | 至高・若き智将の戦装束【闇】 | 20898 | 2273 | `ui/00_common/Item/ii002273.arc` | `ii002273/ui/00_common/Item/icon_ao270017_0_4_ID.tex` | `shop/payment/lot/66/index.html` |
| `shop/img/payment/icon_lot67_001.png` | 至高・赤き猛将の戦鎧【零】 | 20899 | 2274 | `ui/00_common/Item/ii002274.arc` | `ii002274/ui/00_common/Item/icon_ao270018_0_3_ID.tex` | `shop/payment/lot/67/index.html` |
| `shop/img/payment/icon_lot67_002.png` | 至高・赤き猛将の戦鎧【闇】 | 20900 | 2275 | `ui/00_common/Item/ii002275.arc` | `ii002275/ui/00_common/Item/icon_ao270018_0_4_ID.tex` | `shop/payment/lot/67/index.html` |
| `shop/img/payment/icon_lot7_001.png` | 乙女の戦装束【雅】 | 20646 | 1179 | `ui/00_common/Item/ii001179.arc` | `ii001179/ui/00_common/Item/icon_ao270004_0_3_ID.tex` | `shop/payment/lot/7/index.html` |
| `shop/img/payment/icon_lot7_002.png` | 乙女の戦装束【零】 | 20651 | 1180 | `ui/00_common/Item/ii001180.arc` | `ii001180/ui/00_common/Item/icon_ao270004_0_5_ID.tex` | `shop/payment/lot/7/index.html` |
| `shop/img/payment/icon_lot72_001.png` | エッジオブフェデルタ | 8970 | 2298 | `ui/00_common/Item/ii002298.arc` | `ii002298/ui/00_common/Item/icon_wp300061_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_002.png` | ボウオブフェデルタ | 9190 | 2323 | `ui/00_common/Item/ii002323.arc` | `ii002323/ui/00_common/Item/icon_wp306050_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_003.png` | ウォールオブフェデルタ | 9080 | 2311 | `ui/00_common/Item/ii002311.arc` | `ii002311/ui/00_common/Item/icon_wp303045_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_004.png` | スタッフオブフェデルタ | 9355 | 2335 | `ui/00_common/Item/ii002335.arc` | `ii002335/ui/00_common/Item/icon_wp310044_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_005.png` | ダガーオブフェデルタ | 9135 | 2319 | `ui/00_common/Item/ii002319.arc` | `ii002319/ui/00_common/Item/icon_wp305046_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_006.png` | ワンズオブフェデルタ | 9410 | 2339 | `ui/00_common/Item/ii002339.arc` | `ii002339/ui/00_common/Item/icon_wp311043_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_007.png` | スペルオブフェデルタ | 9300 | 2331 | `ui/00_common/Item/ii002331.arc` | `ii002331/ui/00_common/Item/icon_wp308044_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_008.png` | セイバーオブフェデルタ | 9025 | 2306 | `ui/00_common/Item/ii002306.arc` | `ii002306/ui/00_common/Item/icon_wp302060_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_009.png` | アームズオブフェデルタ | 9245 | 2327 | `ui/00_common/Item/ii002327.arc` | `ii002327/ui/00_common/Item/icon_wp307041_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_010.png` | ランスオブフェデルタ | 9465 | 2344 | `ui/00_common/Item/ii002344.arc` | `ii002344/ui/00_common/Item/icon_wp312025_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_011.png` | シミターオブフェデルタ | 9563 | 2361 | `ui/00_common/Item/ii002361.arc` | `ii002361/ui/00_common/Item/icon_wp314013_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_012.png` | シールドオブフェデルタ | 11077 | 2302 | `ui/00_common/Item/ii002302.arc` | `ii002302/ui/00_common/Item/icon_wp301041_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot72_013.png` | トーチオブフェデルタ | 11128 | 2315 | `ui/00_common/Item/ii002315.arc` | `ii002315/ui/00_common/Item/icon_wp304042_ID.tex` | `shop/payment/lot/72/index.html` |
| `shop/img/payment/icon_lot73_001.png` | 至高・白衛騎士団の男性甲冑【源】 | 20901 | 2270 | `ui/00_common/Item/ii002270.arc` | `ii002270/ui/00_common/Item/icon_ao270014_m_0_20_ID.tex` | `shop/payment/lot/73/index.html` |
| `shop/img/payment/icon_lot73_002.png` | 至高・白衛騎士団の男性甲冑【華】 | 20902 | 2271 | `ui/00_common/Item/ii002271.arc` | `ii002271/ui/00_common/Item/icon_ao270014_m_0_4_ID.tex` | `shop/payment/lot/73/index.html` |
| `shop/img/payment/icon_lot74_001.png` | 至高・白衛騎士団の女性甲冑【源】 | 20903 | 2268 | `ui/00_common/Item/ii002268.arc` | `ii002268/ui/00_common/Item/icon_ao270014_f_0_20_ID.tex` | `shop/payment/lot/74/index.html` |
| `shop/img/payment/icon_lot74_002.png` | 至高・白衛騎士団の女性甲冑【華】 | 20904 | 2269 | `ui/00_common/Item/ii002269.arc` | `ii002269/ui/00_common/Item/icon_ao270014_f_0_4_ID.tex` | `shop/payment/lot/74/index.html` |
| `shop/img/payment/icon_lot75_001.png` | ソードオブヴァンクール | 8972 | 1613 | `ui/00_common/Item/ii001613.arc` | `ii001613/ui/00_common/Item/icon_wp300049_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_002.png` | アロウオブヴァンクール | 9192 | 1661 | `ui/00_common/Item/ii001661.arc` | `ii001661/ui/00_common/Item/icon_wp306039_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_003.png` | ウォールオブヴァンクール | 9082 | 1637 | `ui/00_common/Item/ii001637.arc` | `ii001637/ui/00_common/Item/icon_wp303032_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_004.png` | スタッフオブヴァンクール | 9357 | 1387 | `ui/00_common/Item/ii001387.arc` | `ii001387/ui/00_common/Item/icon_wp310033_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_005.png` | クロウオブヴァンクール | 9137 | 1653 | `ui/00_common/Item/ii001653.arc` | `ii001653/ui/00_common/Item/icon_wp305032_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_006.png` | ワンズオブヴァンクール | 9412 | 1690 | `ui/00_common/Item/ii001690.arc` | `ii001690/ui/00_common/Item/icon_wp311031_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_007.png` | スペルオブヴァンクール | 9302 | 1675 | `ui/00_common/Item/ii001675.arc` | `ii001675/ui/00_common/Item/icon_wp308032_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_008.png` | ブレイドオブヴァンクール | 9027 | 1629 | `ui/00_common/Item/ii001629.arc` | `ii001629/ui/00_common/Item/icon_wp302047_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_009.png` | ハンズオブヴァンクール | 9247 | 1666 | `ui/00_common/Item/ii001666.arc` | `ii001666/ui/00_common/Item/icon_wp307028_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_010.png` | スピアオブヴァンクール | 9467 | 1707 | `ui/00_common/Item/ii001707.arc` | `ii001707/ui/00_common/Item/icon_wp312014_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot75_011.png` | サーベルオブヴァンクール | 9565 | 2366 | `ui/00_common/Item/ii002366.arc` | `ii002366/ui/00_common/Item/icon_wp314018_ID.tex` | `shop/payment/lot/75/index.html` |
| `shop/img/payment/icon_lot76_001.png` | セレナイトレザーコート | 15078 | 2224 | `ui/00_common/Item/ii002224.arc` | `ii002224/ui/00_common/Item/icon_ab210098_0_02_ID.tex` | `shop/payment/lot/76/index.html` |
| `shop/img/payment/icon_lot76_002.png` | セレナイトレザースーツ | 15778 | 2286 | `ui/00_common/Item/ii002286.arc` | `ii002286/ui/00_common/Item/icon_wb240098_0_02_ID.tex` | `shop/payment/lot/76/index.html` |
| `shop/img/payment/icon_lot76_003.png` | セレナイトレザーブーツ | 18827 | 2257 | `ui/00_common/Item/ii002257.arc` | `ii002257/ui/00_common/Item/icon_al230098_0_02_ID.tex` | `shop/payment/lot/76/index.html` |
| `shop/img/payment/icon_lot76_004.png` | セレナイトレザーボトム | 19522 | 2293 | `ui/00_common/Item/ii002293.arc` | `ii002293/ui/00_common/Item/icon_wl250098_0_02_ID.tex` | `shop/payment/lot/76/index.html` |
| `shop/img/payment/icon_mukei-arm.png` | 無形のグローブ | 16670 | 1294 | `ui/00_common/Item/ii001294.arc` | `ii001294/ui/00_common/Item/icon_item200085_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_mukei-bodyarmor.png` | 無形のコート | 14299 | 1293 | `ui/00_common/Item/ii001293.arc` | `ii001293/ui/00_common/Item/icon_item200084_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_mukei-legsarmor.png` | 無形のブーツ | 18273 | 1295 | `ui/00_common/Item/ii001295.arc` | `ii001295/ui/00_common/Item/icon_item200086_ID.tex` | `shop/payment/lot/53/index.html` |
| `shop/img/payment/icon_mukei-overware.png` | 無形のマント | 19957 | 1298 | `ui/00_common/Item/ii001298.arc` | `ii001298/ui/00_common/Item/icon_item200089_ID.tex` | `shop/payment/lot/53/index.html` |

## Recovered Lot Banners & Icons from Wiki Backups

Exact original Capcom shop files recovered by filename: **30**

| Shop Path | Dimensions | Bytes | SHA-256 (prefix) | Source Archive | Archived URL |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `shop/img/payment/icon_lot10.png` | 160x160 | 73476 | `11dce7bfa4b6` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot10.png |
| `shop/img/payment/icon_lot13.png` | 160x160 | 72558 | `f3d94fae3dc8` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot13.png |
| `shop/img/payment/icon_lot14.png` | 160x160 | 71233 | `39efb380a4a2` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot14.png |
| `shop/img/payment/icon_lot15.png` | 160x160 | 69914 | `2fff6ef688f9` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot15.png |
| `shop/img/payment/icon_lot2.png` | 160x160 | 51197 | `fc99d9792e82` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot2.png |
| `shop/img/payment/icon_lot22.png` | 160x160 | 63411 | `9d7d7fd0cd6d` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot22.png |
| `shop/img/payment/icon_lot27.png` | 160x160 | 63924 | `8b8bea26ecc6` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot27.png |
| `shop/img/payment/icon_lot37.png` | 160x160 | 69741 | `439e0b5b4bbf` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot37.png |
| `shop/img/payment/icon_lot41.png` | 160x160 | 63120 | `f4a2b74b82a4` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot41.png |
| `shop/img/payment/icon_lot5.png` | 160x160 | 65569 | `5dcc32fd47f4` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot5.png |
| `shop/img/payment/icon_lot6.png` | 160x160 | 68074 | `65338533177f` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot6.png |
| `shop/img/payment/icon_lot7.png` | 160x160 | 67891 | `7c6113c5ea93` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot7.png |
| `shop/img/payment/image_lot13.jpg` | 640x280 | 102325 | `20255e0e3af3` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot13/image_lot13.jpg |
| `shop/img/payment/image_lot14.jpg` | 640x280 | 110837 | `68099850d04f` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot14/image_lot14.jpg |
| `shop/img/payment/image_lot14_02.jpg` | 640x540 | 81865 | `41d3e203450b` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot14/image_lot14_02.jpg |
| `shop/img/payment/image_lot14_03.jpg` | 640x506 | 74514 | `ec1b37460df5` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot14/image_lot14_03.jpg |
| `shop/img/payment/image_lot15_02.jpg` | 640x560 | 74866 | `e4a718e1bba3` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot15/image_lot15_02.jpg |
| `shop/img/payment/image_lot22.jpg` | 640x280 | 106438 | `ec3ffee02a4a` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot22/image_lot22.jpg |
| `shop/img/payment/image_lot25_03.jpg` | 640x300 | 68404 | `d9dd60b51b1e` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot25/image_lot25_03.jpg |
| `shop/img/payment/image_lot27_01.jpg` | 640x280 | 124122 | `23a5932344ba` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot27/image_lot27_01.jpg |
| `shop/img/payment/image_lot37_01.jpg` | 640x280 | 102004 | `202cbc92a69d` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot37/image_lot37_01.jpg |
| `shop/img/payment/image_lot41_01.jpg` | 640x280 | 88999 | `989607279436` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot41/image_lot41_01.jpg |
| `shop/img/payment/image_lot44_01.jpg` | 640x280 | 131254 | `cb31c5d8be3e` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot44/image_lot44_01.jpg |
| `shop/img/payment/image_lot45_01.jpg` | 640x280 | 127108 | `2ea4bdadd54c` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot45/image_lot45_01.jpg |
| `shop/img/payment/image_lot45_02.jpg` | 640x540 | 90218 | `d71604f6ed0e` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot45/image_lot45_02.jpg |
| `shop/img/payment/image_lot46_01.jpg` | 640x280 | 123058 | `8de5497d986f` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot46/image_lot46_01.jpg |
| `shop/img/payment/image_lot46_02.jpg` | 640x540 | 84839 | `7d2810508d5e` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot46/image_lot46_02.jpg |
| `shop/img/payment/image_lot53_02.jpg` | 640x540 | 52238 | `e8b94c00f37f` | `h1g-dd-on.7z` | https://h1g.jp/dd-on/?plugin=ref&page=%E9%AD%85%E6%83%91%E3%81%AE%E6%B0%B4%E7%9D%802017&src=image_lot53_02.jpg |
| `shop/img/payment/image_lot70_02.jpg` | 640x540 | 116452 | `07b588070d65` | `h1g-dd-on.7z` | https://h1g.jp/dd-on/?plugin=ref&page=%E3%80%90%E7%94%B7%E6%80%A7%E7%94%A8%E3%80%91%E9%AD%85%E6%83%91%E3%81%AE%E6%B0%B4%E7%9D%802018&src=image_lot70_02.jpg |
| `shop/img/payment/image_lot71_02.jpg` | 640x540 | 87076 | `991a8ca52eeb` | `h1g-dd-on.7z` | https://h1g.jp/dd-on/?plugin=ref&page=%E3%80%90%E5%A5%B3%E6%80%A7%E7%94%A8%E3%80%91%E9%AD%85%E6%83%91%E3%81%AE%E6%B0%B4%E7%9D%802018&src=image_lot71_02.jpg |

## Approved Candidate & Earlier-Edition Lot Images

User-approved promotional/earlier-edition candidates saved to `shop/img/payment/`: **20**

| Shop Path | Dimensions | Bytes | SHA-256 (prefix) | Source Archive | Source URL / Notes |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `shop/img/payment/image_lot5.jpg` | 464x141 | 26175 | `1117502c861f` | `4gamer-ddon.7z` | #08 (https://www.4gamer.net/games/289/G028968/20151216022/TN/008.jpg) |
| `shop/img/payment/image_lot12.jpg` | 464x141 | 26175 | `1117502c861f` | `4gamer-ddon.7z` | #08 (https://www.4gamer.net/games/289/G028968/20151216022/TN/008.jpg) |
| `shop/img/payment/image_lot19.jpg` | 640x280 | 102325 | `20255e0e3af3` | `wikidot.7z` | Earlier edition equivalent: http://ddon.wdfiles.com/local--files/treasurelots:lot13/image_lot13.jpg |
| `shop/img/payment/image_lot54_00.jpg` | 160x160 | 20006 | `5c8d6d09fca3` | `wikidot.7z` | Earlier edition lot25 icon: http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot25.png |
| `shop/img/payment/image_lot54_01.jpg` | 640x280 | 72896 | `5906dd4fcad4` | `wikidot.7z` | Earlier edition lot25 banner: http://ddon.wdfiles.com/local--files/treasurelots:lot25/image_lot25_01.jpg |
| `shop/img/payment/image_lot54_02.jpg` | 640x580 | 62038 | `638c35a66f57` | `wikidot.7z` | Earlier edition lot25 showcase: http://ddon.wdfiles.com/local--files/treasurelots:lot25/image_lot25_02.jpg |
| `shop/img/payment/image_lot61_02.jpg` | 496x406 | 39691 | `e2da4591a5d7` | `mystrikingly-ddon.7z` | #05 converted WebP->JPG (https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/1173478/picture568_c4j0bs.jpg) |
| `shop/img/payment/image_lot62_01.jpg` | 600x263 | 109338 | `a84005a04266` | `kagesato` | Upgraded single-lot official banner (`eid=1179`, 2018-02-08: https://blog-imgs-118.fc2.com/k/a/g/kagesato/201802081811112ac.jpg, replacing 396x118 two-lot WebP crop) |
| `shop/img/payment/image_lot63.jpg` | 80x80 | 6070 | `5774eb419509` | `wikidot.7z` | Earlier edition lot23 icon: http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot23.png |
| `shop/img/payment/image_lot63_01.jpg` | 640x280 | 128214 | `e65e0ef3af16` | `wikidot.7z` | Earlier edition lot23 banner: http://ddon.wdfiles.com/local--files/treasurelots:lot23/image_lot23_01.jpg |
| `shop/img/payment/image_lot63_01_campaign.jpg` | 640x280 | 128214 | `e65e0ef3af16` | `wikidot.7z` | Earlier edition lot23 banner (campaign): http://ddon.wdfiles.com/local--files/treasurelots:lot23/image_lot23_01.jpg |
| `shop/img/payment/image_lot63_02.jpg` | 640x540 | 122813 | `e6332c19b8f8` | `wikidot.7z` | Earlier edition lot23 showcase: http://ddon.wdfiles.com/local--files/treasurelots:lot23/image_lot23_02.jpg |
| `shop/img/payment/image_lot64.jpg` | 80x80 | 6058 | `a166e35c149e` | `wikidot.7z` | Earlier edition lot24 icon: http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot24.png |
| `shop/img/payment/image_lot64_01.jpg` | 640x280 | 108040 | `f830963e4fa6` | `wikidot.7z` | Earlier edition lot24 banner: http://ddon.wdfiles.com/local--files/treasurelots:lot24/image_lot24_01.jpg |
| `shop/img/payment/image_lot64_01_campaign.jpg` | 640x280 | 108040 | `f830963e4fa6` | `wikidot.7z` | Earlier edition lot24 banner (campaign): http://ddon.wdfiles.com/local--files/treasurelots:lot24/image_lot24_01.jpg |
| `shop/img/payment/image_lot64_02.jpg` | 640x560 | 86202 | `568b7e8e9f10` | `wikidot.7z` | Earlier edition lot24 showcase: http://ddon.wdfiles.com/local--files/treasurelots:lot24/image_lot24_02.jpg |
| `shop/img/payment/image_lot75_01.jpg` | 512x156 | 48365 | `3089b32bd40f` | `4gamer-ddon.7z` | #04 (https://www.4gamer.net/games/289/G028968/20181011048/TN/006.jpg) |
| `shop/img/payment/image_lot75_02.jpg` | 512x224 | 77945 | `4fa71d9911dd` | `4gamer-ddon.7z` | #05 (https://www.4gamer.net/games/289/G028968/20181011048/TN/004.jpg) |
| `shop/img/payment/image_lot76_01.jpg` | 512x156 | 48365 | `3089b32bd40f` | `4gamer-ddon.7z` | #04 (https://www.4gamer.net/games/289/G028968/20181011048/TN/006.jpg) |
| `shop/img/payment/image_lot76_02.jpg` | 512x224 | 71534 | `b2b99c41e073` | `4gamer-ddon.7z` | #06 (https://www.4gamer.net/games/289/G028968/20181011048/TN/005.jpg) |
| `sp_ingame/campaign/bnr/lotto/lot_icon_161215_00.jpg` | 128x128 | 13110 | `c3a5d68426dd` | `wikidot.7z` | Index icon `lot44.jpg`: http://ddon.wdfiles.com/local--files/treasurelots:home/lot44.jpg |
| `sp_ingame/campaign/bnr/lotto/lot_icon_161222_00.jpg` | 128x128 | 13681 | `4b964718f39e` | `wikidot.7z` | Index icon `lot45.jpg`: http://ddon.wdfiles.com/local--files/treasurelots:home/lot45.jpg |
| `sp_ingame/campaign/bnr/lotto/lot_icon_161222_01.jpg` | 128x128 | 12818 | `75400353ec78` | `wikidot.7z` | Index icon `lot46.jpg`: http://ddon.wdfiles.com/local--files/treasurelots:home/lot46.jpg |
| `shop/img/payment/icon_lot23.png` | 80x80 | 19287 | `92c1b82c899a` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot23.png |
| `shop/img/payment/image_lot23_01.jpg` | 640x280 | 128214 | `e65e0ef3af16` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot23/image_lot23_01.jpg |
| `shop/img/payment/image_lot23_02.jpg` | 640x540 | 122813 | `e6332c19b8f8` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot23/image_lot23_02.jpg |
| `shop/img/payment/icon_lot24.png` | 80x80 | 19311 | `d975d0ad20da` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot24.png |
| `shop/img/payment/image_lot24_01.jpg` | 640x280 | 108040 | `f830963e4fa6` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot24/image_lot24_01.jpg |
| `shop/img/payment/image_lot24_02.jpg` | 640x560 | 86202 | `568b7e8e9f10` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot24/image_lot24_02.jpg |
| `shop/img/payment/icon_lot25.png` | 160x160 | 69390 | `87f93aafbca5` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot25.png |
| `shop/img/payment/image_lot25_01.jpg` | 640x280 | 72896 | `5906dd4fcad4` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot25/image_lot25_01.jpg |
| `shop/img/payment/image_lot25_02.jpg` | 640x580 | 62038 | `638c35a66f57` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot25/image_lot25_02.jpg |
| `shop/img/payment/icon_lot28.png` | 160x160 | 64747 | `de6d50166e43` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot28.png |
| `shop/img/payment/icon_lot35.png` | 160x160 | 62652 | `2f933835951b` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot35.png |
| `shop/img/payment/image_lot35_01.jpg` | 640x280 | 165499 | `9be50aab3ff5` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot35/image_lot35_01.jpg |
| `shop/img/payment/image_lot35_02.jpg` | 640x570 | 79876 | `2d2637904298` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot35/image_lot35_02.jpg |
| `shop/img/payment/icon_lot36.png` | 160x160 | 65863 | `893ba5577027` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/icon_lot36.png |
| `shop/img/payment/image_lot36_01.jpg` | 640x280 | 161561 | `eafdee30612a` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot36/image_lot36_01.jpg |
| `shop/img/payment/image_lot36_02.jpg` | 640x560 | 63079 | `7ceb6d4b5f62` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:lot36/image_lot36_02.jpg |
| `shop/img/payment/icon_lot47.jpg` | 128x128 | 14093 | `5a3d2a39bcd6` | `wikidot.7z` | http://ddon.wdfiles.com/local--files/treasurelots:home/lot47.jpg |
| `shop/img/payment/image_lot69_01_campaign.jpg` | 512x224 | 59093 | `23dd20a0d7b0` | `mystrikingly-ddon.7z` | Converted WebP->JPG: https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/1173478/image_lot69_01_campaign_tldauy.jpg |
| `shop/img/payment/image_lot56_01.jpg` | 590x180 | 68174 | `b9bb01cf773d` | `ddon-web-archive` | Official Capcom banner (`info/u/image/1732_4.jpg`): info/detail/2/1732 banner for lot/56 |
| `shop/img/payment/image_lot56_02.jpg` | 500x360 | 52911 | `b78554760845` | `ddon-web-archive` | Official Capcom banner (`info/u/image/1732_3.jpg`): info/detail/2/1732 showcase for lot/56 |
| `shop/img/payment/image_lot57_01.jpg` | 640x280 | 145726 | `85bd8707f5e3` | `ddon-web-archive` | Official Capcom banner (`info/u/image/1837_1.jpg`): info/detail/2/1837 banner for lot/57 |
| `shop/img/payment/image_lot58_01.jpg` | 600x313 | 62811 | `c03c52a2465b` | `ddon-web-archive` | Official Capcom banner (`info/u/image/1837_4.jpg`): info/detail/2/1837 banner for lot/58 (Dawn Radiance Male) |
| `shop/img/payment/image_lot59_01.jpg` | 600x313 | 62811 | `c03c52a2465b` | `ddon-web-archive` | Official Capcom banner (`info/u/image/1837_4.jpg`): info/detail/2/1837 banner for lot/59 (Dawn Radiance Female) |
| `shop/img/payment/image_lot60_01.jpg` | 640x280 | 73715 | `c655115c4dc1` | `ddon-web-archive` | Official Capcom banner (`info/u/image/1944_2.jpg`): info/detail/2/1944 banner for lot/60 |
| `shop/img/payment/image_lot68_01.jpg` | 600x263 | 117521 | `5129a1ba47cf` | `ddon-web-archive` | Official Capcom banner (`info/u/image/2232_1.jpg`): info/detail/2/2232 banner for lot/68 |
| `shop/img/payment/image_lot69_02.jpg` | 600x263 | 103951 | `ce93a1ce617c` | `ddon-web-archive` | Official Capcom banner (`info/u/image/2232_2.jpg`): info/detail/2/2232 banner for lot/69 |
| `shop/img/payment/image_lot78_01.jpg` | 600x360 | 50995 | `c27546b86cb4` | `ddon-web-archive` | Official Capcom banner (`info/u/image/2505_2.jpg`): info/detail/2/2505 banner for lot/78 |
| `shop/img/payment/image_lot79_01.jpg` | 600x360 | 50995 | `c27546b86cb4` | `ddon-web-archive` | Official Capcom banner (`info/u/image/2505_2.jpg`): info/detail/2/2505 banner for lot/79 |


| `shop/img/payment/image_lot61_01_campaign2.jpg` | 640x280 | 114684 | `e42534a8f5c6` | `ddon-members` | Official Capcom banner (`info/u/image/1944_3.jpg`): info/detail/2/1944 exact 640x280 hero banner for lot/61 (巨匠の戎衣) |
| `shop/img/payment/image_lot55_01_campaign.jpg` | 600x263 | 107184 | `0285d76a17b1` | `ddon-members` | Official Capcom banner (`info/u/image/1713_6.jpg`): info/detail/2/1713 banner for lot/55 (蒼嵐の先駆者) |
| `shop/img/payment/image_lot72_01_campaign2.jpg` | 600x263 | 113843 | `41672c0c8683` | `ddon-members` | Official Capcom banner (`info/u/image/2340_4.jpg`): info/detail/2/2340 banner for lot/72 (忠誠の刃) |
| `shop/img/payment/image_mandragora.jpg` | 600x338 | 87875 | `e5440840b0f9` | `ddon-members` | Official Capcom image (`info/u/image/1713_1.jpg`): info/detail/2/1713 official promo image linked directly to マンドラゴラ即時育成 (payment/other/2) |

## Recovered Exact Official Shop Images from `kagesato.blog.fc2.com`

Exact-edition official Capcom banners, showcases, and promo images verified by title, context, and pixel dimensions from `kagesato.blog.fc2.com` (`blog-imgs-*.fc2.com`): **6**

| Shop Path | Dimensions | Bytes | SHA-256 (prefix) | Source Archive | Source URL / Notes |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `shop/img/payment/image_lot6.jpg` | 640x280 | 99503 | `a4d65e699fcc` | `kagesato` | http://blog-imgs-86.fc2.com/k/a/g/kagesato/20160105023737ab8.jpg (`blog-entry-395`, 2016-01-06: exact `lot/6` hero banner) |
| `shop/img/payment/image_lot6_02.jpg` | 640x560 | 153596 | `586a7d0ee8db` | `kagesato` | http://blog-imgs-86.fc2.com/k/a/g/kagesato/20160105023736d63.jpg (`blog-entry-395`, 2016-01-06: exact `lot/6` armor showcase) |
| `shop/img/payment/image_lot7.jpg` | 640x280 | 97307 | `b787efd32795` | `kagesato` | http://blog-imgs-86.fc2.com/k/a/g/kagesato/201601050235150b9.jpg (`blog-entry-395`, 2016-01-06: exact `lot/7` hero banner) |
| `shop/img/payment/image_lot7_02.jpg` | 640x560 | 117399 | `97ba50e52497` | `kagesato` | http://blog-imgs-86.fc2.com/k/a/g/kagesato/20160105023513800.jpg (`blog-entry-395`, 2016-01-06: exact `lot/7` armor showcase) |
| `shop/img/payment/image_lot70_04.jpg` | 600x428 | 50092 | `47f2be2963f5` | `kagesato` | https://blog-imgs-117.fc2.com/k/a/g/kagesato/20180630052240abf.jpg (`blog-entry-1321`, 2018-06-30: `※サングラス着用時イメージ` bonus preview for `lot/70` & `lot/71`) |
| `shop/img/payment/image_specialBoardQuest.jpg` | 640x280 | 134485 | `d4c9a1dcb2ea` | `kagesato` | https://blog-imgs-116.fc2.com/k/a/g/kagesato/20171214205301027.jpg (`blog-entry-1124`, 2017-12-15: exact `payment/other/4` hero banner) |

## Reconstructed CSS Divider Assets (`shop.layout.css`)

| Shop Path | Dimensions | Bytes | Notes |
| :--- | :--- | ---: | :--- |
| `shop/img/payment/doubleline_red.gif` | 1x4 | — | Transparent `repeat-x` double horizontal hairline matching `.doubleline-red` in `archive/shop/css/shop.layout.css` |
| `shop/img/payment/doubleline_white.gif` | 1x4 | — | Transparent `repeat-x` double horizontal hairline matching `.doubleline-white` in `archive/shop/css/shop.layout.css` |

## Approved Official Promo Banner Alternates (Shop Lots 70–74)

| Shop Path | Dimensions | Bytes | SHA-256 (prefix) | Kind | Source / Notes |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `shop/img/payment/image_lot70_03.jpg` | 600x360 | 64056 | `a31e5940ace1` | `approved-alt` | PRTimes #700 (600x360, '2018年モデル' 4-character Swimsuit 2018 showcase; https://prtimes.jp/i/13450/700/resize/d13450-700-822753-4.jpg) |
| `shop/img/payment/image_lot70_01.jpg` | 590x180 | 40592 | `1014754db654` | `approved-alt` | PlayStation.Blog Japan 2018-07-05 (590x180, official '魅惑の水着2018' announcement banner; https://blog.ja.playstation.com/tachyon/sites/7/2018/07/20180705-ddon-09.jpg) |
| `shop/img/payment/image_lot71_01.jpg` | 590x180 | 40592 | `1014754db654` | `approved-alt` | PlayStation.Blog Japan 2018-07-05 (590x180, official '魅惑の水着2018' announcement banner; https://blog.ja.playstation.com/tachyon/sites/7/2018/07/20180705-ddon-09.jpg) |
| `shop/img/payment/image_lot73_02.jpg` | 600x316 | 60006 | `dac7bfb71387` | `approved-alt` | Official Capcom 4-character showcase (`info/u/image/2340_5.jpg` from notice 2/2340, 600x316: 白衛騎士団のお楽しみ袋 male & female outfits) |
| `shop/img/payment/image_lot74_02.jpg` | 600x316 | 60006 | `dac7bfb71387` | `approved-alt` | Official Capcom 4-character showcase (`info/u/image/2340_5.jpg` from notice 2/2340, 600x316: 白衛騎士団のお楽しみ袋 male & female outfits) |

## Recovered Missing Shop HTML Pages (`data.commoncrawl.org`)

| Shop Path | Crawl (Timestamp) | Bytes | SHA-256 (prefix) | Original URL |
| :--- | :--- | ---: | :--- | :--- |
| `shop/payment/other/8/index.html` | CC-MAIN-2019-09 (20190220004512) | 20433 | `93f8d3768951` | https://members.dd-on.jp/shop/payment/other/8 |
| `shop/payment/other/9/index.html` | CC-MAIN-2019-09 (20190220014725) | 33100 | `3c57898399b1` | https://members.dd-on.jp/shop/payment/other/9 |
| `shop/payment/other/10/index.html` | CC-MAIN-2019-09 (20190220011424) | 26974 | `2e11f15540c6` | https://members.dd-on.jp/shop/payment/other/10 |

## Press & Community Shop Banner / UI Recoveries (Final-19 Pass)

12 official Capcom campaign banners and in-game UI infographics visually verified and recovered from 4Gamer, PlayStation.Blog, Kagesato, `ddon38`, and sibling DDON archives (`D:\ddon-manual`, `D:\ddon-members`):

| Shop Path | Dimensions | Bytes | SHA-256 (prefix) | Kind | Source / Notes |
| :--- | :--- | ---: | :--- | :--- | :--- |
| `shop/img/payment/image_lot73_01_campaign2.jpg` | 640x280 | 199494 | `f586125f3fb4` | `high-alt` | https://blog-imgs-119.fc2.com/k/a/g/kagesato/20180818165903c7d.jpg — Genuine Capcom 640x280 hero banner for 1st campaign of 【男性用】白衛騎士団のお楽しみ袋 (Kagesato eid=1374, 2018-08-18); 2018-11-22 rerun _campaign2 banner text variant is unpreserved. |
| `shop/img/payment/image_lot74_01_campaign2.jpg` | 640x280 | 194426 | `7c8216ab0f63` | `high-alt` | https://blog-imgs-119.fc2.com/k/a/g/kagesato/201808181659026ac.jpg — Genuine Capcom 640x280 hero banner for 1st campaign of 【女性用】白衛騎士団のお楽しみ袋 (Kagesato eid=1374, 2018-08-18); 2018-11-22 rerun _campaign2 banner text variant is unpreserved. |
| `shop/img/payment/image_war.jpg` | 600x462 | 53209 | `abcd1a88bdd7` | `high-alt` | https://blog-imgs-116.fc2.com/d/d/o/ddon38/20171019184738258.jpg — Genuine Capcom 600x462 UI screenshot from official War Mission notice (also mirrored identically on Kagesato eid=1068, 1306, 1695): 黄金石 2個消費 ポイント倍加抽選 prompt for /shop/payment/other/3. |
| `shop/img/payment/image_lot10.jpg` | 590x180 | 71306 | `9c382e46d64f` | `high-alt` | http://blog-imgs-86.fc2.com/k/a/g/kagesato/201602110223004de.jpg — Genuine unwatermarked Capcom 590x180 campaign banner for 退魔の真打 (Kagesato eid=443, 2016-02-11, matches 4Gamer 20160210069/TN/001.jpg without resize loss). Individual 【近接】 640x280 shop banner unpreserved. |
| `shop/img/payment/image_lot11.jpg` | 590x180 | 71306 | `9c382e46d64f` | `medium-alt` | http://blog-imgs-86.fc2.com/k/a/g/kagesato/201602110223004de.jpg — Same genuine unwatermarked Capcom 590x180 退魔の真打 campaign banner (Kagesato eid=443); covers the combined 退魔の真打 set, individual 【遠距離】 640x280 shop variant unpreserved. |
| `shop/img/payment/image_lot2.jpg` | 590x180 | 57069 | `53c1b9b8b5b5` | `high-alt` | http://blog-imgs-84.fc2.com/k/a/g/kagesato/201511261608265aa.jpg — Genuine unwatermarked Capcom 590x180 邪印の戎具 campaign banner (Kagesato eid=366, 2015-11-26). Alternate DDON TV #4 slide 847x473 exists at kagesato/20151010204922f60.jpg; original 640x280 shop crop unpreserved. |
| `shop/img/payment/image_lot53_01.jpg` | 512x156 | 85254 | `95e735733a63` | `high-alt` | https://www.4gamer.net/games/289/G028968/20170731084/TN/001.jpg — Genuine unwatermarked Capcom 512x156 banner for 魅惑の水着2017 (4Gamer 20170731084/TN/001.jpg); identical artwork to Dengeki 590x180 (dengekionline.com/elem/000/001/568/1568420/ddon_01_cs1w1_590x180.jpg) which carries a faint bottom watermark. |
| `shop/img/payment/image_lot53_03.jpg` | 290x317 | 24626 | `36dc025c46b7` | `high-alt` | https://www.4gamer.net/games/289/G028968/20170731084/SS/003.jpg — Genuine unwatermarked Capcom 290x317 render of the 2nd 魅惑の水着2017 pair (male shoulder-strap speedo / female purple bikini; 4Gamer 20170731084/SS/003.jpg). Matches pair #2 in banner lot53_01, complementing recovered lot53_02 (vest + lavender babydoll). |
| `shop/img/payment/image_kokuzyu.jpg` | 718x404 | 118901 | `9cda94915153` | `medium-alt` | https://members.dd-on.jp/manual/img/fig/Labyrinth040.jpg — Genuine official Capcom manual screenshot (D:\ddon-manual\static\img\fig\Labyrinth040.jpg, 718x404) depicting 黒呪アイテムの持ち帰り with both 金竜の印を使って持ち帰り and 黄金石を使って持ち帰り options covered by /shop/payment/other/8. Exact shop composite image_kokuzyu.jpg unpreserved. |
| `shop/img/payment/image_retry.jpg` | 835x470 | 89701 | `c82971a7208b` | `medium-alt` | https://blog.ja.playstation.com/uploads/sites/7/2015/08/20150820_ddon_37.jpg — Genuine official Capcom press screenshot via PS Blog (2015-08-20 CBT2 article) showing the 復活方法を選択してください UI (拠点に戻る / 復活力 / 黄金石 105) described on /shop/payment/stone/retry. Exact shop image_retry.jpg unpreserved. |
| `shop/img/payment/image_portion_03.jpg` | 979x457 | 80266 | `1d420982985e` | `medium-alt` | https://blog-imgs-117.fc2.com/d/d/o/ddon38/20180420123918109.jpg — Preserved mobile capture from ddon38 blog-entry-494 (2018-04-20) of the official Capcom notice (/info/detail/2/2138) containing the exact missing Capcom /info/u/image/2138_2.jpg screenshot (590x258 Joseph dialogue selecting S1~2戦技・ジョブ修練全解放【ファイター】). |
| `shop/img/payment/image_portion_04.jpg` | 590x867 | 250763 | `bed6bcd86b6c` | `medium-alt` | https://members.dd-on.jp/info/u/image/2620_2.jpg — Genuine official Capcom usage infographic from D:\ddon-members\archive\info\u\image\2620_2.jpg (590x867, 「LV.90」成長の宝珠使い方) showing Joseph dialogue selecting LV.90になる宝珠; exact Lv.100 single screenshot image_portion_04.jpg unpreserved. |
