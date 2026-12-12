// Extracted & typed from https://github.com/DanhHumanInterior/Danh-IELTS-Reading.git
import type { PrefixItem, Stage } from "../types/ielts";
import { EXTRA_READING_STAGES } from "./extraReadings";

export const PREFIXES: PrefixItem[] = [
  {
    "p": "Anti- / Pro-",
    "m": "Phản đối / Ủng hộ",
    "ex": "Anti-war / Pro-war"
  },
  {
    "p": "Cyber-",
    "m": "Liên quan đến internet",
    "ex": "Cybercafe: quán café có mạng"
  },
  {
    "p": "Non-",
    "m": "Không",
    "ex": "non-smoker: người không hút thuốc"
  },
  {
    "p": "Re-",
    "m": "Tái diễn, lặp lại",
    "ex": "reorganize: tái tổ chức"
  },
  {
    "p": "Ex-",
    "m": "Trước, cũ trong quá khứ",
    "ex": "ex-wife: vợ cũ"
  },
  {
    "p": "Mal- / Mis-",
    "m": "Sai, không đúng",
    "ex": "malpractice / misbehaviour"
  },
  {
    "p": "Under-",
    "m": "Dưới",
    "ex": "underground, undergraduate"
  },
  {
    "p": "Semi-",
    "m": "Một nửa",
    "ex": "semi-circle: nửa vòng tròn"
  },
  {
    "p": "Tele-",
    "m": "Viễn thông, khoảng cách xa",
    "ex": "telecommunication"
  },
  {
    "p": "Pseudo-",
    "m": "Không có thật, giả",
    "ex": "pseudo-science: khoa học giả tưởng"
  },
  {
    "p": "Fore-",
    "m": "Phía trước, về tương lai",
    "ex": "forecast, foretell"
  },
  {
    "p": "Eco-",
    "m": "Liên quan đến môi trường",
    "ex": "eco-friendly"
  },
  {
    "p": "Bi-",
    "m": "Hai thứ",
    "ex": "bilingual: song ngữ"
  },
  {
    "p": "Auto- / Self-",
    "m": "Tự bản thân chính mình",
    "ex": "autobiography, self-discipline"
  }
];

export const STAGES: Stage[] = [
  {
    "id": "s1",
    "region": "Vùng 1 • Chương I",
    "icon": "📜",
    "title": "Cấu trúc bài thi",
    "xp": 20,
    "cards": [
      {
        "type": "info",
        "badge": "Chương I • Mục 1 (tr. 02)",
        "title": "Làm quen với bài thi Reading",
        "chunks": [
          "Chào bạn! Trước khi lao vào giải đề, mình cùng nắm nhanh khung bài thi nhé: một bài IELTS Reading gồm <strong>3 bài đọc (Passages)</strong> với tổng cộng <span class=\"hl-key\">40 câu hỏi</span> (Passage 1: câu 1–13, Passage 2: câu 14–26, Passage 3: câu 27–40).",
          "Mỗi bài đọc dài khoảng <strong>700–1000 từ</strong> (tổng cả đề 2000–3000 từ). Và độ khó sẽ <span class=\"hl-key\">tăng dần từ bài 1 đến bài 3</span> — bài 1 luôn dễ thở nhất, bài 3 khó nhất.",
          "Điểm cực kỳ quan trọng bạn hay quên: tổng thời gian làm bài là <span class=\"hl-key\">60 phút</span> và <strong>KHÔNG có thời gian chuyển đáp án</strong> ở cuối giờ đâu nhé, làm tới đâu mình ghi vào Answer Sheet tới đó luôn!"
        ]
      },
      {
        "type": "info",
        "badge": "Chương I • Mục 1 (tr. 02–03)",
        "title": "Academic khác gì General Training?",
        "chunks": [
          "Nếu bạn thi để đi du học Đại học/Sau Đại học, bạn sẽ làm đề <strong>IELTS Academic</strong>: chủ đề mang tính học thuật (môi trường, lịch sử, khoa học...), trích từ sách, báo và tạp chí — và đề Academic cũng <strong>khó hơn</strong> General Training.",
          "Còn nếu bạn thi để định cư hoặc xin việc, bạn sẽ thi <strong>General Training</strong>: nội dung gắn với đời sống hàng ngày như quảng cáo, xin việc, lương bổng, sổ tay hướng dẫn... Cả hai hình thức đều xoay quanh đúng <span class=\"hl-tip\">8 dạng câu hỏi</span> mà chúng ta sắp học ở Chương II."
        ]
      },
      {
        "type": "info",
        "badge": "Chương I • Mục 1 (tr. 14)",
        "title": "5 mục cần điền chuẩn trên Answer Sheet",
        "chunks": [
          "Khi cầm tờ phiếu trả lời trên phòng thi, đầu tiên phần <strong>Candidate name</strong> bạn nhớ <span class=\"hl-key\">viết IN HOA và KHÔNG DẤU</span> nhé (ví dụ: <code>NGUYEN THI TRANG</code>).",
          "Tiếp theo là <strong>Candidate number</strong> (6 chữ số báo danh của bạn) và <strong>Centre number</strong> (5 chữ số hiệu trung tâm chiếu trên bảng) — nhớ mỗi ô chỉ ghi đúng 1 con số thôi nha.",
          "Cuối cùng, điền <strong>Test date</strong> theo thứ tự <strong>ngày – tháng – năm</strong> rồi bôi đen đúng ô <strong>Test Module</strong> (Academic hay General Training) là hoàn chỉnh!"
        ]
      },
      {
        "type": "quiz",
        "badge": "Kiểm tra nhanh • Mục 1",
        "question": "Để tránh sai sót ngay từ bước điền thông tin cá nhân trên Answer Sheet (tr. 14), tên thí sinh cần viết như thế nào?",
        "options": [
          "Viết thường có dấu đầy đủ như CMND",
          "Viết IN HOA và KHÔNG DẤU (VD: NGUYEN THI TRANG)",
          "Chỉ cần viết tên chính, không cần họ"
        ],
        "answer": 1,
        "hint1": "Hãy nhớ lại ví dụ cô Thanh Loan ghi ở trang 14 cho bạn Trang nhé.",
        "hint2": "Phiếu chấm quốc tế không đọc được dấu tiếng Việt đâu nè.",
        "hint3": "Cần viết IN HOA toàn bộ và bỏ sạch dấu.",
        "explain": "Chuẩn luôn! Theo sách tr. 14, tên thí sinh bắt buộc phải <span class='hl-good'>viết hoa và không dấu</span> (Ví dụ: <strong>NGUYEN THI TRANG</strong>). <span class='hl-tip'>Chương I • tr. 14</span>"
      }
    ]
  },
  {
    "id": "s2",
    "region": "Vùng 1 • Chương I",
    "icon": "⚖️",
    "title": "Cách tính điểm (IDP)",
    "xp": 20,
    "cards": [
      {
        "type": "slider",
        "badge": "Chương I • Mục 2 (tr. 15–16)",
        "title": "Thử kéo xem bạn cần đúng bao nhiêu câu!",
        "html": "<div id=\"idpSliderRoot\"></div>"
      },
      {
        "type": "info",
        "badge": "Cô giải thích bảng điểm • tr. 16",
        "title": "Vì sao General Training cần đúng nhiều câu hơn?",
        "chunks": [
          "Nhìn bảng IDP bạn sẽ thấy: cùng một mức điểm, <span class=\"hl-key\">General Training yêu cầu số câu đúng cao hơn Academic</span> vì bài đọc của General dễ hơn một chút.",
          "Ví dụ cụ thể nè: nếu mục tiêu của bạn là <span class=\"hl-good\">Band 6.5</span>, thi Academic bạn chỉ cần đúng <strong>27–29 câu</strong>, còn General Training phải đúng <strong>32–33 câu</strong>. Tương tự để chạm <span class=\"hl-good\">Band 8.0</span>, Academic cần <strong>35–36 câu</strong> còn General cần <strong>38 câu</strong> lận đó!"
        ]
      }
    ]
  },
  {
    "id": "s3",
    "region": "Vùng 1 • Chương I",
    "icon": "⚡",
    "title": "Skim – Scan – Close Reading",
    "xp": 35,
    "cards": [
      {
        "type": "info",
        "badge": "Kỹ năng 1 • tr. 18",
        "title": "Skimming: Đọc lướt như thế nào cho đúng?",
        "chunks": [
          "Mỗi đề có tới 2000–3000 từ mà chỉ có 60 phút, nên bạn không thể đọc từng chữ được. <strong>Skimming</strong> là di chuyển mắt nhanh gấp <span class=\"hl-key\">3–4 lần bình thường</span> chỉ để nắm ý chính của đoạn văn.",
          "Khi Skimming, bạn <span class=\"hl-key\">tuyệt đối không dùng từ điển</span> nhé — cứ coi từ mới là những ẩn số <em>X-factors</em> và lướt qua luôn.",
          "Bí quyết đọc cực nhanh của cô là mạnh dạn <strong>bỏ qua 4 thành phần phụ</strong>: (1) Trạng từ, (2) Mệnh đề quan hệ, (3) Mệnh đề phụ trong câu ghép, và (4) Các ví dụ, cụm giới từ giải thích. Chỉ giữ lại Danh từ, Động từ, Tính từ chính thôi!"
        ]
      },
      {
        "type": "skimdemo",
        "badge": "Thực hành cùng cô • tr. 19–21",
        "title": "Thử gạt thông tin phụ trên đoạn văn thật",
        "html": "<div id=\"skimDemoRoot\"></div>"
      },
      {
        "type": "info",
        "badge": "Kỹ năng 1 • tr. 22–24",
        "title": "Phân biệt Scanning và Close Reading",
        "chunks": [
          "Khác với Skimming, <strong>Scanning</strong> <span class=\"hl-key\">không liên quan gì đến đọc hiểu</span> cả! Giống như bạn dò tên trong danh bạ điện thoại vậy, bạn chỉ quét mắt thật nhanh để định vị xem từ đặc biệt (tên riêng, số, ngày tháng) nằm ở đoạn nào. Nhớ nghĩ thoáng ra về cách diễn đạt tương đương (VD: <em>in the 1990s</em> có thể thành <em>in the nineties</em> hay <em>from 1991 to 1999</em>).",
          "Còn <strong>Close Reading</strong> là bước cuối: <span class=\"hl-tip\">chỉ khi nào bạn đã tìm đúng chỗ chứa đáp án</span> rồi mới dừng lại đọc thật kỹ, soi từng từ đồng nghĩa, trái nghĩa và đặc biệt <strong>không được bỏ qua những từ nhỏ xíu như từ nối hay động từ khuyết thiếu</strong> (vì chúng hay là bẫy đảo chiều nghĩa!)."
        ]
      },
      {
        "type": "practice",
        "badge": "Bài tập Scanning • tr. 25–28 (Key tr. 355)",
        "title": "How can we measure happiness?",
        "wordLimit": 3,
        "allowNumber": false,
        "passage": [
          {
            "p": "A",
            "html": "<mark class=\"ev-mark\" data-ev=\"h1\">Some political leaders think it is. They subscribe to the idea that measuring a nation's well-being by its economic output is a policy dead-end.</mark> Is this wise?"
          },
          {
            "p": "B",
            "html": "...the idea of happiness both as a science and a specific aim of national policy <mark class=\"ev-mark\" data-ev=\"h2\">has only taken off in the past decade or so.</mark> In such circumstances, looking beyond the traditional measurements of national well-being is a great temptation, even if <mark class=\"ev-mark\" data-ev=\"h3\">it risks being criticized as a gimmick that has no place in the serious business politics.</mark>"
          },
          {
            "p": "C",
            "html": "But, as Lord Layard points out, ‘The first thing we know is that in the past 50 years, average happiness has not increased at all in Britain or in the United States - <mark class=\"ev-mark\" data-ev=\"h4\">despite massive increases in living standards.</mark>’"
          },
          {
            "p": "D",
            "html": "David Cameron said: ‘<mark class=\"ev-mark\" data-ev=\"h5\">Improving our society's sense of well-being is, I believe, the central political challenge of our times.</mark>’ ... <mark class=\"ev-mark\" data-ev=\"h6\">A survey conducted in the middle of a cold, wet January, for instance, might produce significantly gloomier results than one carried out in summer months.</mark>"
          },
          {
            "p": "E",
            "html": "The Kingdom of Bhutan ... <mark class=\"ev-mark\" data-ev=\"h7\">stresses the importance of the preservation and promotion of cultural values.</mark> <mark class=\"ev-mark\" data-ev=\"h8\">It probably helps, too, that there is little in the way of traffic...</mark>"
          }
        ],
        "questions": [
          {
            "id": "h1",
            "type": "gap",
            "q": "1. Some politicians feel that it is not wise to focus on a country's [[GAP]].",
            "ans": [
              "economic output"
            ],
            "ev": "h1",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Bạn gạch chân từ khóa <strong>politicians</strong> và cụm <strong>not wise</strong> nhé.",
            "h2": "Lướt đoạn A tìm ý tương đương với 'không khôn ngoan / ngõ cụt'.",
            "h3": "Sau 'by its...' có cụm danh từ 2 chữ chỉ sản lượng kinh tế đó.",
            "explain": "Ở đoạn A, bài nói việc đo phúc lợi bằng <span class='hl-key'>economic output</span> là một <span class='hl-key'>policy dead-end</span> (ngõ cụt chính sách = not wise). Vậy mình điền <span class='hl-good'>economic output</span> nhé!"
          },
          {
            "id": "h2",
            "type": "gap",
            "q": "2. Governments have only really taken the importance of promoting national happiness seriously in [[GAP]].",
            "ans": [
              "the past decade"
            ],
            "ev": "h2",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Chú ý cụm thời gian sau giới từ <strong>in</strong> và từ khóa <strong>only really taken ... seriously</strong>.",
            "h2": "Đoạn B nói ý tưởng này mới chỉ cất cánh (<em>taken off</em>) gần đây thôi.",
            "h3": "Cụm 3 từ bắt đầu bằng <em>the...</em> ở đoạn B.",
            "explain": "Đoạn B viết ý tưởng này <span class='hl-key'>has only taken off in the past decade</span> (mới cất cánh trong thập kỷ qua). Chỗ trống cần điền là <span class='hl-good'>the past decade</span>."
          },
          {
            "id": "h3",
            "type": "gap",
            "q": "3. While the idea of measuring happiness appeals to some politicians, others believe it could be [[GAP]] for lacking in seriousness.",
            "ans": [
              "criticized"
            ],
            "ev": "h3",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Tìm ý <strong>lacking in seriousness</strong> (thiếu nghiêm túc).",
            "h2": "Ngó ngữ pháp một chút: sau <em>could be</em> mình cần một động từ ở dạng bị động (V-ed).",
            "h3": "Trong đoạn B có cụm <em>risks being [[GAP]] as a gimmick</em>.",
            "explain": "Đoạn B nói nó có nguy cơ bị chỉ trích là trò vặt (<span class='hl-key'>risks being criticized as a gimmick</span>). Đúng dạng bị động nên đáp án là <span class='hl-good'>criticized</span>."
          },
          {
            "id": "h4",
            "type": "gap",
            "q": "4. Although there have been [[GAP]] in personal wealth, people in the rich West are not happier.",
            "ans": [
              "massive increases"
            ],
            "ev": "h4",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Từ nối <strong>Although</strong> thường được đổi thành <strong>despite</strong> trong bài.",
            "h2": "Tìm ở đoạn C xem <em>personal wealth</em> được đổi thành cụm nào.",
            "h3": "Sau <em>despite</em> là cụm 2 từ: <em>[[GAP]] in living standards</em>.",
            "explain": "Đoạn C dùng <span class='hl-key'>despite massive increases in living standards</span> để đối chiếu với <em>Although ... in personal wealth</em>. Đáp án chuẩn là <span class='hl-good'>massive increases</span>."
          },
          {
            "id": "h5",
            "type": "gap",
            "q": "5. For David Cameron's government, the attempt to increase the [[GAP]] of the people is a key priority.",
            "ans": [
              "sense of well-being"
            ],
            "ev": "h5",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Quá dễ scan với tên riêng <strong>David Cameron</strong> (Từ khóa Loại 1)!",
            "h2": "Nhìn ngay đoạn D trích lời ông David Cameron nhé.",
            "h3": "Nhớ mẹo trong sách: từ có gạch nối <em>well-being</em> chỉ tính là 1 từ thôi!",
            "explain": "Đoạn D trích lời David Cameron: <span class='hl-key'>Improving our society's sense of well-being</span> (Improving = increase). Lưu ý <em>well-being</em> tính 1 từ nên cụm <span class='hl-good'>sense of well-being</span> vừa khít 3 từ!"
          },
          {
            "id": "h6",
            "type": "gap",
            "q": "6. Surveys may have different results depending on the weather, with [[GAP]] results being possible for those carried out in winter.",
            "ans": [
              "significantly gloomier"
            ],
            "ev": "h6",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Từ khóa <strong>winter</strong> sẽ được cụ thể hóa thành tháng mùa đông trong bài.",
            "h2": "Tìm tháng <em>January</em> ở cuối đoạn D nhé.",
            "h3": "Đứng ngay trước chữ <em>results</em> là cụm trạng từ + tính từ.",
            "explain": "Bài dùng <span class='hl-key'>cold, wet January</span> thay cho <em>winter</em> và kết quả sẽ là <span class='hl-key'>significantly gloomier results</span>. Đáp án: <span class='hl-good'>significantly gloomier</span>."
          },
          {
            "id": "h7",
            "type": "gap",
            "q": "7. As part of its policy of promoting happiness, the government of Bhutan thinks it is important to ensure the country remains true to its [[GAP]].",
            "ans": [
              "cultural values"
            ],
            "ev": "h7",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Scan tên quốc gia <strong>Bhutan</strong> (Loại 1) ở đoạn E.",
            "h2": "Xem chính phủ Bhutan nhấn mạnh việc bảo tồn (<em>preservation</em>) điều gì.",
            "h3": "Cụm danh từ 2 chữ đứng sau <em>promotion of...</em>",
            "explain": "Đoạn E nhấn mạnh sự bảo tồn và phát huy <span class='hl-key'>cultural values</span> (giá trị văn hóa). Đáp án: <span class='hl-good'>cultural values</span>."
          },
          {
            "id": "h8",
            "type": "gap",
            "q": "8. According to the writer, Bhutan has the advantage of having almost no [[GAP]], which is a source of stress in Western countries.",
            "ans": [
              "traffic"
            ],
            "ev": "h8",
            "tip": "Kỹ năng 1 (tr. 28 & 355)",
            "h1": "Chú ý cụm <strong>almost no</strong> (hầu như không có).",
            "h2": "Đọc tiếp câu ngay sau đó ở đoạn E.",
            "h3": "Cụm <em>little in the way of [[GAP]]</em> bằng nghĩa với <em>almost no</em> đấy!",
            "explain": "Cuối đoạn E viết: <span class='hl-key'>there is little in the way of traffic</span> (= hầu như không có kẹt xe). Chỉ 1 từ thôi: <span class='hl-good'>traffic</span>."
          }
        ]
      }
    ]
  },
  {
    "id": "s4",
    "region": "Vùng 1 • Chương I",
    "icon": "🔮",
    "title": "Đoán nghĩa từ mới",
    "xp": 35,
    "cards": [
      {
        "type": "info",
        "badge": "Kỹ năng 2 • tr. 33–36",
        "title": "Đừng hoảng khi gặp từ lạ — Cô bày 6 cách đoán!",
        "chunks": [
          "Nhiều bạn mới học cứ thấy từ lạ là nản, nhưng thực ra bạn không cần biết hết mọi từ đâu. Cách 1 & 2 dễ nhất là <strong>dựa vào ngữ cảnh</strong> (VD: <em>trời mưa to cả đêm → đất bị <u>saturated</u></em> là ướt sũng) và <strong>dựa vào định nghĩa tác giả chèn sẵn</strong> sau dấu <code>:</code>, dấu ngoặc <code>( )</code>, dấu gạch ngang <code>–</code> hoặc cụm <em>is, mean, such as</em>.",
          "Cách 3 & 4 là soi <strong>từ loại, vị trí</strong> (sau <em>the</em> trước <em>is</em> chắc chắn là danh từ số ít) và <strong>từ nối trái nghĩa</strong> (VD: <em>exhausted; <u>however</u>, Tom was <u>wide awake</u></em> → suy ngay ra <em>wide awake</em> nghĩa trái ngược với mệt mỏi, tức tỉnh như sáo!).",
          "Cách 5 là tách <strong>tiền tố – hậu tố</strong> (mình sẽ lật thẻ ngay sau đây). Còn Cách 6 là chiêu cuối: nếu đoán không ra mà từ đó chẳng ảnh hưởng câu hỏi, cứ <strong>coi nó như biến “X”</strong> và lướt qua luôn đừng tốn thời gian nhé!"
        ]
      },
      {
        "type": "prefixes",
        "page": 0,
        "badge": "Kỹ năng 2 • 14 Tiền tố (Phần 1/2, tr. 37)",
        "title": "7 Tiền tố hay gặp nhất (Chạm thẻ để lật 3D)",
        "html": "<div id=\"prefixGrid0\"></div>"
      },
      {
        "type": "prefixes",
        "page": 1,
        "badge": "Kỹ năng 2 • 14 Tiền tố (Phần 2/2, tr. 37)",
        "title": "7 Tiền tố tiếp theo (Chạm thẻ để lật 3D)",
        "html": "<div id=\"prefixGrid1\"></div>"
      },
      {
        "type": "info",
        "badge": "Kỹ năng 2 • Hậu tố & Bẫy '-ly' (tr. 38)",
        "title": "Nhìn đuôi đoán từ loại & Coi chừng bẫy '-ly'",
        "chunks": [
          "Để điền từ cho chuẩn ngữ pháp, bạn nhớ các đuôi <strong>Danh từ</strong> quen thuộc như <code>-tion, -sion, -ment, -ce, -ness, -y, -er, -ist, -ship, -ure</code> và các đuôi <strong>Tính từ</strong> như <code>-al, -ful, -less, -ive, -able, -ible, -ous, -ish, -ed, -ing, -ic, -ate</code>.",
          "Tuy nhiên, cô nhắc riêng <span class=\"hl-key\">3 bẫy rất hay nhầm của đuôi -ly</span>: (1) Đuôi <code>-ly</code> nhưng lại là <strong>Tính từ</strong>: <em>friendly, lovely, early</em>; (2) Không có <code>-ly</code> nhưng vừa là tính từ vừa là <strong>Trạng từ</strong>: <em>wrong, late, long, last, hard, free</em>; (3) Thêm <code>-ly</code> đổi nghĩa hoàn toàn: <em>near</em> (gần) ≠ <em>nearly</em> (gần như = almost); <em>high</em> (cao) ≠ <em>highly</em> (cực kỳ = extremely)."
        ]
      },
      {
        "type": "quiz",
        "badge": "Exercise 2 • tr. 41 (Key tr. 356)",
        "question": "Thử đoán nghĩa từ mới nào: 'Her tea was tepid, so she put it in the microwave.' Từ 'tepid' nghĩa là gì?",
        "options": [
          "Rất nóng bỏng tay",
          "Nguội (lukewarm / cool temperature)",
          "Quá ngọt"
        ],
        "answer": 1,
        "hint1": "Áp dụng Cách 1 (Ngữ cảnh): vế sau nói cô ấy bỏ cốc trà vào lò vi sóng.",
        "hint2": "Tại sao người ta phải cho trà vào lò vi sóng hâm lại nhỉ?",
        "hint3": "Chắc chắn vì trà đã bị nguội rồi!",
        "explain": "Chính xác! Theo Key tr. 356, dựa vào vế <span class='hl-key'>put it in the microwave</span> ta đoán ngay được <span class='hl-good'>tepid = lukewarm, a cool temperature (nguội)</span> mà chẳng cần mở từ điển."
      }
    ]
  },
  {
    "id": "s5",
    "region": "Vùng 1 • Chương I",
    "icon": "🗝️",
    "title": "Xác định từ chìa khóa",
    "xp": 30,
    "cards": [
      {
        "type": "info",
        "badge": "Kỹ năng 3 • tr. 44",
        "title": "Vũ khí tối thượng: Từ khóa Loại 1 & Loại 2",
        "chunks": [
          "Bài đọc dài cả nghìn từ, muốn tìm nhanh đáp án bạn phải chia từ khóa làm 2 nhóm. <strong>Từ khóa Loại 1</strong> là những từ <span class=\"hl-key\">không bao giờ được paraphrase</span>: <strong>Số / Thời gian</strong> (1997), <strong>Tên riêng viết hoa</strong> (Perkin, France), và <strong>Thuật ngữ chuyên ngành</strong> (malaria). Bạn dùng Loại 1 để <strong>SCAN</strong> định vị xem câu hỏi nằm ở đâu trong bài.",
          "Còn <strong>Từ khóa Loại 2</strong> là các <strong>Danh từ, Động từ, Tính từ chính</strong> — nhóm này chắc chắn sẽ bị tác giả <span class=\"hl-key\">paraphrase sang từ đồng nghĩa</span> trong bài đọc. Sau khi scan Loại 1 thấy chỗ rồi, bạn dùng Loại 2 để <strong>ĐỐI CHIẾU</strong> chốt đáp án đúng hay sai!"
        ]
      },
      {
        "type": "quiz",
        "badge": "Ví dụ William Henry Perkin • tr. 48",
        "question": "Trong câu: 'Perkin employed August Wilhelm Hofmann as his assistant', từ nào là Từ khóa Loại 1 giúp bạn Scan nhanh nhất?",
        "options": [
          "employed",
          "August Wilhelm Hofmann",
          "assistant"
        ],
        "answer": 1,
        "hint1": "Từ khóa Loại 1 là thứ tác giả không thể đổi sang từ khác (tên riêng, số, thuật ngữ).",
        "hint2": "'employed' có thể viết thành hired; 'assistant' có thể thành supporter.",
        "hint3": "Chọn tên riêng dài viết hoa nổi bật nhất trong câu nhé!",
        "explain": "Chuẩn luôn! Trong sách tr. 48, <span class='hl-good'>August Wilhelm Hofmann</span> là <span class='hl-key'>Loại 1 (Tên riêng)</span> dùng để scan. Còn <em>employed</em> (= hire) và <em>assistant</em> (= supporter) là <span class='hl-key'>Loại 2</span> dùng để đối chiếu nghĩa."
      }
    ]
  },
  {
    "id": "s6",
    "region": "Vùng 2 • Chương II",
    "icon": "🛡️",
    "title": "Dạng 1: True / False / NG",
    "xp": 45,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 1 • Phân biệt cốt lõi (tr. 56–65)",
        "title": "Hiểu bản chất TRUE / FALSE / NOT GIVEN",
        "chunks": [
          "Trước hết phân biệt đề bài chút xíu: đề hỏi <strong>TRUE/FALSE/NG</strong> khi bài đọc nói về sự thật hiển nhiên (<em>Facts</em>); còn hỏi <strong>YES/NO/NG</strong> khi bài nêu quan điểm tác giả (<em>Claims</em>). Cách làm cả hai giống hệt nhau, chỉ khác chữ ghi vào đáp án.",
          "Khi nào là <strong>TRUE</strong> (trùng khớp) và <strong>FALSE</strong> (trái ngược) thì dễ rồi, nhưng bạn hay rối chỗ <strong>NOT GIVEN</strong>. Sách chỉ ra đúng <span class=\"hl-key\">3 trường hợp là NOT GIVEN</span>: (1) Không hề nhắc đến trong bài; (2) Chỉ nhắc một nửa, thiếu vế còn lại; (3) Câu hỏi so sánh A hơn B nhưng bài chỉ kể về A và B mà chẳng so sánh gì cả!"
        ]
      },
      {
        "type": "info",
        "badge": "Dạng 1 • Quy trình 3 bước & 7 Tips (tr. 66–74)",
        "title": "Quy trình 3 bước & Mẹo tránh bẫy kinh điển",
        "chunks": [
          "Làm bài theo <strong>3 bước</strong> chuẩn: (1) Đọc hiểu & gạch từ khóa Loại 1, Loại 2 → (2) Scan Loại 1 khoanh tròn và ghi số câu bên lề (câu nào không có Loại 1 thì kẹp giữa vị trí câu trước và câu sau vì dạng này luôn theo thứ tự!) → (3) Đọc kỹ đối chiếu.",
          "Cô dặn kỹ các <strong>bẫy chết người</strong>: Hãy <span class=\"hl-key\">làm 2 câu cùng lúc</span> để chặn đầu chặn đuôi phát hiện câu NOT GIVEN cho nhanh • Coi chừng từ chỉ lượng (<em>all ≠ majority</em>), động từ tuyên bố (<em>anh ta claim mình là người Anh</em> ≠ sự thật → NOT GIVEN), mức độ bắt buộc (<em>must ≠ if possible</em>) • Và nhớ <span class=\"hl-tip\">Tip 4</span>: Đề hỏi TRUE/FALSE thì đừng bao giờ viết YES/NO nha!"
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 1 • Exercise 1 (tr. 75–76, Key tr. 358)",
        "title": "Sylvia Earle, underwater hero",
        "passage": [
          {
            "p": "1",
            "html": "<mark class=\"ev-mark\" data-ev=\"d1_1\">Sylvia Earle is an underwater explorer and marine biologist who was born in the USA in 1935.</mark> She became interested in the world’s oceans from an early age."
          },
          {
            "p": "2",
            "html": "When she was 16, she finally got a chance to make her first dive... She has also made the deepest dive ever, reaching a record-breaking depth of 381 metres."
          },
          {
            "p": "3",
            "html": "<mark class=\"ev-mark\" data-ev=\"d1_2\">In 1970, she became famous around the world when she became the captain of the first all-female team to live under water.</mark> The team spent two weeks in an underwater house... <mark class=\"ev-mark\" data-ev=\"d1_3\">Her team also studied the problem of over-fishing. Fishing methods meant that people were catching too many fish, Earle warned, and many species were in danger of becoming extinct.</mark>"
          },
          {
            "p": "4",
            "html": "<mark class=\"ev-mark\" data-ev=\"d1_4\">Since then she has written several books and magazine - articles in which she suggests ways of reducing the damage that is being done to the world's oceans.</mark> One way, she believes, is to rely on fish farms for seafood... <mark class=\"ev-mark\" data-ev=\"d1_5\">Although she no longer eats seafood herself, she realises the importance it plays in our diets. It would be wrong to tell people they should stop eating fish from the sea, she says.</mark>"
          }
        ],
        "questions": [
          {
            "id": "d1_1",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "1. Sylvia Earle lives in the USA.",
            "ans": [
              "NOT GIVEN"
            ],
            "ev": "d1_1",
            "tip": "Dạng 1 (tr. 358)",
            "h1": "Bạn gạch từ khóa: <strong>Sylvia Earle</strong> (Loại 1) và động từ <strong>lives in</strong> (Loại 2).",
            "h2": "Xem câu đầu tiên đoạn 1: tác giả nói về nơi sinh hay nơi ở hiện tại?",
            "h3": "Sinh ra ở Mỹ (<em>born in the USA</em>) không đồng nghĩa hiện tại đang sống ở Mỹ nhé!",
            "explain": "Đáp án là <span class='hl-good'>NOT GIVEN</span>. Nhiều bạn thấy chữ <em>USA</em> là chọn TRUE ngay, nhưng đọc kỹ nhé: bài chỉ nói cô ấy <span class='hl-key'>was born in the USA</span> (sinh ra ở Mỹ), hoàn toàn không nói hiện nay cô ấy đang sống (<em>lives</em>) ở đâu."
          },
          {
            "id": "d1_2",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "2. Until 1970, nobody had lived underwater before.",
            "ans": [
              "NOT GIVEN"
            ],
            "ev": "d1_2",
            "tip": "Dạng 1 (tr. 358)",
            "h1": "Scan con số <strong>1970</strong> (Loại 1) ở đoạn 3 nào.",
            "h2": "Đọc kỹ chữ <em>first all-female team</em> nhé — để ý chữ <em>all-female</em>!",
            "h3": "Đoàn toàn nữ đầu tiên năm 1970, vậy trước đó đàn ông có từng sống dưới nước chưa? Bài có nói không?",
            "explain": "Đáp án là <span class='hl-good'>NOT GIVEN</span>. Đoạn 3 chỉ bảo năm 1970 là <span class='hl-key'>first all-female team</span> (đoàn toàn nữ đầu tiên), không hề khẳng định trước 1970 chưa từng có ai (ví dụ nam giới) sống dưới nước."
          },
          {
            "id": "d1_3",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "3. Sylvia Earle was worried about the amount of fish that were being caught.",
            "ans": [
              "TRUE"
            ],
            "ev": "d1_3",
            "tip": "Keyword Table tr. 359",
            "h1": "Từ khóa Loại 2: <strong>worried about</strong> và <strong>amount of fish ... caught</strong>.",
            "h2": "Đọc cuối đoạn 3 chỗ nói về vấn đề <em>over-fishing</em>.",
            "h3": "Trong bài cô ấy <em>warned</em> (cảnh báo) việc bắt quá nhiều cá (<em>catching too many fish</em>).",
            "explain": "Đáp án là <span class='hl-good'>TRUE</span>. Thông tin khớp hoàn toàn: <span class='hl-key'>worried about ↔ warned</span>; <span class='hl-key'>amount of fish caught ↔ catching too many fish / danger of becoming extinct</span>."
          },
          {
            "id": "d1_4",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "4. Her books offer some solutions to marine problems.",
            "ans": [
              "TRUE"
            ],
            "ev": "d1_4",
            "tip": "Keyword Table tr. 359",
            "h1": "Từ khóa: <strong>books</strong>, <strong>offer solutions</strong>, <strong>marine problems</strong>.",
            "h2": "Mở đầu đoạn 4 nhé: cô ấy đã viết nhiều sách và bài báo...",
            "h3": "<em>suggests ways of reducing damage</em> = đưa ra giải pháp đấy!",
            "explain": "Đáp án là <span class='hl-good'>TRUE</span>. Đối chiếu từ đồng nghĩa cực đẹp: <span class='hl-key'>offer solutions ↔ suggests ways of reducing the damage</span>; <span class='hl-key'>marine ↔ world's oceans</span>."
          },
          {
            "id": "d1_5",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "5. She thinks people should avoid eating seafood.",
            "ans": [
              "FALSE"
            ],
            "ev": "d1_5",
            "tip": "Keyword Table tr. 359",
            "h1": "Từ khóa: <strong>thinks people should</strong>, <strong>avoid eating</strong>.",
            "h2": "Đọc 2 câu cuối đoạn 4 — coi chừng bị câu 'cô ấy không ăn hải sản nữa' đánh lừa nhé!",
            "h3": "Bản thân cô ấy không ăn, nhưng cô ấy bảo <em>It would be wrong to tell people they should stop eating fish</em>.",
            "explain": "Đáp án là <span class='hl-good'>FALSE</span>. Rất dễ dính bẫy câu trước! Dù cô ấy không ăn nữa, nhưng cô ấy khẳng định <span class='hl-key'>It would be wrong to tell people they should stop eating fish</span> — trái ngược hẳn với <em>she thinks people should avoid eating</em>."
          }
        ]
      }
    ]
  },
  {
    "id": "s7",
    "region": "Vùng 2 • Chương II",
    "icon": "🧩",
    "title": "Dạng 2: Gap Filling",
    "xp": 40,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 2 • Đặc điểm & Giới hạn từ (tr. 105–108)",
        "title": "Nhận diện Gap Filling & Luật giới hạn từ",
        "chunks": [
          "Dạng điền từ (Completion) rất dễ ăn điểm, gồm 6 hình thức: <strong>Note, Summary (có/không wordlist), Table, Diagram, và Sentence Completion</strong>. Các câu hỏi hầu như luôn đi theo đúng thứ tự bài đọc.",
          "Có 2 luật sống còn bạn phải nhớ: (1) Nếu đề cho sẵn bảng từ (wordlist) thì đáp án phải ghi <span class=\"hl-key\">chữ cái A, B, C</span> chứ đừng chép lại từ; (2) Luôn soi thật kỹ giới hạn từ (VD: <em>ONE WORD ONLY</em>) — nhớ là từ có dấu gạch nối như <code>well-being</code> được tính là <span class=\"hl-good\">1 từ duy nhất</span> nhé!"
        ]
      },
      {
        "type": "info",
        "badge": "Dạng 2 • Quy trình 3 bước & 2 Mẹo (tr. 109–120)",
        "title": "3 bước Analysing → Finding → Answering",
        "chunks": [
          "<strong>Bước 1 (Analysing):</strong> Kiểm tra giới hạn từ → Gạch chân câu chủ đề & 2 loại từ khóa → Quan trọng nhất là <strong>đoán trước từ loại</strong> (Danh từ số ít/nhiều, Động từ, Tính từ) và đoán nghĩa chung (tên bệnh, địa điểm...).",
          "<strong>Bước 2 & 3 (Finding & Answering):</strong> Scan từ khóa định vị đoạn văn, đánh số câu ra lề → Đọc kỹ từ đứng ngay trước/sau chỗ trống để bốc đúng từ trong bài. Cuối cùng kiểm tra lại <span class=\"hl-key\">chính tả và ngữ pháp</span> xem lắp vào câu có trơn tru không nhé!"
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 2 • Exercise 1 (tr. 121, Key tr. 379)",
        "title": "The best cities in the world (ONE WORD ONLY)",
        "wordLimit": 1,
        "allowNumber": false,
        "passage": [
          {
            "p": "1",
            "html": "In a recent internet survey, tourists and business travellers were asked to rate 50 cities around the world, from the best to the worst. Of the top three cities, two were in Europe and one was in Australia."
          },
          {
            "p": "2",
            "html": "<mark class=\"ev-mark\" data-ev=\"d2_1\">In third place was London</mark>, scoring highly mainly because it was the most famous city on the list of 50 surveyed. <mark class=\"ev-mark\" data-ev=\"d2_2\">It was also seen as a very good place to do business</mark>, and was an important cultural centre. <mark class=\"ev-mark\" data-ev=\"d2_3\">However, it lost points because people believed it was an extremely expensive place to live.</mark>"
          },
          {
            "p": "3",
            "html": "Sydney was also a very popular destination, achieving second place on the list <mark class=\"ev-mark\" data-ev=\"d2_4\">because people believed it had the friendliest inhabitants</mark>, as well as the best standard of living <mark class=\"ev-mark\" data-ev=\"d2_5\">and the nicest climate.</mark>"
          },
          {
            "p": "4",
            "html": "<mark class=\"ev-mark\" data-ev=\"d2_6\">At the top of the list was Paris.</mark> <mark class=\"ev-mark\" data-ev=\"d2_8\">Despite problems such as the large amount of traffic</mark>, <mark class=\"ev-mark\" data-ev=\"d2_7\">it beat other cities to first place because people considered it to be the most interesting city</mark>, with more museums, art galleries and places of interest than anywhere else."
          }
        ],
        "questions": [
          {
            "id": "d2_1",
            "type": "gap",
            "q": "1. London — Overall position in survey: [[GAP]]",
            "ans": [
              "third"
            ],
            "ev": "d2_1",
            "tip": "Key tr. 379",
            "h1": "Từ khóa Loại 1: <strong>London</strong>.",
            "h2": "Nhìn cột dọc bên dưới thấy Sydney ghi <em>Second</em> → ở đây cần một từ chỉ số thứ tự!",
            "h3": "Đầu đoạn 2: <em>In [[GAP]] place was London</em>.",
            "explain": "Quá dễ tìm! Đoạn 2 viết <span class='hl-key'>In third place was London</span>. Vậy vị trí của London là <span class='hl-good'>third</span> (lưu ý chỉ điền 1 từ thôi nhé)."
          },
          {
            "id": "d2_2",
            "type": "gap",
            "q": "2. London — Advantage: Has excellent [[GAP]] opportunities.",
            "ans": [
              "business"
            ],
            "ev": "d2_2",
            "tip": "Key tr. 379",
            "h1": "Từ khóa: <strong>excellent</strong> (= very good).",
            "h2": "Sau tính từ <em>excellent</em> và trước danh từ <em>opportunities</em> → cần một Danh từ bổ nghĩa.",
            "h3": "Đoạn 2: <em>very good place to do [[GAP]]</em>.",
            "explain": "Đoạn 2 nói London là <span class='hl-key'>a very good place to do business</span> (<em>very good</em> ↔ <em>excellent</em>). Đáp án đúng ngữ pháp & nghĩa là <span class='hl-good'>business</span>."
          },
          {
            "id": "d2_3",
            "type": "gap",
            "q": "3. London — Disadvantage: Is very [[GAP]].",
            "ans": [
              "expensive"
            ],
            "ev": "d2_3",
            "tip": "Key tr. 379",
            "h1": "Từ khóa: <strong>Disadvantage</strong> (= lost points), <strong>very</strong> (= extremely).",
            "h2": "Sau trạng từ <em>very</em> chắc chắn cần một Tính từ chỉ nhược điểm.",
            "h3": "Đoạn 2: <em>an extremely [[GAP]] place to live</em>.",
            "explain": "London bị mất điểm (<span class='hl-key'>lost points</span>) vì quá đắt đỏ (<span class='hl-key'>extremely expensive</span>, với <em>extremely</em> ↔ <em>very</em>). Điền <span class='hl-good'>expensive</span> nhé!"
          },
          {
            "id": "d2_4",
            "type": "gap",
            "q": "4. Sydney — Advantage: Residents are the [[GAP]].",
            "ans": [
              "friendliest"
            ],
            "ev": "d2_4",
            "tip": "Key tr. 379",
            "h1": "Loại 1: <strong>Sydney</strong>; Loại 2: <strong>Residents</strong> (= inhabitants).",
            "h2": "Đứng sau mạo từ <em>the</em> trong bảng mô tả tính chất cư dân → cần tính từ so sánh nhất.",
            "h3": "Đoạn 3: <em>had the [[GAP]] inhabitants</em>.",
            "explain": "Đoạn 3 viết Sydney có <span class='hl-key'>the friendliest inhabitants</span> (<em>inhabitants</em> ↔ <em>residents</em>). Đáp án: <span class='hl-good'>friendliest</span>."
          },
          {
            "id": "d2_5",
            "type": "gap",
            "q": "5. Sydney — Advantage: Has the most pleasant [[GAP]].",
            "ans": [
              "climate"
            ],
            "ev": "d2_5",
            "tip": "Key tr. 380",
            "h1": "Từ khóa: <strong>most pleasant</strong> (= nicest).",
            "h2": "Sau tính từ so sánh nhất <em>most pleasant</em> cần một Danh từ.",
            "h3": "Cuối đoạn 3: <em>and the nicest [[GAP]]</em>.",
            "explain": "Cuối đoạn 3 khen Sydney có <span class='hl-key'>the nicest climate</span> (<em>nicest</em> ↔ <em>most pleasant</em>). Ta điền <span class='hl-good'>climate</span>."
          },
          {
            "id": "d2_6",
            "type": "gap",
            "q": "6. Paris — Overall position in survey: [[GAP]]",
            "ans": [
              "first",
              "top"
            ],
            "ev": "d2_6",
            "tip": "Key tr. 380",
            "h1": "Loại 1: <strong>Paris</strong>.",
            "h2": "Tương tự câu 1, cần 1 từ chỉ thứ hạng cao nhất của Paris.",
            "h3": "Đầu đoạn 4 có <em>top</em> hoặc <em>first</em> đều ổn!",
            "explain": "Theo Key tr. 380, đáp án chấp nhận cả <span class='hl-good'>First</span> hoặc <span class='hl-good'>Top</span> dựa vào cụm <span class='hl-key'>At the top of the list / first place</span> ở đoạn 4."
          },
          {
            "id": "d2_7",
            "type": "gap",
            "q": "7. Paris — Advantage: Is more [[GAP]] than other cities.",
            "ans": [
              "interesting"
            ],
            "ev": "d2_7",
            "tip": "Key tr. 380",
            "h1": "Từ khóa: <strong>more [[GAP]] than other cities</strong> (= the most [[GAP]] city).",
            "h2": "Sau <em>more</em> cần 1 Tính từ dài.",
            "h3": "Đoạn 4: <em>considered it to be the most [[GAP]] city</em>.",
            "explain": "Người ta đánh giá Paris là <span class='hl-key'>the most interesting city</span>. Đặt vào cấu trúc so sánh hơn ta điền <span class='hl-good'>interesting</span>."
          },
          {
            "id": "d2_8",
            "type": "gap",
            "q": "8. Paris — Disadvantage: Has a lot of [[GAP]].",
            "ans": [
              "traffic"
            ],
            "ev": "d2_8",
            "tip": "Key tr. 380",
            "h1": "Từ khóa: <strong>a lot of</strong> (= large amount of).",
            "h2": "Sau <em>a lot of</em> cần Danh từ số nhiều hoặc Danh từ không đếm được.",
            "h3": "Đoạn 4: <em>problems such as the large amount of [[GAP]]</em>.",
            "explain": "Nhược điểm của Paris là <span class='hl-key'>the large amount of traffic</span> (<em>large amount of</em> ↔ <em>a lot of</em>). Đáp án: <span class='hl-good'>traffic</span>."
          }
        ]
      }
    ]
  },
  {
    "id": "s8",
    "region": "Vùng 2 • Chương II",
    "icon": "🏷️",
    "title": "Dạng 3: Matching Names",
    "xp": 40,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 3 • Quy trình 4 bước & 3 Mẹo (tr. 142–151)",
        "title": "Chiến thuật nối Tên riêng cực nhàn",
        "chunks": [
          "Dạng này cho một list tên người/địa danh/tổ chức rồi bắt bạn nối với phát biểu tương ứng. Quy trình 4 bước cực nhàn: (1) <span class=\"hl-key\">Scan và khoanh tròn TẤT CẢ tên riêng</span> trong bài đọc trước → (2) Gạch chân từ khóa Loại 2 trong câu hỏi và tóm tắt nhanh ý chính mỗi câu.",
          "(3) Bắt đầu đọc từ <strong>câu dễ trước (tên nào chỉ xuất hiện đúng 1 lần trong bài)</strong> rồi mới xử lý tên xuất hiện nhiều lần → (4) Đối chiếu từ đồng nghĩa. <span class=\"hl-tip\">Mẹo hay</span>: Trong bài học thuật, tên người nhắc lại lần 2 thường chỉ ghi <strong>Surname (họ)</strong> (VD: <em>Mr. Smith</em>); và nhớ xem kỹ câu hỏi nhiều hơn tên hay ngược lại để biết có tên dùng 2 lần hay bị bỏ trống nhé!"
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 3 • Exercise 1 (tr. 152–153, Key tr. 397)",
        "title": "Holidays with a difference (NB: có chữ cái dùng >1 lần)",
        "passage": [
          {
            "p": "Ian Coleman",
            "html": "Travel writer <strong>Ian Coleman</strong> recalls a recent trip to Guatemala... <mark class=\"ev-mark\" data-ev=\"d3_4\">“The statue kept indoors, and once a year the locals bring him out and carry him around the village. However, visitors now pay money for them to bring the statue out and carry it around, while they take photographs.”</mark>"
          },
          {
            "p": "Hilary Waterhouse",
            "html": "...says travel company director <strong>Hilary Waterhouse</strong>. <mark class=\"ev-mark\" data-ev=\"d3_3\">“Remember that you are there not only to experience a different culture, but to help it in some way. Tourists bring money to the community, which the community can invest in local projects.”</mark> <mark class=\"ev-mark\" data-ev=\"d3_1\">“However, this does not mean you can act the way you might do back home. The most important thing is to show respect, learn about, and be aware of, local customs and traditions. Always remember you're a guest.”</mark>"
          },
          {
            "p": "Dawn Baker",
            "html": "<strong>Dawn Baker</strong>, manager of travel company Footprints, runs tours to tribal areas in Peru... <mark class=\"ev-mark\" data-ev=\"d3_5\">Baker offers reading recommendations so that visitors can read about the country and its cultures. ‘The rewards of a trip to this country are priceless, and the more you know in advance, the more priceless they are.’</mark>"
          },
          {
            "p": "Jamie White",
            "html": "<mark class=\"ev-mark\" data-ev=\"d3_2\">Tribal tourism travelers are often surprised at how basic their facilities are when they get there. ‘It's not for everyone, but for me it was all part of the experience’, says <strong>Jamie White</strong></mark>, who has recently returned from a trip to Borneo."
          }
        ],
        "questions": [
          {
            "id": "d3_1",
            "type": "mc",
            "q": "1. Travellers may need to change the way they behave.",
            "options": [
              "A. Ian Coleman",
              "B. Hilary Waterhouse",
              "C. Dawn Baker",
              "D. Jamie White"
            ],
            "ans": [
              "B"
            ],
            "ev": "d3_1",
            "tip": "Key tr. 397",
            "h1": "Ý chính câu hỏi: du khách cần <strong>thay đổi cách cư xử</strong>.",
            "h2": "Tìm xem nhân vật nào dặn không được cư xử y như ở quê nhà.",
            "h3": "Đoạn Hilary Waterhouse: <em>does not mean you can act the way you might do back home</em>.",
            "explain": "Đáp án là <span class='hl-good'>B (Hilary Waterhouse)</span>. Cô ấy dặn đừng cư xử như ở nhà (<span class='hl-key'>not act the way you might do back home</span>) mà phải biết tôn trọng phong tục địa phương (<span class='hl-key'>show respect</span>)."
          },
          {
            "id": "d3_2",
            "type": "mc",
            "q": "2. Some travellers would not enjoy living the way that the local people do.",
            "options": [
              "A. Ian Coleman",
              "B. Hilary Waterhouse",
              "C. Dawn Baker",
              "D. Jamie White"
            ],
            "ans": [
              "D"
            ],
            "ev": "d3_2",
            "tip": "Key tr. 397",
            "h1": "Ý chính: một số du khách không thích điều kiện sống địa phương.",
            "h2": "Xem ai nhắc tới chuyện tiện nghi thô sơ (<em>basic facilities</em>) và nói 'không dành cho tất cả'.",
            "h3": "Lời của Jamie White đi Borneo về!",
            "explain": "Đáp án là <span class='hl-good'>D (Jamie White)</span>. Jamie bảo cơ sở vật chất rất cơ bản và <span class='hl-key'>It's not for everyone</span> (không phải ai cũng thích nghi được)."
          },
          {
            "id": "d3_3",
            "type": "mc",
            "q": "3. Tribal tourism can have benefits for local people.",
            "options": [
              "A. Ian Coleman",
              "B. Hilary Waterhouse",
              "C. Dawn Baker",
              "D. Jamie White"
            ],
            "ans": [
              "B"
            ],
            "ev": "d3_3",
            "tip": "Key tr. 397",
            "h1": "Ý chính: du lịch mang lại lợi ích cho người dân bản địa.",
            "h2": "Đề có dòng NB được lặp lại chữ cái nhé — tìm người nói du khách mang tiền về cho cộng đồng!",
            "h3": "Vẫn là phát biểu của Hilary Waterhouse ở đoạn 2!",
            "explain": "Đáp án tiếp tục là <span class='hl-good'>B (Hilary Waterhouse)</span> (vì đề có 4 người nhưng 5 câu hỏi). Hilary nói <span class='hl-key'>Tourists bring money to the community</span> để đầu tư dự án địa phương."
          },
          {
            "id": "d3_4",
            "type": "mc",
            "q": "4. Some travellers make local people do things that they would not normally do.",
            "options": [
              "A. Ian Coleman",
              "B. Hilary Waterhouse",
              "C. Dawn Baker",
              "D. Jamie White"
            ],
            "ans": [
              "A"
            ],
            "ev": "d3_4",
            "tip": "Key tr. 398",
            "h1": "Ý chính: du khách khiến dân địa phương làm việc bình thường họ không làm.",
            "h2": "Nhớ câu chuyện bức tượng Maximon ở Guatemala.",
            "h3": "Đoạn Ian Coleman: bình thường chỉ rước tượng 1 lần/năm, nay khách trả tiền là rước ra chụp ảnh.",
            "explain": "Đáp án là <span class='hl-good'>A (Ian Coleman)</span>. Khách du lịch trả tiền để dân rước tượng ra chụp hình (<span class='hl-key'>visitors now pay money for them to bring the statue out</span>) trái với lệ thường 1 năm/lần."
          },
          {
            "id": "d3_5",
            "type": "mc",
            "q": "5. Learning about a place before you go there makes your trip much more satisfying.",
            "options": [
              "A. Ian Coleman",
              "B. Hilary Waterhouse",
              "C. Dawn Baker",
              "D. Jamie White"
            ],
            "ans": [
              "C"
            ],
            "ev": "d3_5",
            "tip": "Key tr. 398",
            "h1": "Ý chính: tìm hiểu trước khi đi giúp chuyến đi đáng giá hơn.",
            "h2": "Xem ai gợi ý sách đọc trước cho khách.",
            "h3": "Đoạn Dawn Baker: <em>the more you know in advance, the more priceless they are</em>.",
            "explain": "Đáp án là <span class='hl-good'>C (Dawn Baker)</span>. Đối chiếu chuẩn: <span class='hl-key'>before you go ↔ in advance</span>; <span class='hl-key'>more satisfying ↔ more priceless</span>."
          }
        ]
      }
    ]
  },
  {
    "id": "s9",
    "region": "Vùng 2 • Chương II",
    "icon": "👑",
    "title": "Dạng 4: Matching Headings",
    "xp": 45,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 4 • Quy trình 3 bước (tr. 167–168)",
        "title": "Cách làm Matching Headings không bị lạc lối",
        "chunks": [
          "Dạng này yêu cầu bạn chọn số La Mã (<code>i, ii, iii...</code>) làm tiêu đề cho mỗi đoạn A, B, C... Nhớ <strong>bước 1</strong>: Đọc hết list headings trước, gạch từ khóa chính và gạch bỏ ngay heading đã làm mẫu (Example).",
          "<strong>Bước 2 & 3:</strong> Đọc lần lượt từ đoạn A xuống (đừng nhảy cóc đoạn ngắn trước) bằng kỹ năng Skimming để nắm <span class=\"hl-key\">ý chính CẢ ĐOẠN</span> — tuyệt đối đừng chỉ đọc câu đầu câu cuối kẻo dính bẫy, và hãy đọc hiểu ý thay vì khớp từng từ đơn lẻ nhé!"
        ]
      },
      {
        "type": "info",
        "badge": "Dạng 4 • 4 Mẹo ngàn vàng (tr. 186–188)",
        "title": "4 Mẹo tiết kiệm thời gian & tránh bẫy Heading",
        "chunks": [
          "<strong>Mẹo 1 & 2:</strong> Một bài đọc luôn có 2–3 dạng câu hỏi, bạn hãy làm Matching Headings <span class=\"hl-key\">cùng lúc</span> với các dạng kia để chỉ đọc đoạn văn 1 lần thôi; và nhớ đọc đúng thứ tự để giữ mạch bài.",
          "<strong>Mẹo 3 & 4:</strong> Quá <strong>1'30\"–2'</strong> một đoạn chưa chốt được thì nhảy sang đoạn sau ngay. Đặc biệt <span class=\"hl-tip\">Tip 4 cực hay</span>: nếu thấy trong list có <strong>2 headings nghĩa na ná nhau</strong>, khi bạn chọn 1 cái làm đáp án rồi thì hãy <strong>gạch bỏ luôn cả cái còn lại</strong> (vì nó sinh ra để làm bẫy đó!)."
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 4 • Exercise 1 (tr. 189–190, Key tr. 407)",
        "title": "Pedestrians only (Chọn số La Mã i–vii)",
        "passage": [
          {
            "p": "A",
            "html": "<mark class=\"ev-mark\" data-ev=\"d4_1\">The concept of traffic-free shopping areas goes back a long time. During the Middle Ages, traffic-free shopping areas known as souks were built in Middle Eastern countries... As far back as 2,000 years ago, road traffic was banned from central Rome during the day...</mark>"
          },
          {
            "p": "B",
            "html": "The modern, traffic-free shopping street was born in Europe in the 1960s, <mark class=\"ev-mark\" data-ev=\"d4_2\">when both city populations and car ownership increased rapidly. Dirty exhaust fumes from cars and the risks involved in crossing the road were beginning to make shopping an unpleasant and dangerous experience. Many believed the time was right for experimenting with car-free streets</mark>, and shopping areas seemed the best place to start."
          },
          {
            "p": "C",
            "html": "<mark class=\"ev-mark\" data-ev=\"d4_3\">At first, there was resistance from shopkeepers. They believed that such a move would be bad for business. They argued that people would avoid streets if they were unable to get to them in their cars.</mark>"
          },
          {
            "p": "D",
            "html": "However, research carried out afterwards in several European cities revealed some unexpected statistics. In Munich, Cologne and Hamburg, visitors to shopping areas increased by 50 percent... <mark class=\"ev-mark\" data-ev=\"d4_4\">Shopkeepers in Minneapolis, USA, were so impressed when they learnt this that they even offered to pay for the construction and maintenance costs of their own traffic-free streets.</mark>"
          },
          {
            "p": "E",
            "html": "<mark class=\"ev-mark\" data-ev=\"d4_5\">With the arrival of the traffic-free shopping street, many shops, especially those selling things like clothes, food and smaller luxury items, prospered. Unfortunately, it wasn't good news for everyone, as shops selling furniture and larger electrical appliances actually saw their sales drop.</mark>"
          }
        ],
        "questions": [
          {
            "id": "d4_1",
            "type": "mc",
            "q": "1. Paragraph A — Chọn heading đúng (ghi số La Mã):",
            "options": [
              "i. Facing local opposition",
              "ii. Some reasons for success",
              "iii. Winners and losers",
              "iv. A need for change",
              "v. An experiment that went wrong",
              "vi. An idea from ancient history",
              "vii. North America learns from Europe"
            ],
            "ans": [
              "vi"
            ],
            "ev": "d4_1",
            "tip": "Key tr. 407",
            "h1": "Đoạn A nhắc đến <em>Middle Ages</em> và <em>2,000 years ago</em> ở Rome.",
            "h2": "Nó chứng minh ý tưởng phố đi bộ đã có từ lịch sử xa xưa rồi.",
            "h3": "Heading vi: <em>An idea from ancient history</em>.",
            "explain": "Đáp án là <span class='hl-good'>vi</span>. Câu đầu nêu khái niệm (<span class='hl-key'>The concept</span> = an idea) có từ lâu đời, sau đó dẫn chứng thời Trung Cổ và 2.000 năm trước (<span class='hl-key'>ancient history</span>)."
          },
          {
            "id": "d4_2",
            "type": "mc",
            "q": "2. Paragraph B — Chọn heading đúng:",
            "options": [
              "i. Facing local opposition",
              "ii. Some reasons for success",
              "iii. Winners and losers",
              "iv. A need for change",
              "v. An experiment that went wrong",
              "vi. An idea from ancient history",
              "vii. North America learns from Europe"
            ],
            "ans": [
              "iv"
            ],
            "ev": "d4_2",
            "tip": "Key tr. 407",
            "h1": "Đoạn B kể ô tô tăng nhanh gây khói bụi, nguy hiểm khi sang đường.",
            "h2": "Vì thế người ta thấy đã đến lúc thử nghiệm phố cấm xe (<em>time was right for experimenting</em>).",
            "h3": "Tức là cần phải thay đổi → Heading iv!",
            "explain": "Đáp án là <span class='hl-good'>iv</span>. Khói bụi và nguy hiểm (<span class='hl-key'>unpleasant and dangerous experience</span>) dẫn đến nhu cầu thay đổi (<span class='hl-key'>time was right for experimenting with car-free streets</span>)."
          },
          {
            "id": "d4_3",
            "type": "mc",
            "q": "3. Paragraph C — Chọn heading đúng:",
            "options": [
              "i. Facing local opposition",
              "ii. Some reasons for success",
              "iii. Winners and losers",
              "iv. A need for change",
              "v. An experiment that went wrong",
              "vi. An idea from ancient history",
              "vii. North America learns from Europe"
            ],
            "ans": [
              "i"
            ],
            "ev": "d4_3",
            "tip": "Key tr. 407",
            "h1": "Ngay câu 1 đoạn C: <strong>resistance from shopkeepers</strong>.",
            "h2": "Các chủ tiệm phản đối, thậm chí biểu tình vì sợ mất khách.",
            "h3": "<em>resistance</em> = <em>opposition</em> → Heading i.",
            "explain": "Đáp án là <span class='hl-good'>i</span>. <span class='hl-key'>resistance from shopkeepers</span> (sự phản đối từ các chủ cửa hàng) chính là <span class='hl-key'>Facing local opposition</span>."
          },
          {
            "id": "d4_4",
            "type": "mc",
            "q": "4. Paragraph D — Chọn heading đúng:",
            "options": [
              "i. Facing local opposition",
              "ii. Some reasons for success",
              "iii. Winners and losers",
              "iv. A need for change",
              "v. An experiment that went wrong",
              "vi. An idea from ancient history",
              "vii. North America learns from Europe"
            ],
            "ans": [
              "vii"
            ],
            "ev": "d4_4",
            "tip": "Key tr. 407",
            "h1": "Chú ý địa danh: các thành phố châu Âu và <strong>Minneapolis, USA</strong>.",
            "h2": "Chủ cửa hàng ở Mỹ ấn tượng khi nghe tin từ châu Âu nên xin tự bỏ tiền làm phố đi bộ.",
            "h3": "Mỹ thuộc Bắc Mỹ → Heading vii: <em>North America learns from Europe</em>.",
            "explain": "Đáp án là <span class='hl-good'>vii</span>. Các chủ cửa hàng ở Minneapolis, USA (<span class='hl-key'>North America</span>) học hỏi mô hình từ <span class='hl-key'>European cities</span>."
          },
          {
            "id": "d4_5",
            "type": "mc",
            "q": "5. Paragraph E — Chọn heading đúng:",
            "options": [
              "i. Facing local opposition",
              "ii. Some reasons for success",
              "iii. Winners and losers",
              "iv. A need for change",
              "v. An experiment that went wrong",
              "vi. An idea from ancient history",
              "vii. North America learns from Europe"
            ],
            "ans": [
              "iii"
            ],
            "ev": "d4_5",
            "tip": "Key tr. 408",
            "h1": "Đọc đoạn E thấy 2 số phận trái ngược: một bên <strong>prospered</strong>, một bên <strong>saw their sales drop</strong>.",
            "h2": "Kẻ thắng người thua rõ ràng!",
            "h3": "Heading iii: <em>Winners and losers</em>.",
            "explain": "Đáp án là <span class='hl-good'>iii</span>. Tiệm quần áo, đồ ăn phát đạt (<span class='hl-key'>prospered</span> = Winners) còn tiệm nội thất, đồ điện lớn tụt doanh số (<span class='hl-key'>saw their sales drop</span> = Losers)."
          }
        ]
      }
    ]
  },
  {
    "id": "s10",
    "region": "Vùng 2 • Chương II",
    "icon": "🎯",
    "title": "Dạng 5: Multiple Choice",
    "xp": 40,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 5 • Quy trình & 2 Mẹo (tr. 207–218)",
        "title": "Cách giải Multiple Choice cực chắc tay",
        "chunks": [
          "Multiple Choice có 2 kiểu: hoàn thành câu hoặc trả lời câu hỏi, đôi khi cho 5–8 lựa chọn để bạn chọn 2–3 chữ cái. Quy trình gồm 3 bước: (1) Gạch từ khóa Loại 1 & 2 ở câu hỏi (ở các đáp án chỉ cần gạch từ khóa hiểu ý) → (2) Scan theo thứ tự bài đọc → (3) Loại trừ từng phương án.",
          "Có <strong>2 mẹo cực đỉnh</strong> từ sách: <span class=\"hl-key\">Mẹo 1</span>: Hãy \"đối đãi\" với 4 đáp án A, B, C, D y như làm dạng True/False/Not Given — chỉ có 1 đáp án là TRUE, 3 cái kia là FALSE hoặc NOT GIVEN! <span class=\"hl-key\">Mẹo 2 (Loại trừ 50/50)</span>: Nếu thấy 2 phương án có ý trái ngược nhau chan chát, đáp án đúng gần như chắc chắn nằm trong 1 của 2 câu đó!"
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 5 • Exercise 1 (tr. 219–220, Key tr. 421)",
        "title": "The ballpoint pen",
        "passage": [
          {
            "p": "1",
            "html": "One morning in 1945, a crowd of 5,000 people jammed the entrance of Gimbels Department Store in New York. <mark class=\"ev-mark\" data-ev=\"d5_1\">The day before, Gimbels had placed a full-page advertisement in the New York Times for a wonderful new invention, the ballpoint pen. The advertisement described the pen as ‘fantastic' and ‘miraculous'.</mark>"
          },
          {
            "p": "2",
            "html": "In 1888, John Loud, a leather manufacturer, had invented a pen with a reservoir of ink and a rolling ball. However, his pen was never produced, and efforts by other people to produce a commercially successful one failed too. <mark class=\"ev-mark\" data-ev=\"d5_2\">The main problem was with the ink. If it was too thin, the ink leaked out of the pen. If it was too thick, it didn't come out of the pen at all.</mark>"
          },
          {
            "p": "3",
            "html": "Almost fifty years later, in 1935, a newspaper editor in Hungary... <mark class=\"ev-mark\" data-ev=\"d5_3\">he produced a ballpoint pen that didn't leak when the pen wasn't being used.</mark> The editor was called Ladislas Biro..."
          },
          {
            "p": "4",
            "html": "In 1943, the first Biro pens were produced. <mark class=\"ev-mark\" data-ev=\"d5_4\">Unfortunately, they were not popular, since the pen needed to be held in a vertical position for the ink to come out.</mark> Biro redesigned the pen with a better ball, and in 1944 the new product was on sale throughout Argentina."
          },
          {
            "p": "5",
            "html": "<mark class=\"ev-mark\" data-ev=\"d5_5\">Another American, Patrick Frawley, improved the design and in 1950 began producing a pen he called the Papermate.</mark> It was an immediate success..."
          }
        ],
        "questions": [
          {
            "id": "d5_1",
            "type": "mc",
            "q": "1. People went to Gimbels to buy a ballpoint pen because",
            "options": [
              "A. they couldn’t get them anywhere else",
              "B. they had been told how good the pens were",
              "C. they had never seen a ballpoint pen before",
              "D. they thought the price good"
            ],
            "ans": [
              "B"
            ],
            "ev": "d5_1",
            "tip": "Key tr. 421–422",
            "h1": "Scan tên cửa hàng <strong>Gimbels</strong> ở đoạn 1.",
            "h2": "Hôm trước đó Gimbels đã đăng quảng cáo gì trên New York Times?",
            "h3": "Quảng cáo ca ngợi cây bút là <em>fantastic</em> và <em>miraculous</em>.",
            "explain": "Đáp án là <span class='hl-good'>B</span>. Người dân kéo đến mua vì đọc quảng cáo khen cây bút <span class='hl-key'>‘fantastic’ and ‘miraculous’</span> (= <span class='hl-key'>told how good the pens were</span>)."
          },
          {
            "id": "d5_2",
            "type": "mc",
            "q": "2. Why were early ballpoint pens not produced commercially?",
            "options": [
              "A. Nobody wanted to buy one",
              "B. It cost too much to produce them",
              "C. They used too much ink",
              "D. They didn’t work properly"
            ],
            "ans": [
              "D"
            ],
            "ev": "d5_2",
            "tip": "Key tr. 421–422",
            "h1": "Đọc đoạn 2 xem lý do các nỗ lực ban đầu đều thất bại.",
            "h2": "Vấn đề nằm ở mực: loãng thì chảy, đặc thì tắc không ra mực.",
            "h3": "Tức là bút chưa hoạt động ổn định (<em>didn't work properly</em>).",
            "explain": "Đáp án là <span class='hl-good'>D</span>. Mực quá loãng thì rỉ (<span class='hl-key'>leaked out</span>), quá đặc thì tắc (<span class='hl-key'>didn't come out at all</span>) — chứng tỏ bút <span class='hl-key'>didn't work properly</span>."
          },
          {
            "id": "d5_3",
            "type": "mc",
            "q": "3. Why was Ladislas Biro's pen better than earlier models?",
            "options": [
              "A. It didn’t need to be filled with ink as often",
              "B. It was designed by a chemist",
              "C. The ink stayed in the pen until it was needed",
              "D. It was easier to use"
            ],
            "ans": [
              "C"
            ],
            "ev": "d5_3",
            "tip": "Key tr. 421–422",
            "h1": "Scan tên riêng <strong>Ladislas Biro</strong> ở đoạn 3.",
            "h2": "Cẩn thận bẫy câu B (anh trai ông là chemist nhưng không nói đó là lý do bút tốt hơn!).",
            "h3": "Câu chốt: <em>didn't leak when the pen wasn't being used</em>.",
            "explain": "Đáp án là <span class='hl-good'>C</span>. Bút của Biro <span class='hl-key'>didn't leak when the pen wasn't being used</span> (= <span class='hl-key'>ink stayed in the pen until it was needed</span>)."
          },
          {
            "id": "d5_4",
            "type": "mc",
            "q": "4. Biro's first commercially-produced pen",
            "options": [
              "A. was produced in a factory owned by the Argentinian president",
              "B. only worked if used in a certain way",
              "C. was a major success",
              "D. went on sale in 1944"
            ],
            "ans": [
              "B"
            ],
            "ev": "d5_4",
            "tip": "Key tr. 421–422",
            "h1": "Đọc kỹ đoạn 4 năm 1943 (lô đầu tiên).",
            "h2": "Tại sao lô đầu tiên lại <em>not popular</em>? (Chú ý 1944 là bản redesign sau rồi nhé!).",
            "h3": "Phải cầm thẳng đứng (<em>vertical position</em>) thì mực mới ra.",
            "explain": "Đáp án là <span class='hl-good'>B</span>. Phải cầm theo chiều thẳng đứng (<span class='hl-key'>held in a vertical position</span>) mực mới ra, tức là <span class='hl-key'>only worked if used in a certain way</span>."
          },
          {
            "id": "d5_5",
            "type": "mc",
            "q": "5. Patrick Frawley’s pen",
            "options": [
              "A. was a better version of an earlier model",
              "B. took time to become successful",
              "C. was the USA’s first commercially successful ballpoint pen",
              "D. was only successful in the USA"
            ],
            "ans": [
              "A"
            ],
            "ev": "d5_5",
            "tip": "Key tr. 422",
            "h1": "Scan tên <strong>Patrick Frawley</strong> ở đoạn cuối.",
            "h2": "Ông ấy đã làm gì với thiết kế cũ?",
            "h3": "Động từ <em>improved the design</em> = phiên bản tốt hơn!",
            "explain": "Đáp án là <span class='hl-good'>A</span>. Ông đã cải tiến thiết kế (<span class='hl-key'>improved the design</span> = <span class='hl-key'>better version of an earlier model</span>)."
          }
        ]
      }
    ]
  },
  {
    "id": "s11",
    "region": "Vùng 2 • Chương II",
    "icon": "🔗",
    "title": "Dạng 6: Matching Features",
    "xp": 40,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 6 • Đặc điểm & 3 Bước (tr. 239–240)",
        "title": "Nối nửa câu đầu với vế kết thúc A–G",
        "chunks": [
          "Trong dạng Matching Sentence Endings, các vế đáp án A–G thường được viết <strong>cùng từ loại</strong> (đều là động từ nguyên mẫu hoặc quá khứ...) nên bạn không đoán bằng ngữ pháp được đâu! Bù lại, câu hỏi luôn đi <strong>đúng thứ tự bài đọc</strong> và mỗi chữ cái chỉ dùng 1 lần.",
          "<strong>Cách làm 3 bước:</strong> (1) Đọc hiểu & gạch từ khóa Loại 2 trong tất cả lựa chọn A–G trước → (2) Đọc và nhớ 2 câu hỏi liên tiếp → (3) Loại trừ từng vế như T/F/NG. Câu nào khó bỏ qua làm sau vì càng về cuối càng ít lựa chọn gây nhiễu!"
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 6 • Exercise 1 (tr. 253–254, Key tr. 433)",
        "title": "The man who tried to destroy Paris",
        "passage": [
          {
            "p": "1",
            "html": "The first building to embrace this style was the Villa Savoye in France. <mark class=\"ev-mark\" data-ev=\"d6_5\">Le Corbusier believed that it was one of the best, most functional houses ever built. Unfortunately, this turned out to be an exaggeration. The flat roof was a particular problem, as water poured in every time it rained, and it needed constant repairs.</mark>"
          },
          {
            "p": "2",
            "html": "He first started using bright colours, and then experimented with concrete. <mark class=\"ev-mark\" data-ev=\"d6_6\">Le Corbusier loved the look and flexibility of concrete, and found it hard to hide it behind brick or paint, preferring to leave it on full view.</mark>"
          },
          {
            "p": "3",
            "html": "<mark class=\"ev-mark\" data-ev=\"d6_7\">However, while many admired and copied his new style of architecture, many more hated it.</mark> They turned against him, and tried to block his plans."
          },
          {
            "p": "4",
            "html": "<mark class=\"ev-mark\" data-ev=\"d6_8\">Despite the criticism, he had an enormous effect on the world of architecture, and attracted a large number of followers. As a result, many places were subjected to his style.</mark>"
          }
        ],
        "questions": [
          {
            "id": "d6_5",
            "type": "mc",
            "q": "5. Le Corbusier’s Villa Savoye",
            "options": [
              "A. copied the style that he had invented",
              "B. is a classic example of modernist architecture",
              "C. made him friends and enemies",
              "D. was not as good as he claimed",
              "E. was covered in bright colours",
              "F. was left exposed so that people could see it"
            ],
            "ans": [
              "D"
            ],
            "ev": "d6_5",
            "tip": "Key tr. 433–434",
            "h1": "Scan tên công trình <strong>Villa Savoye</strong> ở đoạn 1.",
            "h2": "Ông khen nó tốt nhất nhưng thực tế bị dột nước liên tục (<em>exaggeration</em>).",
            "h3": "Tức là không tốt như lời ông tuyên bố → chọn D!",
            "explain": "Đáp án là <span class='hl-good'>D</span>. Ông tự khen nó tuyệt vời nhưng thực chất chỉ là phóng đại (<span class='hl-key'>turned out to be an exaggeration</span> = <span class='hl-key'>not as good as he claimed</span>)."
          },
          {
            "id": "d6_6",
            "type": "mc",
            "q": "6. The concrete in Le Corbusier’s later buildings",
            "options": [
              "A. copied the style that he had invented",
              "B. is a classic example of modernist architecture",
              "C. made him friends and enemies",
              "D. was not as good as he claimed",
              "E. was covered in bright colours",
              "F. was left exposed so that people could see it"
            ],
            "ans": [
              "F"
            ],
            "ev": "d6_6",
            "tip": "Key tr. 433–434",
            "h1": "Từ khóa: <strong>concrete</strong> (xi măng) ở đoạn 2.",
            "h2": "Ông không che giấu xi măng sau lớp gạch hay sơn mà để lộ hẳn ra.",
            "h3": "<em>leave it on full view</em> = để lộ cho mọi người thấy!",
            "explain": "Đáp án là <span class='hl-good'>F</span>. Đối chiếu: <span class='hl-key'>left exposed so that people could see it ↔ hard to hide it ... leave it on full view</span>."
          },
          {
            "id": "d6_7",
            "type": "mc",
            "q": "7. Le Corbusier’s style of architecture",
            "options": [
              "A. copied the style that he had invented",
              "B. is a classic example of modernist architecture",
              "C. made him friends and enemies",
              "D. was not as good as he claimed",
              "E. was covered in bright colours",
              "F. was left exposed so that people could see it"
            ],
            "ans": [
              "C"
            ],
            "ev": "d6_7",
            "tip": "Key tr. 433–434",
            "h1": "Đọc đoạn 3: thái độ của công chúng với phong cách của ông.",
            "h2": "Nhiều người ngưỡng mộ nhưng nhiều người khác lại căm ghét.",
            "h3": "Ngưỡng mộ = <em>friends</em>, căm ghét = <em>enemies</em>.",
            "explain": "Đáp án là <span class='hl-good'>C</span>. <span class='hl-key'>many admired ... many more hated it</span> chính là cách diễn đạt khác của <span class='hl-key'>made him friends and enemies</span>."
          },
          {
            "id": "d6_8",
            "type": "mc",
            "q": "8. Le Corbusier had a large following which",
            "options": [
              "A. copied the style that he had invented",
              "B. is a classic example of modernist architecture",
              "C. made him friends and enemies",
              "D. was not as good as he claimed",
              "E. was covered in bright colours",
              "F. was left exposed so that people could see it"
            ],
            "ans": [
              "A"
            ],
            "ev": "d6_8",
            "tip": "Key tr. 434",
            "h1": "Từ khóa: <strong>large following</strong> (= large number of followers) ở đoạn 4.",
            "h2": "Những người theo dõi này đã làm gì?",
            "h3": "Nhiều nơi áp dụng/sao chép phong cách của ông (<em>subjected to his style</em>).",
            "explain": "Đáp án là <span class='hl-good'>A</span>. Nhiều nơi làm theo phong cách của ông (<span class='hl-key'>were subjected to his style</span> = <span class='hl-key'>copied the style that he had invented</span>)."
          }
        ]
      }
    ]
  },
  {
    "id": "s12",
    "region": "Vùng 2 • Chương II",
    "icon": "💬",
    "title": "Dạng 7: Short-answer",
    "xp": 35,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 7 • Quy trình 3 bước & 3 dữ liệu (tr. 268–279)",
        "title": "Trả lời câu hỏi ngắn (Người anh em của Sentence Completion)",
        "chunks": [
          "Dạng Short-answer Questions làm gần như y hệt dạng Gap Filling, cũng đi theo thứ tự bài đọc và có giới hạn từ chặt chẽ.",
          "Điểm khác duy nhất giúp bạn đoán siêu nhanh: hãy nhìn <strong>từ để hỏi</strong>! <em>Who</em> → chắc chắn là danh từ chỉ người; <em>Which animals</em> → tên loài vật; <em>How many / How far</em> → con số/đơn vị đo. Sau đó scan Loại 1 hoặc dựa vào câu trước đó để bốc chính xác từ trong bài ra nhé!"
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 7 • Exercise 1 (tr. 280, Key tr. 443)",
        "title": "Sylvia Earle (NO MORE THAN TWO WORDS AND/OR A NUMBER)",
        "wordLimit": 2,
        "allowNumber": true,
        "passage": [
          {
            "p": "1",
            "html": "Sylvia Earle is an underwater explorer and marine biologist who was born in the USA in 1935."
          },
          {
            "p": "2",
            "html": "When she was 16, she finally got a chance to make her first dive. <mark class=\"ev-mark\" data-ev=\"d7_1\">It was this dive that inspired her to become an underwater explorer.</mark> Since then, she has spent more than 6,500 hours under water, and has led more than seventy expeditions worldwide. <mark class=\"ev-mark\" data-ev=\"d7_2\">She has also made the deepest dive ever, reaching a record-breaking depth of 381 metres.</mark>"
          },
          {
            "p": "3",
            "html": "In 1970, she became famous around the world when she became the captain of the first all-female team to live under water... <mark class=\"ev-mark\" data-ev=\"d7_3\">The research they carried out showed the damage that pollution was causing to marine life, and especially to coral reefs.</mark>"
          },
          {
            "p": "4",
            "html": "Since then she has written several books... <mark class=\"ev-mark\" data-ev=\"d7_4\">One way, she believes, is to rely on fish farms for seafood, and reduce the amount of fishing that is done out at sea.</mark>"
          }
        ],
        "questions": [
          {
            "id": "d7_1",
            "type": "gap",
            "q": "1. What career did Sylvia decide to follow after her first dive?",
            "ans": [
              "underwater explorer"
            ],
            "ev": "d7_1",
            "tip": "Key tr. 443",
            "h1": "Từ để hỏi <strong>What career</strong> → Chắc chắn là tên một nghề nghiệp!",
            "h2": "Scan cụm <em>first dive</em> ở đầu đoạn 2.",
            "h3": "Nghề nghiệp 2 từ nằm sau <em>become an...</em>",
            "explain": "Đoạn 2 viết lần lặn đầu tiên thôi thúc cô trở thành <span class='hl-key'>underwater explorer</span>. Vừa khít 2 từ nên đáp án là <span class='hl-good'>underwater explorer</span>."
          },
          {
            "id": "d7_2",
            "type": "gap",
            "q": "2. How far underwater did she go in order to break a world record?",
            "ans": [
              "381 metres",
              "381 meters"
            ],
            "ev": "d7_2",
            "tip": "Keyword Table tr. 444",
            "h1": "Từ để hỏi <strong>How far</strong> → Con số đo khoảng cách/độ sâu; <strong>break a record</strong> = record-breaking.",
            "h2": "Đọc cuối đoạn 2.",
            "h3": "Đề cho phép <em>AND/OR A NUMBER</em> nên ghi cả số và đơn vị <em>metres</em> nhé!",
            "explain": "Đoạn 2 nêu độ sâu kỷ lục là <span class='hl-key'>381 metres</span> (<em>record-breaking</em> ↔ <em>break a record</em>). Đáp án chuẩn: <span class='hl-good'>381 metres</span>."
          },
          {
            "id": "d7_3",
            "type": "gap",
            "q": "3. What was causing harm to everything living in the sea?",
            "ans": [
              "pollution"
            ],
            "ev": "d7_3",
            "tip": "Keyword Table tr. 444",
            "h1": "Từ khóa: <strong>harm</strong> (= damage), <strong>everything living in the sea</strong> (= marine life).",
            "h2": "Đoạn 3 xem cái gì gây hại cho <em>marine life</em>.",
            "h3": "1 danh từ làm chủ ngữ đứng trước <em>was causing</em>.",
            "explain": "Đoạn 3 chỉ ra sự tàn phá mà <span class='hl-key'>pollution</span> gây ra cho <span class='hl-key'>marine life</span> (<em>damage</em> ↔ <em>harm</em>). Điền <span class='hl-good'>pollution</span>."
          },
          {
            "id": "d7_4",
            "type": "gap",
            "q": "4. Where does Sylvia think we should get our fish from?",
            "ans": [
              "fish farms"
            ],
            "ev": "d7_4",
            "tip": "Key tr. 443",
            "h1": "Từ để hỏi <strong>Where</strong> → Địa điểm lấy cá/hải sản.",
            "h2": "Đầu đoạn 4 xem cách cô ấy đề xuất.",
            "h3": "Cụm danh từ 2 từ sau <em>rely on...</em>",
            "explain": "Đoạn 4 cô ấy khuyên nên dựa vào các trại nuôi cá (<span class='hl-key'>rely on fish farms for seafood</span>). Đáp án: <span class='hl-good'>fish farms</span>."
          }
        ]
      }
    ]
  },
  {
    "id": "s13",
    "region": "Vùng 2 • Chương II",
    "icon": "🧭",
    "title": "Dạng 8: Matching Info",
    "xp": 45,
    "cards": [
      {
        "type": "info",
        "badge": "Dạng 8 • 6 từ định hướng (tr. 294–298)",
        "title": "Tìm mẩu thông tin nhỏ trong đoạn văn",
        "chunks": [
          "Đừng nhầm với Matching Headings nhé! Matching Headings tìm ý chính cả đoạn, còn <strong>Matching Information to Paragraph</strong> tìm <span class=\"hl-key\">1 mẩu thông tin nhỏ cụ thể</span> nằm ở đoạn nào — và các câu hỏi <strong>KHÔNG đi theo thứ tự</strong> bài đọc.",
          "Bí kíp Bước 1 của cô: nhìn <strong>6 từ định hướng</strong> trong câu hỏi để đoán trước đoạn văn chứa gì: <strong>Examples</strong> (hàng loạt ví dụ), <strong>Description</strong> (miêu tả), <strong>Definition</strong> (định nghĩa), <strong>Why</strong> (tìm <em>because, since...</em>), <strong>How</strong> (cách thức), và <strong>Reference</strong> (dẫn chứng)."
        ]
      },
      {
        "type": "info",
        "badge": "Dạng 8 • 2 Mẹo chiến lược (tr. 306–311)",
        "title": "Khi nào nên làm Matching Information?",
        "chunks": [
          "<span class=\"hl-tip\">Tip 1</span>: Vì dạng này bắt đọc kỹ nhiều đoạn, bạn hãy làm nó <strong>cùng lúc hoặc SAU</strong> các dạng khác trong cùng passage! Khi làm các dạng kia xong, bạn đã nhớ mang máng đoạn nào nói gì rồi nên ghép siêu nhanh.",
          "<span class=\"hl-tip\">Tip 2</span>: Để ý câu chú thích <code>NB You may use any letter more than once</code> — hễ có dòng này thì hầu như chắc chắn sẽ có <strong>1 đoạn văn chứa tới 2 đáp án</strong> (và nhiều đoạn không chứa đáp án nào)."
        ]
      },
      {
        "type": "practice",
        "badge": "Dạng 8 • Exercise 1 (tr. 312–313, Key tr. 454)",
        "title": "Graphic novels (Paragraphs A–H)",
        "passage": [
          {
            "p": "A",
            "html": "Graphic novels, as the name suggests, are books written and illustrated in the style of a comic book. The term graphic novel was first used in 1978 by author and artist Will Eisner..."
          },
          {
            "p": "B",
            "html": "<mark class=\"ev-mark\" data-ev=\"d8_7\">Although today's graphic novels are a recent phenomenon, this basic way of telling stories has been used in various forms for centuries. Early cave drawings, hieroglyphics and medieval tapestries are examples of this.</mark> <mark class=\"ev-mark\" data-ev=\"d8_4\">The term graphic novel is now generally used to describe any book in a comic format that resembles a novel in length and narrative development.</mark>"
          },
          {
            "p": "C",
            "html": "<mark class=\"ev-mark\" data-ev=\"d8_1\">Many adults feel that graphic novels are not the type of reading material that will help young people become good readers. They believe that graphic novels are somehow a bad influence that prevent “real” reading.</mark>"
          },
          {
            "p": "D",
            "html": "<mark class=\"ev-mark\" data-ev=\"d8_5\">However, many quality graphic novels are now being seen as a method of storytelling on the same level as novels, films or audio books.</mark>"
          },
          {
            "p": "E",
            "html": "In the past few years, teachers and school libraries have reported outstanding success getting children to read with graphic novels..."
          },
          {
            "p": "F",
            "html": "Furthermore, one of the main benefits of graphic novel is that it can help students who are learning a foreign language... <mark class=\"ev-mark\" data-ev=\"d8_3\">This is because the pictures provide clues to the meaning of the words.</mark> Language learners are therefore more motivated by graphic novels, and will acquire new vocabulary more quickly."
          },
          {
            "p": "G",
            "html": "Many teachers have reported great success when they have used graphic novels with their students, especially in the areas of English, social study and arts. <mark class=\"ev-mark\" data-ev=\"d8_2\">They have discovered that, just like traditional forms of literature, they can be useful tools for helping students examine aspects of history, science, literature and art.</mark>"
          },
          {
            "p": "H",
            "html": "The idea that graphic novels are too simple to be regarded as serious reading is no longer valid... <mark class=\"ev-mark\" data-ev=\"d8_6\">Often they actually contain more sophisticated vocabulary than traditional books.</mark>"
          }
        ],
        "questions": [
          {
            "id": "d8_1",
            "type": "mc",
            "q": "1. people with negative attitudes towards graphic novels",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "C"
            ],
            "ev": "d8_1",
            "tip": "Key tr. 454 & 456",
            "h1": "Từ khóa: <strong>people</strong> + <strong>negative attitudes</strong> (thái độ tiêu cực).",
            "h2": "Tìm xem đoạn nào có người chê truyện tranh là ảnh hưởng xấu.",
            "h3": "Đoạn C: <em>Many adults feel ... a bad influence</em>.",
            "explain": "Đáp án là <span class='hl-good'>C</span>. Nhiều người lớn (<span class='hl-key'>Many adults</span>) cho rằng nó ảnh hưởng xấu và cản trở việc đọc thật (<span class='hl-key'>bad influence that prevent ‘real’ reading</span>)."
          },
          {
            "id": "d8_2",
            "type": "mc",
            "q": "2. a variety of school subjects where graphic novels can play an important role",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "G"
            ],
            "ev": "d8_2",
            "tip": "Key tr. 454 & 456",
            "h1": "Từ khóa: <strong>a variety of school subjects</strong> (nhiều môn học ở trường).",
            "h2": "Quét mắt thật nhanh tìm đoạn liệt kê tên các môn học!",
            "h3": "Đoạn G có <em>history, science, literature and art</em>.",
            "explain": "Đáp án là <span class='hl-good'>G</span>. Đoạn G liệt kê hàng loạt môn học như <span class='hl-key'>history, science, literature and art</span> và gọi chúng là <span class='hl-key'>useful tools</span>."
          },
          {
            "id": "d8_3",
            "type": "mc",
            "q": "3. why a graphic novel’s visual element speeds up learning",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "F"
            ],
            "ev": "d8_3",
            "tip": "Key tr. 454 & 456",
            "h1": "Gặp từ định hướng <strong>why</strong> → tìm chữ <em>because</em>; <strong>visual element</strong> = tranh ảnh.",
            "h2": "Tìm đoạn nói về việc học ngoại ngữ nhanh hơn nhờ tranh ảnh.",
            "h3": "Đoạn F: <em>This is because the pictures provide clues...</em>",
            "explain": "Đáp án là <span class='hl-good'>F</span>. Hình ảnh giúp giải mã nghĩa từ (<span class='hl-key'>because the pictures provide clues to the meaning of the words</span>) nên học từ vựng nhanh hơn."
          },
          {
            "id": "d8_4",
            "type": "mc",
            "q": "4. a modern definition of graphic novels",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "B"
            ],
            "ev": "d8_4",
            "tip": "Key tr. 454 & 456",
            "h1": "Từ định hướng <strong>definition</strong> + từ khóa <strong>modern</strong> (= now).",
            "h2": "Đừng vội chọn đoạn A nhé — đoạn A nói định nghĩa từ năm 1978 rồi!",
            "h3": "Xem câu cuối đoạn B có chữ <em>is now generally used to describe...</em>",
            "explain": "Đáp án là <span class='hl-good'>B</span> (câu này rất hay lừa sang A!). Đoạn A kể mốc 1978, còn đoạn B mới có <span class='hl-key'>now generally used to describe</span> = định nghĩa hiện đại."
          },
          {
            "id": "d8_5",
            "type": "mc",
            "q": "5. graphic novels are as good as any other method of telling a story",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "D"
            ],
            "ev": "d8_5",
            "tip": "Key tr. 455 & 456",
            "h1": "Từ khóa: <strong>as good as</strong> (tốt ngang hàng) + <strong>method of telling a story</strong>.",
            "h2": "Tìm đoạn so sánh ngang hàng với tiểu thuyết, phim, sách nói.",
            "h3": "Đoạn D: <em>on the same level as novels, films or audio books</em>.",
            "explain": "Đáp án là <span class='hl-good'>D</span>. Đối chiếu: <span class='hl-key'>as good as ↔ on the same level as</span>; <span class='hl-key'>method of telling a story ↔ method of storytelling</span>."
          },
          {
            "id": "d8_6",
            "type": "mc",
            "q": "6. graphic novels sometimes use advanced words",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "H"
            ],
            "ev": "d8_6",
            "tip": "Key tr. 455 & 456",
            "h1": "Từ khóa: <strong>sometimes</strong> (= often), <strong>advanced words</strong> (= sophisticated vocabulary).",
            "h2": "Đọc đoạn cuối H nhé.",
            "h3": "<em>contain more sophisticated vocabulary than traditional books</em>.",
            "explain": "Đáp án là <span class='hl-good'>H</span>. Truyện tranh thậm chí còn chứa từ vựng nâng cao (<span class='hl-key'>more sophisticated vocabulary</span>) hơn sách truyền thống."
          },
          {
            "id": "d8_7",
            "type": "mc",
            "q": "7. the historical use of pictures as a method of storytelling",
            "options": [
              "A",
              "B",
              "C",
              "D",
              "E",
              "F",
              "G",
              "H"
            ],
            "ans": [
              "B"
            ],
            "ev": "d8_7",
            "tip": "Key tr. 455 & 456",
            "h1": "Từ khóa: <strong>historical use of pictures</strong> (dùng tranh kể chuyện thời xưa).",
            "h2": "Nhớ Tip 2: chữ cái được dùng lặp lại nhé!",
            "h3": "Câu 1–2 đoạn B nhắc tranh hang động, chữ tượng hình...",
            "explain": "Đáp án tiếp tục là <span class='hl-good'>B</span> (đoạn B chứa 2 câu trả lời: câu 4 và câu 7). Đối chiếu: <span class='hl-key'>historical use of pictures ↔ Early cave drawings, hieroglyphics and medieval tapestries</span>."
          }
        ]
      }
    ]
  },
  {
    "id": "s14",
    "region": "Vùng 3 • Chương III",
    "icon": "🗺️",
    "title": "Lộ trình 3 bước & 6 bước làm bài",
    "xp": 35,
    "cards": [
      {
        "type": "info",
        "badge": "Chương III • Lộ trình 3 bước (tr. 332–333)",
        "title": "Lộ trình tự học bài bản cho người mới",
        "chunks": [
          "Nhiều bạn mới học hay nóng vội lao thẳng vào làm đề ngay — như thế là <strong>SAI</strong> và rất dễ nản! Lộ trình chuẩn gồm 3 bước: <strong>Bước 1</strong> nắm thông tin cơ bản (Chương I); <strong>Bước 2</strong> luyện thuần thục từng dạng câu hỏi (Chương II).",
          "Đến <strong>Bước 3 (Luyện đề)</strong> mình cũng chia 2 chặng: <span class=\"hl-key\">Giai đoạn 1</span> luyện từng Passage một (20–25 phút/bài) để tập xử lý 2–3 dạng câu hỏi cùng lúc và chữa bệnh \"ngại\" bài dài; rồi mới lên <span class=\"hl-key\">Giai đoạn 2</span> làm Full Test 60 phút không từ điển!"
        ]
      },
      {
        "type": "info",
        "badge": "Chương III • 6 bước làm 1 bài đọc (tr. 334–337)",
        "title": "6 bước xử lý 1 bài đọc hoàn chỉnh",
        "chunks": [
          "<strong>Bước 1–3 (Chuẩn bị trước khi đọc):</strong> (1) Nhận diện đây là Passage 1, 2 hay 3 để ước chừng độ khó; (2) Đọc ngay <strong>Title & Subtitle</strong> để đoán chủ đề; (3) Soi nhanh các nhóm câu hỏi xem nhóm nào <em>theo thứ tự</em>, nhóm nào <em>không theo thứ tự</em>.",
          "<strong>Bước 4–5 (Đọc câu hỏi & Scan song song):</strong> Đọc câu hỏi, gạch từ khóa Loại 1 & 2, <strong>nhớ kỹ 2 câu đầu mỗi nhóm</strong> rồi Scan ngay từ Loại 1 vào bài đọc, khoanh tròn và ghi số câu bên lề.",
          "<strong>Bước 6 (Đọc từng đoạn & Đối chiếu):</strong> Đọc chi tiết đoạn nào, trả lời luôn tất cả các câu hỏi thuộc đoạn đó rồi ghi thẳng vào Answer Sheet. Chỉ sau khi chấm đáp án xong mới mở từ điển đọc dịch và lập <span class=\"hl-tip\">Keyword Table</span>!"
        ]
      }
    ]
  },
  {
    "id": "s15",
    "region": "Vùng 3 • Chương III",
    "icon": "🐉",
    "isBoss": true,
    "title": "BOSS: Marie Curie (13 câu)",
    "xp": 70,
    "cards": [
      {
        "type": "practice",
        "badge": "BOSS BATTLE • Chương III (tr. 339–348)",
        "title": "The life and work of Marie Curie",
        "isBoss": true,
        "wordLimit": 1,
        "allowNumber": false,
        "passage": [
          {
            "p": "1",
            "html": "<mark class=\"ev-mark\" data-ev=\"mc1\">Marie Curie is probably the most famous woman scientist who has ever lived. Born Maria Sklodowska in Poland in 1867, she is famous for her work on radioactivity, and was twice a winner of the Nobel Prize. With her husband, Pierre Curie, and Henri Becquerel, she was awarded the 1903 Nobel Prize for Physics, and was then sole winner of the 1911 Nobel Prize for Chemistry.</mark>"
          },
          {
            "p": "2",
            "html": "<mark class=\"ev-mark\" data-ev=\"mc2\">From childhood, Marie was remarkable for her prodigious memory, and at the age of 16 won a gold medal on completion of her secondary education. Because her father lost his savings through bad investment, she then had to take work as a teacher.</mark> <mark class=\"ev-mark\" data-ev=\"mc3a\">From her earnings she was able to finance her sister Bronia's medical studies in Paris, on the understanding that Bronia would, in turn, later help her to get an education.</mark>"
          },
          {
            "p": "3",
            "html": "<mark class=\"ev-mark\" data-ev=\"mc3b\">In 1891 this promise was fulfilled and Marie went to Paris and began to study at the Sorbonne (the University of Paris).</mark> She often worked far into the night..."
          },
          {
            "p": "4",
            "html": "Following Henri Becquerel's discovery in 1896 of a new phenomenon, which Marie later called ‘radioactivity', <mark class=\"ev-mark\" data-ev=\"mc7\">Marie Curie decided to find out if the radioactivity discovered in uranium was to be found in other elements. She discovered that this was true for thorium.</mark>"
          },
          {
            "p": "5",
            "html": "Turning her attention to minerals, <mark class=\"ev-mark\" data-ev=\"mc8\">she found her interest drawn to pitchblende, a mineral whose radioactivity, superior to that of pure uranium, could be explained only by the presence in the ore of small quantities of an unknown substance of very high activity.</mark> Pierre Curie joined her in the work... and that led to the discovery of the new elements, polonium and radium."
          },
          {
            "p": "6",
            "html": "<mark class=\"ev-mark\" data-ev=\"mc4\">The births of Marie's two daughters, Irène and Eve, in 1897 and 1904 failed to interrupt her scientific work.</mark> She was appointed lecturer in physics at the École Normale Supérieure..."
          },
          {
            "p": "7",
            "html": "The sudden death of her husband in 1906 was a bitter blow to Marie Curie... <mark class=\"ev-mark\" data-ev=\"mc5\">On May 13, 1906, she was appointed to the professorship that had been left vacant on her husband's death, becoming the first woman to teach at the Sorbonne.</mark> <mark class=\"ev-mark\" data-ev=\"mc9\">In 1911 she was awarded the Nobel Prize for Chemistry for the isolation of a pure form of radium.</mark>"
          },
          {
            "p": "8",
            "html": "<mark class=\"ev-mark\" data-ev=\"mc10\">During World War I, Marie Curie, with the help of her daughter Irène, devoted herself to the development of the use of X-radiography, including the mobile units which came to be known as ‘Little Curies', used for the treatment of wounded soldiers.</mark>"
          },
          {
            "p": "9",
            "html": "In 1921, accompanied by her two daughters, Marie Curie made a triumphant journey to the United States... <mark class=\"ev-mark\" data-ev=\"mc6\">and the inauguration in 1932 in Warsaw of the Radium Institute, where her sister Bronia became director.</mark>"
          },
          {
            "p": "10",
            "html": "<mark class=\"ev-mark\" data-ev=\"mc11\">One of Marie Curie's outstanding achievements was to have understood the need to accumulate intense radioactive sources, not only to treat illness but also to maintain an abundant supply for research.</mark> <mark class=\"ev-mark\" data-ev=\"mc12\">The existence in Paris at the Radium Institute of a stock of 1.5 grams of radium made a decisive contribution to the success of the experiments undertaken in the years around 1930. This work prepared the way for the discovery of the neutron by Sir James Chadwick and, above all, for the discovery in 1934 by Irène and Frédéric Joliot-Curie of artificial radioactivity.</mark> <mark class=\"ev-mark\" data-ev=\"mc13\">A few months after this discovery, Marie Curie died as a result of leukaemia caused by exposure to radiation.</mark>"
          }
        ],
        "questions": [
          {
            "id": "mc1",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "1. Marie Curie’s husband was a joint winner of both Marie’s Nobel Prizes.",
            "ans": [
              "FALSE"
            ],
            "ev": "mc1",
            "tip": "Chương III tr. 348",
            "h1": "Scan ngay từ khóa Loại 1: <strong>Nobel Prizes</strong> ở đoạn 1.",
            "h2": "Xem hai năm 1903 và 1911 ai nhận giải cùng bà ấy.",
            "h3": "Năm 1911 có chữ <em>sole winner</em> (người chiến thắng duy nhất).",
            "explain": "Đáp án là <span class='hl-good'>FALSE</span>. Hai vợ chồng cùng nhận giải Vật lý năm 1903, nhưng đến giải Hóa học năm 1911 bà là <span class='hl-key'>sole winner</span> (một mình nhận giải), không phải cả hai giải đều nhận chung."
          },
          {
            "id": "mc2",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "2. Marie became interested in science when she was a child.",
            "ans": [
              "NOT GIVEN"
            ],
            "ev": "mc2",
            "tip": "Chương III tr. 348",
            "h1": "Câu này không có từ khóa Loại 1 → biết chắc nó nằm kẹp giữa Câu 1 (đoạn 1) và Câu 3 (Sorbonne đoạn 3)!",
            "h2": "Đọc đoạn 2: chỉ nhắc tới trí nhớ tốt và huy chương vàng năm 16 tuổi.",
            "h3": "Đoạn 2 có câu nào nói bà thích khoa học từ nhỏ không?",
            "explain": "Đáp án là <span class='hl-good'>NOT GIVEN</span>. Đoạn 2 chỉ khen trí nhớ siêu phàm (<span class='hl-key'>prodigious memory</span>) chứ không hề nói hồi nhỏ bà có thích khoa học hay không."
          },
          {
            "id": "mc3",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "3. Marie was able to attend the Sorbonne because of her sister’s financial contribution.",
            "ans": [
              "TRUE"
            ],
            "ev": "mc3b",
            "tip": "Chương III tr. 348",
            "h1": "Scan chữ <strong>Sorbonne</strong> (Loại 1) ở đầu đoạn 3.",
            "h2": "Đọc nối cuối đoạn 2 và đầu đoạn 3 nhé.",
            "h3": "Marie nuôi Bronia học trước để sau Bronia nuôi lại; đoạn 3 viết <em>this promise was fulfilled</em>.",
            "explain": "Đáp án là <span class='hl-good'>TRUE</span>. Lời hứa giúp đỡ tài chính qua lại giữa hai chị em đã thành hiện thực (<span class='hl-key'>this promise was fulfilled</span>) giúp Marie tới Paris học tại Sorbonne."
          },
          {
            "id": "mc4",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "4. Marie stopped doing research for several years when her children were born.",
            "ans": [
              "FALSE"
            ],
            "ev": "mc4",
            "tip": "Chương III tr. 348",
            "h1": "Tìm đoạn nói về sự ra đời của hai cô con gái (đoạn 6).",
            "h2": "Chú ý động từ <em>failed to interrupt</em>!",
            "h3": "<em>failed to interrupt</em> nghĩa là không thể làm gián đoạn công việc nghiên cứu của bà.",
            "explain": "Đáp án là <span class='hl-good'>FALSE</span>. Sự ra đời của hai con gái không hề làm gián đoạn (<span class='hl-key'>failed to interrupt</span>) công việc khoa học của bà."
          },
          {
            "id": "mc5",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "5. Marie took over the teaching position her husband had held.",
            "ans": [
              "TRUE"
            ],
            "ev": "mc5",
            "tip": "Chương III tr. 348",
            "h1": "Đọc đoạn 7 ngay sau sự kiện chồng bà qua đời năm 1906.",
            "h2": "Bà được bổ nhiệm vào ghế giáo sư (<em>professorship</em>) nào?",
            "h3": "Ghế bỏ trống sau khi chồng mất (<em>left vacant on her husband's death</em>).",
            "explain": "Đáp án là <span class='hl-good'>TRUE</span>. Bà tiếp quản đúng vị trí giảng dạy của chồng để lại (<span class='hl-key'>appointed to the professorship left vacant on her husband's death</span>)."
          },
          {
            "id": "mc6",
            "type": "tfng",
            "tfMode": "TFNG",
            "q": "6. Marie’s sister Bronia studied the medical uses of radioactivity.",
            "ans": [
              "NOT GIVEN"
            ],
            "ev": "mc6",
            "tip": "Chương III tr. 348",
            "h1": "Scan tên <strong>Bronia</strong> ở đoạn 9 (lễ khánh thành ở Warsaw).",
            "h2": "Đọc kỹ xem Bronia làm chức vụ gì ở Viện Radium.",
            "h3": "Chỉ nói bà làm giám đốc (<em>became director</em>), có nói bà học ứng dụng y học của phóng xạ không?",
            "explain": "Đáp án là <span class='hl-good'>NOT GIVEN</span>. Đoạn 9 chỉ nêu Bronia làm giám đốc (<span class='hl-key'>became director</span>) Viện Radium ở Warsaw, hoàn toàn không nói về việc bà nghiên cứu y học phóng xạ."
          },
          {
            "id": "mc7",
            "type": "gap",
            "q": "7. [ONE WORD] When uranium was discovered to be radioactive, Marie Curie found that the element called [[GAP]] had the same property.",
            "ans": [
              "thorium"
            ],
            "ev": "mc7",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Scan chữ <strong>uranium</strong> (Loại 1) ở đoạn 4.",
            "h2": "Dự đoán đáp án là tên 1 nguyên tố hóa học có cùng tính chất phóng xạ.",
            "h3": "<em>She discovered that this was true for [[GAP]]</em>.",
            "explain": "Đoạn 4 viết: <span class='hl-key'>discovered that this was true for thorium</span>. Đáp án: <span class='hl-good'>thorium</span>."
          },
          {
            "id": "mc8",
            "type": "gap",
            "q": "8. [ONE WORD] Marie and Pierre Curie’s research into the radioactivity of the mineral known as [[GAP]] led to the discovery of two new elements.",
            "ans": [
              "pitchblende"
            ],
            "ev": "mc8",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Từ khóa: <strong>mineral</strong> (khoáng chất) ở đầu đoạn 5.",
            "h2": "Cần tên một loại khoáng chất giúp tìm ra polonium và radium.",
            "h3": "Nằm ngay sau cụm <em>drawn to...</em>",
            "explain": "Đoạn 5 chỉ ra khoáng chất đó tên là <span class='hl-key'>pitchblende</span> (<span class='hl-key'>drawn to pitchblende, a mineral...</span>). Chú ý chép đúng chính tả nhé: <span class='hl-good'>pitchblende</span>."
          },
          {
            "id": "mc9",
            "type": "gap",
            "q": "9. [ONE WORD] In 1911, Marie Curie received recognition for her work on the element [[GAP]].",
            "ans": [
              "radium"
            ],
            "ev": "mc9",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Scan mốc <strong>1911</strong> (Loại 1) ở cuối đoạn 7.",
            "h2": "Cần tên 1 nguyên tố hóa học bà tách chiết được.",
            "h3": "<em>isolation of a pure form of [[GAP]]</em>.",
            "explain": "Cuối đoạn 7: năm 1911 bà nhận giải Nobel nhờ cô lập dạng tinh khiết của nguyên tố <span class='hl-key'>radium</span>. Đáp án: <span class='hl-good'>radium</span>."
          },
          {
            "id": "mc10",
            "type": "gap",
            "q": "10. [ONE WORD] Marie and Irene Curie developed X-radiography which was used as a medical technique for [[GAP]].",
            "ans": [
              "soldiers"
            ],
            "ev": "mc10",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Scan tên riêng <strong>Irène</strong> và <strong>X-radiography</strong> ở đoạn 8.",
            "h2": "Cần 1 danh từ chỉ đối tượng được điều trị bằng kỹ thuật này.",
            "h3": "Bài ghi <em>wounded [[GAP]]</em>, nhưng giới hạn ONE WORD nên chỉ lấy danh từ chính thôi nhé!",
            "explain": "Đoạn 8 viết kỹ thuật này dùng để điều trị cho thương binh (<span class='hl-key'>treatment of wounded soldiers</span>). Vì đề chỉ cho điền 1 từ nên ta lấy <span class='hl-good'>soldiers</span>."
          },
          {
            "id": "mc11",
            "type": "gap",
            "q": "11. [ONE WORD] Marie Curie saw the importance of collecting radioactive material both for research and for cases of [[GAP]].",
            "ans": [
              "illness"
            ],
            "ev": "mc11",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Nhìn cấu trúc song song: <strong>both for research and for cases of [[GAP]]</strong>.",
            "h2": "Đọc ngay câu 1 đoạn 10.",
            "h3": "<em>not only to treat [[GAP]] but also ... for research</em>.",
            "explain": "Đoạn 10 viết tích trữ chất phóng xạ không chỉ để chữa bệnh (<span class='hl-key'>treat illness</span>) mà còn để nghiên cứu. Đáp án: <span class='hl-good'>illness</span>."
          },
          {
            "id": "mc12",
            "type": "gap",
            "q": "12. [ONE WORD] The radioactive material stocked in Paris contributed to the discoveries in the 1930s of the [[GAP]] and of what was known as artificial radioactivity.",
            "ans": [
              "neutron"
            ],
            "ev": "mc12",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Scan từ khóa Loại 1: <strong>Paris</strong>, <strong>1930s</strong> ở đoạn 10.",
            "h2": "Cần tên một phát minh song song với <em>artificial radioactivity</em>.",
            "h3": "<em>discovery of the [[GAP]] by Sir James Chadwick</em>.",
            "explain": "Đoạn 10 mở đường cho khám phá ra hạt <span class='hl-key'>neutron</span> bởi Sir James Chadwick và phóng xạ nhân tạo. Đáp án: <span class='hl-good'>neutron</span>."
          },
          {
            "id": "mc13",
            "type": "gap",
            "q": "13. [ONE WORD] During her research, Marie Curie was exposed to radiation and as a result she suffered from [[GAP]].",
            "ans": [
              "leukaemia",
              "leukemia"
            ],
            "ev": "mc13",
            "tip": "Thinking steps tr. 344 & 348",
            "h1": "Đọc câu gần cuối đoạn 10: sau cụm <em>suffered from</em> chắc chắn là tên một căn bệnh!",
            "h2": "Xem nguyên nhân khiến Marie Curie qua đời.",
            "h3": "<em>died as a result of [[GAP]] caused by exposure to radiation</em>.",
            "explain": "Cuối đoạn 10 nêu rõ bà qua đời do bệnh bạch cầu: <span class='hl-key'>died as a result of leukaemia</span>. Đáp án: <span class='hl-good'>leukaemia</span> (hoặc cách viết Mỹ <strong>leukemia</strong>)."
          }
        ]
      }
    ]
  },
  {
    "id": "s16",
    "region": "Vùng 3 • Chương III",
    "icon": "⚠️",
    "title": "6 Lưu ý vàng phòng thi",
    "xp": 30,
    "cards": [
      {
        "type": "info",
        "badge": "Lưu ý 1/6 • tr. 349–350",
        "title": "Phân bổ thời gian thông minh theo Band",
        "chunks": [
          "Đừng chia thời gian giống hệt nhau cho mọi thí sinh! Nếu mục tiêu của bạn là <span class=\"hl-good\">5.0–5.5</span> (cần 16–22 câu), hãy áp dụng chiến thuật <strong>25 – 25 – 10 phút</strong>: dồn sức chắc chắn cho Bài 1 & 2, còn Bài 3 chỉ làm vài câu dễ rồi đoán.",
          "Nếu mục tiêu <span class=\"hl-good\">6.0–7.0</span> (23–32 câu), chia đều <strong>20 – 20 – 20 phút</strong>. Còn nếu ngắm <span class=\"hl-good\">7.5+</span> (>32 câu), hãy đi chiến thuật <strong>15 – 20 – 25 phút</strong> để chừa nhiều thời gian cho Bài 3 khó nhất khi não bắt đầu mỏi!"
        ]
      },
      {
        "type": "info",
        "badge": "Lưu ý 2/6 • tr. 351",
        "title": "Tuyệt đối đừng dịch từng từ một",
        "chunks": [
          "Nhiều bạn có thói quen cố đọc và dịch từng chữ trong bài đọc với hy vọng hiểu 100%, nhưng thực tế bài đọc chứa đầy từ chuyên ngành rất khó.",
          "Làm vậy vừa giảm tốc độ vừa thiếu giờ trầm trọng. Bạn hãy nhớ: <span class=\"hl-key\">chỉ đọc kỹ những chỗ giúp trả lời câu hỏi</span> và mạnh dạn bỏ qua những đoạn thông tin thừa!"
        ]
      },
      {
        "type": "info",
        "badge": "Lưu ý 3/6 • tr. 352",
        "title": "Biết buông bỏ câu khó đúng lúc",
        "chunks": [
          "Mỗi câu hỏi chỉ nên đầu tư tối đa <span class=\"hl-key\">1 phút 30 giây – 2 phút</span> thôi nhé! Độ khó câu hỏi không xếp theo thứ tự đâu — có khi câu 17 khó hơn câu 34 rất nhiều.",
          "Nếu quá 2 phút chưa ra, hãy khoanh tạm lại và chuyển ngay sang câu sau để ăn hết điểm các câu dễ, còn giờ thì quay lại chiến đấu sau."
        ]
      },
      {
        "type": "info",
        "badge": "Lưu ý 4/6 • tr. 352",
        "title": "Chừa 1 phút chuyển Answer Sheet",
        "chunks": [
          "Vì tổng thời gian cả làm bài và chuyển đáp án chỉ có đúng 60 phút, đừng bao giờ đợi xong hết cả 3 bài mới chép đáp án vào phiếu.",
          "Bất kể dùng chiến thuật nào, hãy đảm bảo dành ít nhất <span class=\"hl-key\">1 phút ngay sau khi xong mỗi Passage</span> để chép đáp án thẳng vào Answer Sheet cho an toàn!"
        ]
      },
      {
        "type": "info",
        "badge": "Lưu ý 5/6 • tr. 353",
        "title": "Nhớ kỹ nhóm dạng có thứ tự & không thứ tự",
        "chunks": [
          "Có <strong>5 dạng luôn đi theo thứ tự</strong> từ trên xuống dưới: Gap Filling, T/F/NG & Y/N/NG, Multiple Choice, Short-Answer, và Matching Features — cứ làm tuần tự câu 1 đến hết để tiết kiệm công tìm.",
          "Còn <strong>3 dạng KHÔNG theo thứ tự</strong> là: Matching Headings, Matching Information, và Matching Names — với nhóm này hãy dùng chiến thuật khoanh vùng hoặc làm sau cùng!"
        ]
      },
      {
        "type": "info",
        "badge": "Lưu ý 6/6 • tr. 353",
        "title": "Soi lại Answer Sheet tránh 3 lỗi mất điểm oan",
        "chunks": [
          "Cuối giờ bạn nhớ rà nhanh để tránh 3 lỗi cực kỳ đáng tiếc: (1) <strong>Sai chính tả</strong> khi chép từ (VD: bài là <code>desertification</code> lại viết dư chữ s thành <code>dessertification</code>).",
          "(2) <strong>Nhầm yêu cầu đề</strong> (đề hỏi <code>Yes/No</code> lại ghi <code>True/False</code>); và (3) <strong>Ghi lệch dòng đáp án</strong> giữa các ô câu hỏi liên tiếp. Chúc bạn chinh phục IELTS Reading thật xuất sắc!"
        ]
      }
    ]
  },
  ...EXTRA_READING_STAGES
];
