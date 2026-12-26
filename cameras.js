const CATEGORIES=["都市・街並み","自然・絶景","観光地","道路・気象","空港・鉄道・船舶","動物・野生生物"];
// 2026-12-25〜26: 公開視聴ページのライブ判定・埋め込み可否メタデータ等を確認。
const seed=[
 [
  "6OgYfTMOmhY",
  "大阪・道頓堀",
  "日本",
  "大阪",
  0,
  "Asia/Tokyo",
  "MBS NEWS"
 ],
 [
  "T8K4Lp_AY9s",
  "札幌・すすきの交差点",
  "日本",
  "札幌",
  0,
  "Asia/Tokyo",
  "SODANE"
 ],
 [
  "yETDDgrE2E4",
  "博多駅前",
  "日本",
  "福岡",
  0,
  "Asia/Tokyo",
  "朝日新聞LIVE"
 ],
 [
  "ZxCeWQ3Lcig",
  "タイムズスクエア北側",
  "アメリカ",
  "ニューヨーク",
  0,
  "America/New_York",
  "EarthCam"
 ],
 [
  "KHy_n-EMWY8",
  "タイムズスクエア交差点",
  "アメリカ",
  "ニューヨーク",
  0,
  "America/New_York",
  "EarthCam"
 ],
 [
  "hWcg3CuCEYA",
  "ヘラルドスクエア",
  "アメリカ",
  "ニューヨーク",
  0,
  "America/New_York",
  "EarthCam"
 ],
 [
  "EE0L-iPdoeU",
  "フィラデルフィア",
  "アメリカ",
  "フィラデルフィア",
  0,
  "America/New_York",
  "EarthCam"
 ],
 [
  "xqdukYhcGEU",
  "ニューオーリンズの通り",
  "アメリカ",
  "ニューオーリンズ",
  0,
  "America/Chicago",
  "EarthCam"
 ],
 [
  "W9ghgZD6Ugw",
  "シカゴ・スカイデッキ",
  "アメリカ",
  "シカゴ",
  0,
  "America/Chicago",
  "EarthCam"
 ],
 [
  "vYedsV6r2l0",
  "リンカーンハーバー",
  "アメリカ",
  "ニューヨーク周辺",
  0,
  "America/New_York",
  "EarthCam"
 ],
 [
  "sfY87r6YQSc",
  "白良浜",
  "日本",
  "和歌山",
  1,
  "Asia/Tokyo",
  "MBS NEWS"
 ],
 [
  "1cnReFAU04k",
  "河口湖・富士山",
  "日本",
  "山梨",
  1,
  "Asia/Tokyo",
  "ケーブルテレビ河口湖"
 ],
 [
  "F2NbYrc-gBU",
  "山中湖・富士山",
  "日本",
  "山梨",
  1,
  "Asia/Tokyo",
  "ケーブルテレビ河口湖"
 ],
 [
  "iCxfe27HpaY",
  "グリメンツ",
  "スイス",
  "グリメンツ",
  1,
  "Europe/Zurich",
  "Grimentz Live"
 ],
 [
  "8VjPqa2go6o",
  "アイスランドの火山",
  "アイスランド",
  "レイキャネス半島",
  1,
  "Atlantic/Reykjavik",
  "Fridriksson"
 ],
 [
  "YeEMPcYCbgQ",
  "ケイマン諸島",
  "イギリス領ケイマン諸島",
  "ケイマン諸島",
  1,
  "America/Cayman",
  "EarthCam"
 ],
 [
  "wiVzU1mcCTA",
  "タマリウ海岸",
  "スペイン",
  "タマリウ",
  1,
  "Europe/Madrid",
  "EarthCam"
 ],
 [
  "jtdyLykT_XY",
  "マヨルカ島",
  "スペイン",
  "マヨルカ",
  1,
  "Europe/Madrid",
  "EarthCam"
 ],
 [
  "-q7PIgn8YLY",
  "リスボン滝",
  "南アフリカ",
  "ムプマランガ",
  1,
  "Africa/Johannesburg",
  "Africam"
 ],
 [
  "ldO0Eqoomms",
  "京都・大覚寺",
  "日本",
  "京都",
  2,
  "Asia/Tokyo",
  "京都市観光協会"
 ],
 [
  "P-ZwCFcFv0U",
  "浅草・隅田川",
  "日本",
  "東京",
  2,
  "Asia/Tokyo",
  "浅草LIVEcam"
 ],
 [
  "zKGzYuT5tg0",
  "ベネチア・大運河",
  "イタリア",
  "ベネチア",
  2,
  "Europe/Rome",
  "I Love You Venice"
 ],
 [
  "o5Ie_LpZ9uk",
  "自由の女神",
  "アメリカ",
  "ニューヨーク",
  2,
  "America/New_York",
  "EarthCam"
 ],
 [
  "tErYxn2UM5Y",
  "ブルックリン橋",
  "アメリカ",
  "ニューヨーク",
  2,
  "America/New_York",
  "EarthCam"
 ],
 [
  "mG2gAWY_Guw",
  "ワシントン記念塔",
  "アメリカ",
  "ワシントンD.C.",
  2,
  "America/New_York",
  "EarthCam"
 ],
 [
  "RokBhsAyHoQ",
  "国道1号・栗東",
  "日本",
  "滋賀",
  3,
  "Asia/Tokyo",
  "電材センターチャンネル"
 ],
 [
  "DyYXe3LJOW8",
  "富士山と新東名高速",
  "日本",
  "静岡",
  3,
  "Asia/Tokyo",
  "ケーブルテレビ河口湖"
 ],
 [
  "z4xJYd7931A",
  "ニセコアンヌプリ",
  "日本",
  "北海道",
  3,
  "Asia/Tokyo",
  "ニセコアンヌプリ国際スキー場"
 ],
 [
  "zMCea32gpmg",
  "アビーロード横断歩道",
  "イギリス",
  "ロンドン",
  3,
  "Europe/London",
  "EarthCam"
 ],
 [
  "TPGY7UYzbKw",
  "スノーマン・気象と野生動物",
  "アメリカ",
  "ミシガン州",
  3,
  "America/Detroit",
  "EarthCam"
 ],
 [
  "V71MwYtM6OY",
  "シーサイドハイツ海岸",
  "アメリカ",
  "ニュージャージー州",
  3,
  "America/New_York",
  "EarthCam"
 ],
 [
  "KNetLnB27fE",
  "アラスカ・オーロラ",
  "アメリカ",
  "フェアバンクス",
  3,
  "America/Anchorage",
  "ウェザーニュース"
 ],
 [
  "oDHhffUOgWM",
  "フォートマイヤーズ",
  "アメリカ",
  "フロリダ州",
  3,
  "America/New_York",
  "EarthCam"
 ],
 [
  "Pmdk2kHf-l8",
  "羽田空港 第2ターミナル",
  "日本",
  "東京",
  4,
  "Asia/Tokyo",
  "ANN・テレ朝"
 ],
 [
  "OuCbntsMsWY",
  "成田空港・A滑走路",
  "日本",
  "千葉",
  4,
  "Asia/Tokyo",
  "朝日新聞LIVE"
 ],
 [
  "Jpe05aPuxpY",
  "関西空港",
  "日本",
  "大阪",
  4,
  "Asia/Tokyo",
  "MBS NEWS"
 ],
 [
  "rbjWGup1C1s",
  "日暮里・鉄道",
  "日本",
  "東京",
  4,
  "Asia/Tokyo",
  "鉄道ファンの待合室"
 ],
 [
  "L1W12mAHQEw",
  "向日町操車場",
  "日本",
  "京都",
  4,
  "Asia/Tokyo",
  "鉄道ファンの待合室"
 ],
 [
  "EiUyBIcG4fQ",
  "シカゴ・ミッドウェー空港",
  "アメリカ",
  "シカゴ",
  4,
  "America/Chicago",
  "EarthCam"
 ],
 [
  "VW9EWRbjKl8",
  "ラグランジュ鉄道",
  "アメリカ",
  "ケンタッキー州",
  4,
  "America/New_York",
  "Virtual Railfan"
 ],
 [
  "pmhfmUrxGfY",
  "スウィートウォーター鉄道",
  "アメリカ",
  "テネシー州",
  4,
  "America/New_York",
  "Virtual Railfan"
 ],
 [
  "NP-bvAcswIM",
  "ソルトレイクシティ鉄道",
  "アメリカ",
  "ユタ州",
  4,
  "America/Denver",
  "Virtual Railfan"
 ],
 [
  "IVSoVgGXDoU",
  "プラントシティ鉄道",
  "アメリカ",
  "フロリダ州",
  4,
  "America/New_York",
  "Virtual Railfan"
 ],
 [
  "EdDdTrahHjI",
  "セニャティ・水飲み場",
  "ボツワナ",
  "チョベ",
  5,
  "Africa/Gaborone",
  "Africam"
 ],
 [
  "EbdnE0I_Aoo",
  "タランギレ野生動物",
  "タンザニア",
  "タランギレ",
  5,
  "Africa/Dar_es_Salaam",
  "Africam"
 ],
 [
  "Njur5IV7icE",
  "マサイマラ野生動物",
  "ケニア",
  "マサイマラ",
  5,
  "Africa/Nairobi",
  "Africam"
 ],
 [
  "QWGYS9IOqYc",
  "アフリカペンギン",
  "アメリカ",
  "モントレー",
  5,
  "America/Los_Angeles",
  "Monterey Bay Aquarium"
 ],
 [
  "abbR-Ttd-cA",
  "ラッコ",
  "アメリカ",
  "モントレー",
  5,
  "America/Los_Angeles",
  "Monterey Bay Aquarium"
 ],
 [
  "3P3238M9rtA",
  "キリンの厩舎",
  "アメリカ",
  "グリーンビル",
  5,
  "America/New_York",
  "EarthCam"
 ],
 [
  "nbtzTBRBuzM",
  "北広島",
  "日本",
  "北海道",
  0,
  "Asia/Tokyo",
  "STV札幌テレビ放送"
 ],
 [
  "LPcDAtkX0-Q",
  "大阪・中之島",
  "日本",
  "大阪",
  0,
  "Asia/Tokyo",
  "朝日新聞LIVE"
 ],
 [
  "99vERcrP1bo",
  "山形の風景",
  "日本",
  "山形",
  0,
  "Asia/Tokyo",
  "ライブカメラ山形"
 ],
 [
  "RTY8rF7Ug0k",
  "盛岡・内丸",
  "日本",
  "岩手",
  0,
  "Asia/Tokyo",
  "IWAMIN.TV"
 ],
 [
  "1-O0MCHaBJk",
  "広島・情報カメラ",
  "日本",
  "広島",
  0,
  "Asia/Tokyo",
  "広島ニュースTSS"
 ],
 [
  "E2o-wo0xJDY",
  "徳島駅方面",
  "日本",
  "徳島",
  0,
  "Asia/Tokyo",
  "徳島 眉山・阿波おどり Live Camera"
 ],
 [
  "uF0B9aBI2O0",
  "長岡・殿町",
  "日本",
  "新潟",
  0,
  "Asia/Tokyo",
  "新潟県長岡市殿町ライブカメラ"
 ],
 [
  "bKVGdsMVuMA",
  "東京・築地とレインボーブリッジ",
  "日本",
  "東京",
  0,
  "Asia/Tokyo",
  "朝日新聞LIVE"
 ],
 [
  "TGZw-FpOE54",
  "宇都宮の街並み",
  "日本",
  "栃木",
  0,
  "Asia/Tokyo",
  "宇都宮ライブカメラ"
 ],
 [
  "ZBBezhwzCzY",
  "那覇・国際通り",
  "日本",
  "沖縄",
  0,
  "Asia/Tokyo",
  "バクノビジョン"
 ],
 [
  "5u1QhOehO_A",
  "石垣島・730交差点",
  "日本",
  "沖縄",
  0,
  "Asia/Tokyo",
  "石垣島ライブカメラ"
 ],
 [
  "L8hZmfwy6yU",
  "金沢・街並み",
  "日本",
  "石川",
  0,
  "Asia/Tokyo",
  "北陸朝日放送"
 ],
 [
  "RsEVuHok_nU",
  "横浜みなとみらい",
  "日本",
  "神奈川",
  0,
  "Asia/Tokyo",
  "H.View"
 ],
 [
  "sSt19_O8Xyg",
  "青森駅前",
  "日本",
  "青森",
  0,
  "Asia/Tokyo",
  "ABA青森朝日放送"
 ],
 [
  "kuXzu7p5AUE",
  "九十九里浜",
  "日本",
  "千葉",
  1,
  "Asia/Tokyo",
  "バクノビジョン"
 ],
 [
  "h9v4l3maqfs",
  "宮崎・大淀川",
  "日本",
  "宮崎",
  1,
  "Asia/Tokyo",
  "朝日新聞LIVE"
 ],
 [
  "so_3HK9HIdg",
  "精進湖・富士山",
  "日本",
  "山梨",
  1,
  "Asia/Tokyo",
  "ケーブルテレビ河口湖"
 ],
 [
  "2vtOhscrIG8",
  "高山・アルプス展望公園",
  "日本",
  "岐阜",
  1,
  "Asia/Tokyo",
  "飛騨・高山観光コンベンション協会"
 ],
 [
  "LqSoICQDq2g",
  "広島・里山の風景",
  "日本",
  "広島",
  1,
  "Asia/Tokyo",
  "バクノビジョン"
 ],
 [
  "GQcZGr7u9OY",
  "徳島・眉山",
  "日本",
  "徳島",
  1,
  "Asia/Tokyo",
  "徳島 眉山・阿波おどり Live Camera"
 ],
 [
  "wd2riidtMm0",
  "千里浜の夕日",
  "日本",
  "石川",
  1,
  "Asia/Tokyo",
  "北陸朝日放送"
 ],
 [
  "tuNC0ot0j9I",
  "葉山・富士山と江の島",
  "日本",
  "神奈川",
  1,
  "Asia/Tokyo",
  "ケーブルテレビ河口湖"
 ],
 [
  "W7kZdoqGfTg",
  "美ヶ原高原",
  "日本",
  "長野",
  1,
  "Asia/Tokyo",
  "松本市公式チャンネル"
 ],
 [
  "A9Mpcuo_fu0",
  "鳥取・伏野海岸",
  "日本",
  "鳥取",
  1,
  "Asia/Tokyo",
  "Atelier COCOON"
 ],
 [
  "ofPnqExzc_I",
  "桜島",
  "日本",
  "鹿児島",
  1,
  "Asia/Tokyo",
  "Sakurajima Live Camera"
 ],
 [
  "Ay63GFWdJUg",
  "霧島連山・新燃岳",
  "日本",
  "鹿児島・宮崎",
  1,
  "Asia/Tokyo",
  "KYT鹿児島読売テレビ"
 ],
 [
  "VZSrCwBZBbw",
  "大倉山ジャンプ競技場",
  "日本",
  "北海道",
  2,
  "Asia/Tokyo",
  "STV札幌テレビ放送"
 ],
 [
  "rRJo8uVlAGo",
  "飛騨高山・中橋",
  "日本",
  "岐阜",
  2,
  "Asia/Tokyo",
  "飛騨・高山観光コンベンション協会"
 ],
 [
  "fbY0VRfHsS8",
  "飛騨高山・陣屋前",
  "日本",
  "岐阜",
  2,
  "Asia/Tokyo",
  "飛騨・高山観光コンベンション協会"
 ],
 [
  "3pfpRzVgtoE",
  "松本城と北アルプス",
  "日本",
  "長野",
  2,
  "Asia/Tokyo",
  "松本市公式チャンネル"
 ],
 [
  "a9Lrl0o0TQc",
  "岩見沢・気象",
  "日本",
  "北海道",
  3,
  "Asia/Tokyo",
  "STV札幌テレビ放送"
 ],
 [
  "65mMpFTsYz0",
  "府道19号・摂津",
  "日本",
  "大阪",
  3,
  "Asia/Tokyo",
  "電材センターチャンネル"
 ],
 [
  "g9SJeUH0sWc",
  "新潟県内道路情報",
  "日本",
  "新潟",
  3,
  "Asia/Tokyo",
  "NCT"
 ],
 [
  "MJv8moHUmlU",
  "能登・珠洲",
  "日本",
  "石川",
  3,
  "Asia/Tokyo",
  "北陸朝日放送"
 ],
 [
  "zj7tJYwFHig",
  "能登・輪島",
  "日本",
  "石川",
  3,
  "Asia/Tokyo",
  "北陸朝日放送"
 ],
 [
  "uvNVpMKG8rw",
  "新千歳空港ターミナル",
  "日本",
  "北海道",
  4,
  "Asia/Tokyo",
  "STV札幌テレビ放送"
 ],
 [
  "I1kJB1jdGo0",
  "JR札幌駅",
  "日本",
  "北海道",
  4,
  "Asia/Tokyo",
  "STV札幌テレビ放送"
 ],
 [
  "Y_pOaOmo-BU",
  "大阪環状線・福島駅方面",
  "日本",
  "大阪",
  4,
  "Asia/Tokyo",
  "大阪環状線ライブカメラ"
 ],
 [
  "5sJbHWurzg0",
  "伊丹空港",
  "日本",
  "大阪・兵庫",
  4,
  "Asia/Tokyo",
  "MBS NEWS"
 ],
 [
  "JY0VPKVjmRs",
  "金沢駅・北陸新幹線",
  "日本",
  "石川",
  4,
  "Asia/Tokyo",
  "北陸朝日放送"
 ],
 [
  "M_NtVOwttfM",
  "横浜港・ベイブリッジ",
  "日本",
  "神奈川",
  4,
  "Asia/Tokyo",
  "H.View"
 ],
 [
  "bVxMYb9BquI",
  "横浜港・大さん橋",
  "日本",
  "神奈川",
  4,
  "Asia/Tokyo",
  "H.View"
 ],
 [
  "pcA1VW0n7JU",
  "青森空港",
  "日本",
  "青森",
  4,
  "Asia/Tokyo",
  "ABA青森朝日放送"
 ],
 [
  "cj3pkV9rjk0",
  "伯備線・黒坂",
  "日本",
  "鳥取",
  4,
  "Asia/Tokyo",
  "黒坂ライブカメラ"
 ],
 [
  "VYaWdldfU4Q",
  "伯備線・広島街道踏切",
  "日本",
  "鳥取",
  4,
  "Asia/Tokyo",
  "黒坂ライブカメラ"
 ],
 [
  "41CFSwlGcLU",
  "鹿児島空港",
  "日本",
  "鹿児島",
  4,
  "Asia/Tokyo",
  "KYT鹿児島読売テレビ"
 ],
 [
  "ZCTdrUlC0zE",
  "奄美空港",
  "日本",
  "鹿児島",
  4,
  "Asia/Tokyo",
  "KYT鹿児島読売テレビ"
 ],
 [
  "m0zx7vPJtC0",
  "五月山動物園・ウォンバット",
  "日本",
  "大阪",
  5,
  "Asia/Tokyo",
  "五月山動物園"
 ],
 [
  "Ez6xC43MMTQ",
  "マディソンの街並み",
  "アメリカ",
  "インディアナ州",
  0,
  "America/Indiana/Indianapolis",
  "EarthCam"
 ],
 [
  "MtNX7WKbMYY",
  "クニン",
  "クロアチア",
  "クニン",
  0,
  "Europe/Zagreb",
  "Croatia Live"
 ],
 [
  "9r_RnFZx02E",
  "ドルニシュ",
  "クロアチア",
  "ドルニシュ",
  0,
  "Europe/Zagreb",
  "Croatia Live"
 ],
 [
  "54qgxiqQQb8",
  "フィッシャーマンズビレッジ",
  "タイ",
  "サムイ島",
  0,
  "Asia/Bangkok",
  "The Real Samui Webcam"
 ],
 [
  "UemFRPrl1hk",
  "スクンビット通り",
  "タイ",
  "バンコク",
  0,
  "Asia/Bangkok",
  "The Real Samui Webcam"
 ],
 [
  "Ey5VeqDXhlU",
  "ダニーデン",
  "ニュージーランド",
  "ダニーデン",
  0,
  "Pacific/Auckland",
  "Dunedin Live Webcam"
 ],
 [
  "4wK1tTqO3gk",
  "フンシャル・アリアガ通り",
  "ポルトガル",
  "フンシャル",
  0,
  "Atlantic/Madeira",
  "Madeira-Web"
 ],
 [
  "0YV0Zwg0_D0",
  "マシコの街並み",
  "ポルトガル",
  "マデイラ島",
  0,
  "Atlantic/Madeira",
  "Webcamtaxi"
 ],
 [
  "fP4ecxfsJos",
  "象山から望む台北",
  "台湾",
  "台北",
  0,
  "Asia/Taipei",
  "台北市公式ライブカメラ"
 ],
 [
  "RVvYQghFCXk",
  "ソウル・漢江",
  "韓国",
  "ソウル",
  0,
  "Asia/Seoul",
  "Daily Seoul"
 ],
 [
  "Bv-X2q04Ryc",
  "香港・ビクトリアハーバー",
  "香港",
  "香港",
  0,
  "Asia/Hong_Kong",
  "劉博 Eric Lau"
 ],
 [
  "WHve7zk9jds",
  "スピリット湖",
  "アメリカ",
  "アイオワ州",
  1,
  "America/Chicago",
  "EarthCam"
 ],
 [
  "-Y7U1t8iTgk",
  "ワイルドウッド海岸",
  "アメリカ",
  "ニュージャージー州",
  1,
  "America/New_York",
  "EarthCam"
 ],
 [
  "fVa6-zCBR7A",
  "モントレーベイ・湾",
  "アメリカ",
  "モントレー",
  1,
  "America/Los_Angeles",
  "Monterey Bay Aquarium"
 ],
 [
  "zgBx31a9FY4",
  "プリヴィチ島",
  "クロアチア",
  "プリヴィチ島",
  1,
  "Europe/Zagreb",
  "Croatia Live"
 ],
 [
  "aoVBpEaz_ew",
  "クリスタルベイ・ビーチ",
  "タイ",
  "サムイ島",
  1,
  "Asia/Bangkok",
  "The Real Samui Webcam"
 ],
 [
  "Tpj0cmMVOd0",
  "ラマイ海岸",
  "タイ",
  "サムイ島",
  1,
  "Asia/Bangkok",
  "The Real Samui Webcam"
 ],
 [
  "7qBBcMv4fNI",
  "バラ・ダ・ラゴア",
  "ブラジル",
  "フロリアノポリス",
  1,
  "America/Sao_Paulo",
  "Maaxcam"
 ],
 [
  "mmfsg28Xs2A",
  "イングレーゼス海岸",
  "ブラジル",
  "フロリアノポリス",
  1,
  "America/Sao_Paulo",
  "Maaxcam"
 ],
 [
  "rdCrFl1VlUQ",
  "カンペシェ海岸",
  "ブラジル",
  "フロリアノポリス",
  1,
  "America/Sao_Paulo",
  "Maaxcam"
 ],
 [
  "OFbwpFJWR-U",
  "ポルト・デ・ガリーニャス",
  "ブラジル",
  "ペルナンブーコ州",
  1,
  "America/Recife",
  "Maaxcam"
 ],
 [
  "8M0xbcTO9a4",
  "ポルト・モニス海岸",
  "ポルトガル",
  "マデイラ島",
  1,
  "Atlantic/Madeira",
  "Madeira-Web"
 ],
 [
  "-fYPQ44qgXM",
  "カルヘタ・ビーチ",
  "ポルトガル",
  "マデイラ島",
  1,
  "Atlantic/Madeira",
  "Madeira-Web"
 ],
 [
  "PujA-AJpbek",
  "レイス・マゴス海岸",
  "ポルトガル",
  "マデイラ島",
  1,
  "Atlantic/Madeira",
  "Madeira-Web"
 ],
 [
  "S7RkQIwGG4o",
  "マダレーナ・ド・マール",
  "ポルトガル",
  "マデイラ島",
  1,
  "Atlantic/Madeira",
  "Webcamtaxi"
 ],
 [
  "ZPbQHQNKFY0",
  "ポール・ド・マール",
  "ポルトガル",
  "マデイラ島",
  1,
  "Atlantic/Madeira",
  "Webcamtaxi"
 ],
 [
  "34h_Cy_n0Ok",
  "剣潭山からの台北",
  "台湾",
  "台北",
  1,
  "Asia/Taipei",
  "台北市公式ライブカメラ"
 ],
 [
  "ieIn2xxR6Ho",
  "バッファロー記念碑",
  "アメリカ",
  "ノースダコタ州",
  2,
  "America/Chicago",
  "EarthCam"
 ],
 [
  "LAo1ww3zkkQ",
  "エルサレム・嘆きの壁",
  "イスラエル",
  "エルサレム",
  2,
  "Asia/Jerusalem",
  "EarthCam"
 ],
 [
  "JQaUSSs1Vx4",
  "ピロヴァツの港",
  "クロアチア",
  "ピロヴァツ",
  2,
  "Europe/Zagreb",
  "Croatia Live"
 ],
 [
  "upOiG0CMlnw",
  "プリモシュテン",
  "クロアチア",
  "プリモシュテン",
  2,
  "Europe/Zagreb",
  "Croatia Live"
 ],
 [
  "iSbn8x3IUhs",
  "ロゴズニツァ",
  "クロアチア",
  "ロゴズニツァ",
  2,
  "Europe/Zagreb",
  "Croatia Live"
 ],
 [
  "ueGevhUuqZc",
  "ビッグブッダ周辺",
  "タイ",
  "サムイ島",
  2,
  "Asia/Bangkok",
  "The Real Samui Webcam"
 ],
 [
  "EYdVPJ_wvHo",
  "ヴァーネミュンデ灯台",
  "ドイツ",
  "ロストック",
  2,
  "Europe/Berlin",
  "Livespotting"
 ],
 [
  "XnLqAujZnhY",
  "エルシリオ・ルス橋",
  "ブラジル",
  "フロリアノポリス",
  2,
  "America/Sao_Paulo",
  "Maaxcam"
 ],
 [
  "215ahZ_0rTg",
  "猫空・指南宮",
  "台湾",
  "台北",
  2,
  "Asia/Taipei",
  "台北市公式ライブカメラ"
 ],
 [
  "uvwfYzwY8tg",
  "碧山巌から望む台北",
  "台湾",
  "台北",
  2,
  "Asia/Taipei",
  "台北市公式ライブカメラ"
 ],
 [
  "Ndo_8RuefH4",
  "大稲埕埠頭",
  "台湾",
  "台北",
  2,
  "Asia/Taipei",
  "台北市公式ライブカメラ"
 ],
 [
  "p9CJkmVgxp0",
  "シャイアン鉄道",
  "アメリカ",
  "ワイオミング州",
  4,
  "America/Denver",
  "Virtual Railfan"
 ],
 [
  "2blgPhEGUy0",
  "スポケーン鉄道",
  "アメリカ",
  "ワシントン州",
  4,
  "America/Los_Angeles",
  "Virtual Railfan"
 ],
 [
  "5uZa3-RMFos",
  "シドニー港",
  "オーストラリア",
  "シドニー",
  4,
  "Australia/Sydney",
  "WebcamSydney"
 ],
 [
  "DhkGXCgqWjg",
  "バンクーバー港",
  "カナダ",
  "バンクーバー",
  4,
  "America/Vancouver",
  "Vancouver City Views"
 ],
 [
  "GHEmhcWjiTE",
  "バンクーバー・水上飛行機",
  "カナダ",
  "バンクーバー",
  4,
  "America/Vancouver",
  "Vancouver Port Live"
 ],
 [
  "7AWAGFNept8",
  "キール・運河",
  "ドイツ",
  "キール",
  4,
  "Europe/Berlin",
  "Livespotting"
 ],
 [
  "GF1DYvxDq44",
  "ハンブルク港",
  "ドイツ",
  "ハンブルク",
  4,
  "Europe/Berlin",
  "Livespotting"
 ],
 [
  "zGXXy1hclkA",
  "ブルンスビュッテル・運河",
  "ドイツ",
  "ブルンスビュッテル",
  4,
  "Europe/Berlin",
  "Livespotting"
 ],
 [
  "bZdFIpyKMrQ",
  "フロリアノポリス国際空港",
  "ブラジル",
  "フロリアノポリス",
  4,
  "America/Sao_Paulo",
  "Maaxcam"
 ],
 [
  "pl2bOOZe5S4",
  "フンシャル・マリーナ",
  "ポルトガル",
  "フンシャル",
  4,
  "Atlantic/Madeira",
  "Madeira-Web"
 ],
 [
  "1_1svopiuqg",
  "マデイラ空港",
  "ポルトガル",
  "マデイラ島",
  4,
  "Atlantic/Madeira",
  "Madeira-Web"
 ],
 [
  "AWJi0LgyA28",
  "モントレーベイ・鳥類",
  "アメリカ",
  "モントレー",
  5,
  "America/Los_Angeles",
  "Monterey Bay Aquarium"
 ],
 [
  "zL68biE6wAs",
  "モントレーベイ・ミズクラゲ",
  "アメリカ",
  "モントレー",
  5,
  "America/Los_Angeles",
  "Monterey Bay Aquarium"
 ],
 [
  "tEtg5Kg3voQ",
  "モントレーベイ・サメ",
  "アメリカ",
  "モントレー",
  5,
  "America/Los_Angeles",
  "Monterey Bay Aquarium"
 ],
 [
  "i12eS_2YV-s",
  "アンボセリ・野生動物",
  "ケニア",
  "アンボセリ",
  5,
  "Africa/Nairobi",
  "Africam"
 ],
 [
  "5dhmXmUD1ZE",
  "オルペジェタ・サイ保護区",
  "ケニア",
  "オルペジェタ",
  5,
  "Africa/Nairobi",
  "Africam"
 ],
 [
  "lPVH-2QMgtk",
  "キリマンジャロ麓・水飲み場",
  "ケニア",
  "キャンピ・ヤ・カンジ",
  5,
  "Africa/Nairobi",
  "Africam"
 ],
 [
  "Xe9CPAdyAro",
  "ツァボ国立公園",
  "ケニア",
  "ツァボ",
  5,
  "Africa/Nairobi",
  "Africam"
 ],
 [
  "ljLeMq_KXpY",
  "ワンゲ国立公園・水飲み場",
  "ジンバブエ",
  "ワンゲ",
  5,
  "Africa/Harare",
  "Africam"
 ],
 [
  "BmOLK7LTKbY",
  "セレンゲティ・サファリ",
  "タンザニア",
  "セレンゲティ",
  5,
  "Africa/Dar_es_Salaam",
  "Africam"
 ],
 [
  "vEEGzyCvL8Q",
  "セリンダ・野生動物",
  "ボツワナ",
  "セリンダ",
  5,
  "Africa/Gaborone",
  "Africam"
 ],
 [
  "sQAhSkjRKGk",
  "サビサンド・野生動物",
  "南アフリカ",
  "サビサンド",
  5,
  "Africa/Johannesburg",
  "Africam"
 ],
 [
  "gdrNUUf-cQw",
  "テンベ・ゾウ公園",
  "南アフリカ",
  "テンベ",
  5,
  "Africa/Johannesburg",
  "Africam"
 ]
,
 ["L1duJDAqbJY", "バリ島・ジンバラン", "インドネシア", "バリ島", 3, "Asia/Makassar", "Bali Weather"],
 ["jYThYA_ceN0", "セルイェ・リスナッケン", "ノルウェー", "セルイェ", 1, "Europe/Oslo", "Live Norway"],
 ["_h_ICRmlXgg", "モーロイ", "ノルウェー", "モーロイ", 0, "Europe/Oslo", "Live Norway"],
 ["FwkM8B3ZiPQ", "クロケネス灯台", "ノルウェー", "クロケネス", 1, "Europe/Oslo", "Live Norway"],
 ["NKaFizWO6w0", "ヨールンフィヨルド", "ノルウェー", "ヨールンフィヨルド", 1, "Europe/Oslo", "Live Norway"],
 ["0V59F4M3o88", "ノールフィヨーレイド港", "ノルウェー", "ノールフィヨーレイド", 4, "Europe/Oslo", "Live Norway"],
 ["RA6Jm7sv_F4", "スタヴァンゲル", "ノルウェー", "スタヴァンゲル", 0, "Europe/Oslo", "Live Norway"],
 ["ogH1z3eTi2Q", "ミルクダーレン・スキー場", "ノルウェー", "ミルクダーレン", 3, "Europe/Oslo", "Norway Live"],
 ["ClCfJXiz1HE", "ダバオ・アグダオ高架道路", "フィリピン", "ダバオ", 3, "Asia/Manila", "JazBaz Philippines"],
 ["C27MRwcP-RU", "ティフアナの街並み", "メキシコ", "ティフアナ", 0, "America/Tijuana", "Webcams de México"],
 ["KgikOi82cf8", "プログレソ", "メキシコ", "ユカタン州", 1, "America/Merida", "Webcams de México"],
 ["x5s5w_6GEiM", "メリダ", "メキシコ", "ユカタン州", 0, "America/Merida", "Webcams de México"],
 ["Ma6iPLQZVBo", "カボ・サン・ルーカス海岸", "メキシコ", "カボ・サン・ルーカス", 1, "America/Mazatlan", "Webcams de México"],
 ["tbaYkdQEvpY", "バジャドリド", "メキシコ", "ユカタン州", 0, "America/Merida", "Webcams de México"],
 ["LtvUi_SoTJE", "ポポカテペトル火山", "メキシコ", "メキシコ州", 1, "America/Mexico_City", "Webcams de México"],
 ["m0cDJ8kSjxY", "ベジャス・アルテス宮殿", "メキシコ", "メキシコシティ", 2, "America/Mexico_City", "Webcams de México"],
 ["_3HCFccLKCw", "メキシコシティ・ソカロ広場", "メキシコ", "メキシコシティ", 2, "America/Mexico_City", "Webcams de México"],
 ["5Sadz_2hqR0", "独立記念塔・レフォルマ通り", "メキシコ", "メキシコシティ", 2, "America/Mexico_City", "Webcams de México"]
,
 ["iZzGYJ6aSvQ", "富山県内・お天気カメラ（切替）", "日本", "富山", 3, "Asia/Tokyo", "富山テレビ放送 公式チャンネル"],
 ["hx_NMdEP9qk", "福井県内・駅周辺（4地点切替）", "日本", "福井", 4, "Asia/Tokyo", "福井テレビチャンネル"],
 ["z6tIfP0qS94", "下関・関門橋", "日本", "山口", 4, "Asia/Tokyo", "tysテレビ山口【公式】"],
 ["V6muNB5biYE", "松江・宍道湖", "日本", "島根", 1, "Asia/Tokyo", "1ちゃん!日本海テレビ"],
 ["oOGLOLR8VKw", "長崎港", "日本", "長崎", 4, "Asia/Tokyo", "NCC長崎文化放送"],
 ["jTa775fM-gY", "阿蘇・草千里", "日本", "熊本", 1, "Asia/Tokyo", "熊本ニュース KAB ONLINE"],
 ["-DDn7lAxR-8", "阿蘇中岳・草千里 4K", "日本", "熊本", 1, "Asia/Tokyo", "自然公園財団 阿蘇支部"],
 ["EueDZRzu05Q", "大分・いかりやま温泉周辺", "日本", "大分", 3, "Asia/Tokyo", "にゃんたまチャンネル♪"],
 ["V4sgelp4rZk", "秋田駅前", "日本", "秋田", 0, "Asia/Tokyo", "ABS秋田放送"],
 ["JEFoqOUDUI4", "松江・くにびき大橋", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン株式会社"],
 ["mspMbWuEbxk", "松江・宍道湖大橋", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン株式会社"],
 ["MZZPfI49aB4", "松江・袖師交差点", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン株式会社"],
 ["LifDgfffBSQ", "神戸・南京町", "日本", "兵庫", 2, "Asia/Tokyo", "F.S.T. NET 大阪"],
 ["rPAGOmumees", "仙台駅・マークワン屋上", "日本", "宮城", 0, "Asia/Tokyo", "ミヤテレNEWS NNN"],
 ["9UNpXYB8rCQ", "仙台・東二番丁通り", "日本", "宮城", 3, "Asia/Tokyo", "河北新報オンライン"],
 ["AinAZQgQp_s", "仙台駅前", "日本", "宮城", 0, "Asia/Tokyo", "khb東日本放送"],
 ["TJsy_Z7wgPs", "名古屋・久屋大通公園", "日本", "愛知", 0, "Asia/Tokyo", "トリニティーライブ"],
 ["AU_2zfM4m68", "神戸メリケンパーク", "日本", "兵庫", 2, "Asia/Tokyo", "神戸ウォーターフロント開発機構"],
 ["vcgI-9nsdNM", "高知市・テレビ高知", "日本", "高知", 3, "Asia/Tokyo", "KUTVテレビ高知"],
 ["j4O5DVYGnQM", "群馬県庁・北側展望", "日本", "群馬", 1, "Asia/Tokyo", "群馬県庁32階ライブカメラ"],
 ["D1w7umb0ZqI", "群馬県庁・南側展望", "日本", "群馬", 1, "Asia/Tokyo", "群馬県庁32階ライブカメラ"],
 ["63Q8D9EgJBo", "秋田県内・情報カメラ（4地点切替）", "日本", "秋田", 3, "Asia/Tokyo", "AKT秋田テレビ（公式）"],
 ["hvpzxZB1US8", "筑波山・男体山", "日本", "茨城", 1, "Asia/Tokyo", "筑波山チャンネル"],
 ["IqnTjRGTLb4", "松江・春日北交差点", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン株式会社"],
 ["gCSr3Qm3BDM", "松江・縁結び大橋", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン株式会社"],
 ["Mk8z2d1lHfg", "松江・東上乃木", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン株式会社"],
 ["z0gixuXIAto", "安来・荒島交差点", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン　サブちゃんねる"],
 ["yZYiBmrlFwc", "安来駅前", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン　サブちゃんねる"],
 ["tDEB_0OpBWU", "安来・県境交差点", "日本", "島根", 3, "Asia/Tokyo", "山陰ケーブルビジョン　サブちゃんねる"],
 ["XAmNX3hw3rg", "出雲・白い船公園", "日本", "島根", 1, "Asia/Tokyo", "ひらたCATV"],
 ["4Kqi48raxk4", "出雲・斐伊川瑞穂大橋", "日本", "島根", 3, "Asia/Tokyo", "ひらたCATV"],
 ["ZsoV_eLAngM", "松山城", "日本", "愛媛", 2, "Asia/Tokyo", "【公式】南海放送NEWS（チャン４）"],
 ["L9OqeSJgzKA", "松山空港", "日本", "愛媛", 4, "Asia/Tokyo", "テレビ愛媛【公式】"],
 ["sFhl7CFnNZA", "大分空港", "日本", "大分", 4, "Asia/Tokyo", "【公式】OAB大分ニュース"],
 ["wLSjBfDKEy0", "大分市街", "日本", "大分", 0, "Asia/Tokyo", "毎日新聞SPORTSチャンネル【公式】"],
 ["9BIkodadXVg", "熊本市街・熊本城", "日本", "熊本", 2, "Asia/Tokyo", "熊本ニュース KAB ONLINE"],
 ["A9wLsDmg7eA", "阿蘇・大観峰", "日本", "熊本", 1, "Asia/Tokyo", "阿蘇DC"],
 ["J4gl5Rgyquk", "福島県内・情報カメラ（切替）", "日本", "福島", 3, "Asia/Tokyo", "福島中央テレビNEWS"],
 ["aGhE6D8hkus", "福島県内・お天気カメラ（切替）", "日本", "福島", 3, "Asia/Tokyo", "【福島放送公式】 ときまるTV"],
 ["ZoETGE0w5w8", "長崎市役所・市街", "日本", "長崎", 0, "Asia/Tokyo", "長崎ケーブルメディア[公式]"]
,
 ["2rQs1Zj6iTo", "川越駅西口", "日本", "埼玉", 0, "Asia/Tokyo", "エコーステーション"],
 ["mBJ2MHU8v4M", "佐賀市街", "日本", "佐賀", 0, "Asia/Tokyo", "毎日新聞SPORTSチャンネル【公式】"],
 ["owWQ_TECeVA", "佐賀県内・駅／空港／市街（切替）", "日本", "佐賀", 3, "Asia/Tokyo", "サガテレビ ニュース"],
 ["SXogmIdVoFE", "南伊勢・神前浦", "日本", "三重", 1, "Asia/Tokyo", "～南伊勢ええとこ～ 南伊勢町行政チャンネル"],
 ["xi47AfuVnWA", "綾川町・高山航空公園", "日本", "香川", 1, "Asia/Tokyo", "綾川町高山航空公園"],
 ["6h1wjt49tYk", "坂出・瀬戸大橋", "日本", "香川", 4, "Asia/Tokyo", "KBN"],
 ["FLKZxsNoT0U", "倉敷・鷲羽山から瀬戸大橋", "日本", "岡山", 1, "Asia/Tokyo", "倉敷ケーブルテレビKCTコミちゃん"],
 ["HRPuSpah5Sw", "鳥羽マリンターミナル", "日本", "三重", 4, "Asia/Tokyo", "鳥羽市観光協会"],
 ["5vW1AO9AKtc", "南伊勢・田曽浦", "日本", "三重", 1, "Asia/Tokyo", "～南伊勢ええとこ～ 南伊勢町行政チャンネル"],
 ["YonXVFE9C3g", "鳥羽水族館・ラッコ水槽", "日本", "三重", 5, "Asia/Tokyo", "鳥羽水族館 TOBA AQUARIUM"],
 ["772wqyfnrJA", "金剛山・山頂広場", "日本", "奈良", 1, "Asia/Tokyo", "金剛山ライブ"]
,
 ["GLQhbRGv5qU", "新宿・思い出横丁とJR", "日本", "東京", 4, "Asia/Tokyo", "【LIVE】東京 新宿 鉄道 ライブ Tokyo Shinjuku Live Ch"],
 ["2f9NOSw-FqM", "羽田空港 第1ターミナル", "日本", "東京", 4, "Asia/Tokyo", "TBS NEWS DIG Powered by JNN"],
 ["M33p76aXBdc", "横浜・汽車道", "日本", "神奈川", 2, "Asia/Tokyo", "横浜汽車道ライブカメラ /Live Cam Yokohama Japan"],
 ["gFRtAAmiFbE", "新宿・歌舞伎町 別アングル", "日本", "東京", 0, "Asia/Tokyo", "歌舞伎町 ライブ ちゃんねる 2『 Kabukicho Live Channel II 』"],
 ["DjdUEyjx8GM", "新宿・歌舞伎町", "日本", "東京", 0, "Asia/Tokyo", "歌舞伎町 ライブ ちゃんねる『 Kabukicho Live Channel 』"],
 ["dfVK7ld38Ys", "渋谷・スクランブル交差点", "日本", "東京", 0, "Asia/Tokyo", "FNNプライムオンライン"],
 ["W0V8-6WrgBY", "東京・浜松町駅", "日本", "東京", 4, "Asia/Tokyo", "共同通信LiveCamera"],
 ["aDqrHn775EM", "今治・来島海峡南側", "日本", "愛媛", 4, "Asia/Tokyo", "SKHN"],
 ["7XzfKy8CzdY", "東京ドームシティ", "日本", "東京", 2, "Asia/Tokyo", "東京ドームシティ"],
 ["z1MErdsqsw8", "湯野上温泉駅", "日本", "福島", 4, "Asia/Tokyo", "福島県 下郷町"],
 ["lA6TaaMGgDo", "西武新宿駅前", "日本", "東京", 0, "Asia/Tokyo", "インフォ新宿 channel"],
 ["q8CKL80CHsk", "東京・有明", "日本", "東京", 4, "Asia/Tokyo", "EN DAIBA"],
 ["Zhmmh7l6KEw", "新宿駅東口・クロス新宿", "日本", "東京", 0, "Asia/Tokyo", "【公式】クロス新宿ビジョン"],
 ["MOkZUavnHM4", "三浦海岸", "日本", "神奈川", 1, "Asia/Tokyo", "湾岸Go (TOKYO BAY LIVE CAMERA)"],
 ["Iv2VUE_UhRQ", "上高地・河童橋", "日本", "長野", 1, "Asia/Tokyo", "五千尺ホテル上高地"],
 ["ju3n3bvYlRw", "尾道・千光寺山ロープウェイ", "日本", "広島", 2, "Asia/Tokyo", "千光寺山ロープウェイ"],
 ["s--MDmshT3I", "函館山", "日本", "北海道", 1, "Asia/Tokyo", "ＦＭいるか"],
 ["RQ5h8JqpApQ", "遠野・荒神神社", "日本", "岩手", 2, "Asia/Tokyo", "遠野テレビ【公式】Kacomuチャンネル"],
 ["uytinzUPXeE", "洞爺・内浦湾", "日本", "北海道", 1, "Asia/Tokyo", "ザ・ウィンザーホテル洞爺リゾート&スパ【公式】"],
 ["vOFQt1JWSgE", "高岡・雨晴海岸", "日本", "富山", 1, "Asia/Tokyo", "TCNライブ 高岡ケーブルネットワーク"],
 ["rZckj5mmeXc", "身延・七面山", "日本", "山梨", 1, "Asia/Tokyo", "身延七面山ライブカメラ"],
 ["K-bqbArZiuM", "金剛山・登山口", "日本", "大阪", 1, "Asia/Tokyo", "kongozanTV"],
 ["pPW9tqTL0BU", "日本平・富士山", "日本", "静岡", 1, "Asia/Tokyo", "SBSnews6"],
 ["lsxYH2XQQCg", "淡路島・モンキーセンター", "日本", "兵庫", 5, "Asia/Tokyo", "淡路ザル"],
 ["ywXRfMLuw78", "江の島・ズーム", "日本", "神奈川", 1, "Asia/Tokyo", "FlyingSuika"],
 ["_EvfZr0EmjU", "鳥取砂丘", "日本", "鳥取", 1, "Asia/Tokyo", "鳥取砂丘チャンネル"],
 ["hKQVYhxzmg4", "にかほ・象潟ねむの丘", "日本", "秋田", 1, "Asia/Tokyo", "Scenery & Sound Live Channel"],
 ["HXp5x6llMo4", "軽井沢・小鳥とリス", "日本", "長野", 5, "Asia/Tokyo", "chi s"],
 ["s2ZNpFPJKr8", "タンペレ・鉄道", "フィンランド", "タンペレ", 4, "Europe/Helsinki", "Railcam Finland"],
 ["QO-hO_kwwmY", "サウサンプトン〜カウズ・フェリー", "イギリス", "サウサンプトン", 4, "Europe/London", "Solent Ships"],
 ["oxx7MqjhOpw", "ダブリン湾・港", "アイルランド", "ダブリン", 4, "Europe/Dublin", "Dublin Port"],
 ["P-NlDyi02LM", "ロンドン橋・テムズ川", "イギリス", "ロンドン", 2, "Europe/London", "Beach Life Cams"],
 ["c6P0_rRyisE", "ニューロンドン・鉄道", "アメリカ", "コネチカット州", 4, "America/New_York", "Railside Live"],
 ["HPS48TMmNag", "ダルース・運河", "アメリカ", "ミネソタ州", 4, "America/Chicago", "Duluth Harbor Cam"],
 ["KoB32C-liwI", "ウェストベイ・港", "イギリス", "ドーセット", 4, "Europe/London", "Dorset Council UK"],
 ["fIMbMz2P7Bs", "レベルストーク・鉄道", "カナダ", "レベルストーク", 4, "America/Vancouver", "Virtual Railfan"],
 ["LwihxyJ4V20", "レヴィ・スキー場", "フィンランド", "レヴィ", 1, "Europe/Helsinki", "Levi Ski Resort"],
 ["3nyPER2kzqk", "ダブリン・街並み", "アイルランド", "ダブリン", 0, "Europe/Dublin", "EarthCam"],
 ["RYtgM3-cyvQ", "バリーポート・港", "イギリス", "ウェールズ", 4, "Europe/London", "PC1 Limited"],
 ["VZj8DJrjGKg", "コペル・チトー広場", "スロベニア", "コペル", 2, "Europe/Ljubljana", "Koper Live Cams"],
 ["oURn7l3gpr4", "ブルーアンカー駅", "イギリス", "サマセット", 4, "Europe/London", "RailcamLive - WSR"],
 ["ec6xgmuW1dw", "サウサンプトン・コンテナ港", "イギリス", "サウサンプトン", 4, "Europe/London", "Solent Ships"],
 ["HHp4rjhJsWI", "ムーディーガーデンズ・ペンギン", "アメリカ", "ガルベストン", 5, "America/Chicago", "Moody Gardens"],
 ["9mg9PoFEX2U", "バンクーバー水族館・ラッコ", "カナダ", "バンクーバー", 5, "America/Vancouver", "Vancouver Aquarium"],
 ["_KXHUb0wFRE", "バンクーバー水族館・ラッコ2", "カナダ", "バンクーバー", 5, "America/Vancouver", "Vancouver Aquarium"],
 ["NqOmHpwMUxs", "シアトル水族館・ラッコとオットセイ", "アメリカ", "シアトル", 5, "America/Los_Angeles", "Seattle Aquarium"],
 ["7i8ARjIeM2k", "マイアミ・海中サンゴ礁", "アメリカ", "マイアミ", 5, "America/New_York", "Coral Morphologic"],
 ["w3LjpFhySTg", "モントレーベイ水族館・ケルプの森", "アメリカ", "モントレー", 5, "America/Los_Angeles", "Monterey Bay Aquarium"],
 ["2IYnyd_BNX4", "ニューイングランド水族館・ペンギン", "アメリカ", "ボストン", 5, "America/New_York", "Ozolio Live"],
 ["SUXPnIEpbn4", "成都・パンダ基地", "中国", "成都", 5, "Asia/Shanghai", "iPanda"]
,
 ["0ZWLeCUwSOU", "上野原IC", "日本", "山梨", 3, "Asia/Tokyo", "UTYテレビ山梨公式チャンネル"],
 ["HvJdPF46kak", "長野・善光寺", "日本", "長野", 2, "Asia/Tokyo", "INC長野ケーブルテレビ 【公式】"],
 ["_r-g8wU-0o8", "門司港・関門海峡", "日本", "福岡", 4, "Asia/Tokyo", "SEA & SKY ch"],
 ["6S4qvf97cbQ", "静岡・さった峠", "日本", "静岡", 3, "Asia/Tokyo", "静岡市さった峠 ライブカメラ"],
 ["WAzZUkjgT4k", "信州まつもと空港", "日本", "長野", 4, "Asia/Tokyo", "松本空港"],
 ["yLHx5DV9rB8", "郡山・東北新幹線", "日本", "福島", 4, "Asia/Tokyo", "東北新幹線 アルファライブ"],
 ["rGtE0C62fss", "熊本空港", "日本", "熊本", 4, "Asia/Tokyo", "RKK NEWS DIG"],
 ["l_JqrgyyXXA", "大阪・JR京都線 北向き", "日本", "大阪", 4, "Asia/Tokyo", "N.E.P.　[鉄道]大阪ライブカメラ"],
 ["TUjtOgs_fCM", "新潟駅前", "日本", "新潟", 0, "Asia/Tokyo", "新潟ニュース NST　-NIIGATA NEWS NST-"],
 ["UR1SLIwFDdw", "JR大阪駅", "日本", "大阪", 0, "Asia/Tokyo", "大阪NEWS【テレビ大阪ニュース】"],
 ["THy9p2xJSek", "能登鹿島駅", "日本", "石川", 4, "Asia/Tokyo", "穴水町公式チャンネル"],
 ["Mfq_QtuyrYI", "熊本駅・白川口", "日本", "熊本", 0, "Asia/Tokyo", "RKK NEWS DIG"],
 ["DwKCna1mumk", "サムイ島・チャウエン街並み", "タイ", "サムイ島", 0, "Asia/Bangkok", "The Real Samui Webcam"],
 ["6kX0K9u3NTQ", "ダバオ・バンケロハン", "フィリピン", "ダバオ", 0, "Asia/Manila", "JazBaz Philippines"],
 ["DSRm7V_bsm8", "ダバオ・ソリマン通り", "フィリピン", "ダバオ", 0, "Asia/Manila", "JazBaz Philippines"],
 ["XsOU8JnEpNM", "オルドニョロッジ・野生動物", "ケニア", "チュル丘陵", 5, "Africa/Nairobi", "Africam"],
 ["EO_1LWqsCNE", "ロサンゼルス・ベニスビーチ", "アメリカ", "ロサンゼルス", 1, "America/Los_Angeles", "Teleport.camera"],
 ["ydYDqZQpim8", "ナミブ砂漠・野生動物", "ナミビア", "ナミブ砂漠", 5, "Africa/Windhoek", "NamibiaCam"],
 ["MW3fisTCXRQ", "パンガン島・ビーチ", "タイ", "パンガン島", 1, "Asia/Bangkok", "Teleport.camera"],
 ["bEmFpjwMOvs", "レントーレ・野生動物", "ケニア", "マガディ湖周辺", 5, "Africa/Nairobi", "Africam"],
 ["AAlo3eCPVbk", "ランサローテ空港", "スペイン", "ランサローテ島", 4, "Atlantic/Canary", "LanzaroteWebcam"],
 ["28U-t3fA9ks", "ウィレムスタット・世界遺産", "キュラソー", "ウィレムスタット", 2, "America/Curacao", "SHOWME Caribbean"],
 ["mt7uE-n0YPI", "ベネチア・グーリエ橋", "イタリア", "ベネチア", 2, "Europe/Rome", "I Love You Venice"],
 ["jH43yXDmclA", "フヴァル島", "クロアチア", "フヴァル", 2, "Europe/Zagreb", "Hvar Live"],
 ["loHbMM9JfCs", "キュラソー・マンボビーチ", "キュラソー", "ウィレムスタット", 1, "America/Curacao", "SHOWME Caribbean"],
 ["iMqrD-HBDGo", "スカルスヴォーグ", "ノルウェー", "スカルスヴォーグ", 1, "Europe/Oslo", "Skarsvåg bygdelag live cam"],
 ["AajdfhglWd8", "ウェリントン・ライアル湾", "ニュージーランド", "ウェリントン", 1, "Pacific/Auckland", "John Young"],
 ["wVtzYZkjQS8", "オークランド・バイアダクト港", "ニュージーランド", "オークランド", 4, "Pacific/Auckland", "Auckland Viaduct View"],
 ["2IQmpCXbOmM", "シントマールテン空港・マホビーチ", "シント・マールテン", "マホビーチ", 4, "America/Lower_Princes", "Flightradar24"],
 ["7V_7mzwjZaE", "オアマル・ペンギン", "ニュージーランド", "オアマル", 5, "Pacific/Auckland", "Ōamaru Penguins"]
,
 ["GB85xHlkjWw", "道の駅しもごう", "日本", "福島", 3, "Asia/Tokyo", "福島県 下郷町"],
 ["4bus7bosciE", "釧路市街", "日本", "北海道", 0, "Asia/Tokyo", "北海道新聞　どうしん動画ニュース"],
 ["prhi5doir6U", "仙台空港", "日本", "宮城", 4, "Asia/Tokyo", "河北新報オンライン"],
 ["Pk8Q-69MWSU", "宮島・厳島神社入口", "日本", "広島", 2, "Asia/Tokyo", "【公式】宮島観光協会"],
 ["EmtsXnYXyVM", "紋別・アザラシシーパラダイス", "日本", "北海道", 5, "Asia/Tokyo", "紋別アザラシシーパラダイス"],
 ["1NtYMzERRxs", "新冠・馬の放牧地", "日本", "北海道", 5, "Asia/Tokyo", "動物支援コノドch"],
 ["EeU_fG7pmX4", "熊本市動植物園・マサイキリン", "日本", "熊本", 5, "Asia/Tokyo", "【公式】熊本市動植物園 ライブカメラチャンネル"],
 ["h-aOylbMEsQ", "河津・iZooゾウガメ牧場", "日本", "静岡", 5, "Asia/Tokyo", "KTV12net /小林TV"],
 ["sg-J_5KC8ZU", "テセル島・エコマーレのアザラシ", "オランダ", "テセル島", 5, "Europe/Amsterdam", "TexelInformatie"],
 ["Q-R8BTtlWSY", "奥多摩・野生動物", "日本", "東京", 5, "Asia/Tokyo", "Forest Notes 森の動画チャンネル"],
 ["zZLnDd5iO2g", "秩父・笑にゃんこ王国", "日本", "埼玉", 5, "Asia/Tokyo", "笑にゃんこ王国チャンネル"],
 ["aXAsMcmtJTc", "ラウエルスオーフ・アザラシ保護施設", "オランダ", "ラウエルスオーフ", 5, "Europe/Amsterdam", "Zeehondencentrum"],
 ["g-tfZ65pdn4", "湯島・猫島", "日本", "熊本", 5, "Asia/Tokyo", "湯島猫島ありのまま"],
 ["zlSlSgwnBs8", "カルテンバッハ・ツィラータール", "オーストリア", "カルテンバッハ", 1, "Europe/Vienna", "Martin Wimpissinger"],
 ["j5RCNDsf0xE", "ホッホフューゲン・スキー場", "オーストリア", "ホッホフューゲン", 3, "Europe/Vienna", "Hochfügen im Zillertal"],
 ["dqJOWhicqHM", "ツェル・アム・ゼー湖", "オーストリア", "ツェル・アム・ゼー", 1, "Europe/Vienna", "Zell am See Panorama"],
 ["09hgbu2l-cw", "ヴェクスル・アレーナ", "オーストリア", "ザンクト・コロナ", 3, "Europe/Vienna", "Wexl Arena"],
 ["E0yQjnJnot0", "トウェロ・鉄道", "オランダ", "トウェロ", 4, "Europe/Amsterdam", "DutchRadar"],
 ["7LgzZdKn8xY", "ハノーファー・鉄道", "ドイツ", "ハノーファー", 4, "Europe/Berlin", "Railcam Hannover"],
 ["tmlE1ct0cYk", "プラハ中央駅", "チェコ", "プラハ", 4, "Europe/Prague", "SlowTV"],
 ["gRdT0HnAd4I", "ウースチー・ナド・オルリツィー駅", "チェコ", "ウースチー・ナド・オルリツィー", 4, "Europe/Prague", "SlowTV"],
 ["C5yAhDCnFZI", "チェルチャニ駅", "チェコ", "チェルチャニ", 4, "Europe/Prague", "SlowTV"],
 ["KXecsG2aO48", "ザントフォールト・鉄道", "オランダ", "ザントフォールト", 4, "Europe/Amsterdam", "Live Railcam Zandvoort"],
 ["HZjgxHtNWoQ", "ライン渓谷・鉄道と船", "ドイツ", "ライン中流域", 4, "Europe/Berlin", "viewatch.tv"],
 ["0MlyBggb_Vo", "フライラッシング駅", "ドイツ", "フライラッシング", 4, "Europe/Berlin", "Michael Rack, RSM Connect"],
 ["1phWWCgzXgM", "アムステルダム中央駅", "オランダ", "アムステルダム", 4, "Europe/Amsterdam", "Bouwwebcam - live stream & timelapse video"],
 ["Eg5cYGgOwH4", "ケラヴァ・鉄道", "フィンランド", "ケラヴァ", 4, "Europe/Helsinki", "ahav"],
 ["y9t1g8Ike6g", "ゲティスバーグ・野鳥", "アメリカ", "ペンシルベニア州", 5, "America/New_York", "Gettysburg LiveCam"],
 ["b6-zNf3BGy0", "オハイオ州・野鳥とリス", "アメリカ", "オハイオ州", 5, "America/New_York", "Bird Watching HQ"],
 ["x10vL6_47Dw", "コーネル大学・野鳥", "アメリカ", "イサカ", 5, "America/New_York", "Cornell Lab Bird Cams"],
 ["WtoxxHADnGk", "パナマ・キャノピーロッジ野鳥", "パナマ", "エル・バジェ・デ・アントン", 5, "America/Panama", "Cornell Lab Bird Cams"],
 ["s_UpggS3J9Y", "フィリップスブルフ・港", "シント・マールテン", "フィリップスブルフ", 4, "America/Lower_Princes", "SHOWME Caribbean"],
 ["N5Mb2bjYwZo", "グレートベイ・遊歩道", "シント・マールテン", "フィリップスブルフ", 2, "America/Lower_Princes", "SHOWME Caribbean"],
 ["_ZXMjk5K0_s", "アルバ・イーグルビーチ", "アルバ", "イーグルビーチ", 1, "America/Aruba", "SHOWME Caribbean"],
 ["V7_orOtu-oo", "ラスベガス空港", "アメリカ", "ラスベガス", 4, "America/Los_Angeles", "Flightradar24"],
 ["ac0v_QwqYfw", "モンテゴベイ・サムシャープ広場", "ジャマイカ", "モンテゴベイ", 0, "America/Jamaica", "See Jamaica"],
 ["kdTzzqRh4LQ", "福井・大名町交差点", "日本", "福井", 3, "Asia/Tokyo", "FBC 福井放送公式チャンネル"],
 ["U1fhYEreP4Q", "北陸道・南条SA付近", "日本", "福井", 3, "Asia/Tokyo", "福井ケーブルテレビ"],
 ["IQms8zArI7w", "新潟県内5地点（切替）", "日本", "新潟", 3, "Asia/Tokyo", "TeNY新潟一番ニュース"],
 ["reo2ABoeXvE", "石川県庁・眺望", "日本", "石川", 0, "Asia/Tokyo", "北陸朝日放送公式チャンネル"],
 ["tHMEnSTnFd4", "福井駅・鉄道", "日本", "福井", 4, "Asia/Tokyo", "FBC 福井放送公式チャンネル"],
 ["rWO9PXZwahM", "立山・室堂", "日本", "富山", 1, "Asia/Tokyo", "チューリップテレビ"],
 ["jLZ_T91paAU", "福井・国道8号大和田", "日本", "福井", 3, "Asia/Tokyo", "福井ケーブルテレビ"],
 ["3e_uPkJCTNo", "瀬長島・那覇空港", "日本", "沖縄", 4, "Asia/Tokyo", "BANKSY GINOWAN"],
 ["WknwFmhKRdQ", "鹿児島・甲突川河口と桜島", "日本", "鹿児島", 1, "Asia/Tokyo", "株式会社南電工"],
 ["zNahac5x0Tw", "長崎空港", "日本", "長崎", 4, "Asia/Tokyo", "NCC長崎文化放送"],
 ["PeElJClXtzE", "垂水市・桜島近景", "日本", "鹿児島", 1, "Asia/Tokyo", "財宝公式チャンネル"],
 ["CzgSFUAbE9s", "福岡・山口宇部空港（切替）", "日本", "福岡・山口", 4, "Asia/Tokyo", "福岡TNC ニュース"],
 ["LRgGBlcL4KU", "県営名古屋空港", "日本", "愛知", 4, "Asia/Tokyo", "[公式]スターキャット"],
 ["ygedW8Q-pOc", "オタワ・市街", "カナダ", "オタワ", 0, "America/Toronto", "skyviewca"],
 ["_0wPODlF9wU", "キャンモア・メインストリート", "カナダ", "キャンモア", 0, "America/Edmonton", "CanmoreAlberta.com"],
 ["JqZ7ogAfsMQ", "セントルイス動物園・ペンギン", "アメリカ", "セントルイス", 5, "America/Chicago", "Saint Louis Zoo"],
 ["1zPPAq7jZDc", "ブレイクニー岬・ハイイロアザラシ", "イギリス", "ノーフォーク", 5, "Europe/London", "National Trust"],
 ["Sr_quFooKEs", "シンシナティ動物園・カバ", "アメリカ", "シンシナティ", 5, "America/New_York", "The Cincinnati Zoo & Botanical Garden"]
].map(([id,name,country,city,cat,tz,provider])=>({id,name,country,city,cat,tz,provider}));
