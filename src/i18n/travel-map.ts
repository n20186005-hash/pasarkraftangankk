import type { GuideKey, Locale } from './config';

export const stopLinks: Record<string, { official: string; guide?: GuideKey }> = {
  gaya: { official: 'https://sabahtourism.com/destination/gaya-street-sunday-market/?locale=en' },
  atkinson: { official: 'https://signalhill.my/visitor-information', guide: 'atkinson-clock-tower' },
  signal: { official: 'https://signalhill.my/visitor-information' },
  wetlands: { official: 'https://www.sabahwetlands.org/kkw/contact-2' },
  likas: { official: 'https://sabah.gov.my/public-parks' },
  mosque: { official: 'https://sabahtourism.com/destination/city-mosque/?locale=en' },
  jesselton: { official: 'https://sabahtourism.com/destination/jesselton-point-waterfront/' },
  market: { official: 'https://sabahtourism.com/destination/handicraft-market/?locale=en', guide: 'shopping' },
  aru: { official: 'https://sabahtourism.com/destination/tanjung-aru-beach/?locale=en' },
  art: { official: 'https://sabahartgallery.sabah.gov.my/contact-details' },
  science: { official: 'https://petrosains.com.my/playsmart/playsmart-kota-kinabalu/' },
  park: { official: 'https://elandskap.jln.gov.my/taman/eyJpdiI6ImtjMytJVGN2aFlJR0p2ZG9zOE5iUXc9PSIsInZhbHVlIjoiVytQRDE2MjVjRU9aeUZ4VDJFY1RZdz09IiwibWFjIjoiOWNmYzQzZDc0YjA0ODVhMWY1ZjM2OGRmYWE2YmZjZWE5YjVjMDQwNWI3NjYyNTZiZTUwZWU3YTIzOTUyMDkwNiJ9' },
  mari: { official: 'https://www.marimariculturalvillage.my/mmcv.html' },
  kobuni: { official: 'https://sabahtourism.com/destination/homestay-desa-cinta-kobuni/rural-product/' },
};

export const travelSources = [
  'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
  'https://www.met.gov.my/en/ramalan/ribut-petir/',
  'https://www.malaysia.gov.my/en/topics/mers-999-emergency-line',
  'https://www.imi.gov.my/index.php/en/main-services/visa/',
];

type Stop = [key: keyof typeof stopLinks, name: string, duration: string, transfer: string, visit: string];
type Route = {
  name: string;
  timing: string;
  intro: string;
  stops: Stop[];
  practical: string;
};

interface MapCopy {
  title: string;
  description: string;
  intro: string;
  areas: [string, string, string, string, string, string, string];
  labels: [string, string, string, string, string, string, string, string, string, string];
  routes: Route[];
  tips: [string, string][];
  faq: [string, string][];
  sources: string[];
}

export const mapCopy: Record<Locale, MapCopy> = {
  en: {
    title: 'Kota Kinabalu Travel Map: 5 Routes from the Handicraft Market',
    description: 'Pick one of five Kota Kinabalu routes for markets, mangroves, sunset, family stops or village visits. Check transfers, tickets and closures.',
    intro: 'Start near the Handicraft Market and choose one route for the time you have. Walk the old town, visit Likas for mangroves, follow the coast for sunset, spend a morning with children in Luyang, or book two village experiences near Inanam. The times below include short breaks and the main transfers.',
    areas: ['South China Sea', 'Likas Bay', 'City centre', 'Luyang', 'Tanjung Aru', 'Inanam', 'Handicraft Market'],
    labels: ['North', 'Map of five routes around Kota Kinabalu', 'Schematic only. Use the location links for directions and check pickup points before leaving.', 'Choose a route', 'Visitor information', 'Site guide', 'Market map pin', 'Practical tips', 'Frequently asked questions', 'Related guides'],
    routes: [
      {
        name: 'Old-town heritage', timing: '2½–3½ hours · on foot',
        intro: 'Gaya Street to Signal Hill for shophouses, the clock tower and an uphill forest walk. Start early on Sunday if the street market matters to you.',
        stops: [
          ['gaya', 'Gaya Street', '30–45 min', 'From the Handicraft Market, walk 12–18 min.', 'The stalls run on Sunday mornings and entry is free. On other mornings, come for the shophouses and breakfast.'],
          ['atkinson', 'Atkinson Clock Tower', '15–25 min', 'Walk 5–10 min via Lorong Dewan.', 'Go in the morning to see the tower exterior. The operator lists the tower area as accessible around the clock. Check visitor information before continuing uphill.'],
          ['signal', 'Signal Hill Trail', '45–70 min', 'Enter near the clock tower and allow this time for the uphill walk and return.', 'Check trail admission and weather before you climb. The observatory tower is listed as closed for entry. Turn around at the signed limit.'],
        ],
        practical: 'Wear shoes with grip. If rain makes the steps slippery, keep Gaya Street and the clock tower and move the trail to a dry morning. Use the operator link for trail tickets.',
      },
      {
        name: 'Mangroves and Likas Bay', timing: '3½–4½ hours · taxi or e-hailing + walking',
        intro: 'Catch the cooler morning in the wetlands, then follow the bay toward Kota Kinabalu City Mosque.',
        stops: [
          ['wetlands', 'Kota Kinabalu Wetlands', '60–90 min', 'From the market, take a taxi or e-hailing car for about 10–20 min.', 'Arrive near opening for birdwatching. Admission is paid. The operator lists Monday and public holiday closures. Call +60 88 246 955 for guided walks or group arrangements.'],
          ['likas', 'Taman Awam Teluk Likas', '25–40 min', 'Take a taxi or e-hailing car for about 10–15 min.', 'Take a short morning walk on the public waterfront path. Allow a break in the shade before continuing.'],
          ['mosque', 'Kota Kinabalu City Mosque', '25–40 min', 'Walk about 12–20 min using marked crossings, or take a short ride.', 'Aim for the morning visitor session. Register on arrival, check the entry fee and dress modestly. Visitor access is closed on Fridays and can change around worship.'],
        ],
        practical: 'Choose Tuesday to Thursday or the weekend to combine all three stops. On Fridays, finish at the park. If the boardwalk is closed, start at the bay and call the mosque if your visit is near a prayer time.',
      },
      {
        name: 'Harbour to sunset', timing: '4–5 hours · walking + one taxi or e-hailing ride',
        intro: 'Start at the city’s north harbour and work south to Tanjung Aru. Save the beach for the last hour of daylight.',
        stops: [
          ['jesselton', 'Jesselton Point Waterfront', '30–45 min', 'Start at the harbour, around 8–15 min by car from the market.', 'In mid-afternoon, use the public waterfront and confirm at the terminal if you want a separate island day. The mainland route requires no boat ticket.'],
          ['market', 'Handicraft Market / Anjung Kinabalu', '45–60 min', 'Allow 20–30 min on foot on city sidewalks and crossings.', 'Browse in the afternoon. Entry is free and stalls keep their own hours.'],
          ['aru', 'Tanjung Aru Beach', '60–90 min', 'Allow 15–30 min by car, plus more for sunset traffic.', 'The public beach is a walk-up stop. Pick a place for sunset and arrange the return pickup point before dark.'],
        ],
        practical: 'During a thunderstorm, leave the exposed beach and use the local seafood guide for an earlier dinner. Keep time for a car after sunset.',
      },
      {
        name: 'Family morning in Luyang', timing: '3–4 hours · one ride + short local transfers',
        intro: 'Start indoors and finish outdoors when the weather allows. This suits families who need flexible breaks and short visits.',
        stops: [
          ['art', 'Sabah Art Gallery', '35–55 min', 'From the market, allow 15–25 min by taxi or e-hailing car.', 'Go near opening for a focused look at one exhibition. The gallery lists Tuesday to Sunday. Check admission and exhibit access on its contact page.'],
          ['science', 'Petrosains PlaySmart Kota Kinabalu', '45–75 min', 'Allow about 10–15 min on foot via marked crossings, or use a short ride.', 'This is at the main Sabah State Library in Luyang. Admission is free. Arrive before midday on weekends and check the operator for public holidays and any programme registration.'],
          ['park', 'Taman Ujana Rimba Tropika', '30–45 min', 'Allow roughly 5–12 min on foot depending on the exit, or use a short ride.', 'Use the public walking paths for a late-morning break. Follow posted closures around play equipment.'],
        ],
        practical: 'For all three stops, choose Tuesday to Sunday and check the holiday calendar. If rain persists, drop the park and allow more time at the two indoor venues.',
      },
      {
        name: 'Inanam village day', timing: '6–8 hours · car with a return arranged',
        intro: 'Pair a guided cultural session with a small-group community visit along the Kionsom River. This works best once both hosts confirm timing.',
        stops: [
          ['market', 'Handicraft Market / Anjung Kinabalu', '30–45 min', 'Start at the market on Jalan Tun Fuad Stephen.', 'Browse in the morning before leaving for Inanam. Entry is free, and market stalls set their own hours.'],
          ['mari', 'Mari Mari Cultural Village', '2½–3 hours', 'Allow about 30–45 min by car from the market and follow the operator’s check-in time.', 'Book the 10 am session for a two-stop village day. The operator also offers a 2 pm session. Confirm the session, price and transport on the booking page.'],
          ['kobuni', 'Homestay Desa Cinta Kobuni', '60–120 min', 'The villages are close. Allow 5–15 min by car including pickup and drop-off, using the host’s meeting point.', 'Arrange an afternoon activity with the coordinator and confirm the fee and meeting point. Sabah Tourism lists +60 18 965 5281.'],
        ],
        practical: 'Allow another 30–50 min for the drive back downtown. Agree return transport before leaving the city. After heavy rain, ask the host about indoor craft or cooking and follow their advice on river activities.',
      },
    ],
    tips: [
      ['Rain and crowds', 'MET Malaysia identifies February as typically drier and October as the main rainfall peak on Sabah’s northwest coast. Check the day’s thunderstorm warning. Start Likas early, and arrive early on Sunday for Gaya Street stalls.'],
      ['What to book', 'Reserve Mari Mari once your date is fixed and confirm Kobuni before committing your transport. Ask about guided wetlands sessions and special science activities directly.'],
      ['Documents and backups', 'Check entry requirements for your passport and keep offline copies of your itinerary and insurance details. Save route pins and your driver or host’s number.'],
      ['Transport, cash and phones', 'Walk downtown and use a taxi or e-hailing for Likas, Luyang and the beach. Arrange a return from Inanam in advance. Carry small ringgit notes for stalls, keep a card for larger purchases, and bring a Type G adapter if needed.'],
      ['Local etiquette and emergencies', 'Ask before photographing people, dress modestly for the mosque and follow staff guidance. For emergencies in Malaysia, call 999.'],
    ],
    faq: [
      ['Which route fits a short visit?', 'Choose the old-town walk if you have about three hours. For a flatter visit, take just the harbour and market stops, or use the half-day market guide.'],
      ['Can I do all five routes without hiring a car?', 'Yes. Walk the old town and take taxis or e-hailing cars to Likas, Luyang and Tanjung Aru. For the Inanam village day, reserve a car and agree on the return pickup before departing.'],
      ['Can I enter the Signal Hill Observatory Tower?', 'The operator currently lists entry as closed. Check the official visitor page for the trail and walk only as far as signs allow.'],
      ['What should we do with children when it rains?', 'Pair Petrosains PlaySmart at the main library in Luyang with Sabah Art Gallery. Check for holiday closures and head to the outdoor park only after the rain clears.'],
    ],
    sources: ['MET Malaysia climate', 'MET Malaysia storm warnings', 'Malaysia emergency line', 'Malaysia Immigration visa information'],
  },
  ms: {
    title: 'Peta Pelancongan Kota Kinabalu: 5 Laluan dari Pasar Kraftangan',
    description: 'Pilih lima laluan di Kota Kinabalu untuk warisan, bakau, pantai, keluarga atau desa. Semak cara bergerak, tiket dan penutupan.',
    intro: 'Mulakan dekat Pasar Kraftangan dan pilih satu laluan mengikut masa anda. Terokai bandar lama, lihat bakau di Likas, susuri pantai untuk melihat matahari terbenam, luangkan pagi bersama anak di Luyang, atau tempah dua lawatan desa dekat Inanam. Anggaran masa di bawah termasuk rehat pendek dan perjalanan utama.',
    areas: ['Laut China Selatan', 'Teluk Likas', 'Pusat bandar', 'Luyang', 'Tanjung Aru', 'Inanam', 'Pasar Kraftangan'],
    labels: ['Utara', 'Peta lima laluan di sekitar Kota Kinabalu', 'Peta lakaran. Gunakan pautan lokasi untuk pandu arah dan semak tempat jemputan sebelum berangkat.', 'Pilih laluan', 'Maklumat pelawat', 'Panduan laman ini', 'Pin Pasar Kraftangan', 'Tip perjalanan', 'Soalan lazim', 'Panduan berkaitan'],
    routes: [
      {
        name: 'Warisan bandar lama', timing: '2½–3½ jam · berjalan kaki',
        intro: 'Dari Jalan Gaya ke Bukit Bendera, singgah di rumah kedai lama, menara jam dan laluan hutan mendaki. Datang awal pagi Ahad jika mahu melihat pasar jalanan.',
        stops: [
          ['gaya', 'Jalan Gaya', '30–45 minit', 'Dari Pasar Kraftangan, berjalan 12–18 minit.', 'Pasar pagi dibuka pada hari Ahad dan masuk percuma. Pada pagi lain, lihat rumah kedai dan singgah untuk sarapan.'],
          ['atkinson', 'Menara Jam Atkinson', '15–25 minit', 'Berjalan 5–10 minit melalui Lorong Dewan.', 'Datang pagi untuk melihat bahagian luar. Pengendali menyenaraikan kawasan menara sebagai boleh diakses sepanjang hari. Semak maklumat pelawat sebelum mendaki.'],
          ['signal', 'Denai Bukit Bendera', '45–70 minit', 'Masuk dekat menara jam. Anggaran ini termasuk pendakian dan perjalanan turun.', 'Semak tiket denai dan cuaca sebelum mendaki. Menara tinjau disenaraikan tutup untuk kemasukan. Berpatah balik di had yang ditanda.'],
        ],
        practical: 'Pakai kasut bertapak cengkam. Jika tangga licin selepas hujan, kekalkan Jalan Gaya dan menara jam, kemudian pindahkan denai ke pagi yang kering. Semak tiket melalui pautan pengendali.',
      },
      {
        name: 'Bakau dan Teluk Likas', timing: '3½–4½ jam · teksi atau e-panggilan + jalan kaki',
        intro: 'Nikmati udara pagi di tanah lembap, kemudian ikut pesisir teluk ke Masjid Bandaraya Kota Kinabalu.',
        stops: [
          ['wetlands', 'Tanah Lembap Kota Kinabalu', '60–90 minit', 'Dari pasar, naik teksi atau kereta e-panggilan sekitar 10–20 minit.', 'Datang hampir waktu buka untuk melihat burung. Kemasukan berbayar. Pengendali menyenaraikan penutupan setiap Isnin dan cuti umum. Hubungi +60 88 246 955 untuk pemandu atau lawatan berkumpulan.'],
          ['likas', 'Taman Awam Teluk Likas', '25–40 minit', 'Naik teksi atau kereta e-panggilan sekitar 10–15 minit.', 'Bersiar-siar pada waktu pagi di laluan pesisir awam. Berehat di tempat teduh sebelum meneruskan perjalanan.'],
          ['mosque', 'Masjid Bandaraya Kota Kinabalu', '25–40 minit', 'Berjalan sekitar 12–20 minit melalui lintasan pejalan kaki atau naik kereta sekejap.', 'Sasarkan sesi pelawat pagi. Daftar, semak yuran dan berpakaian sopan. Lawatan ditutup pada hari Jumaat dan waktu boleh berubah mengikut ibadah.'],
        ],
        practical: 'Pilih Selasa hingga Khamis atau hujung minggu untuk ketiga-tiga tempat. Pada Jumaat, tamat di taman. Jika laluan papan ditutup, mulakan di teluk dan hubungi masjid jika waktu lawatan hampir dengan waktu solat.',
      },
      {
        name: 'Dari jeti ke pantai', timing: '4–5 jam · jalan kaki + satu perjalanan dengan kereta',
        intro: 'Mulakan di jeti utara pusat bandar dan bergerak ke selatan hingga ke Tanjung Aru. Simpan sejam terakhir sebelum matahari terbenam untuk pantai.',
        stops: [
          ['jesselton', 'Jesselton Point Waterfront', '30–45 minit', 'Mulakan di jeti, sekitar 8–15 minit dengan kereta dari pasar.', 'Singgah di kawasan pesisir awam pada tengah petang. Tanya di terminal jika mahu ke pulau pada hari lain. Laluan di darat ini tidak memerlukan tiket bot.'],
          ['market', 'Pasar Kraftangan / Anjung Kinabalu', '45–60 minit', 'Berjalan 20–30 minit melalui kaki lima dan lintasan bandar.', 'Tinjau gerai pada sebelah petang. Kemasukan percuma dan waktu gerai berbeza.'],
          ['aru', 'Pantai Tanjung Aru', '60–90 minit', 'Peruntukkan 15–30 minit dengan kereta dan lebih lama ketika trafik senja.', 'Anda boleh terus masuk ke pantai awam. Pilih tempat melihat matahari terbenam dan tentukan lokasi jemputan sebelum gelap.'],
        ],
        practical: 'Ketika ribut petir, beredar dari pantai terbuka dan guna panduan makanan laut tempatan untuk makan lebih awal. Peruntukkan masa menunggu kereta selepas senja.',
      },
      {
        name: 'Pagi bersama anak di Luyang', timing: '3–4 jam · kereta dan sambungan pendek',
        intro: 'Mulakan di dalam bangunan, kemudian keluar jika cuaca baik. Sesuai untuk keluarga yang memerlukan lawatan dan rehat pendek.',
        stops: [
          ['art', 'Balai Seni Lukis Sabah', '35–55 minit', 'Dari pasar, peruntukkan 15–25 minit dengan teksi atau e-panggilan.', 'Datang hampir waktu buka dan pilih satu pameran. Balai menyenaraikan Selasa hingga Ahad. Semak yuran dan akses pameran pada halaman hubungannya.'],
          ['science', 'Petrosains PlaySmart Kota Kinabalu', '45–75 minit', 'Berjalan kira-kira 10–15 minit melalui lintasan atau naik kereta sekejap.', 'Lokasinya di perpustakaan negeri utama di Luyang. Masuk percuma. Datang sebelum tengah hari pada hujung minggu dan semak cuti umum serta pendaftaran program dengan pengendali.'],
          ['park', 'Taman Ujana Rimba Tropika', '30–45 minit', 'Berjalan kira-kira 5–12 minit mengikut pintu keluar atau naik kereta sekejap.', 'Gunakan laluan pejalan kaki awam untuk berehat sebelum tengah hari. Patuhi tanda penutupan di kawasan alat permainan.'],
        ],
        practical: 'Untuk ketiga-tiga tempat, pilih Selasa hingga Ahad dan semak cuti umum. Jika hujan berterusan, gunakan masa tambahan di dua tempat tertutup dan tangguhkan taman.',
      },
      {
        name: 'Sehari di desa Inanam', timing: '6–8 jam · kereta dengan perjalanan pulang diatur',
        intro: 'Gabungkan lawatan budaya berpandu dengan aktiviti komuniti berkumpulan kecil di sekitar Sungai Kionsom. Sahkan masa dengan kedua-dua pengendali.',
        stops: [
          ['market', 'Pasar Kraftangan / Anjung Kinabalu', '30–45 minit', 'Mulakan di pasar di Jalan Tun Fuad Stephen.', 'Tinjau gerai pada waktu pagi sebelum berangkat ke Inanam. Masuk percuma dan waktu gerai berbeza.'],
          ['mari', 'Mari Mari Cultural Village', '2½–3 jam', 'Peruntukkan sekitar 30–45 minit dengan kereta dari pasar dan ikut waktu daftar masuk.', 'Tempah sesi pukul 10 pagi untuk sempat ke dua desa. Pengendali turut menawarkan sesi pukul 2 petang. Sahkan harga dan pengangkutan di laman tempahan.'],
          ['kobuni', 'Homestay Desa Cinta Kobuni', '60–120 minit', 'Kedua-dua desa berdekatan. Anggarkan 5–15 minit dengan kereta termasuk naik dan turun di lokasi pertemuan yang ditetapkan hos.', 'Atur aktiviti petang dengan penyelaras serta sahkan yuran dan tempat bertemu. Nombor dalam senarai Sabah Tourism ialah +60 18 965 5281.'],
        ],
        practical: 'Anggarkan 30–50 minit lagi untuk kembali ke pusat bandar. Atur perjalanan pulang sebelum bertolak. Selepas hujan lebat, tanya hos tentang kraftangan atau masakan di ruang tertutup dan ikuti nasihatnya tentang sungai.',
      },
    ],
    tips: [
      ['Cuaca dan waktu sibuk', 'Menurut MET Malaysia, Februari lazimnya lebih kering di pesisir barat laut Sabah dan hujan memuncak pada Oktober. Semak amaran ribut petir pada hari lawatan. Ke Likas awal pagi dan ke Jalan Gaya awal pagi Ahad untuk pasar.'],
      ['Tempahan', 'Tempah Mari Mari selepas menetapkan tarikh dan sahkan Kobuni sebelum menempah kereta. Hubungi pengendali untuk lawatan tanah lembap berpandu dan program sains khas.'],
      ['Dokumen dan salinan', 'Semak syarat masuk untuk pasport anda. Simpan salinan jadual dan butiran insurans untuk kegunaan luar talian, bersama pin lokasi dan nombor pemandu atau hos.'],
      ['Pengangkutan, wang dan telefon', 'Berjalan di pusat bandar dan gunakan teksi atau e-panggilan ke Likas, Luyang dan pantai. Atur perjalanan pulang dari Inanam lebih awal. Bawa wang ringgit kecil untuk gerai, kad untuk belian besar dan penyesuai Jenis G jika perlu.'],
      ['Adab dan kecemasan', 'Minta izin sebelum mengambil gambar orang, berpakaian sopan di masjid dan ikut arahan petugas. Untuk kecemasan di Malaysia, hubungi 999.'],
    ],
    faq: [
      ['Laluan mana sesuai untuk lawatan singkat?', 'Pilih bandar lama jika ada sekitar tiga jam. Untuk laluan lebih rata, gabungkan jeti dan pasar atau guna panduan separuh hari sekitar Pasar Kraftangan.'],
      ['Bolehkah saya ikut kelima-lima laluan tanpa menyewa kereta?', 'Boleh. Berjalan di bandar lama dan gunakan teksi atau e-panggilan ke Likas, Luyang dan Tanjung Aru. Untuk sehari di desa Inanam, tempah kereta bersama perjalanan pulang.'],
      ['Bolehkah saya masuk ke menara tinjau Bukit Bendera?', 'Pengendali menyenaraikan menara tinjau tutup untuk kemasukan. Semak halaman pelawat untuk status denai dan berjalan setakat yang dibenarkan oleh papan tanda.'],
      ['Ke mana boleh bawa anak ketika hujan?', 'Gabungkan Petrosains PlaySmart di perpustakaan utama Luyang dengan Balai Seni Lukis Sabah. Semak penutupan cuti umum dan ke taman hanya selepas hujan reda.'],
    ],
    sources: ['Iklim MET Malaysia', 'Amaran ribut MET Malaysia', 'Talian kecemasan Malaysia', 'Maklumat visa Imigresen Malaysia'],
  },
  zh: {
    title: '亚庇旅游地图：从手工艺品市场出发的 5 条路线',
    description: '从亚庇手工艺品市场出发，按人文、生态、滨海、亲子和乡野挑选路线。出门前查清接驳、停留时间、门票和休馆日。',
    intro: '以亚庇手工艺品市场附近为起点，按手上的时间选一条路线。逛老城、去里卡士看红树林、沿海岸等日落、到路阳带孩子玩半天，或提前预约下南南附近的两处村落。以下总时长已为主要接驳和短休留出时间。',
    areas: ['南海', '里卡士湾', '亚庇市中心', '路阳', '丹绒亚路', '下南南', '手工艺品市场'],
    labels: ['北', '亚庇周边五条路线示意图', '本图为方位示意。请用点位链接查导航，出发前确认上下车地点。', '选择路线', '到访信息', '本站指南', '手工艺品市场定位', '旅行贴士', '常见问题', '相关攻略'],
    routes: [
      {
        name: '老城人文线', timing: '2½–3½ 小时 · 步行',
        intro: '从加雅街走到升旗山，沿途看老店屋、钟楼和上坡林道。想逛街市就选周日早晨。',
        stops: [
          ['gaya', '加雅街', '30–45 分钟', '从手工艺品市场步行约 12–18 分钟。', '周日早市免费逛，其他早晨可看店屋、吃早餐。'],
          ['atkinson', '艾京生钟楼', '15–25 分钟', '经 Lorong Dewan 步行约 5–10 分钟。', '建议上午看钟楼外观。运营方标示钟楼区域全天可到，继续上山前先查访客公告。'],
          ['signal', '升旗山步道', '45–70 分钟', '从钟楼附近进步道，以上时间含上下坡往返。', '上山前查步道票务和天气。运营方标示观景塔暂停入内，在现场标示的开放边界折返。'],
        ],
        practical: '穿防滑鞋。雨后台阶湿滑时，先逛加雅街和钟楼，把步道改到路面干燥的早晨。步道票务看运营方页面。',
      },
      {
        name: '红树林与里卡士湾生态线', timing: '3½–4½ 小时 · 出租车或网约车加步行',
        intro: '趁早在湿地看红树林与鸟类，再沿里卡士湾前往亚庇市立清真寺。',
        stops: [
          ['wetlands', '亚庇湿地', '60–90 分钟', '从市场坐出租车或网约车约 10–20 分钟。', '接近开门时到更适合观鸟。入内收费，管理方标示周一及公共假期关闭。导览和团体行程可致电 +60 88 246 955。'],
          ['likas', '里卡士湾公共公园', '25–40 分钟', '坐出租车或网约车约 10–15 分钟。', '上午走一小段公共海滨步道，可在阴凉处先休息再出发。'],
          ['mosque', '亚庇市立清真寺', '25–40 分钟', '走行人过街设施约 12–20 分钟，也可短程打车。', '优先上午访客时段，现场登记并核对费用，穿着端庄。周五暂停游客参观，其他时段也可能随礼拜调整。'],
        ],
        practical: '三个点都想去，优先选周二至周四或周末。周五可在海湾公园结束。若湿地木栈道关闭，从海湾起步，临近礼拜时可先联系清真寺。',
      },
      {
        name: '从码头到日落的滨海线', timing: '4–5 小时 · 步行加一段打车',
        intro: '从市中心北侧的码头一路往南，在日落前约一小时抵达丹绒亚路。',
        stops: [
          ['jesselton', '哲斯顿港码头', '30–45 分钟', '在码头起步，从市场乘车约 8–15 分钟。', '下午先走公共滨水区。若打算改天出岛，可到码头查船班；本条陆上路线无须买船票。'],
          ['market', '亚庇手工艺品市场／Anjung Kinabalu', '45–60 分钟', '沿市区人行道及过街设施步行约 20–30 分钟。', '下午逛摊，免费进入，各摊营业时间不同。'],
          ['aru', '丹绒亚路海滩', '60–90 分钟', '乘车约 15–30 分钟，日落前遇上车流需额外留时。', '公共海滩可直接到访。找好看日落的位置，天黑前约好返程上车点。'],
        ],
        practical: '遇雷雨就离开无遮蔽的海滩，可按本站海鲜指南提前吃晚饭。日落后给打车多留一点时间。',
      },
      {
        name: '路阳亲子早晨', timing: '3–4 小时 · 一段打车加短程接驳',
        intro: '先安排室内活动，天气合适再到户外。适合需要随时休息、每站停留较短的家庭。',
        stops: [
          ['art', '沙巴艺术馆', '35–55 分钟', '从市场坐出租车或网约车约 15–25 分钟。', '接近开门时到，专心看一个展览。馆方标示周二至周日，票务和展览开放情况可先查联络页。'],
          ['science', '亚庇 Petrosains PlaySmart 科学体验中心', '45–75 分钟', '按人行过街设施步行约 10–15 分钟，也可短程打车。', '在路阳的州立图书馆总馆，免费入场。周末尽量中午前到，公共假期与特别活动报名看运营方安排。'],
          ['park', 'Ujana Rimba Tropika 公园', '30–45 分钟', '按出入口位置步行约 5–12 分钟，也可短程打车。', '临近中午可在公共步道走一小圈，儿童游具区以现场开放标示为准。'],
        ],
        practical: '要走完全程可选周二至周日，并避开两馆的假期闭馆。若雨一直下，延长两处室内停留，把公园留给晴天。',
      },
      {
        name: '下南南乡野一日线', timing: '6–8 小时 · 用车并约好返程',
        intro: '把一场文化村导览与 Kionsom 河一带的小团社区活动排在同一天。先确认两边接待时段，再安排行车。',
        stops: [
          ['market', '亚庇手工艺品市场／Anjung Kinabalu', '30–45 分钟', '从 Jalan Tun Fuad Stephen 路的手工艺品市场起步。', '先逛早晨开门的摊位，再去下南南。免费进市场，各摊营业时间不同。'],
          ['mari', 'Mari Mari 文化村', '2½–3 小时', '从市场乘车约 30–45 分钟，按运营方要求提前抵达。', '想同一天串两村，订上午 10 点场。另有下午 2 点场，场次、费用和接送以预订页为准。'],
          ['kobuni', 'Desa Cinta Kobuni 社区民宿', '60–120 分钟', '两村相距很近，按主人指定集合点，用车并预留上下车共约 5–15 分钟。', '事先约定下午体验、费用和集合点。沙巴旅游局列出的协调员电话为 +60 18 965 5281。'],
        ],
        practical: '回亚庇市中心再留约 30–50 分钟，离开市区前约好返程。大雨后可询问主人能否改做室内手工或料理，河边活动听从现场安排。',
      },
    ],
    tips: [
      ['避雨和错峰', '马来西亚气象局指出沙巴西北海岸通常 2 月较干，10 月降雨最多。当天再查雷雨警报。里卡士尽量早去，想逛加雅街市集就选周日早晨。'],
      ['提前预约', '日期确定就先订 Mari Mari 导览，确认 Kobuni 有接待再约车。湿地导览及科学馆特别活动请直接向运营方查询。'],
      ['证件和备份', '按护照国籍确认入境要求，离线保存行程、保险资料、地图点位及司机或主人的号码。'],
      ['接驳、付款与通讯', '市中心可步行，去里卡士、路阳或海滩可打车，下南南提前约返程。摊位用小额令吉比较方便，大额消费可备银行卡，按需要带英规 G 型插头转换器。'],
      ['当地习俗和联络', '拍人物前先征求同意，到清真寺穿着端庄并听从管理人员引导。马来西亚紧急电话为 999。'],
    ],
    faq: [
      ['只有三个小时，选哪条路线？', '想看老街与钟楼就选人文线。想走得平缓些，可只走滨海线的码头和市场两站，或参考市场半日攻略。'],
      ['不租车能走完五条路线吗？', '可以。老城步行，里卡士、路阳和丹绒亚路可坐出租车或网约车。下南南乡野线提前约车，并在出发前确认返程接人地点。'],
      ['升旗山观景塔现在能进吗？', '运营方目前标示观景塔关闭。上山前查看访客页面的步道状态，并在现场标示的开放边界折返。'],
      ['带孩子遇到下雨，改去哪里？', '可把路阳州立图书馆总馆的 Petrosains 科学体验中心与沙巴艺术馆排在一起。先查假日安排，等雨停再去公园。'],
    ],
    sources: ['马来西亚气象局气候资料', '马来西亚气象局雷雨警报', '马来西亚紧急电话', '马来西亚移民局签证信息'],
  },
};
