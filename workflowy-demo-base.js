/**
 * WorkflowyDemo - Base demo functionality
 *
 * Usage:
 *   const demo = new WorkflowyDemo({
 *     preset: 'default',        // or 'note', 'folder', 'todo', 'doc', 'animated'
 *     data: { ... },            // optional: override preset data
 *     collapsed: ['id1', ...],  // optional: initially collapsed items
 *   });
 */

class WorkflowyDemo {
  constructor(config = {}) {
    this.config = config;
    this.isAnimated = config.animated || false;

    this.locale = ["en", "ja", "ko"].includes(config.locale) ? config.locale : "en";

    const localizedPresets = {
      en: {
        dataPresets: {
          default: {
            id: "root",
            content: "Home",
            children: [
              { id: "1", content: "Change phone plan?", children: [] },
              { id: "2", content: "Monthly sales report", children: [] },
              { id: "3", content: "Gall's law", children: [] },
              {
                id: "4",
                content: "Weekend projects",
                children: [
                  {
                    id: "4-1",
                    content: "Story ideas",
                    children: [
                      { id: "4-1-1", content: "The rainwater collector", children: [] },
                      { id: "4-1-2", content: "Orbiting a forgotten star", children: [] },
                      { id: "4-1-3", content: "Letters to the future", children: [] },
                    ],
                  },
                ],
              },
            ],
          },
          note: {
            id: "root",
            content: "Home",
            children: [
              { id: "1", content: "<b>Camping trip</b>", children: [] },
              { id: "2", content: "Birthday gift ideas for mom", children: [] },
              { id: "3", content: "Lemon chicken pasta recipe", children: [] },
              { id: "4", content: "The Ego and Its Own - Max Stirner", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "Scuba diving courses?", children: [] },
            ],
          },
          folder: {
            id: "root",
            content: "Home",
            children: [
              {
                id: "1",
                content: "<b>Camping trip</b>",
                children: [
                  { id: "1-1", content: "To buy", children: [] },
                  { id: "1-2", content: "Journal", children: [] },
                  { id: "1-3", content: "Logistics", children: [] },
                  { id: "1-4", content: "Gear", children: [] },
                  { id: "1-5", content: "Food & cooking", children: [] },
                ],
              },
              { id: "2", content: "Birthday gift ideas for mom", children: [] },
              { id: "3", content: "Lemon chicken pasta recipe", children: [] },
              { id: "4", content: "The Ego and Its Own - Max Stirner", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "Scuba diving courses?", children: [] },
            ],
          },
          todo: {
            id: "root",
            content: "Home",
            children: [
              {
                id: "1",
                content: "<b>Camping trip</b>",
                children: [
                  {
                    id: "1-1",
                    content: "To buy",
                    children: [
                      { id: "1-1-1", content: "Instant oatmeal packets", completed: true, children: [] },
                      { id: "1-1-2", content: "Mixed nuts", completed: true, children: [] },
                      { id: "1-1-3", content: "Instant coffee & tea bags", children: [] },
                      { id: "1-1-4", content: "Hot dogs", children: [] },
                      { id: "1-1-5", content: "Hot dog buns", children: [] },
                      { id: "1-1-6", content: "Canned chili", children: [] },
                      { id: "1-1-7", content: "Olive oil (or butter)", children: [] },
                      { id: "1-1-8", content: "Salt, pepper, garlic powder", children: [] },
                      { id: "1-1-9", content: "Bread", children: [] },
                      { id: "1-1-10", content: "Trail mix", children: [] },
                      { id: "1-1-11", content: "Chocolate bars", children: [] },
                      { id: "1-1-12", content: "Graham crackers", children: [] },
                    ],
                  },
                  { id: "1-2", content: "Journal", children: [] },
                  { id: "1-3", content: "Logistics", children: [] },
                  { id: "1-4", content: "Gear", children: [] },
                  { id: "1-5", content: "Food & cooking", children: [] },
                ],
              },
              { id: "2", content: "Birthday gift ideas for mom", children: [] },
              { id: "3", content: "Lemon chicken pasta recipe", children: [] },
              { id: "4", content: "The Ego and Its Own - Max Stirner", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "Scuba diving courses?", children: [] },
            ],
          },
          doc: {
            id: "root",
            content: "Home",
            children: [
              {
                id: "1",
                content: "<b>Camping trip</b>",
                children: [
                  {
                    id: "1-1",
                    content: "To buy",
                    children: [
                      { id: "1-1-1", content: "Instant oatmeal packets", completed: true, children: [] },
                      { id: "1-1-2", content: "Mixed nuts", completed: true, children: [] },
                      { id: "1-1-3", content: "Instant coffee & tea bags", children: [] },
                      { id: "1-1-4", content: "Hot dogs", children: [] },
                      { id: "1-1-5", content: "Hot dog buns", children: [] },
                      { id: "1-1-6", content: "Canned chili", children: [] },
                      { id: "1-1-7", content: "Olive oil (or butter)", children: [] },
                      { id: "1-1-8", content: "Salt, pepper, garlic powder", children: [] },
                      { id: "1-1-9", content: "Bread", children: [] },
                      { id: "1-1-10", content: "Trail mix", children: [] },
                      { id: "1-1-11", content: "Chocolate bars", children: [] },
                      { id: "1-1-12", content: "Graham crackers", children: [] },
                    ],
                  },
                  {
                    id: "1-2",
                    content: "Journal",
                    children: [
                      { id: "1-2-1", content: "Friday, July 18, 2025", children: [] },
                      { id: "1-2-2", content: "We made it. Sitting here by the fire, with the last of the chili in my bowl, it finally feels real. The frantic energy of packing the car and navigating Friday traffic just melted away the second we pulled into campsite #24.", children: [] },
                      { id: "1-2-3", content: "Getting the tent set up was a bit of a struggle, it always is the first time of the season - but we managed to get it done without any major arguments, which I'm counting as a huge win.", children: [] },
                      { id: "1-2-4", content: "Dinner was exactly what it needed to be: simple, warm, and cooked over an open flame. The fire is crackling perfectly now, spitting little embers up towards a sky absolutely packed with stars.", children: [] },
                    ],
                  },
                  { id: "1-3", content: "Logistics", children: [] },
                  { id: "1-4", content: "Gear", children: [] },
                  { id: "1-5", content: "Food & cooking", children: [] },
                ],
              },
              { id: "2", content: "Birthday gift ideas for mom", children: [] },
              { id: "3", content: "Lemon chicken pasta recipe", children: [] },
              { id: "4", content: "The Ego and Its Own - Max Stirner", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "Scuba diving courses?", children: [] },
            ],
          },
          animated: {
            id: "root",
            content: "Home",
            children: [],
          },
        },
        collapsedPresets: {
          default: ["4"],
          note: [],
          folder: [],
          todo: [],
          doc: ["1-1"],
        },
      },
      ja: {
        dataPresets: {
          default: {
            id: "root",
            content: "ホーム",
            children: [
              { id: "1", content: "携帯プランを変更する？", children: [] },
              { id: "2", content: "月次売上レポート", children: [] },
              { id: "3", content: "ガルの法則", children: [] },
              {
                id: "4",
                content: "週末プロジェクト",
                children: [
                  {
                    id: "4-1",
                    content: "物語のアイデア",
                    children: [
                      { id: "4-1-1", content: "雨水収集装置", children: [] },
                      { id: "4-1-2", content: "忘れられた星をめぐって", children: [] },
                      { id: "4-1-3", content: "未来への手紙", children: [] },
                    ],
                  },
                ],
              },
            ],
          },
          note: {
            id: "root",
            content: "ホーム",
            children: [
              { id: "1", content: "<b>キャンプ旅行</b>", children: [] },
              { id: "2", content: "母への誕生日プレゼントのアイデア", children: [] },
              { id: "3", content: "レモンチキンパスタのレシピ", children: [] },
              { id: "4", content: "『唯一者とその所有』- マックス・シュティルナー", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "スキューバダイビング講座？", children: [] },
            ],
          },
          folder: {
            id: "root",
            content: "ホーム",
            children: [
              {
                id: "1",
                content: "<b>キャンプ旅行</b>",
                children: [
                  { id: "1-1", content: "買うもの", children: [] },
                  { id: "1-2", content: "日記", children: [] },
                  { id: "1-3", content: "段取り", children: [] },
                  { id: "1-4", content: "装備", children: [] },
                  { id: "1-5", content: "食事と調理", children: [] },
                ],
              },
              { id: "2", content: "母への誕生日プレゼントのアイデア", children: [] },
              { id: "3", content: "レモンチキンパスタのレシピ", children: [] },
              { id: "4", content: "『唯一者とその所有』- マックス・シュティルナー", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "スキューバダイビング講座？", children: [] },
            ],
          },
          todo: {
            id: "root",
            content: "ホーム",
            children: [
              {
                id: "1",
                content: "<b>キャンプ旅行</b>",
                children: [
                  {
                    id: "1-1",
                    content: "買うもの",
                    children: [
                      { id: "1-1-1", content: "インスタントオートミール", completed: true, children: [] },
                      { id: "1-1-2", content: "ミックスナッツ", completed: true, children: [] },
                      { id: "1-1-3", content: "インスタントコーヒーとティーバッグ", children: [] },
                      { id: "1-1-4", content: "ホットドッグ用ソーセージ", children: [] },
                      { id: "1-1-5", content: "ホットドッグ用バンズ", children: [] },
                      { id: "1-1-6", content: "缶詰のチリ", children: [] },
                      { id: "1-1-7", content: "オリーブオイル（またはバター）", children: [] },
                      { id: "1-1-8", content: "塩、こしょう、ガーリックパウダー", children: [] },
                      { id: "1-1-9", content: "パン", children: [] },
                      { id: "1-1-10", content: "トレイルミックス", children: [] },
                      { id: "1-1-11", content: "チョコレートバー", children: [] },
                      { id: "1-1-12", content: "グラハムクラッカー", children: [] },
                    ],
                  },
                  { id: "1-2", content: "日記", children: [] },
                  { id: "1-3", content: "段取り", children: [] },
                  { id: "1-4", content: "装備", children: [] },
                  { id: "1-5", content: "食事と調理", children: [] },
                ],
              },
              { id: "2", content: "母への誕生日プレゼントのアイデア", children: [] },
              { id: "3", content: "レモンチキンパスタのレシピ", children: [] },
              { id: "4", content: "『唯一者とその所有』- マックス・シュティルナー", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "スキューバダイビング講座？", children: [] },
            ],
          },
          doc: {
            id: "root",
            content: "ホーム",
            children: [
              {
                id: "1",
                content: "<b>キャンプ旅行</b>",
                children: [
                  {
                    id: "1-1",
                    content: "買うもの",
                    children: [
                      { id: "1-1-1", content: "インスタントオートミール", completed: true, children: [] },
                      { id: "1-1-2", content: "ミックスナッツ", completed: true, children: [] },
                      { id: "1-1-3", content: "インスタントコーヒーとティーバッグ", children: [] },
                      { id: "1-1-4", content: "ホットドッグ用ソーセージ", children: [] },
                      { id: "1-1-5", content: "ホットドッグ用バンズ", children: [] },
                      { id: "1-1-6", content: "缶詰のチリ", children: [] },
                      { id: "1-1-7", content: "オリーブオイル（またはバター）", children: [] },
                      { id: "1-1-8", content: "塩、こしょう、ガーリックパウダー", children: [] },
                      { id: "1-1-9", content: "パン", children: [] },
                      { id: "1-1-10", content: "トレイルミックス", children: [] },
                      { id: "1-1-11", content: "チョコレートバー", children: [] },
                      { id: "1-1-12", content: "グラハムクラッカー", children: [] },
                    ],
                  },
                  {
                    id: "1-2",
                    content: "日記",
                    children: [
                      { id: "1-2-1", content: "2025年7月18日（金）", children: [] },
                      { id: "1-2-2", content: "やっと着いた。焚き火のそばに座り、器に残った最後のチリを食べていると、ようやく本当に来たんだと実感する。車への荷物詰めや金曜の渋滞を抜けるあの慌ただしさは、キャンプサイト24番に着いた瞬間にすっと消えていった。", children: [] },
                      { id: "1-2-3", content: "テントを立てるのは少し手こずった。シーズン最初はいつもそう。でも大きな言い争いもなく設営できたので、それだけで大勝利だと思っている。", children: [] },
                      { id: "1-2-4", content: "夕食はまさに求めていたものだった。シンプルで温かく、焚き火で作った味。今は火が心地よくはぜて、小さな火の粉が星でいっぱいの空へと舞い上がっていく。", children: [] },
                    ],
                  },
                  { id: "1-3", content: "段取り", children: [] },
                  { id: "1-4", content: "装備", children: [] },
                  { id: "1-5", content: "食事と調理", children: [] },
                ],
              },
              { id: "2", content: "母への誕生日プレゼントのアイデア", children: [] },
              { id: "3", content: "レモンチキンパスタのレシピ", children: [] },
              { id: "4", content: "『唯一者とその所有』- マックス・シュティルナー", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "スキューバダイビング講座？", children: [] },
            ],
          },
          animated: {
            id: "root",
            content: "ホーム",
            children: [],
          },
        },
        collapsedPresets: {
          default: ["4"],
          note: [],
          folder: [],
          todo: [],
          doc: ["1-1"],
        },
      },
      ko: {
        dataPresets: {
          default: {
            id: "root",
            content: "홈",
            children: [
              { id: "1", content: "휴대폰 요금제 바꾸기?", children: [] },
              { id: "2", content: "월간 매출 보고서", children: [] },
              { id: "3", content: "갤의 법칙", children: [] },
              {
                id: "4",
                content: "주말 프로젝트",
                children: [
                  {
                    id: "4-1",
                    content: "이야기 아이디어",
                    children: [
                      { id: "4-1-1", content: "빗물 수집기", children: [] },
                      { id: "4-1-2", content: "잊힌 별을 도는 궤도", children: [] },
                      { id: "4-1-3", content: "미래에게 보내는 편지", children: [] },
                    ],
                  },
                ],
              },
            ],
          },
          note: {
            id: "root",
            content: "홈",
            children: [
              { id: "1", content: "<b>캠핑 여행</b>", children: [] },
              { id: "2", content: "엄마 생일 선물 아이디어", children: [] },
              { id: "3", content: "레몬 치킨 파스타 레시피", children: [] },
              { id: "4", content: "『유일자와 그의 소유』 - 막스 슈티르너", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "스쿠버다이빙 강좌?", children: [] },
            ],
          },
          folder: {
            id: "root",
            content: "홈",
            children: [
              {
                id: "1",
                content: "<b>캠핑 여행</b>",
                children: [
                  { id: "1-1", content: "장보기", children: [] },
                  { id: "1-2", content: "일지", children: [] },
                  { id: "1-3", content: "일정", children: [] },
                  { id: "1-4", content: "장비", children: [] },
                  { id: "1-5", content: "음식 및 요리", children: [] },
                ],
              },
              { id: "2", content: "엄마 생일 선물 아이디어", children: [] },
              { id: "3", content: "레몬 치킨 파스타 레시피", children: [] },
              { id: "4", content: "『유일자와 그의 소유』 - 막스 슈티르너", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "스쿠버다이빙 강좌?", children: [] },
            ],
          },
          todo: {
            id: "root",
            content: "홈",
            children: [
              {
                id: "1",
                content: "<b>캠핑 여행</b>",
                children: [
                  {
                    id: "1-1",
                    content: "장보기",
                    children: [
                      { id: "1-1-1", content: "즉석 오트밀 팩", completed: true, children: [] },
                      { id: "1-1-2", content: "믹스넛", completed: true, children: [] },
                      { id: "1-1-3", content: "인스턴트 커피와 티백", children: [] },
                      { id: "1-1-4", content: "핫도그 소시지", children: [] },
                      { id: "1-1-5", content: "핫도그 번", children: [] },
                      { id: "1-1-6", content: "캔 칠리", children: [] },
                      { id: "1-1-7", content: "올리브오일(또는 버터)", children: [] },
                      { id: "1-1-8", content: "소금, 후추, 마늘가루", children: [] },
                      { id: "1-1-9", content: "빵", children: [] },
                      { id: "1-1-10", content: "트레일 믹스", children: [] },
                      { id: "1-1-11", content: "초콜릿 바", children: [] },
                      { id: "1-1-12", content: "그레이엄 크래커", children: [] },
                    ],
                  },
                  { id: "1-2", content: "일지", children: [] },
                  { id: "1-3", content: "일정", children: [] },
                  { id: "1-4", content: "장비", children: [] },
                  { id: "1-5", content: "음식 및 요리", children: [] },
                ],
              },
              { id: "2", content: "엄마 생일 선물 아이디어", children: [] },
              { id: "3", content: "레몬 치킨 파스타 레시피", children: [] },
              { id: "4", content: "『유일자와 그의 소유』 - 막스 슈티르너", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "스쿠버다이빙 강좌?", children: [] },
            ],
          },
          doc: {
            id: "root",
            content: "홈",
            children: [
              {
                id: "1",
                content: "<b>캠핑 여행</b>",
                children: [
                  {
                    id: "1-1",
                    content: "장보기",
                    children: [
                      { id: "1-1-1", content: "즉석 오트밀 팩", completed: true, children: [] },
                      { id: "1-1-2", content: "믹스넛", completed: true, children: [] },
                      { id: "1-1-3", content: "인스턴트 커피와 티백", children: [] },
                      { id: "1-1-4", content: "핫도그 소시지", children: [] },
                      { id: "1-1-5", content: "핫도그 번", children: [] },
                      { id: "1-1-6", content: "캔 칠리", children: [] },
                      { id: "1-1-7", content: "올리브오일(또는 버터)", children: [] },
                      { id: "1-1-8", content: "소금, 후추, 마늘가루", children: [] },
                      { id: "1-1-9", content: "빵", children: [] },
                      { id: "1-1-10", content: "트레일 믹스", children: [] },
                      { id: "1-1-11", content: "초콜릿 바", children: [] },
                      { id: "1-1-12", content: "그레이엄 크래커", children: [] },
                    ],
                  },
                  {
                    id: "1-2",
                    content: "일지",
                    children: [
                      { id: "1-2-1", content: "2025년 7월 18일 금요일", children: [] },
                      { id: "1-2-2", content: "드디어 도착했다. 모닥불 옆에 앉아 그릇에 남은 마지막 칠리를 먹고 있으니, 이제야 정말 와 있다는 실감이 든다. 차에 짐을 싣고 금요일 교통체증을 뚫으며 쌓였던 부산함은 캠프사이트 24번에 도착하자마자 사르르 녹아내렸다.", children: [] },
                      { id: "1-2-3", content: "텐트를 치는 건 조금 고생스러웠다. 시즌 첫 캠핑은 늘 그렇다. 그래도 큰 다툼 없이 해냈으니, 그 자체로도 큰 성공이라고 생각한다.", children: [] },
                      { id: "1-2-4", content: "저녁은 딱 우리가 원하던 그대로였다. 단순하고 따뜻했고, 불 위에서 만들어졌다. 지금은 불이 완벽하게 타오르며 작은 불씨를 별로 가득한 하늘 위로 튕겨 올리고 있다.", children: [] },
                    ],
                  },
                  { id: "1-3", content: "일정", children: [] },
                  { id: "1-4", content: "장비", children: [] },
                  { id: "1-5", content: "음식 및 요리", children: [] },
                ],
              },
              { id: "2", content: "엄마 생일 선물 아이디어", children: [] },
              { id: "3", content: "레몬 치킨 파스타 레시피", children: [] },
              { id: "4", content: "『유일자와 그의 소유』 - 막스 슈티르너", children: [] },
              { id: "5", content: "メイドインアビス13", children: [] },
              { id: "6", content: "https://www.20k.org", children: [] },
              { id: "7", content: "스쿠버다이빙 강좌?", children: [] },
            ],
          },
          animated: {
            id: "root",
            content: "홈",
            children: [],
          },
        },
        collapsedPresets: {
          default: ["4"],
          note: [],
          folder: [],
          todo: [],
          doc: ["1-1"],
        },
      },
    };

    const localeConfig = localizedPresets[this.locale] || localizedPresets.en;
    this.dataPresets = localeConfig.dataPresets;
    this.collapsedPresets = localeConfig.collapsedPresets;

    const preset = config.preset || "default";
    this.data = config.data || this.deepClone(this.dataPresets[preset] || this.dataPresets.default);

    // State
    this.currentZoom = this.data;
    this.zoomPath = [this.data];
    this.collapsedItems = new Set(config.collapsed || this.collapsedPresets[preset] || []);
    this.historyStack = [];
    this.historyIndex = -1;
    this.idCounter = 100;
    this.hasChanges = false;
    this.isZoomAnimating = false;

    // For animated mode - these will be set by the animated extension
    this.animationStopped = false;

    // Store initial state for reset
    this.initialData = this.deepClone(this.data);
    this.initialCollapsed = [...this.collapsedItems];

    // DOM references (set after DOM is ready)
    this.elements = {};

    // Drag state
    this.draggedId = null;
  }

  // Initialize DOM references and event handlers
  init() {
    this.elements = {
      outliner: document.getElementById("outliner"),
      breadcrumb: document.getElementById("breadcrumb"),
      pageTitle: document.getElementById("page-title"),
      mainEl: document.getElementById("main"),
      backBtn: document.getElementById("back-btn"),
      forwardBtn: document.getElementById("forward-btn"),
      homeBtn: document.getElementById("home-btn"),
      addItemBtn: document.getElementById("add-item-btn"),
      shortcutsPanel: document.getElementById("shortcuts-panel"),
      resetBtn: document.getElementById("reset-btn"),
      restartBtn: document.getElementById("restart-btn"),
      zoomOverlay: document.getElementById("zoom-overlay"),
      dragPreview: document.getElementById("drag-preview"),
      demoToast: document.getElementById("demo-toast")
    };

    // Verify required elements exist
    if (!this.elements.outliner || !this.elements.mainEl) {
      console.error("WorkflowyDemo: Required DOM elements not found");
      return this;
    }

    this.setupEventHandlers();
    this.pushHistory(this.data);
    this.render();

    return this;
  }

  // Deep clone utility
  deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // Show/hide reset button
  updateResetButton() {
    if (this.isAnimated) return;

    if (this.hasChanges) {
      this.elements.resetBtn.classList.add("visible");
    } else {
      this.elements.resetBtn.classList.remove("visible");
    }
  }

  // Mark that changes have been made
  markChanged() {
    if (!this.hasChanges) {
      this.hasChanges = true;
      this.updateResetButton();
    }
  }

  // Reset demo to initial state
  resetDemo() {
    this.data = this.deepClone(this.initialData);
    this.currentZoom = this.data;
    this.zoomPath = [this.data];
    this.collapsedItems = new Set(this.initialCollapsed);
    this.historyStack = [];
    this.historyIndex = -1;
    this.idCounter = 100;
    this.hasChanges = false;
    this.updateResetButton();
    this.pushHistory(this.data);
    this.render();
  }

  // Generate unique ID
  generateId() {
    return `item-${++this.idCounter}`;
  }

  // Find item by ID
  findItem(id, node = this.data) {
    if (node.id === id) return node;
    for (const child of node.children || []) {
      const found = this.findItem(id, child);
      if (found) return found;
    }
    return null;
  }

  // Find parent of item
  findParent(id, node = this.data, parent = null) {
    if (node.id === id) return parent;
    for (const child of node.children || []) {
      const found = this.findParent(id, child, node);
      if (found) return found;
    }
    return null;
  }

  // Render item
  renderItem(item) {
    const hasChildren = item.children && item.children.length > 0;
    const isCollapsed = this.collapsedItems.has(item.id);
    const allowInteraction = !this.isAnimated || this.animationStopped;
    const editable = allowInteraction ? "true" : "false";
    const draggable = allowInteraction ? "true" : "false";

    return `
      <div class="outline-item ${item.completed ? "completed" : ""}" data-id="${item.id}" draggable="${draggable}">
        <div class="item-row">
          ${hasChildren ? `
            <div class="collapse-btn ${isCollapsed ? "collapsed" : ""}" data-action="toggle">
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.1875 8.53125L5.4375 11.9062C5.23438 12.0156 5 12.0156 4.8125 11.9062C4.60938 11.7969 4.5 11.5938 4.5 11.375V4.625C4.5 4.39062 4.60938 4.1875 4.8125 4.07812C5 3.96875 5.23438 3.96875 5.4375 4.07812L11.1875 7.45312C11.375 7.5625 11.5 7.76562 11.5 8C11.5 8.21875 11.375 8.42188 11.1875 8.53125Z" fill="currentColor"/>
              </svg>
            </div>
          ` : ""}
          <div class="bullet ${hasChildren ? (isCollapsed ? "collapsed-with-children" : "") : "leaf"}" ${allowInteraction ? 'data-action="zoom"' : ""}></div>
          <div class="item-content" contenteditable="${editable}" data-placeholder="">${item.content || ""}</div>
        </div>
        ${hasChildren ? `
          <div class="children ${isCollapsed ? "collapsed" : ""}">
            ${item.children.map(child => this.renderItem(child)).join("")}
          </div>
        ` : ""}
      </div>
    `;
  }

  // Render outliner
  render() {
    const items = this.currentZoom.children || [];
    this.elements.outliner.innerHTML = items.map(item => this.renderItem(item)).join("");
    this.renderBreadcrumb();
    this.renderPageTitle();
    this.updateNavButtons();
  }

  // Render breadcrumb
  renderBreadcrumb() {
    const crumbs = this.zoomPath.slice(1);

    if (crumbs.length === 0) {
      this.elements.breadcrumb.innerHTML = "";
      return;
    }

    this.elements.breadcrumb.innerHTML = crumbs.map((item, index) => {
      const isLast = index === crumbs.length - 1;
      return `
        <span class="breadcrumb-separator">›</span>
        <span class="breadcrumb-item ${isLast ? "active" : ""}" data-id="${item.id}">
          ${item.content}
        </span>
      `;
    }).join("");
  }

  // Render page title when zoomed
  renderPageTitle() {
    if (this.currentZoom.id === "root") {
      this.elements.pageTitle.style.display = "none";
      this.elements.pageTitle.innerHTML = "";
    } else {
      this.elements.pageTitle.style.display = "block";
      this.elements.pageTitle.innerHTML = this.currentZoom.content;
    }
  }

  // Update navigation buttons
  updateNavButtons() {
    this.elements.backBtn.classList.toggle("disabled", this.historyIndex <= 0);
    this.elements.forwardBtn.classList.toggle("disabled", this.historyIndex >= this.historyStack.length - 1);
  }

  // Navigate history
  pushHistory(item) {
    this.historyStack = this.historyStack.slice(0, this.historyIndex + 1);
    this.historyStack.push(item.id);
    this.historyIndex = this.historyStack.length - 1;
  }

  // Zoom to item (basic, no animation)
  zoomTo(item, addToHistory = true) {
    this.currentZoom = item;

    this.zoomPath = [];
    let current = item;
    while (current) {
      this.zoomPath.unshift(current);
      current = this.findParent(current.id);
    }

    if (addToHistory) {
      this.pushHistory(item);
    }

    this.render();
  }

  // Zoom with optional animation (can be overridden by animated extension)
  async zoomToAnimated(item, direction = "in", addToHistory = true) {
    if (this.isZoomAnimating) return;
    this.isZoomAnimating = true;

    this.zoomTo(item, addToHistory);
    this.isZoomAnimating = false;
  }

  // Go back in history
  goBack() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      const itemId = this.historyStack[this.historyIndex];
      const item = this.findItem(itemId);
      if (item) {
        const direction = this.zoomPath.length > 1 ? "out" : "in";
        this.zoomToAnimated(item, direction, false);
      }
    }
  }

  // Go forward in history
  goForward() {
    if (this.historyIndex < this.historyStack.length - 1) {
      this.historyIndex++;
      const itemId = this.historyStack[this.historyIndex];
      const item = this.findItem(itemId);
      if (item) {
        const direction = item.id !== "root" && this.findParent(item.id)?.id === this.currentZoom.id ? "in" : "out";
        this.zoomToAnimated(item, direction, false);
      }
    }
  }

  // Add new item
  addItem(parentId, afterId = null) {
    const parent = this.findItem(parentId);
    if (!parent) return;

    const newItem = {
      id: this.generateId(),
      content: "",
      children: []
    };

    if (afterId) {
      const index = parent.children.findIndex(c => c.id === afterId);
      parent.children.splice(index + 1, 0, newItem);
    } else {
      parent.children.push(newItem);
    }

    this.markChanged();
    this.render();

    setTimeout(() => {
      const newEl = document.querySelector(`[data-id="${newItem.id}"] .item-content`);
      if (newEl) newEl.focus();
    }, 10);

    return newItem;
  }

  // Add new item as first child
  addItemAsFirstChild(parentId) {
    const parent = this.findItem(parentId);
    if (!parent) return;

    const newItem = {
      id: this.generateId(),
      content: "",
      children: []
    };

    parent.children = parent.children || [];
    parent.children.unshift(newItem);

    this.markChanged();
    this.render();

    setTimeout(() => {
      const newEl = document.querySelector(`[data-id="${newItem.id}"] .item-content`);
      if (newEl) newEl.focus();
    }, 10);

    return newItem;
  }

  // Add new item before a specific item
  addItemBefore(parentId, beforeId) {
    const parent = this.findItem(parentId);
    if (!parent) return;

    const newItem = {
      id: this.generateId(),
      content: "",
      children: []
    };

    const index = parent.children.findIndex(c => c.id === beforeId);
    if (index > -1) {
      parent.children.splice(index, 0, newItem);
    } else {
      parent.children.unshift(newItem);
    }

    this.markChanged();
    this.render();

    setTimeout(() => {
      const newEl = document.querySelector(`[data-id="${newItem.id}"] .item-content`);
      if (newEl) newEl.focus();
    }, 10);

    return newItem;
  }

  // Delete item
  deleteItem(id) {
    const parent = this.findParent(id);
    if (!parent) return;

    const index = parent.children.findIndex(c => c.id === id);
    if (index > -1) {
      parent.children.splice(index, 1);
      this.markChanged();
      this.render();

      if (parent.children[index - 1]) {
        const prevEl = document.querySelector(`[data-id="${parent.children[index - 1].id}"] .item-content`);
        if (prevEl) prevEl.focus();
      } else if (parent.children[index]) {
        const nextEl = document.querySelector(`[data-id="${parent.children[index].id}"] .item-content`);
        if (nextEl) nextEl.focus();
      }
    }
  }

  // Indent item
  indentItem(id) {
    const parent = this.findParent(id);
    if (!parent) return;

    const index = parent.children.findIndex(c => c.id === id);
    if (index <= 0) return;

    const item = parent.children[index];
    const prevSibling = parent.children[index - 1];

    parent.children.splice(index, 1);
    prevSibling.children = prevSibling.children || [];
    prevSibling.children.push(item);

    this.collapsedItems.delete(prevSibling.id);

    this.markChanged();
    this.render();

    setTimeout(() => {
      const el = document.querySelector(`[data-id="${id}"] .item-content`);
      if (el) el.focus();
    }, 10);
  }

  // Outdent item
  outdentItem(id) {
    const parent = this.findParent(id);
    if (!parent || parent.id === "root") return;

    const grandparent = this.findParent(parent.id);
    if (!grandparent) return;

    const item = this.findItem(id);
    const indexInParent = parent.children.findIndex(c => c.id === id);
    const parentIndexInGrandparent = grandparent.children.findIndex(c => c.id === parent.id);

    parent.children.splice(indexInParent, 1);
    grandparent.children.splice(parentIndexInGrandparent + 1, 0, item);

    this.markChanged();
    this.render();

    setTimeout(() => {
      const el = document.querySelector(`[data-id="${id}"] .item-content`);
      if (el) el.focus();
    }, 10);
  }

  // Toggle complete
  toggleComplete(id) {
    const item = this.findItem(id);
    if (item) {
      item.completed = !item.completed;
      this.markChanged();
      this.render();
    }
  }

  // Toggle collapse
  toggleCollapse(id) {
    if (this.collapsedItems.has(id)) {
      this.collapsedItems.delete(id);
    } else {
      this.collapsedItems.add(id);
    }
    this.render();
  }

  // Check if target is descendant of parent
  isDescendant(parentId, childId) {
    const parent = this.findItem(parentId);
    if (!parent || !parent.children) return false;

    for (const child of parent.children) {
      if (child.id === childId) return true;
      if (this.isDescendant(child.id, childId)) return true;
    }
    return false;
  }

  // Clear drop indicators
  clearDropIndicators() {
    document.querySelectorAll(".drag-over-top, .drag-over-bottom, .drag-over-child").forEach(el => {
      el.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-child");
    });
  }

  // Show toast notification
  showSlashToast() {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.elements.demoToast.classList.remove("hide");
    this.elements.demoToast.classList.add("show");

    this.toastTimeout = setTimeout(() => {
      this.elements.demoToast.classList.remove("show");
      this.elements.demoToast.classList.add("hide");
    }, 2500);
  }

  // Setup all event handlers
  setupEventHandlers() {
    const { outliner, breadcrumb, pageTitle, backBtn, forwardBtn, homeBtn, addItemBtn, resetBtn } = this.elements;

    // Reset button
    resetBtn.addEventListener("click", () => this.resetDemo());

    // Outliner click events
    outliner.addEventListener("click", (e) => {
      const itemEl = e.target.closest(".outline-item");
      if (!itemEl) return;

      const id = itemEl.dataset.id;
      const action = e.target.closest("[data-action]")?.dataset.action;

      if (action === "zoom") {
        const item = this.findItem(id);
        if (item) {
          this.zoomToAnimated(item, "in");
        }
      } else if (action === "toggle") {
        this.toggleCollapse(id);
      }
    });

    // Add item button
    addItemBtn.addEventListener("click", () => {
      this.addItem(this.currentZoom.id);
    });

    // Page title editing
    pageTitle.addEventListener("input", () => {
      if (this.currentZoom && this.currentZoom.id !== "root") {
        const content = pageTitle.innerHTML.trim();
        this.currentZoom.content = content;
        this.markChanged();
        this.renderBreadcrumb();

        if (!pageTitle.textContent.trim()) {
          pageTitle.innerHTML = "";
        }
      }
    });

    // Bold text shortcut for page title
    pageTitle.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        document.execCommand("bold", false, null);
        if (this.currentZoom && this.currentZoom.id !== "root") {
          this.currentZoom.content = pageTitle.innerHTML;
          this.markChanged();
        }
      }
    });

    // Enter key on page title
    pageTitle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.addItemAsFirstChild(this.currentZoom.id);
      }
    });

    // Breadcrumb navigation
    breadcrumb.addEventListener("click", (e) => {
      const itemEl = e.target.closest(".breadcrumb-item");
      if (!itemEl || itemEl.classList.contains("active")) return;

      const id = itemEl.dataset.id;
      const item = this.findItem(id);
      if (item) this.zoomToAnimated(item, "out");
    });

    // Content editing
    outliner.addEventListener("input", (e) => {
      if (e.target.classList.contains("item-content")) {
        const itemEl = e.target.closest(".outline-item");
        const id = itemEl.dataset.id;
        const item = this.findItem(id);
        if (item) {
          item.content = e.target.innerHTML;
          this.markChanged();
        }
      }
    });

    // Bold text shortcut
    outliner.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        document.execCommand("bold", false, null);
        const itemEl = e.target.closest(".outline-item");
        if (itemEl) {
          const id = itemEl.dataset.id;
          const item = this.findItem(id);
          if (item) {
            item.content = e.target.innerHTML;
            this.markChanged();
          }
        }
      }
    });

    // Keyboard shortcuts for items
    outliner.addEventListener("keydown", (e) => {
      const itemEl = e.target.closest(".outline-item");
      if (!itemEl) return;

      const id = itemEl.dataset.id;
      const item = this.findItem(id);

      if (e.key === "Enter" && e.shiftKey) {
        e.preventDefault();
        return;
      }

      if (e.key === "Enter" && !e.shiftKey && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        const selection = window.getSelection();
        const cursorAtStart = selection.anchorOffset === 0 && selection.isCollapsed;

        if (cursorAtStart && e.target.textContent.length > 0) {
          const parent = this.findParent(id);
          if (parent) {
            this.addItemBefore(parent.id, id);
          }
        } else if (item && item.children && item.children.length > 0 && !this.collapsedItems.has(id)) {
          this.addItemAsFirstChild(id);
        } else {
          const parent = this.findParent(id);
          if (parent) {
            this.addItem(parent.id, id);
          }
        }
      } else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        this.toggleComplete(id);
      } else if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        this.indentItem(id);
      } else if (e.key === "Tab" && e.shiftKey) {
        e.preventDefault();
        this.outdentItem(id);
      } else if (e.key === "Backspace" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        this.deleteItem(id);
      } else if (e.key === "Backspace" && e.target.textContent === "") {
        e.preventDefault();
        this.deleteItem(id);
      } else if (e.key === "ArrowUp" && !e.altKey) {
        const allItems = Array.from(outliner.querySelectorAll(".item-content"));
        const currentIndex = allItems.indexOf(e.target);
        if (currentIndex > 0) {
          e.preventDefault();
          const prevItem = allItems[currentIndex - 1];
          prevItem.focus();
          const range = document.createRange();
          const sel = window.getSelection();
          if (prevItem.childNodes.length > 0) {
            range.setStart(prevItem.childNodes[prevItem.childNodes.length - 1], prevItem.textContent.length);
          } else {
            range.setStart(prevItem, 0);
          }
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
        }
      } else if (e.key === "ArrowDown" && !e.altKey) {
        const allItems = Array.from(outliner.querySelectorAll(".item-content"));
        const currentIndex = allItems.indexOf(e.target);
        if (currentIndex < allItems.length - 1) {
          e.preventDefault();
          const nextItem = allItems[currentIndex + 1];
          nextItem.focus();
          const range = document.createRange();
          const sel = window.getSelection();
          range.setStart(nextItem, 0);
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
        }
      } else if (e.key === "a" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        const range = document.createRange();
        range.selectNodeContents(outliner);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });

    // Header button events
    backBtn.addEventListener("click", () => this.goBack());
    forwardBtn.addEventListener("click", () => this.goForward());
    homeBtn.addEventListener("click", () => this.zoomToAnimated(this.data, "out"));

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "[") {
        e.preventDefault();
        this.goBack();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "]") {
        e.preventDefault();
        this.goForward();
      }
    });

    // Drag and drop
    this.setupDragAndDrop();

    // Slash command toast
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && e.target.classList.contains("item-content")) {
        this.showSlashToast();
      }
    });
  }

  setupDragAndDrop() {
    const { outliner, dragPreview } = this.elements;

    outliner.addEventListener("dragstart", (e) => {
      const itemEl = e.target.closest(".outline-item");
      if (!itemEl) return;

      this.draggedId = itemEl.dataset.id;
      itemEl.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", this.draggedId);
      e.dataTransfer.setDragImage(dragPreview, 9, 9);
    });

    outliner.addEventListener("dragend", (e) => {
      const itemEl = e.target.closest(".outline-item");
      if (itemEl) {
        itemEl.classList.remove("dragging");
      }
      this.draggedId = null;
      this.clearDropIndicators();
    });

    outliner.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";

      const itemEl = e.target.closest(".outline-item");
      if (!itemEl || itemEl.dataset.id === this.draggedId) return;

      this.clearDropIndicators();

      const rect = itemEl.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const height = rect.height;
      const threshold = height * 0.25;

      if (y < threshold) {
        itemEl.classList.add("drag-over-top");
      } else if (y > height - threshold) {
        itemEl.classList.add("drag-over-bottom");
      } else {
        itemEl.classList.add("drag-over-child");
      }
    });

    outliner.addEventListener("dragleave", (e) => {
      const itemEl = e.target.closest(".outline-item");
      if (itemEl) {
        itemEl.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-child");
      }
    });

    outliner.addEventListener("drop", (e) => {
      e.preventDefault();

      const targetEl = e.target.closest(".outline-item");
      if (!targetEl || !this.draggedId) return;

      const targetId = targetEl.dataset.id;
      if (targetId === this.draggedId) return;

      if (this.isDescendant(this.draggedId, targetId)) return;

      const rect = targetEl.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const height = rect.height;
      const threshold = height * 0.25;

      const draggedItem = this.findItem(this.draggedId);
      const draggedParent = this.findParent(this.draggedId);
      if (!draggedItem || !draggedParent) return;

      const draggedIndex = draggedParent.children.findIndex(c => c.id === this.draggedId);
      draggedParent.children.splice(draggedIndex, 1);

      const targetParent = this.findParent(targetId);
      const targetItem = this.findItem(targetId);

      if (y < threshold) {
        const targetIndex = targetParent.children.findIndex(c => c.id === targetId);
        targetParent.children.splice(targetIndex, 0, draggedItem);
      } else if (y > height - threshold) {
        const targetIndex = targetParent.children.findIndex(c => c.id === targetId);
        targetParent.children.splice(targetIndex + 1, 0, draggedItem);
      } else {
        targetItem.children = targetItem.children || [];
        targetItem.children.unshift(draggedItem);
        this.collapsedItems.delete(targetId);
      }

      this.markChanged();
      this.clearDropIndicators();
      this.render();
    });
  }
}

// Export for use
if (typeof module !== "undefined" && module.exports) {
  module.exports = WorkflowyDemo;
}
