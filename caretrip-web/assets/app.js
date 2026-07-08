/* =========================================================
   CareTrip — shared site script (PPT 기획 기반 멀티페이지)
   ========================================================= */
const STORE = "https://play.google.com/store/apps/details?id=kr.caretrip.app";
const ICON  = "img/25.06.26%20원업크리에이티브_케어트립_아이콘_1.jpg";

/* ---------- Navigation (PPT 사이트맵) ---------- */
const NAV = [
  {href:"about.html",      key:"nav_about",   page:"about",      ko:"케어트립"},
  {href:"treatments.html", key:"nav_treat",   page:"treatments", ko:"추천시술"},
  {href:"benefits.html",   key:"nav_benefit", page:"benefits",   ko:"특전"},
  {href:"guide.html",      key:"nav_guide",   page:"guide",      ko:"이용방법"},
  {href:"columns.html",    key:"nav_column",  page:"columns",    ko:"칼럼"},
  {href:"reviews.html",    key:"nav_review",  page:"reviews",    ko:"후기"},
  {href:"faq.html",        key:"nav_faq",     page:"faq",        ko:"FAQ"}
];

/* ---------- Japanese dictionary (KO는 HTML에 있음) ---------- */
const JA = {
  nav_about:"ケアトリップ", nav_treat:"おすすめ施術", nav_benefit:"特典", nav_guide:"ご利用方法",
  nav_column:"コラム", nav_review:"口コミ", nav_faq:"FAQ", nav_download:"アプリDL", nav_hospitals:"提携病院",

  foot_about:"日本など外国人が韓国で医療を安心して受けられるよう支援する、韓国医療観光の統合プラットフォームです。",
  foot_h1:"メニュー", foot_h2:"情報", foot_h3:"お問い合わせ",
  foot_tel:"電話相談", foot_line:"LINE相談", foot_app:"アプリダウンロード",
  foot_note:"本サイトはデモ・テスト用であり、実際の医療行為・診断は提供しません。",
  float_line:"LINE相談",

  /* ===== HOME ===== */
  hero_tag:"韓国医療旅行のすべて",
  hero_title:"日本から韓国へ、<br><span class='hl'>安心の医療旅行</span>を始めましょう。",
  hero_lead:"皮膚科・整形外科・歯科・韓方まで、検証された韓国の病院と人気施術を日本語でつなぐ医療旅行プラットフォーム。病院探しから予約・通訳・術後ケアまで一つのアプリで。",
  hero_cta1:"アプリをダウンロード", hero_cta2:"おすすめ施術を見る",
  stat1:"診療分野ネットワーク", stat2:"日本語対応サポート", stat3:"LINEコンシェルジュ", stat4:"予約から術後ケアまで",

  home_about_eyebrow:"ケアトリップとは？",
  home_about_main:"検証された医療機関と最適な施術をつなぐ、<span class='hl'>新しい韓国医療旅行の基準</span>。",
  home_about_sub:"安全性と診療実績を検証した医療機関、短い滞在でも可能な施術だけを厳選。病院選びから予約・通訳・帰国後のケアまで、全工程を日本語でご案内します。",
  home_more:"詳しく見る →",

  sp_eyebrow:"SPECIALTIES", sp_title:"診療分野", sp_sub:"皮膚科・整形外科・歯科・韓方から気になる分野を選ぶと、合う病院と人気施術をすぐにご案内します",
  sp1_t:"皮膚科", sp1_d:"水光・リフティング・レーザーなど旅行中に受けられる人気施術。", sp1_c:"人気施術多数",
  sp2_t:"整形外科", sp2_d:"二重・鼻・輪郭など自然な仕上がりの整形。", sp2_c:"専門医相談",
  sp3_t:"歯科", sp3_d:"ホワイトニング・矯正・インプラントまで。", sp3_c:"当日相談可能",
  sp4_t:"韓方", sp4_d:"韓方ダイエット・リフティング・むくみケア。", sp4_c:"癒しケア",

  fd_eyebrow:"SELF FINDER", fd_title:"かんたん施術さがし", fd_sub:"診療分野と施術を選ぶと、予想費用とおすすめ提携病院をすぐにご案内します",

  home_treat_eyebrow:"MONTHLY PICK", home_treat_title:"今月のおすすめ施術", home_treat_sub:"病院ごとのイベント価格と推奨滞在日数まで一目で比較",
  home_benefit_eyebrow:"CARETRIP BENEFIT", home_benefit_title:"ケアトリップだけの特典", home_benefit_sub:"初回割引クーポンから予約代行、帰国後の術後ケアまで",
  home_hos_eyebrow:"PARTNER CLINICS", home_hos_title:"検証された提携病院", home_hos_sub:"安全性と診療実績を検証した提携病院だけをご紹介します",
  home_hos_link:"提携病院をすべて見る →",

  dl_title:"今すぐ、安心の韓国医療旅行を始めましょう", dl_sub:"ケアトリップアプリをインストールすると、初回クーポンとウェルカムギフトをすぐに受け取れます。",
  dl_gp1:"GET IT ON", dl_as1:"Coming soon", dl_soon:"準備中", qr_t:"QRですぐインストール", qr_d:"カメラでスキャンしてください",

  /* ===== ABOUT (케어트립) ===== */
  ab_hero_t:"ケアトリップ", ab_hero_p:"皮膚科・整形外科・歯科・韓方まで、安全性が検証された韓国の病院を厳選。短い旅行日程に合う施術を選び、予約・通訳・術後ケアまで日本語でご案内します。",
  ab_main:"検証された医療機関と滞在期間に合う最適な施術をつなぐ、<span class='hl'>新しい医療観光の基準</span>をケアトリップが始めます。",
  ab_sub:"安全性が検証された医療機関と、短い滞在でも可能な施術を厳選しました。韓国医療を初めて体験する瞬間から帰国の日まで、より簡単で快適にご案内します。",
  af1_t:"LINE 1:1コンシェルジュ", af1_d:"相談から予約まで、日本語で安心・信頼のサポート。",
  af2_t:"現地確認済みの医療機関", af2_d:"現地確認を経た信頼できる病院のみを厳選。",
  af3_t:"短い日程向けの施術構成", af3_d:"短い滞在でも可能な効率的な施術だけを推薦。",
  af4_t:"安心ケアシステム", af4_d:"訪問前の相談から帰国後の回復まで一緒にサポート。",
  sol_eyebrow:"DIFFERENCE", sol_title:"ケアトリップだけの差別化ソリューション", sol_sub:"有名な所より「きちんとした」病院を探す方のために",
  s1_t:"多様な診療分野ネットワーク", s1_d:"皮膚美容・整形外科・歯科・韓医院など信頼できる医療機関情報を幅広く提供し、比較を通じてぴったりの病院を見つけます。",
  s2_t:"徹底した医療陣検証システム", s2_d:"医療陣の専門性、診療分野の熟練度、専門医の有無を丁寧に確認し、プレミアムクオリティを維持します。",
  s3_t:"オーダーメイド医療キュレーション", s3_d:"過剰診療の心配なく、状態と目的に合う医療機関をマッチングし、効率的で安全な同行を実現します。",
  s4_t:"滞在期間に合わせた推薦", s4_d:"滞在日程を考慮し、短期間でも可能な施術だけを厳選・推薦して効率的な医療観光体験を提供します。",
  rec_t:"こんな方におすすめです！",
  rec1:"「自分にどんな施術が合うのか分からない」", rec2:"「相談を受けて慎重に決めたい」",
  rec3:"「有名な所より『きちんとした』病院を探したい」", rec4:"「短い旅行日程で受けられる施術を探したい」",
  ab_svc_eyebrow:"SUPPORT", ab_svc_title:"はじめての方も安心のサポート", ab_svc_sub:"言語の不安なく韓国医療を受けられるように",
  ab_v1_t:"通訳サポート", ab_v1_d:"日本人相談員がビデオ・電話・訪問当日まで直接ご案内します。",
  ab_v2_t:"LINE相談サポート", ab_v2_d:"QRで友だち追加後、トークから簡単に相談を開始できます。",
  ab_v3_t:"価格・決済の事前案内", ab_v3_d:"予想費用を事前にご案内し、会員限定の特別価格も提供します。",
  ab_v4_t:"予約・相談サポート", ab_v4_d:"病院予約から日程調整まで、専任チームが日本語で対応します。",

  /* ===== TREATMENTS (추천시술) ===== */
  tr_hero_t:"おすすめ施術", tr_hero_p:"水光注射・リフティング・ホワイトニング・インプラントなど人気施術を、病院ごとのイベント価格と一緒に比較。滞在日程に合う施術を選んで予約できます。",
  tr_month_eyebrow:"MONTHLY PICK", tr_month_title:"今月のおすすめ施術", tr_month_sub:"病院ごとのイベント価格・推奨滞在日数まで一目で",
  tr_pop_eyebrow:"TRENDING", tr_pop_title:"韓国人気施術 #キーワード", tr_pop_sub:"SNSでよく言及されるキーワードから施術を探しましょう",
  tr_pkg_eyebrow:"PACKAGE", tr_pkg_title:"おすすめパッケージ", tr_pkg_sub:"航空送迎・宿泊・通訳・術後ケアまで含んだ安心パッケージ",
  pk_inc:"含まれる施術", pk_svc:"含まれるサービス", pk_view_hos:"対応可能な病院を見る", pk_consult:"このパッケージを相談",
  pk_note:"※ 表示価格は目安です。施術内容・病院により変動し、正確な費用は相談後にご案内します。",
  tr_hos_link:"この施術が可能な提携病院を見る →",

  /* ===== HOSPITALS ===== */
  hp_hero_t:"提携病院", hp_hero_p:"安全性と診療実績を検証した提携病院をご紹介します。カードをタップすると、診療科目・主な施術・医療サービスなど詳細をご確認いただけます。",
  hp_note:"※ 病院情報は各病院の公式ホームページをもとに整理した参考資料であり、最新の内容はアプリでご確認いただけます。",

  /* ===== BENEFITS (특전) ===== */
  bn_hero_t:"ケアトリップだけの特典", bn_hero_p:"初回割引クーポン、予約・通訳の代行、帰国後の術後ケアやハッピーコールまで、ケアトリップ会員だけの特典を一目でご確認ください。",
  bn_coup_eyebrow:"FIRST VISIT", bn_coup_title:"初回限定クーポン", bn_coup_sub:"韓国の病院が初めての方のための科別特別特典",
  bn_coup_note:"※ インストール後すぐ利用可能 ・ 他人への譲渡不可 ・ 重複割引不可",
  bn_svc_eyebrow:"MEMBER BENEFIT", bn_svc_title:"会員だけの安心特典", bn_svc_sub:"予約代行から術後ケア・キャンセルサポートまで",
  bb1_t:"予約代行", bb1_d:"複雑な韓国医療の予約を日本語で正確かつ楽に代行します。病院マッチング・日程調整・準備案内まで。",
  bb2_t:"術後ケア", bb2_d:"帰国後も日本語専任チームが回復経過をチェックし、病院との連絡までサポートします。",
  bb3_t:"ハッピーコール", bb3_d:"施術・手術別の回復段階に合わせた定期連絡で、むくみ・痛みなどの状態を確認します。",
  bb4_t:"人気施術特別価格", bb4_d:"アプリ会員専用の優待価格とプロモーション特典を提供します。",
  bb5_t:"キャンセル・変更サポート", bb5_d:"病院との予約変更やキャンセルを代行。日程変更もいつでも日本語で対応します。",
  bb6_t:"回復ガイド", bb6_d:"施術別に、帰国後の生活で気をつける点(食事・運動・洗顔など)を日本語でご案内します。",

  /* ===== GUIDE (이용방법) ===== */
  gd_hero_t:"アプリの使い方", gd_hero_p:"アプリ設置 → 施術・日程の登録 → おすすめ病院 → 予約まで4ステップで完結。LINE 1:1相談もQRひとつで始められます。",
  gd_app_eyebrow:"HOW TO USE", gd_app_title:"アプリの使い方", gd_app_sub:"4ステップで完結する安心の韓国医療旅行",
  st1_t:"ケアトリップを始める", st1_d:"Playストアで「ケアトリップ」アプリをダウンロードし、会員登録してください。",
  st2_t:"希望施術・日程を登録", st2_d:"希望する施術と訪問日程を選ぶと、条件に合うクリニック情報を確認できます。",
  st3_t:"あなたに合ったクリニック推薦", st3_d:"施術・予算・日程をもとに、日本語相談が可能なクリニックをご案内します。",
  st4_t:"予約・コンシェルジュサポート", st4_d:"相談から予約進行まで、ケアトリップが丁寧にお手伝いします。",
  gd_line_eyebrow:"LINE", gd_line_title:"LINE相談のご利用方法", gd_line_sub:"QR友だち追加から相談開始まで、かんたん4ステップ",
  ls1_t:"STEP 1", ls1_d:"メイン画面のQRコードをLINEアプリでスキャンし、友だち追加をしてください。",
  ls2_t:"STEP 2", ls2_d:"「チャットで相談」を選び、ご希望の相談内容を入力してください。",
  ls3_t:"STEP 3", ls3_d:"表示された案内内容を確認し、「許可する」ボタンを押してください。",
  ls4_t:"STEP 4", ls4_d:"必要な相談情報を入力し、「相談を始める」を押してください。",

  /* ===== COLUMNS (칼럼) ===== */
  cl_hero_t:"韓国美容医療コラム", cl_hero_p:"専門医が自ら執筆した施術情報と診療科別ガイド、韓国の最新美容医療トレンドを日本語で読めます。",
  cl_eyebrow:"MEDICAL COLUMN", cl_title:"韓国美容医療コラム ＆ ニュース", cl_sub:"専門医コラムと科別情報、韓国の最新美容トレンドまで",

  /* ===== REVIEWS (후기) ===== */
  rv_hero_t:"口コミ・後記", rv_hero_p:"ケアトリップで韓国の施術を受けた日本のお客様の、実際の訪問口コミと施術別の満足度をご確認いただけます。",
  rv_eyebrow:"REAL REVIEW", rv_title:"リアルレビュー", rv_sub:"ケアトリップと一緒だった日本のお客様の実際の口コミ",
  rv_ba_eyebrow:"BEFORE & AFTER", rv_ba_title:"Before & After", rv_ba_sub:"施術のBefore & Afterは各病院所有の症例をアプリでご確認いただけます(診療科別)",
  rv_ba_derm:"皮膚科", rv_ba_plastic:"整形外科", rv_ba_dental:"歯科", rv_ba_oriental:"韓方",
  rv_ba_note:"※ Before & Afterはケアトリップではなく各病院所有の症例です。",

  /* ===== FAQ ===== */
  fq_hero_t:"よくある質問", fq_hero_p:"予約方法、費用と決済、通訳サポート、術後ケアまで、はじめての方から特に多いご質問をまとめて先にお答えします。",
  fq_eyebrow:"FAQ", fq_title:"よくある質問", fq_sub:"気になる点をまとめました",
  q1:"日本語だけでも利用できますか？", a1:"はい。相談から予約、訪問当日の通訳、帰国後の術後ケアまで、すべて日本語でサポートします。韓国語が分からなくても安心してご利用いただけます。",
  q2:"短い旅行日程でも施術を受けられますか？", a2:"滞在期間を考慮し、短期間でも可能な施術だけを厳選して推薦します。移動動線や回復期間まで考慮した最適なスケジュールをご案内します。",
  q3:"予約はどのように進みますか？", a3:"アプリで希望施術と日程を登録すると、条件に合う病院リストが表示されます。どれを選べばよいか分からない場合は「まず相談」を選ぶと、ケアトリップ相談チームがお手伝いします。",
  q4:"価格と決済はどう確認しますか？", a4:"各病院の詳細ページで施術ごとのイベント価格や予想費用を確認でき、アプリ会員専用の特別価格が提供されます。",
  q5:"帰国後も相談できますか？", a5:"はい。LINE・カカオトーク・メールなどで帰国後も日本語で回復経過の相談ができ、定期のハッピーコールで状態を確認します。",
  q6:"予約のキャンセル・変更もできますか？", a6:"専任チームが病院との予約変更やキャンセルを代行します。日程変更が生じたら、いつでも日本語でお問い合わせください。",
  ct_eyebrow:"CONTACT", ct_title:"無料相談・お問い合わせ", ct_sub:"下のフォームからお気軽にご相談ください。担当者よりご連絡いたします。",
  ci_h:"お問い合わせ先", ci_line:"LINE", ci_tel:"電話", ci_hours:"受付時間", ci_hours_v:"平日 10:00–19:00 (韓国時間)",
  ci_line_v:"LINE 1:1相談", ci_tel_v:"アプリ・お問い合わせ",
  f_name:"お名前", f_contact:"ご連絡先(メール/電話)", f_dept:"ご希望の分野", f_msg:"ご相談内容",
  f_dept_ph:"選択してください", f_msg_ph:"ご希望の施術、旅行日程、ご予算などをご記入ください。",
  f_submit:"相談を送信する", f_note:"※ デモページのため実際には送信されません。",

  /* JS-generated labels */
  all:"すべて", derm:"皮膚科", plastic:"整形外科", dental:"歯科", oriental:"韓方", women:"女性医療",
  consult:"相談する", detail:"詳細を見る →", close:"閉じる",
  subway:"最寄り駅", hours:"診療時間", tel:"電話", treat:"診療科目・施術", intro:"病院紹介", map:"周辺の宿おすすめ",
  est:"予想費用", reco:"おすすめ提携病院", reset:"やり直す", byConsult:"相談のうえご案内",
  fd_s1:"診療分野", fd_s2:"施術選択", fd_s3:"予想結果", stay:"推奨滞在"
};

/* ---------- UI labels (JS-rendered, both langs) ---------- */
const T = {
  ko:{ all:"전체", derm:"피부과", plastic:"성형외과", dental:"치과", oriental:"한방", women:"여성의료",
    consult:"상담·예약하기", detail:"상세보기 →", close:"닫기",
    subway:"가까운 역", hours:"진료시간", tel:"전화", treat:"진료과목·시술", intro:"병원 소개", map:"근처 숙소 추천",
    est:"예상 비용", reco:"추천 제휴 병원", reset:"다시 선택", byConsult:"상담 후 안내",
    fd_s1:"진료 분야", fd_s2:"시술 선택", fd_s3:"예상 결과", stay:"권장 체류",
    pk_inc:"포함 시술", pk_svc:"포함 서비스", pk_view_hos:"가능한 병원 보기", pk_consult:"이 패키지 상담하기" },
  ja:{ all:JA.all, derm:JA.derm, plastic:JA.plastic, dental:JA.dental, oriental:JA.oriental, women:JA.women,
    consult:JA.consult, detail:JA.detail, close:JA.close, subway:JA.subway, hours:JA.hours, tel:JA.tel,
    treat:JA.treat, intro:JA.intro, map:JA.map, est:JA.est, reco:JA.reco, reset:JA.reset, byConsult:JA.byConsult,
    fd_s1:JA.fd_s1, fd_s2:JA.fd_s2, fd_s3:JA.fd_s3, stay:JA.stay,
    pk_inc:JA.pk_inc, pk_svc:JA.pk_svc, pk_view_hos:JA.pk_view_hos, pk_consult:JA.pk_consult }
};

/* ---------- Carousel images ---------- */
const IMG = {
  ko:{ slides:["25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지전체.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지01.jpg","25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지02.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지03.jpg","25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지04.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지05.jpg","25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지06.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지07.jpg"]},
  ja:{ slides:["25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)전체.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)01.jpg","25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)02.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)03.jpg","25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)04.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)05.jpg","25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)06.jpg",
    "25.10.17 원업크리에이티브_케어트립_앱스토어 소개 이미지(일본어)07.jpg"]}
};

/* ---------- Hospitals (병원별 진료과목·시술) ---------- */
const HOSPITALS = [
  { id:"greeny", name:"그리니피부과", dept:"derm",
    region:{ko:"피부과 전문의 의원",ja:"皮膚科専門医の医院"}, subway:{ko:"",ja:""}, hours:{ko:"",ja:""}, tel:"",
    feats:["specialist","private","jp"],
    treat:{ko:["리프팅·안티에이징","모공·흉터","색소","쁘띠·스킨부스터","여드름·홍조"],ja:["リフティング・アンチエイジング","毛穴・傷跡","色素","プチ・スキンブースター","ニキビ・赤み"]},
    intro:{ko:"‘자연스러운 아름다움을 그리다’를 모토로 하는 피부과 전문의 의원입니다. 대한민국 의사 중 단 2%뿐인 피부과 전문의가 한 분 한 분의 피부 상태를 세심하게 살펴 1:1 맞춤 시술을 진행하며, 무리하지 않으면서도 건강하고 자연스러운 피부결을 만들어 드립니다.",ja:"「自然な美しさを描く」をモットーとする皮膚科専門医の医院です。韓国の医師のうちわずか2%しかいない皮膚科専門医が、お一人おひとりの肌状態を丁寧に診て1:1オーダーメイド施術を行い、無理なく健康的で自然な肌へと導きます。"} },
  { id:"lydia", name:"리디아여성의원", dept:"women",
    region:{ko:"서울 강남 · 신논현역",ja:"ソウル 江南 ・ 新論峴駅"}, subway:{ko:"9호선 신논현역 · 2호선 강남역 인근",ja:"9号線 新論峴駅 ・ 2号線 江南駅すぐ"}, hours:{ko:"",ja:""}, tel:"02-3482-2300",
    feats:["female","near","jp"],
    treat:{ko:["이쁜이주사(질축소)","유륜·유두 미백","자궁근종용해술","슈링크·인디고 리프팅","점·잡티·사마귀 제거","여드름 솔루션"],ja:["女性形成注射","乳輪・乳頭美白","子宮筋腫溶解術","シュリンク・インディゴリフティング","シミ・イボ除去","ニキビソリューション"]},
    intro:{ko:"산부인과 전문의가 직접 진료하는 여성성형·여성의료 전문 의원입니다. 안전을 가장 먼저 생각하는 시술과 1:1 맞춤 상담, 그리고 시술 이후까지 이어지는 철저한 사후관리를 원칙으로 합니다. 강남대로 SPAO빌딩 9층에 있어 신논현역과 강남역에서 가깝습니다.",ja:"産婦人科専門医が直接診療する女性形成・女性医療の専門医院です。安全を最優先に考えた施術と1:1オーダーメイドの相談、そして施術後まで続く徹底した術後ケアを原則としています。江南大路SPAOビル9階にあり、新論峴駅・江南駅から近くて便利です。"} },
  { id:"mind", name:"마인드피부과", dept:"derm",
    region:{ko:"서울 마포 · 홍대입구역",ja:"ソウル 麻浦 ・ 弘大入口駅"}, subway:{ko:"홍대입구역 8번 출구",ja:"弘大入口駅 8番出口"}, hours:{ko:"평일 10:30–20:00 · 토 10:00–15:00 (일·공휴일 휴진)",ja:"平日 10:30–20:00 ・ 土 10:00–15:00（日・祝休診）"}, tel:"02-333-3133",
    feats:["near","parking","jp"],
    treat:{ko:["스페셜 클리닉","깨끗한 피부","안티에이징","피부질환"],ja:["スペシャルクリニック","クリアスキン","アンチエイジング","皮膚疾患"]},
    intro:{ko:"‘일상에 지친 피부를 건강하게 회복하는 공간’을 지향하는 홍대 피부과입니다. 피부과 전문의가 정확하게 진료하고, 방문하는 동안 편안하게 쉴 수 있는 환경을 갖추었습니다. 건물 안 주차타워를 무료로 이용하실 수 있어 방문도 편리합니다.",ja:"「日常に疲れた肌を健やかに回復させる空間」を目指す弘大の皮膚科です。皮膚科専門医が的確に診療し、ご来院の間ゆっくりと休める環境を整えています。建物内の駐車タワーを無料でご利用いただけるので、通院も便利です。"} },
  { id:"miso", name:"삼성연세고운미소치과", dept:"dental",
    region:{ko:"서울 · 연세고운미소 삼성점",ja:"ソウル ・ 延世コウンミソ 三成店"}, subway:{ko:"",ja:""}, hours:{ko:"월·화 야간진료 운영",ja:"月・火 夜間診療あり"}, tel:"",
    feats:["night","specialist","jp"],
    treat:{ko:["임플란트","인비절라인","미소 교정","심미 치료","치아 살리기(보존)"],ja:["インプラント","インビザライン","矯正","審美治療","歯の保存治療"]},
    intro:{ko:"연세대학교 치과대학 석·박사 출신의 전문 의료진이 진료하는 치과 네트워크로, 전국에 15개 지점을 운영하고 있습니다. 구강악안면외과·보존과·교정과 전문의가 함께 협진하여 정확하게 진단하고, 한 분 한 분에게 꼭 맞는 치료를 제공합니다.",ja:"延世大学歯科大学の修士・博士出身の専門医療陣が診療する歯科ネットワークで、全国に15の支店を運営しています。口腔顎顔面外科・保存科・矯正科の専門医が連携して正確に診断し、お一人おひとりにぴったり合った治療を提供します。"} },
  { id:"system", name:"시스템피부과", dept:"derm",
    region:{ko:"광주 광산구 수완동",ja:"光州 光山区 水完洞"}, subway:{ko:"",ja:""}, hours:{ko:"",ja:""}, tel:"062-710-2100",
    feats:["specialist","premium","private"],
    treat:{ko:["리프팅·안티에이징","미백·색소","여드름·흉터·모공","제모·탈모","피부관리·수액"],ja:["リフティング・アンチエイジング","美白・色素","ニキビ・傷跡・毛穴","脱毛・薄毛","スキンケア・点滴"]},
    intro:{ko:"‘피부 관리에 체계를 더하다’를 지향하며 피부과 전문의 대표원장이 책임지고 운영하는 광주 수완동 피부과입니다. 검증된 고급 장비와 1:1 프라이빗 케어룸을 갖추어, 피부 질환 치료부터 미용 시술까지 한 곳에서 편안하게 진료받으실 수 있습니다.",ja:"「肌ケアに体系を加える」を掲げ、皮膚科専門医の院長が責任を持って運営する光州・水完洞の皮膚科です。検証された高級機器と1:1プライベートケアルームを備え、皮膚疾患の治療から美容施術まで一か所で安心して受けていただけます。"} },
  { id:"toomyung", name:"투명피부과", dept:"derm",
    region:{ko:"피부 질환·미용 맞춤 진료",ja:"皮膚疾患・美容のオーダーメイド診療"}, subway:{ko:"",ja:""}, hours:{ko:"",ja:""}, tel:"",
    feats:["specialist","premium","jp"],
    treat:{ko:["써마지 FLX","울쎄라 골드","리프팅","탄력·주름 개선"],ja:["サーマジ FLX","ウルセラ ゴールド","リフティング","ハリ・シワ改善"]},
    intro:{ko:"‘피부에 건강을 더하다’를 모토로, 피부 질환부터 미용까지 개개인에게 맞춘 진료 시스템을 갖춘 피부과입니다. 써마지 FLX와 울쎄라 골드를 비롯한 리프팅 시술을 중심으로, 피부 상태에 가장 잘 맞는 최적의 치료를 제안합니다.",ja:"「肌に健康をプラスする」をモットーに、皮膚疾患から美容までお一人おひとりに合わせた診療システムを備えた皮膚科です。サーマジFLXやウルセラゴールドをはじめとするリフティング施術を中心に、肌状態に最も合った最適な治療をご提案します。"} },
  { id:"heritique", name:"헤리티크피부과", dept:"derm",
    region:{ko:"서울 종로 · 광화문",ja:"ソウル 鍾路 ・ 光化門"}, subway:{ko:"광화문 (고려빌딩 2층)",ja:"光化門（高麗ビル2階）"}, hours:{ko:"월–금 10:00–19:30 · 토 10:00–14:30 (일·공휴일 휴진)",ja:"月–金 10:00–19:30 ・ 土 10:00–14:30（日・祝休診）"}, tel:"02-733-2237",
    feats:["specialist","private","near"],
    treat:{ko:["리프팅·안티에이징","색조·홍조","여드름·흉터·모공","제모","피부관리·수액"],ja:["リフティング・アンチエイジング","色調・赤み","ニキビ・傷跡・毛穴","脱毛","スキンケア・点滴"]},
    intro:{ko:"‘조금 느리더라도 안정적이고 섬세하게, 더 예쁘게’를 원칙으로, 피부과 전문의이자 피부과학 박사인 원장이 직접 시술하는 광화문 피부과입니다. 프리미엄 장비와 프라이빗 1인 관리실을 갖추어, 다른 사람의 시선 없이 편안하고 안정적으로 진료받으실 수 있습니다.",ja:"「少しゆっくりでも安定的に、繊細に、より美しく」を原則に、皮膚科専門医であり皮膚科学博士でもある院長が直接施術する光化門の皮膚科です。プレミアム機器とプライベート個室を備え、人目を気にせず落ち着いて診療を受けていただけます。"} },
  { id:"acro", name:"아크로한의원", dept:"oriental",
    region:{ko:"한방 비만·다이어트 중심",ja:"韓方肥満・ダイエット中心"}, subway:{ko:"",ja:""}, hours:{ko:"",ja:""}, tel:"",
    feats:["private","jp","map"],
    treat:{ko:["한방 다이어트","추나 요법","턱관절 균형(FCST)","스포츠 한의학"],ja:["韓方ダイエット","推拿(チュナ)療法","顎関節バランス(FCST)","スポーツ韓医学"]},
    intro:{ko:"한방 비만·다이어트를 중심으로 추나요법과 턱관절 균형(FCST), 스포츠 한의학까지 진료하는 한의원입니다. 경희대학교 한의학 석·박사 과정을 밟은 대표원장이 개개인의 체질과 몸 상태를 살펴 꼭 맞는 한방 치료를 제공합니다.",ja:"韓方の肥満・ダイエットを中心に、推拿(チュナ)療法や顎関節バランス(FCST)、スポーツ韓医学まで診療する韓医院です。慶熙大学韓医学の修士・博士課程を修めた院長が、体質や体の状態を丁寧に診て、一人ひとりにぴったり合った韓方治療を提供します。"} }
];
const FEAT = {
  specialist:{ko:"전문의 진료",ja:"専門医診療"}, female:{ko:"여성의사",ja:"女性医師"}, near:{ko:"역세권",ja:"駅近"},
  night:{ko:"야간진료",ja:"夜間診療"}, parking:{ko:"무료주차",ja:"無料駐車"}, premium:{ko:"프리미엄 장비",ja:"プレミアム機器"},
  private:{ko:"1:1 맞춤",ja:"1:1オーダーメイド"}, jp:{ko:"일본어 상담",ja:"日本語相談"}, map:{ko:"근처 숙소 추천",ja:"周辺の宿おすすめ"}
};

/* ---------- 이달의 추천시술 ---------- */
const TREATMENTS = [
  { em:"✨", dept:"derm", badge:"EVENT", stay:{ko:"1일",ja:"1日"}, name:{ko:"물광·스킨부스터",ja:"水光・スキンブースター"},
    desc:{ko:"리쥬란·스킨부스터 등 짧은 일정에도 만족도 높은 물광 케어.",ja:"リジュラン・スキンブースターなど短い日程でも満足度の高い水光ケア。"}, old:"", price:{ko:"가격 준비중",ja:"価格準備中"} },
  { em:"💎", dept:"derm", badge:"POPULAR", stay:{ko:"2일",ja:"2日"}, name:{ko:"리프팅 레이저",ja:"リフティングレーザー"},
    desc:{ko:"울쎄라·써마지·온다리프팅 등 여행 중 받을 수 있는 탄력 케어.",ja:"ウルセラ・サーマジ・オンダなど旅行中に受けられるハリケア。"}, old:"", price:{ko:"가격 준비중",ja:"価格準備中"} },
  { em:"🦷", dept:"dental", badge:"DENTAL", stay:{ko:"1일",ja:"1日"}, name:{ko:"치아 미백·클리닝",ja:"ホワイトニング・クリーニング"},
    desc:{ko:"화이트닝·스케일링을 합리적인 가격에. 한국 치과 데뷔.",ja:"ホワイトニング・スケーリングをリーズナブルに。韓国歯科デビュー。"}, old:"", price:{ko:"가격 준비중",ja:"価格準備中"} }
];
const POPTAGS = ["#울쎄라","#리쥬란","#써마지","#온다리프팅","#물광주사","#포텐자","#피코레이저","#인모드","#쌍꺼풀","#코성형","#윤곽","#치아미백"];

/* ---------- 패키지 ---------- */
const TIERS = [
  { id:"starter", best:false, lvl:"BEGINNER", name:{ko:"뷰티 스타터",ja:"ビューティー スターター"}, tag:{ko:"한국 미용이 처음이신 분께",ja:"韓国美容がはじめての方へ"}, dur:{ko:"2박 3일",ja:"2泊3日"}, save:"", price:{ko:"가격 준비중",ja:"価格準備中"}, old:{ko:"",ja:""},
    inc:{ko:["보톡스 / 필러","레이저 토닝","아쿠아필","피부 진단"],ja:["ボトックス / フィラー","レーザートーニング","アクアピール","肌診断"]}, svc:{ko:["공항 픽업","호텔 안내","통역","사후관리 키트"],ja:["空港送迎","ホテル案内","通訳","術後ケアキット"]} },
  { id:"plus", best:true, lvl:"POPULAR", name:{ko:"뷰티 플러스",ja:"ビューティー プラス"}, tag:{ko:"만족도를 확실히 높이고 싶은 분께",ja:"満足度をしっかり上げたい方へ"}, dur:{ko:"3박 4일",ja:"3泊4日"}, save:"", price:{ko:"가격 준비중",ja:"価格準備中"}, old:{ko:"",ja:""},
    inc:{ko:["스킨부스터 / 리쥬란","물광 관리","울쎄라 부분","레이저 토닝"],ja:["スキンブースター / リジュラン","水光ケア","ウルセラ部分","レーザートーニング"]}, svc:{ko:["공항 픽업","호텔 안내","통역","화상 상담","사후관리 키트"],ja:["空港送迎","ホテル案内","通訳","ビデオ相談","術後ケアキット"]} },
  { id:"premium", best:false, lvl:"PREMIUM", name:{ko:"뷰티 프리미엄",ja:"ビューティー プレミアム"}, tag:{ko:"확실한 변화를 원하는 분께",ja:"確実な変化を望む方へ"}, dur:{ko:"4박 5일",ja:"4泊5日"}, save:"", price:{ko:"가격 준비중",ja:"価格準備中"}, old:{ko:"",ja:""},
    inc:{ko:["울쎄라 풀페이스","써마지 FLX","리프팅 레이저","프리미엄 스킨케어"],ja:["ウルセラ フルフェイス","サーマジ FLX","リフティングレーザー","プレミアムスキンケア"]}, svc:{ko:["공항 픽업","호텔 안내","전담 통역","화상 상담","VIP 의전","사후관리 풀케어"],ja:["空港送迎","ホテル案内","専任通訳","ビデオ相談","VIP対応","術後フルケア"]} }
];

/* ---------- 첫 방문 쿠폰 ---------- */
const COUPONS = [
  { dept:{ko:"피부과",ja:"皮膚科"}, name:{ko:"한국 물광피부 데뷔 쿠폰",ja:"韓国水光肌デビュークーポン"}, off:{ko:"준비중",ja:"準備中"}, desc:{ko:"리쥬란·포텐자·피코레이저·스킨부스터 대상. CareTrip 고객 한정 특별가.",ja:"リジュラン・ポテンツァ・ピコレーザー・スキンブースター対象。CareTrip会員限定特別価格。"} },
  { dept:{ko:"성형외과",ja:"整形外科"}, name:{ko:"첫 성형 안심 쿠폰",ja:"初めての整形安心クーポン"}, off:{ko:"준비중",ja:"準備中"}, desc:{ko:"쌍꺼풀·윤곽·코성형·리프팅 대상. 안심 일본어 상담부터 시작하세요.",ja:"二重・輪郭・鼻整形・リフティング対象。安心の日本語相談から。"} },
  { dept:{ko:"치과",ja:"歯科"}, name:{ko:"스마일 데뷔 쿠폰",ja:"スマイルデビュークーポン"}, off:{ko:"준비중",ja:"準備中"}, desc:{ko:"미백·라미네이트·교정 상담 등. 일본어 상담 + 간단 구강 체크 제공.",ja:"ホワイトニング・ラミネート・矯正相談など。日本語相談＋簡単口腔チェック提供。"} },
  { dept:{ko:"한의원",ja:"韓医院"}, name:{ko:"K-한방 케어 쿠폰",ja:"K-韓方ケアクーポン"}, off:{ko:"준비중",ja:"準備中"}, desc:{ko:"한방 다이어트·리프팅·붓기 관리까지. 한국 한방 케어 힐링 쿠폰.",ja:"韓方ダイエット・リフティング・むくみケアまで。韓国韓方ケアの癒しクーポン。"} },
  { dept:{ko:"전 과 공통",ja:"全科共通"}, name:{ko:"케어트립 오픈 기념 쿠폰",ja:"ケアトリップオープン記念クーポン"}, off:{ko:"준비중",ja:"準備中"}, desc:{ko:"앱 설치 후 발급되는 오픈 기념 쿠폰을 준비 중입니다.",ja:"アプリインストール後に発給されるオープン記念クーポンを準備中です。"} },
  { dept:{ko:"웰컴 기프트",ja:"ウェルカムギフト"}, name:{ko:"앱 설치 기념품",ja:"アプリインストール記念品"}, off:{ko:"준비중",ja:"準備中"}, desc:{ko:"첫 방문 웰컴 기프트를 준비 중입니다.",ja:"初回ウェルカムギフトを準備中です。"} }
];

/* ---------- 칼럼 ---------- */
const COLUMNS = [
  { em:"👩‍⚕️", cat:{ko:"칼럼",ja:"コラム"}, name:{ko:"전문의 칼럼",ja:"専門医コラム"}, desc:{ko:"각 과 전문의의 진료 케이스·강연·최신 미용의료 정보를 소개합니다.",ja:"各科の専門医による診療ケース・講演・最新美容医療情報を紹介します。"} },
  { em:"🧴", cat:{ko:"피부과",ja:"皮膚科"}, name:{ko:"한국 피부과 정보",ja:"韓国皮膚科情報"}, desc:{ko:"현지 한국 고객에게도 인정받은 병원의 진료 케이스와 ‘찐리뷰’를 소개합니다.",ja:"現地の韓国のお客様にも認められた病院の診療ケースと「本音レビュー」を紹介します。"} },
  { em:"💉", cat:{ko:"성형외과",ja:"整形外科"}, name:{ko:"한국 성형외과 정보",ja:"韓国整形外科情報"}, desc:{ko:"전문의 상담·시술 케이스와 Before & After 증례를 확인하세요.",ja:"専門医相談・施術ケースとBefore & After症例をご確認ください。"} },
  { em:"🦷", cat:{ko:"치과",ja:"歯科"}, name:{ko:"한국 치과 정보",ja:"韓国歯科情報"}, desc:{ko:"미백·교정·임플란트 등 한국 치과 시술 정보를 일본어로 안내합니다.",ja:"ホワイトニング・矯正・インプラントなど韓国歯科の施術情報を日本語でご案内します。"} },
  { em:"🌿", cat:{ko:"한방",ja:"韓方"}, name:{ko:"한국 한방병원 정보",ja:"韓国韓医院情報"}, desc:{ko:"한방 다이어트·리프팅 등 한국 한방 케어의 특징을 소개합니다.",ja:"韓方ダイエット・リフティングなど韓国韓方ケアの特徴を紹介します。"} },
  { em:"📰", cat:{ko:"뉴스",ja:"ニュース"}, name:{ko:"한국 뉴스 · 트렌드",ja:"韓国ニュース ・ トレンド"}, desc:{ko:"한국의 최근 유행과 연예인 미용 시술, 새로 나온 시술 뉴스를 소개합니다.",ja:"韓国の最近の流行や芸能人の美容施術、新しく登場した施術ニュースを紹介します。"} }
];

/* ---------- 후기 (실제 후기 확보 전까지 비움 — 가상 후기 미사용) ---------- */
const REVIEWS = [];

/* ---------- Finder ---------- */
const FINDER = {
  derm:{ label:{ko:"피부과",ja:"皮膚科"}, items:[
    {t:{ko:"물광·스킨부스터",ja:"水光・スキンブースター"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["greeny","mind","system","toomyung","heritique"]},
    {t:{ko:"리프팅(울쎄라·써마지)",ja:"リフティング(ウルセラ・サーマジ)"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["toomyung","system","heritique","greeny"]},
    {t:{ko:"색소·잡티",ja:"色素・シミ"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["system","heritique","greeny","mind"]},
    {t:{ko:"여드름·모공",ja:"ニキビ・毛穴"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["greeny","system","mind","toomyung"]} ]},
  plastic:{ label:{ko:"성형·여성",ja:"整形・女性"}, items:[
    {t:{ko:"여성성형(이쁜이주사 등)",ja:"女性形成"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["lydia"]},
    {t:{ko:"리프팅(슈링크·인디고)",ja:"リフティング(シュリンク等)"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["lydia"]} ]},
  dental:{ label:{ko:"치과",ja:"歯科"}, items:[
    {t:{ko:"치아 미백·클리닝",ja:"ホワイトニング・クリーニング"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["miso"]},
    {t:{ko:"임플란트·교정",ja:"インプラント・矯正"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["miso"]} ]},
  oriental:{ label:{ko:"한방",ja:"韓方"}, items:[
    {t:{ko:"한방 다이어트",ja:"韓方ダイエット"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["acro"]},
    {t:{ko:"추나·리프팅 관리",ja:"推拿・リフティングケア"}, price:{ko:"__CONSULT__",ja:"__CONSULT__"}, hos:["acro"]} ]}
};

/* ========================================================= */
let curLang = "ko";
const KO = {};

function buildHeader(){
  const host=document.getElementById("site-header"); if(!host) return;
  const page=document.body.dataset.page||"";
  const menu=NAV.map(n=>`<li><a href="${n.href}" class="${n.page===page?'active':''}" data-i18n="${n.key}">${n.ko}</a></li>`).join("");
  host.innerHTML=`<header class="site"><div class="wrap nav">
    <a href="index.html" class="logo"><img class="logo-ic" src="${ICON}" alt="CareTrip">Care<b>Trip</b></a>
    <ul class="menu" id="menu">${menu}</ul>
    <div class="nav-right">
      <div class="lang" id="lang"><button data-lang="ko" class="on">한국어</button><button data-lang="ja">日本語</button></div>
      <a href="${STORE}" target="_blank" rel="noopener" class="btn btn-primary" data-i18n="nav_download">어플다운로드</a>
      <button class="hamb" id="hamb" aria-label="menu"><span></span><span></span><span></span></button>
    </div></div></header>`;
}
function buildFooter(){
  const host=document.getElementById("site-footer"); if(!host) return;
  host.innerHTML=`<footer class="site"><div class="wrap">
    <div class="foot-top">
      <div class="foot-brand"><div class="logo"><img class="logo-ic" src="${ICON}" alt="CareTrip">Care<b style="color:#6f82ff">Trip</b></div>
        <p data-i18n="foot_about">일본 등 외국인이 한국에서 병원 치료를 쉽게 받을 수 있도록 돕는 한국 의료관광 통합 플랫폼입니다.</p></div>
      <div><h4 data-i18n="foot_h1">메뉴</h4><ul>
        <li><a href="about.html" data-i18n="nav_about">케어트립</a></li>
        <li><a href="treatments.html" data-i18n="nav_treat">추천시술</a></li>
        <li><a href="hospitals.html" data-i18n="nav_hospitals">제휴병원</a></li>
        <li><a href="benefits.html" data-i18n="nav_benefit">특전</a></li></ul></div>
      <div><h4 data-i18n="foot_h2">정보</h4><ul>
        <li><a href="guide.html" data-i18n="nav_guide">이용방법</a></li>
        <li><a href="columns.html" data-i18n="nav_column">칼럼</a></li>
        <li><a href="reviews.html" data-i18n="nav_review">후기</a></li>
        <li><a href="faq.html" data-i18n="nav_faq">자주하는질문</a></li></ul></div>
      <div><h4 data-i18n="foot_h3">문의</h4><ul>
        <li><a href="#" data-i18n="foot_line">LINE 상담</a></li>
        <li><a href="faq.html#contact" data-i18n="foot_tel">전화 상담</a></li>
        <li><a href="${STORE}" target="_blank" rel="noopener" data-i18n="foot_app">어플 다운로드</a></li></ul></div>
    </div>
    <div class="foot-bot"><span>© 2026 CareTrip. All rights reserved.</span>
      <span data-i18n="foot_note">본 사이트는 데모 테스트용이며, 실제 의료 행위·진단을 제공하지 않습니다.</span></div>
  </div></footer>`;
}
function buildLine(){
  if(document.querySelector(".float-line")) return;
  const a=document.createElement("a");
  a.href="#"; a.className="float-line";
  a.innerHTML=`<span>💬</span><span data-i18n="float_line">LINE 상담</span>`;
  document.body.appendChild(a);
}

/* ---------- Carousel ---------- */
let cIndex=0,cCount=0,cTimer=null;
function buildCarousel(lang){
  const track=document.getElementById("cTrack"); if(!track) return;
  const dots=document.getElementById("cDots");
  const imgs=(IMG[lang]||IMG.ko).slides;
  track.innerHTML=imgs.map((s,i)=>`<div class="c-slide"><img src="img/${encodeURI(s)}" alt="CareTrip ${i+1}" loading="${i<2?'eager':'lazy'}"></div>`).join("");
  dots.innerHTML=imgs.map((_,i)=>`<button class="c-dot${i===0?' on':''}" data-i="${i}"></button>`).join("");
  cCount=imgs.length;cIndex=0;updateCarousel();
  dots.querySelectorAll(".c-dot").forEach(d=>d.addEventListener("click",()=>{cIndex=+d.dataset.i;updateCarousel();restartAuto();}));
}
function updateCarousel(){const t=document.getElementById("cTrack");if(!t)return;t.style.transform=`translateX(-${cIndex*100}%)`;document.querySelectorAll("#cDots .c-dot").forEach((d,i)=>d.classList.toggle("on",i===cIndex));}
function nextSlide(){if(!cCount)return;cIndex=(cIndex+1)%cCount;updateCarousel();}
function prevSlide(){if(!cCount)return;cIndex=(cIndex-1+cCount)%cCount;updateCarousel();}
function restartAuto(){if(!document.getElementById("cTrack"))return;if(cTimer)clearInterval(cTimer);cTimer=setInterval(nextSlide,5000);}

/* ---------- Hospitals ---------- */
let hosFilterVal="all";
function renderHospitals(){
  const grid=document.getElementById("hosGrid"); if(!grid) return;
  const L=T[curLang], fw=document.getElementById("hosFilter");
  if(fw){
    const depts=["all",...Array.from(new Set(HOSPITALS.map(h=>h.dept)))];
    fw.innerHTML=depts.map(d=>`<button data-d="${d}" class="${d===hosFilterVal?'on':''}">${L[d]||d}</button>`).join("");
    fw.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{hosFilterVal=b.dataset.d;renderHospitals();}));
  }
  const limit=grid.dataset.limit?+grid.dataset.limit:999;
  const list=HOSPITALS.filter(h=>hosFilterVal==="all"||h.dept===hosFilterVal).slice(0,limit);
  const specWord=curLang==='ja'?'専門医':'전문의';
  const HOSTHEME={derm:"derm",women:"plastic",plastic:"plastic",dental:"dental",oriental:"oriental"};
  grid.innerHTML=list.map(h=>{
    const feats=h.feats.slice(0,4).map(f=>`<span>${FEAT[f][curLang]}</span>`).join("");
    return `<div class="hcard" data-id="${h.id}">
      <div class="hthumb hthumb-${HOSTHEME[h.dept]||'derm'}"><span class="hthumb-brand">CareTrip</span><b>${h.name}</b><span class="hthumb-tag">${L[h.dept]}</span></div>
      <div class="hmain">
        <span class="hloc-pill">📍 ${h.region[curLang]}</span>
        <h3>${h.name}</h3>
        <p class="hdesc">${h.intro[curLang]}</p>
        <div class="hfeats">${feats}</div>
      </div>
      <div class="hspec"><div class="hspec-ic">🩺</div><b>${L[h.dept]} ${specWord}</b><span class="hspec-more">${L.detail}</span></div>
    </div>`;
  }).join("");
  grid.querySelectorAll(".hcard").forEach(c=>c.addEventListener("click",()=>openModal(c.dataset.id)));
}
function openModal(id){
  const modal=document.getElementById("hosModal"); if(!modal) return;
  const h=HOSPITALS.find(x=>x.id===id); if(!h) return;
  const L=T[curLang];
  document.getElementById("mName").textContent=h.name;
  document.getElementById("mDep").textContent=L[h.dept];
  const row=(icon,k,v)=> v?`<div class="m-row"><div class="k">${icon} ${k}</div><div class="v">${v}</div></div>`:"";
  let html=`<p class="m-intro">${h.intro[curLang]}</p>`;
  html+=`<div class="m-row"><div class="k">🏥 ${L.treat}</div><div class="v"><div class="m-treat">${h.treat[curLang].map(t=>`<span>${t}</span>`).join("")}</div></div></div>`;
  html+=row("🚈",L.subway,h.subway[curLang])+row("🕒",L.hours,h.hours[curLang])+row("📞",L.tel,h.tel)+row("🛏️",L.map,curLang==='ja'?"アプリで確認":"앱에서 확인");
  html+=`<div class="modal-cta"><a class="btn btn-primary" href="${STORE}" target="_blank" rel="noopener">${L.consult}</a><a class="btn btn-ghost" href="#" data-close>${L.close}</a></div>`;
  document.getElementById("mBody").innerHTML=html; modal.classList.add("open");
  modal.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();closeModal();}));
}
function closeModal(){const m=document.getElementById("hosModal");if(m)m.classList.remove("open");}

/* ---------- Treatments / tags ---------- */
function renderTreatments(){
  const g=document.getElementById("treatGrid");
  if(g){ const L=T[curLang];
    g.innerHTML=TREATMENTS.map(t=>`<div class="tcard"><div class="thumb"><span class="badge">${t.badge}</span><span class="stay">${L.stay} ${t.stay[curLang]}</span><span class="emoji">${t.em}</span></div>
      <div class="tbody"><h3>${t.name[curLang]}</h3><p>${t.desc[curLang]}</p><div class="price">${t.old?`<s>${t.old}</s>`:""}${t.price[curLang]}</div></div></div>`).join("");
  }
  const tg=document.getElementById("popTags");
  if(tg) tg.innerHTML=POPTAGS.map(t=>`<a href="hospitals.html">${t}</a>`).join("");
}
/* ---------- Packages ---------- */
function renderPackages(){
  const tg=document.getElementById("pkgTiers"); const L=T[curLang];
  if(tg) tg.innerHTML=TIERS.map(p=>`<div class="pkg${p.best?' best':''}">${p.best?`<span class="best-tag">BEST</span>`:""}
      <div class="lvl">${p.lvl}</div><h3>${p.name[curLang]}</h3><div class="tagline">${p.tag[curLang]}</div>
      <div class="dur">🗓 ${p.dur[curLang]}</div>
      <div class="price">${p.save?`<span class="save">SAVE ${p.save}</span>`:""}<div class="amt">${p.old[curLang]?`<s>${p.old[curLang]}</s>`:""}${p.price[curLang]}</div></div>
      <ul class="inc">${p.inc[curLang].map(i=>`<li>${i}</li>`).join("")}</ul>
      <div class="svc">${p.svc[curLang].map(s=>`<span>${s}</span>`).join("")}</div>
      <div class="pkg-cta"><a class="btn btn-primary" href="${STORE}" target="_blank" rel="noopener">${L.pk_consult}</a><a class="btn btn-ghost" href="hospitals.html">${L.pk_view_hos}</a></div></div>`).join("");
}
/* ---------- Coupons ---------- */
function renderCoupons(){
  const g=document.getElementById("couponGrid"); if(!g) return;
  g.innerHTML=COUPONS.map(c=>`<div class="coupon"><div class="dept">${c.dept[curLang]}</div><h3>${c.name[curLang]}</h3><div class="off">${c.off[curLang]}</div><p>${c.desc[curLang]}</p></div>`).join("");
}
/* ---------- Columns ---------- */
function renderColumns(){
  const g=document.getElementById("columnGrid"); if(!g) return;
  g.innerHTML=COLUMNS.map(c=>`<div class="colcard"><div class="em">${c.em}</div><div class="cat">${c.cat[curLang]}</div><h3>${c.name[curLang]}</h3><p>${c.desc[curLang]}</p></div>`).join("");
}
/* ---------- Reviews ---------- */
function renderReviews(){
  const g=document.getElementById("reviewGrid"); if(!g) return;
  if(!REVIEWS.length){
    g.innerHTML=`<div class="review review-empty"><p class="q">${curLang==='ja'?'実際のお客様の口コミを準備中です。':'실제 고객 후기를 준비 중입니다.'}</p></div>`;
    return;
  }
  g.innerHTML=REVIEWS.map(r=>`<div class="review"><div class="stars">★★★★★</div><p class="q">“${r.q[curLang]}”</p>
    <div class="meta"><div class="av">${r.av}</div><div><b>${r.name}</b><span>${r.meta[curLang]}</span></div></div></div>`).join("");
}
/* ---------- Finder ---------- */
let fdDept=null,fdItem=null;
function renderFinder(){
  const panel=document.getElementById("fdPanel"); if(!panel) return;
  const L=T[curLang];
  const s1=document.getElementById("fdStep1"),s2=document.getElementById("fdStep2"),s3=document.getElementById("fdStep3");
  if(s1)s1.classList.add("on"); if(s2)s2.classList.toggle("on",!!fdDept); if(s3)s3.classList.toggle("on",fdItem!==null);
  let html=`<div class="fd-label">STEP 1. ${L.fd_s1}</div><div class="fd-opts">`;
  html+=Object.keys(FINDER).map(k=>`<button class="fd-opt${fdDept===k?' on':''}" data-dept="${k}">${FINDER[k].label[curLang]}</button>`).join("")+`</div>`;
  if(fdDept){ html+=`<div class="fd-label" style="margin-top:24px">STEP 2. ${L.fd_s2}</div><div class="fd-opts">`;
    html+=FINDER[fdDept].items.map((it,i)=>`<button class="fd-opt${fdItem===i?' on':''}" data-item="${i}">${it.t[curLang]}</button>`).join("")+`</div>`; }
  if(fdDept&&fdItem!==null){ const it=FINDER[fdDept].items[fdItem];
    const priceTxt=it.price[curLang]==="__CONSULT__"?L.byConsult:it.price[curLang];
    const recos=it.hos.map(id=>HOSPITALS.find(h=>h.id===id)).filter(Boolean);
    html+=`<div class="fd-label" style="margin-top:24px">STEP 3. ${L.fd_s3}</div>
      <div class="fd-result"><div class="price-lbl">${L.est}</div><div class="price-val">${priceTxt}</div>
      <div class="fd-reco-lbl">${L.reco}</div><div class="fd-reco">${recos.map(h=>`<a data-open="${h.id}">${h.name}</a>`).join("")}</div>
      <div class="fd-actions"><a class="btn btn-primary" href="${STORE}" target="_blank" rel="noopener">${L.consult}</a><button class="btn btn-ghost" id="fdReset">${L.reset}</button></div></div>`; }
  panel.innerHTML=html;
  panel.querySelectorAll("[data-dept]").forEach(b=>b.addEventListener("click",()=>{fdDept=b.dataset.dept;fdItem=null;renderFinder();}));
  panel.querySelectorAll("[data-item]").forEach(b=>b.addEventListener("click",()=>{fdItem=+b.dataset.item;renderFinder();}));
  panel.querySelectorAll("[data-open]").forEach(a=>a.addEventListener("click",()=>openModal(a.dataset.open)));
  const rs=document.getElementById("fdReset"); if(rs)rs.addEventListener("click",()=>{fdDept=null;fdItem=null;renderFinder();});
}

/* ---------- Language ---------- */
function setLang(lang){
  curLang=(lang==="ja")?"ja":"ko";
  document.documentElement.lang=curLang;
  const dict=(curLang==="ja")?JA:KO;
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.getAttribute("data-i18n");if(dict[k]!==undefined)el.innerHTML=dict[k];});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{const k=el.getAttribute("data-i18n-ph");if(dict[k]!==undefined)el.setAttribute("placeholder",dict[k]);});
  buildCarousel(curLang); restartAuto();
  renderHospitals(); renderTreatments(); renderPackages(); renderCoupons(); renderColumns(); renderReviews(); renderFinder();
  document.querySelectorAll("#lang button").forEach(b=>b.classList.toggle("on",b.dataset.lang===curLang));
  try{ localStorage.setItem("ct_lang",curLang); }catch(e){}
}

function initSite(){
  buildHeader(); buildFooter();
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.getAttribute("data-i18n");if(KO[k]===undefined)KO[k]=el.innerHTML;});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{const k=el.getAttribute("data-i18n-ph");if(KO[k]===undefined)KO[k]=el.getAttribute("placeholder");});
  document.querySelectorAll("#lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
  const hamb=document.getElementById("hamb"),menu=document.getElementById("menu");
  if(hamb&&menu){hamb.addEventListener("click",()=>menu.classList.toggle("open"));menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));}
  const cn=document.getElementById("cNext"),cp=document.getElementById("cPrev"),car=document.getElementById("carousel");
  if(cn)cn.addEventListener("click",()=>{nextSlide();restartAuto();});
  if(cp)cp.addEventListener("click",()=>{prevSlide();restartAuto();});
  if(car){car.addEventListener("mouseenter",()=>{if(cTimer)clearInterval(cTimer);});car.addEventListener("mouseleave",restartAuto);}
  const modal=document.getElementById("hosModal");
  if(modal){const mc=document.getElementById("modalClose");if(mc)mc.addEventListener("click",closeModal);
    modal.addEventListener("click",e=>{if(e.target.id==="hosModal")closeModal();});
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});}
  const params=new URLSearchParams(location.search); if(params.get("dept"))hosFilterVal=params.get("dept");
  const form=document.getElementById("contactForm");
  if(form)form.addEventListener("submit",e=>{e.preventDefault();alert(curLang==="ja"?"送信ありがとうございます。担当者よりご連絡いたします。（デモ）":"상담 신청이 접수되었습니다. 담당자가 곧 연락드리겠습니다. (데모)");form.reset();});
  let init="ko";
  try{const s=localStorage.getItem("ct_lang");if(s)init=s;else if((navigator.language||"").toLowerCase().startsWith("ja"))init="ja";}catch(e){}
  setLang(init);
}
document.addEventListener("DOMContentLoaded",initSite);
