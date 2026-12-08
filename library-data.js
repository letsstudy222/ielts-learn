/* Original practice library. No official IELTS or Cambridge text. */
const LIBRARY_DATA = {
  "schema": 1,
  "passages": [
    {
      "id": "lab-001",
      "revision": 2,
      "title": "Cooling the city: beyond counting trees",
      "topic": "Environment · Urban planning",
      "status": "pilot-reviewed",
      "difficulty": "Intermediate–advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition; factual grounding checked against listed sources; hypothetical examples explicitly identified. Not an official IELTS text.",
      "sources": [
        {
          "id": "epa-heat",
          "title": "US EPA — What Are Heat Islands?",
          "url": "https://www.epa.gov/heatislands/what-are-heat-islands",
          "scope": "Urban heat causes, surface vs air temperatures"
        },
        {
          "id": "epa-trees",
          "title": "US EPA — Benefits of Trees and Vegetation",
          "url": "https://www.epa.gov/heatislands/benefits-trees-and-vegetation",
          "scope": "Shade, evapotranspiration, building cooling"
        },
        {
          "id": "usgs-review",
          "title": "Alonzo, Ibsen & Locke (2025) — Urban trees and cooling: A review of the recent literature (2018 to 2024)",
          "url": "https://www.usgs.gov/publications/urban-trees-and-cooling-a-review-recent-literature-2018-2024",
          "scope": "115 studies; climate and scale gaps; local cooling variability; abstract reviewed"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "On a summer evening, a person walking out of a park may notice that the street beyond its boundary feels unusually warm. The contrast illustrates a phenomenon that can occur both between a city and its surroundings and within the city itself. Roads and roofs collect solar energy during the day, and some of that energy is released after sunset. In neighbourhoods dominated by hard surfaces, the cooling associated with natural landscapes is also reduced. Building layout and heat from human activities can contribute to the problem. Urban heat is therefore not simply a matter of how far a city lies from the equator. Even two streets exposed to the same regional weather can have different thermal conditions.",
          "vi": "Vào một buổi tối mùa hè, một người đi ra khỏi công viên có thể nhận thấy con phố ngay bên ngoài công viên nóng bất thường. Sự tương phản này minh họa một hiện tượng có thể xảy ra cả giữa thành phố và vùng xung quanh lẫn trong chính thành phố. Đường sá và mái nhà hấp thụ năng lượng mặt trời ban ngày, và một phần năng lượng đó được giải phóng sau khi mặt trời lặn. Ở những khu dân cư chủ yếu là bề mặt cứng, tác dụng làm mát gắn với cảnh quan tự nhiên cũng giảm đi. Cách bố trí công trình và nhiệt từ hoạt động của con người có thể góp phần gây ra vấn đề. Do đó, nhiệt đô thị không chỉ là vấn đề thành phố cách xích đạo bao xa. Ngay cả hai con phố có cùng điều kiện thời tiết khu vực cũng có thể có điều kiện nhiệt độ khác nhau.",
          "sources": [
            "epa-heat"
          ]
        },
        {
          "id": "B",
          "en": "A tree can alter the environment in two distinct ways. First, its canopy intercepts incoming sunlight, preventing some of the radiation from reaching the ground. A shaded pavement can consequently remain cooler than an exposed one. Second, water moves through the plant and is released as vapour. This process, together with evaporation from nearby surfaces, is known as evapotranspiration. The conversion of liquid water into vapour requires energy, which helps limit the heating of the surroundings. These two mechanisms need not contribute equally to cooling at every site. In a hypothetical street with little available water, shade may still provide a useful benefit even if the contribution from water loss is limited. The presence of foliage alone does not tell a planner how much cooling to expect.",
          "vi": "Một cây có thể làm thay đổi môi trường theo hai cách khác nhau. Thứ nhất, tán cây chặn ánh nắng chiếu tới, ngăn một phần bức xạ đến mặt đất. Vì vậy, mặt đường được che bóng có thể mát hơn mặt đường phơi nắng. Thứ hai, nước di chuyển qua cây và được giải phóng dưới dạng hơi. Quá trình này, cùng với sự bốc hơi từ các bề mặt lân cận, được gọi là bốc thoát hơi nước. Việc chuyển nước lỏng thành hơi cần năng lượng, giúp hạn chế sự nóng lên của môi trường xung quanh. Hai cơ chế này không nhất thiết đóng góp ngang nhau vào việc làm mát ở mọi địa điểm. Trong một con phố giả định có ít nước sẵn có, bóng râm vẫn có thể mang lại lợi ích ngay cả khi tác dụng làm mát nhờ quá trình thoát nước dưới dạng hơi bị hạn chế. Chỉ thấy cây có lá chưa đủ để người làm quy hoạch biết mức giảm nhiệt có thể đạt được.",
          "sources": [
            "epa-trees",
            "usgs-review"
          ]
        },
        {
          "id": "C",
          "en": "There is a further complication: researchers do not always measure the same thing when they describe a cooler neighbourhood. Consider a hypothetical survey in which one team records the temperature of the pavement and another measures the surrounding air. The first team may register a substantial difference between shaded and exposed locations, whereas the second may observe a less striking contrast. Neither result necessarily invalidates the other. The surface and the air are different parts of the physical environment, and they respond differently to vegetation. A comparison that ignores this distinction risks treating unlike observations as interchangeable. For a city concerned with the conditions experienced by pedestrians, it is particularly important to establish what a measurement represents before using it to justify a planting programme.",
          "vi": "Còn một vấn đề phức tạp nữa: các nhà nghiên cứu không phải lúc nào cũng đo cùng một đại lượng khi mô tả một khu dân cư mát hơn. Hãy xét một khảo sát giả định trong đó một nhóm ghi lại nhiệt độ mặt đường và nhóm kia đo nhiệt độ không khí xung quanh. Nhóm đầu có thể ghi nhận sự khác biệt đáng kể giữa những vị trí có bóng râm và phơi nắng, trong khi nhóm thứ hai có thể quan sát thấy sự tương phản ít rõ rệt hơn. Hai kết quả không nhất thiết phủ nhận lẫn nhau. Bề mặt và không khí là những thành phần khác nhau của môi trường vật lý, và chúng phản ứng khác nhau với thảm thực vật. Một phép so sánh bỏ qua sự phân biệt này có nguy cơ xem các quan sát khác loại là có thể thay thế cho nhau. Với một thành phố quan tâm đến điều kiện mà người đi bộ trải qua, việc xác định một phép đo đại diện cho điều gì trước khi dùng nó để làm căn cứ cho chương trình trồng cây là đặc biệt quan trọng.",
          "sources": [
            "epa-heat",
            "usgs-review"
          ]
        },
        {
          "id": "D",
          "en": "One difficulty in transferring research findings into policy is the uneven distribution of the evidence. A 2025 review by Alonzo and colleagues examined 115 studies published between 2018 and 2024. Although the literature indicates that trees can be valuable for reducing urban heat, the review found relatively little representation of dry and tropical climate zones. Much of the work was also conducted at limited spatial scales. A result obtained in a small study area cannot automatically be treated as a reliable prediction for an entire city. Differences in the design of studies further complicate the comparison of their findings. The review thus offers reasons for using trees, but it also points to a need for local evidence rather than a universal prescription.",
          "vi": "Một khó khăn khi chuyển kết quả nghiên cứu thành chính sách là sự phân bố không đồng đều của bằng chứng. Một bài tổng quan năm 2025 của Alonzo và các đồng nghiệp đã xem xét 115 nghiên cứu được công bố từ năm 2018 đến năm 2024. Mặc dù tài liệu nghiên cứu cho thấy cây xanh có thể có giá trị trong việc giảm nhiệt đô thị, bài tổng quan nhận thấy tương đối ít nghiên cứu đề cập đến các vùng khí hậu khô và nhiệt đới. Phần lớn công trình cũng được tiến hành ở quy mô không gian hạn chế. Một kết quả thu được ở khu vực nghiên cứu nhỏ không thể tự động được xem là dự báo đáng tin cậy cho toàn bộ thành phố. Sự khác biệt về thiết kế nghiên cứu càng làm phức tạp việc so sánh kết quả. Vì vậy, bài tổng quan đưa ra lý do để sử dụng cây xanh, nhưng cũng chỉ ra nhu cầu về bằng chứng địa phương thay vì một giải pháp chung cho mọi nơi.",
          "sources": [
            "usgs-review"
          ]
        },
        {
          "id": "E",
          "en": "Suppose a council has enough money to plant trees along only two of three proposed routes. Counting the number of trees would be a convenient way of comparing the proposals, but it would reveal little about who receives the benefit. One route might serve a busy walking corridor with almost no existing shade, while another might run through a district that already contains mature trees. The council could begin by mapping shade along the routes, then consider local water availability and the conditions needed to sustain the trees. This example is an illustration of planning priorities, not a report of an actual council decision. It suggests why a target expressed only as a total number of new trees may be inadequate for evaluating a project intended to improve the experience of walking in hot weather.",
          "vi": "Giả sử một hội đồng thành phố có đủ tiền trồng cây dọc theo chỉ hai trong ba tuyến đường được đề xuất. Đếm số cây sẽ là một cách thuận tiện để so sánh các đề xuất, nhưng sẽ cho biết rất ít về những ai được hưởng lợi. Một tuyến có thể nằm trên hành lang đi bộ đông người qua lại, nơi gần như chưa có bóng râm, trong khi tuyến khác có thể đi qua một khu vực vốn đã có cây trưởng thành. Hội đồng có thể bắt đầu bằng việc lập bản đồ bóng râm dọc các tuyến, sau đó xem xét lượng nước sẵn có tại địa phương và điều kiện cần để duy trì cây. Ví dụ này minh họa các ưu tiên quy hoạch, chứ không phải báo cáo về một quyết định có thật của hội đồng. Nó gợi ý vì sao một mục tiêu chỉ được biểu đạt bằng tổng số cây mới có thể không đủ để đánh giá dự án nhằm cải thiện trải nghiệm đi bộ trong thời tiết nóng.",
          "sources": [
            "usgs-review",
            "epa-trees"
          ]
        },
        {
          "id": "F",
          "en": "The purpose of planting should also determine how its success is assessed. If a project aims to reduce the need for air conditioning, measurements at buildings may be more relevant than observations in a distant park. If the aim is to make a particular route more comfortable, observations made along that route would be more informative. In either case, an evaluation could compare conditions before and after planting and include a comparable unplanted site, so that a change in the weather is not immediately attributed to the trees. Such a design would not eliminate every possible source of error, but it could make the interpretation of results more convincing. Urban planting is best approached as a response to a clearly defined problem, with a method of assessment chosen accordingly.",
          "vi": "Cách đánh giá hiệu quả trồng cây cũng cần căn cứ vào mục đích của dự án. Nếu dự án nhằm giảm nhu cầu điều hòa không khí, các phép đo tại các tòa nhà có thể phù hợp hơn những quan sát ở một công viên xa. Nếu mục tiêu là làm cho một tuyến đường cụ thể dễ chịu hơn, những quan sát dọc tuyến đó sẽ cung cấp nhiều thông tin hơn. Trong cả hai trường hợp, một đánh giá có thể so sánh điều kiện trước và sau khi trồng và đưa vào một địa điểm tương đương không được trồng cây, để sự thay đổi thời tiết không ngay lập tức bị quy cho cây. Thiết kế như vậy sẽ không loại bỏ mọi nguồn sai số có thể có, nhưng có thể làm cho việc diễn giải kết quả thuyết phục hơn. Tốt nhất nên tiếp cận việc trồng cây đô thị như một biện pháp đáp ứng một vấn đề được xác định rõ, với phương pháp đánh giá được lựa chọn tương ứng.",
          "sources": [
            "epa-trees",
            "usgs-review"
          ]
        }
      ],
      "groups": [
        {
          "type": "headings",
          "instruction": "Questions 1–4. Choose the correct heading for each paragraph A–D from the list of headings i–vii. Use each heading at most once.",
          "options": {
            "i": "Two mechanisms behind a tree’s cooling effect",
            "ii": "Why temperature measurements can appear to disagree",
            "iii": "Why research findings need local interpretation",
            "iv": "Several contributors to uneven urban warmth",
            "v": "Choosing planting locations according to who benefits",
            "vi": "Selecting measurements to suit the purpose of planting",
            "vii": "Water availability as a constraint on evaporative cooling"
          }
        },
        {
          "type": "tfng",
          "instruction": "Questions 5–9. Do the following statements agree with the information in the passage? Choose TRUE if the statement agrees, FALSE if it contradicts the passage, or NOT GIVEN if the passage does not provide the information."
        },
        {
          "type": "fill",
          "instruction": "Questions 10–13. Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "headings",
          "prompt": "Paragraph A",
          "answer": "iv",
          "paragraph": "A",
          "evidence": [
            "Building layout and heat from human activities can contribute to the problem.",
            "Even two streets exposed to the same regional weather can have different thermal conditions."
          ],
          "explanation": "iv bao quát nhiều nguyên nhân tạo chênh lệch nhiệt giữa các khu vực. i–iii là trọng tâm của B–D; v và vi nói về cách chọn vị trí và đánh giá ở E–F; vii chỉ là điều kiện của một cơ chế ở B.",
          "paraphrase": "contributors to uneven warmth ↔ factors that produce different thermal conditions"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "headings",
          "prompt": "Paragraph B",
          "answer": "i",
          "paragraph": "B",
          "evidence": [
            "A tree can alter the environment in two distinct ways.",
            "These two mechanisms need not contribute equally to cooling at every site."
          ],
          "explanation": "i bao quát cả che bóng và bốc thoát hơi nước. vii chỉ nêu giới hạn nước đối với cơ chế thứ hai, không bao quát cả đoạn; ii–iv là ý chính ở các đoạn khác; v–vi thuộc E–F.",
          "paraphrase": "two mechanisms ↔ two distinct ways"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "headings",
          "prompt": "Paragraph C",
          "answer": "ii",
          "paragraph": "C",
          "evidence": [
            "Neither result necessarily invalidates the other.",
            "The surface and the air are different parts of the physical environment, and they respond differently to vegetation."
          ],
          "explanation": "ii giải thích vì sao kết quả đo nhiệt độ bề mặt và không khí có vẻ khác nhau. vi nói về lựa chọn phương pháp đánh giá theo mục tiêu dự án ở F; đoạn C tập trung vào sự khác nhau giữa hai đại lượng, không phải cách thiết kế toàn bộ đánh giá.",
          "paraphrase": "appear to disagree ↔ neither result necessarily invalidates the other"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "headings",
          "prompt": "Paragraph D",
          "answer": "iii",
          "paragraph": "D",
          "evidence": [
            "A result obtained in a small study area cannot automatically be treated as a reliable prediction for an entire city.",
            "The review thus offers reasons for using trees, but it also points to a need for local evidence rather than a universal prescription."
          ],
          "explanation": "iii bao quát hạn chế khi áp dụng kết quả nghiên cứu từ quy mô nhỏ hoặc vùng khí hậu ít đại diện. v–vi là các bước lập kế hoạch và đánh giá ở E–F, không phải trọng tâm của D; vii chỉ nói về nước trong B.",
          "paraphrase": "local interpretation ↔ a need for local evidence"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "tfng",
          "prompt": "Urban materials can continue to release stored solar energy after daylight has ended.",
          "answer": "TRUE",
          "paragraph": "A",
          "evidence": [
            "Roads and roofs collect solar energy during the day, and some of that energy is released after sunset."
          ],
          "explanation": "TRUE: roads and roofs là ví dụ của urban materials. Collect solar energy during the day → stored solar energy; released after sunset → release after daylight has ended. Can/some không khẳng định mọi vật liệu luôn tỏa nhiệt.",
          "paraphrase": "after daylight has ended ↔ after sunset"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "tfng",
          "prompt": "A tree’s two cooling mechanisms always make identical contributions at all locations.",
          "answer": "FALSE",
          "paragraph": "B",
          "evidence": [
            "These two mechanisms need not contribute equally to cooling at every site."
          ],
          "explanation": "always identical mâu thuẫn trực tiếp với need not contribute equally. Không phải NOT GIVEN vì văn bản phủ định tính bắt buộc ngang nhau.",
          "paraphrase": "identical contributions ↔ contribute equally"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "tfng",
          "prompt": "In the hypothetical survey, both teams took their measurements at midday.",
          "answer": "NOT GIVEN",
          "paragraph": "C",
          "evidence": [
            "Consider a hypothetical survey in which one team records the temperature of the pavement and another measures the surrounding air."
          ],
          "explanation": "Đoạn chỉ mô tả hai đại lượng đo, không cho biết thời điểm đo. Toàn bài không xác nhận hoặc phủ nhận midday đối với khảo sát giả định.",
          "paraphrase": "measurements ↔ records the temperature / measures the surrounding air",
          "absence": "Time of measurement in the hypothetical survey is unspecified."
        },
        {
          "id": "q08",
          "number": 8,
          "type": "tfng",
          "prompt": "The review found that dry and tropical climate zones dominated the published evidence.",
          "answer": "FALSE",
          "paragraph": "D",
          "evidence": [
            "Although the literature indicates that trees can be valuable for reducing urban heat, the review found relatively little representation of dry and tropical climate zones."
          ],
          "explanation": "FALSE: dominated nghĩa là chiếm phần lớn hoặc giữ vị thế nổi trội, trái với relatively little representation (được đề cập tương đối ít). Câu hỏi hỏi về mức độ đại diện trong các nghiên cứu, không hỏi cây có hiệu quả làm mát ở khí hậu đó hay không.",
          "paraphrase": "dominated ↔ opposite of relatively little representation"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "tfng",
          "prompt": "The hypothetical council had previously carried out a similar planting programme.",
          "answer": "NOT GIVEN",
          "paragraph": "E",
          "evidence": [
            "Suppose a council has enough money to plant trees along only two of three proposed routes.",
            "This example is an illustration of planning priorities, not a report of an actual council decision."
          ],
          "explanation": "Tình huống giả định không cho biết hội đồng từng triển khai chương trình tương tự hay chưa. Không suy ra FALSE chỉ vì đây là ví dụ giả định.",
          "paraphrase": "previously carried out ↔ past activity (not specified)",
          "absence": "No previous planting project is described for the hypothetical council."
        },
        {
          "id": "q10",
          "number": 10,
          "type": "fill",
          "prompt": "The way buildings are arranged and heat produced by ______ can add to urban warming.",
          "answer": "human activities",
          "paragraph": "A",
          "evidence": [
            "Building layout and heat from human activities can contribute to the problem."
          ],
          "explanation": "Điền human activities (hai từ lấy nguyên văn). Building layout = the way buildings are arranged; heat from = heat produced by. Chỉ điền cụm chỉ nguồn tạo nhiệt, không lặp heat.",
          "paraphrase": "the way buildings are arranged ↔ building layout"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "fill",
          "prompt": "The energy needed to turn liquid water into ______ helps restrain the warming of the surroundings.",
          "answer": "vapour",
          "paragraph": "B",
          "evidence": [
            "The conversion of liquid water into vapour requires energy, which helps limit the heating of the surroundings."
          ],
          "explanation": "Điền vapour (một từ). Turn liquid water into = conversion of liquid water into; restrain warming = limit heating. Evapotranspiration là tên quá trình rộng hơn, không phải sản phẩm điền vào chỗ trống. Bản này cũng chấp nhận chính tả Mỹ vapor.",
          "paraphrase": "turn liquid water into ↔ conversion of liquid water into",
          "acceptedAnswers": [
            "vapor"
          ]
        },
        {
          "id": "q12",
          "number": 12,
          "type": "fill",
          "prompt": "A council could initially compare the routes by mapping ______ before considering other local conditions.",
          "answer": "shade",
          "paragraph": "E",
          "evidence": [
            "The council could begin by mapping shade along the routes, then consider local water availability and the conditions needed to sustain the trees."
          ],
          "explanation": "initially = begin; shade là đối tượng được lập bản đồ. Không lấy water availability vì đó là bước sau.",
          "paraphrase": "initially ↔ begin; considering ↔ consider"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "fill",
          "prompt": "To help distinguish the effect of planting from weather changes, the evaluation could include a comparable ______.",
          "answer": "unplanted site",
          "paragraph": "F",
          "evidence": [
            "In either case, an evaluation could compare conditions before and after planting and include a comparable unplanted site, so that a change in the weather is not immediately attributed to the trees."
          ],
          "explanation": "Điền unplanted site (hai từ nguyên văn). Comparable đã có trong đề, nên không lặp từ này. Địa điểm chưa trồng cây giúp đối chiếu thay đổi do thời tiết; thiết kế này không loại bỏ mọi sai số.",
          "paraphrase": "distinguish the effect ↔ not immediately attributed to the trees"
        }
      ],
      "vocabulary": [
        {
          "word": "intercept",
          "meaning": "chặn, đón",
          "context": "intercepts incoming sunlight"
        },
        {
          "word": "evapotranspiration",
          "meaning": "bốc thoát hơi nước",
          "context": "is known as evapotranspiration"
        },
        {
          "word": "interchangeable",
          "meaning": "có thể thay thế cho nhau",
          "context": "observations as interchangeable"
        },
        {
          "word": "spatial scales",
          "meaning": "quy mô không gian",
          "context": "limited spatial scales"
        },
        {
          "word": "prescription",
          "meaning": "giải pháp được đề xuất (ở đây)",
          "context": "a universal prescription"
        },
        {
          "word": "inadequate",
          "meaning": "không đủ",
          "context": "may be inadequate"
        },
        {
          "word": "attributed to",
          "meaning": "được quy cho",
          "context": "attributed to the trees"
        },
        {
          "word": "accordingly",
          "meaning": "một cách tương ứng",
          "context": "chosen accordingly"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-002",
      "revision": 2,
      "title": "Dating the wood, interpreting the past",
      "topic": "Archaeology · Scientific methods",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition; sources support background facts; hypothetical cases and editorial interpretations are identified. Internally reviewed, not an official IELTS text or calibrated test.",
      "sources": [
        {
          "id": "nps-aztec",
          "title": "NPS — Dendrochronology, Aztec Ruins",
          "url": "https://www.nps.gov/azru/learn/nature/dendrochronology.htm",
          "scope": "Annual layers, coring, environmental factors and overlapping sequences; educational page."
        },
        {
          "id": "nps-tonto",
          "title": "NPS — Dendrochronology, Tonto National Monument",
          "url": "https://www.nps.gov/tont/learn/nature/dendrochronology.htm",
          "scope": "Historical chronology, unusable specimens, outer rings and reuse of timber; educational page."
        },
        {
          "id": "usgs-rings",
          "title": "USGS — The Value of Tree Rings",
          "url": "https://www.usgs.gov/programs/climate-research-and-development-program/news/value-tree-rings-a-natural-history-a",
          "scope": "Crossdating and environmental information recorded in wood; overview."
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "An old wooden beam can seem to offer a straightforward answer to a question about the past: when was the building constructed? Yet a beam is not a document written at the moment a roof was assembled. It is part of an organism that may have lived for centuries before anyone put it to use. Dendrochronology, the science of assigning years to growth rings in wood, provides a means of recovering that earlier history. Its particular strength is that it may identify a calendar year rather than merely give a broad estimate of age. Its limitations emerge when the result is treated as if it dated an event involving people rather than an event in the life of a tree. The distinction matters throughout archaeological interpretation.",
          "vi": "Một thanh dầm gỗ cũ dường như có thể đưa ra câu trả lời đơn giản cho một câu hỏi về quá khứ: tòa nhà được xây dựng khi nào? Tuy nhiên, thanh dầm không phải là một tài liệu được viết vào thời điểm mái nhà được lắp dựng. Nó là một phần của một sinh vật có thể đã sống hàng thế kỷ trước khi có người sử dụng nó. Niên đại học vòng cây, ngành khoa học xác định năm hình thành các vòng sinh trưởng trong gỗ, cho phép tái dựng lịch sử sinh trưởng trước đó. Điểm mạnh đặc biệt của nó là có thể xác định một năm cụ thể trên lịch thay vì chỉ đưa ra ước tính tuổi theo một khoảng thời gian rộng. Những giới hạn xuất hiện khi kết quả bị coi như xác định niên đại của một sự kiện liên quan đến con người thay vì sự kiện trong đời sống của cây. Sự phân biệt này quan trọng trong toàn bộ quá trình diễn giải khảo cổ.",
          "sources": [
            "nps-aztec",
            "nps-tonto"
          ]
        },
        {
          "id": "B",
          "en": "In trees with a clear seasonal growth cycle, the appearance of the wood changes during the year. Cells produced early in the growing season differ in structure from those produced as growth slows. A complete annual ring includes the two zones, so counting both as separate years would exaggerate the age. To investigate a standing tree or a valuable historic beam, a researcher need not necessarily remove an entire slice of wood. A narrow core may be extracted and examined instead. Such a sample makes it possible to inspect the sequence of growth while limiting the amount of material removed. The usefulness of the core depends, among other things, on which parts of the original wood survive and whether the boundaries between successive annual rings are recognisable.",
          "vi": "Ở những cây có chu kỳ sinh trưởng theo mùa rõ ràng, diện mạo của gỗ thay đổi trong năm. Các tế bào hình thành đầu mùa sinh trưởng khác về cấu trúc so với những tế bào được tạo ra khi sinh trưởng chậm lại. Một vòng năm hoàn chỉnh bao gồm cả hai vùng, nên việc đếm hai vùng như hai năm riêng biệt sẽ khiến tuổi cây bị ước tính quá cao. Để nghiên cứu một cây đang đứng tại chỗ hoặc một thanh dầm có giá trị lịch sử, nhà nghiên cứu không nhất thiết phải lấy cả một lát gỗ. Thay vào đó, có thể lấy và kiểm tra một mẫu lõi hẹp. Mẫu như vậy cho phép xem xét chuỗi sinh trưởng đồng thời hạn chế lượng vật liệu bị lấy đi. Tính hữu ích của mẫu lõi phụ thuộc, trong số các yếu tố khác, vào những phần gỗ nguyên thủy còn tồn tại và khả năng nhận biết ranh giới giữa các vòng năm liên tiếp.",
          "sources": [
            "nps-aztec"
          ]
        },
        {
          "id": "C",
          "en": "Counting rings is insufficient when the year in which the outer ring formed is unknown. Researchers therefore employ a method called crossdating. Trees growing in comparable conditions may respond to favourable and unfavourable years in broadly similar ways, although their rings will not necessarily have identical widths. Imagine two samples with a distinctive succession of unusually narrow and unusually wide rings. If the sequence matches convincingly, the samples can be aligned even if one tree stopped growing long before the other. By using successive overlapping samples, researchers can extend a reference chronology into periods for which no living trees remain. A candidate match must be evaluated as a pattern across multiple years rather than accepted on the basis of a single conspicuous ring.",
          "vi": "Đếm vòng cây là không đủ khi chưa biết năm hình thành vòng ngoài cùng. Vì vậy, các nhà nghiên cứu sử dụng phương pháp đối chiếu niên đại vòng cây (crossdating). Những cây sinh trưởng trong điều kiện tương đương có thể phản ứng khá giống nhau trước các năm thuận lợi và bất lợi, mặc dù các vòng của chúng không nhất thiết có chiều rộng giống hệt nhau. Hãy hình dung hai mẫu có một chuỗi đặc trưng gồm các vòng hẹp và rộng bất thường. Nếu chuỗi khớp một cách thuyết phục, có thể căn chỉnh hai mẫu ngay cả khi một cây đã ngừng sinh trưởng rất lâu trước cây kia. Bằng cách sử dụng các mẫu kế tiếp có phần trùng nhau, nhà nghiên cứu có thể kéo dài niên biểu tham chiếu đến những thời kỳ không còn cây sống nào. Một trường hợp có vẻ trùng khớp cần được đánh giá dựa trên cả chuỗi vòng cây qua nhiều năm thay vì được chấp nhận chỉ dựa trên một vòng nổi bật.",
          "sources": [
            "nps-aztec",
            "nps-tonto",
            "usgs-rings"
          ]
        },
        {
          "id": "D",
          "en": "The availability of wood does not guarantee the availability of dates. At Tonto National Monument in Arizona, investigations produced hundreds of specimens, but relatively few could be assigned confirmed dates. The problem was connected with the kinds of timber chosen by the original inhabitants. Some samples failed to supply the distinctive, interpretable sequence that the technique requires in that setting. The experience illustrates a difficulty that is easily overlooked in accounts of archaeological success: preservation and analytical suitability are separate properties. A large collection can be disappointing if most of its members are poor candidates for dating. The example also cautions against assuming that the absence of a confirmed date indicates the absence of human occupation during a particular period.",
          "vi": "Có mẫu gỗ không đồng nghĩa với việc xác định được niên đại. Tại Di tích Quốc gia Tonto ở Arizona, các cuộc nghiên cứu thu được hàng trăm mẫu vật, nhưng tương đối ít mẫu có thể được xác định niên đại được xác nhận. Vấn đề liên quan đến các loại gỗ mà cư dân ban đầu lựa chọn. Một số mẫu không cung cấp được chuỗi đặc trưng có thể diễn giải mà kỹ thuật này đòi hỏi trong bối cảnh đó. Kinh nghiệm này minh họa một khó khăn dễ bị bỏ qua trong những câu chuyện về thành công khảo cổ: tình trạng bảo tồn và mức độ phù hợp để phân tích là hai thuộc tính riêng biệt. Một bộ sưu tập lớn có thể gây thất vọng nếu phần lớn mẫu không phù hợp để định niên đại. Ví dụ cũng cảnh báo không nên cho rằng thiếu niên đại được xác nhận đồng nghĩa với việc không có người cư trú trong một thời kỳ nhất định.",
          "sources": [
            "nps-tonto"
          ]
        },
        {
          "id": "E",
          "en": "Even when a specimen can be dated, the interpretation of its outer edge requires care. If the last layer of growth has been preserved, its date may establish the year in which the tree died or was felled. If outer layers were removed in shaping a beam, the youngest surviving ring gives only a lower bound on the date at which the tree ceased to grow. Nor does a reliable felling date automatically identify the date of construction. Timber may have been stored, collected after a tree died or transferred from an earlier building. In a hypothetical excavation, a beam with a date considerably earlier than its neighbours might be reused material rather than evidence that the entire structure is older than previously believed.",
          "vi": "Ngay cả khi có thể định niên đại một mẫu vật, việc diễn giải mép ngoài của nó cần thận trọng. Nếu lớp sinh trưởng cuối cùng được bảo tồn, niên đại của lớp đó có thể xác định năm cây chết hoặc bị đốn. Nếu các lớp ngoài bị loại bỏ khi tạo hình thanh dầm, vòng hình thành muộn nhất còn lại chỉ cho biết mốc sớm nhất có thể của thời điểm cây ngừng sinh trưởng. Niên đại đốn cây đáng tin cậy cũng không tự động xác định thời điểm xây dựng. Gỗ có thể đã được lưu kho, thu gom sau khi cây chết hoặc chuyển từ một công trình cũ. Trong một cuộc khai quật giả định, một thanh dầm có niên đại sớm hơn đáng kể so với các thanh lân cận có thể là vật liệu được tái sử dụng, thay vì bằng chứng cho thấy toàn bộ công trình cổ hơn suy nghĩ trước đây.",
          "sources": [
            "nps-tonto"
          ]
        },
        {
          "id": "F",
          "en": "Growth records are also consulted by researchers interested in environmental history. Ring width can reflect changes in the conditions that constrain growth, but a narrow ring need not have the same explanation in every location. Water availability, temperature and competition among plants may all be relevant. A local chronology thus has to be interpreted with knowledge of the environment in which the trees grew. For archaeology, the strongest conclusions are likely to come from considering the wood together with other evidence, rather than allowing an apparently exact date to settle every question. Precision and explanatory power are not interchangeable qualities: a year can be assigned to a ring with considerable confidence while the historical significance of that year remains uncertain.",
          "vi": "Các nhà nghiên cứu quan tâm đến lịch sử môi trường cũng tham khảo hồ sơ sinh trưởng. Chiều rộng vòng cây có thể phản ánh thay đổi trong các điều kiện hạn chế sinh trưởng, nhưng một vòng hẹp không nhất thiết có cùng cách giải thích ở mọi địa điểm. Lượng nước sẵn có, nhiệt độ và cạnh tranh giữa các cây đều có thể liên quan. Vì vậy, niên biểu địa phương cần được diễn giải với hiểu biết về môi trường mà cây sinh trưởng. Đối với khảo cổ học, những kết luận vững chắc nhất có khả năng đến từ việc xem xét gỗ cùng với các bằng chứng khác, thay vì để một niên đại có vẻ chính xác giải quyết mọi câu hỏi. Độ chính xác của niên đại và sức giải thích của bằng chứng là hai đặc tính khác nhau: có thể xác định năm hình thành một vòng cây với độ tin cậy đáng kể trong khi ý nghĩa lịch sử của năm đó vẫn chưa chắc chắn.",
          "sources": [
            "nps-aztec",
            "nps-tonto",
            "usgs-rings"
          ]
        }
      ],
      "groups": [
        {
          "type": "info",
          "instruction": "Questions 1–4: Which paragraph contains the following information? Choose A–F. You may use any letter more than once.",
          "options": {
            "A": "Paragraph A",
            "B": "Paragraph B",
            "C": "Paragraph C",
            "D": "Paragraph D",
            "E": "Paragraph E",
            "F": "Paragraph F"
          }
        },
        {
          "type": "mc",
          "instruction": "Questions 5–8: Choose ONE correct answer, A, B, C or D."
        },
        {
          "type": "summary",
          "instruction": "Questions 9–13: Complete the following summary of paragraph C. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "info",
          "prompt": "an example of a large body of material producing limited usable dating evidence",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "At Tonto National Monument in Arizona, investigations produced hundreds of specimens, but relatively few could be assigned confirmed dates."
          ],
          "explanation": "D: Tonto là ví dụ cụ thể có hàng trăm mẫu nhưng chỉ tương đối ít mẫu định được niên đại. B nói cách lấy mẫu, C nói cách ghép chuỗi; không đoạn nào trong hai đoạn đó nêu kết quả thu được ít niên đại dù có nhiều mẫu.",
          "paraphrase": "large body of material ↔ hundreds of specimens; limited usable evidence ↔ relatively few confirmed dates"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "info",
          "prompt": "a way to investigate wood without taking a full cross-section",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "A narrow core may be extracted and examined instead."
          ],
          "explanation": "B: đối chiếu full cross-section với entire slice of wood. Câu ngay sau đưa ra cách thay thế là lấy một lõi hẹp (narrow core), giảm lượng gỗ cần lấy. C nói về đối chiếu chuỗi vòng, không phải cách lấy mẫu.",
          "paraphrase": "full cross-section ↔ entire slice of wood"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "info",
          "prompt": "a possible explanation for one construction component predating adjacent ones",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "a beam with a date considerably earlier than its neighbours might be reused material"
          ],
          "explanation": "E: predating adjacent ones tương ứng với a date considerably earlier than its neighbours. Từ might chỉ khả năng dầm được tái sử dụng, không chứng minh cả công trình cổ hơn. Đoạn A nêu vấn đề chung chứ không có ví dụ về dầm lân cận.",
          "paraphrase": "predating adjacent ones ↔ earlier than its neighbours"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "info",
          "prompt": "a warning that similar growth features may have different environmental causes",
          "answer": "F",
          "paragraph": "F",
          "evidence": [
            "a narrow ring need not have the same explanation in every location."
          ],
          "explanation": "F: một vòng hẹp không nhất thiết có cùng nguyên nhân ở mọi nơi; nước, nhiệt độ và cạnh tranh đều có thể liên quan. C mô tả sự tương đồng của chuỗi vòng giữa các cây, không phải cảnh báo về nguyên nhân môi trường khác nhau.",
          "paraphrase": "different environmental causes ↔ not the same explanation in every location"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "mc",
          "prompt": "What error does the writer describe in paragraph B?",
          "answer": "C",
          "paragraph": "B",
          "evidence": [
            "A complete annual ring includes the two zones, so counting both as separate years would exaggerate the age."
          ],
          "explanation": "C đúng: hai vùng tế bào cùng tạo thành một vòng năm; tính mỗi vùng là một năm làm tuổi bị phóng đại. A gán bề rộng vùng sinh trưởng sớm cho độ dài mùa sinh trưởng, điều đoạn văn không nêu; B thêm phương pháp ước tuổi từ bề rộng; D nhầm rìa mẫu lõi với rìa ngoài của cây, không phải lỗi đếm vòng được mô tả.",
          "paraphrase": "exaggerate the age ↔ overestimate the number of years",
          "options": {
            "A": "Equating the width of the early-growth zone with the length of the growing season",
            "B": "Estimating the age from the width rather than the number of complete rings",
            "C": "Assigning two years to a single annual growth ring",
            "D": "Mistaking the edge of a core sample for the original outer edge of the tree"
          }
        },
        {
          "id": "q06",
          "number": 6,
          "type": "mc",
          "prompt": "Why does the writer mention samples from trees that stopped growing at different times?",
          "answer": "A",
          "paragraph": "C",
          "evidence": [
            "If the sequence matches convincingly, the samples can be aligned even if one tree stopped growing long before the other."
          ],
          "explanation": "A đúng: các mẫu có thời kỳ sinh trưởng khác nhau vẫn có thể ghép nhờ chuỗi tương đồng. B bỏ qua điều kiện tham chiếu; C trái với việc vòng không cần rộng giống nhau; D đảo ngược yêu cầu đánh giá mẫu hình nhiều năm.",
          "paraphrase": "aligned ↔ placed on a shared timeline",
          "options": {
            "A": "To illustrate how records from different periods can be linked",
            "B": "To explain how the outermost ring reveals the year of death without a reference chronology",
            "C": "To suggest that differences in ring width prevent samples from being aligned",
            "D": "To illustrate why a distinctive ring is more useful than a sequence of rings"
          }
        },
        {
          "id": "q07",
          "number": 7,
          "type": "mc",
          "prompt": "What inference about Tonto National Monument is supported?",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "preservation and analytical suitability are separate properties."
          ],
          "explanation": "D đúng: bảo tồn và khả năng phân tích là hai đặc tính riêng. A trái với số mẫu lớn; B gán nguyên nhân mất lớp ngoài trong khi đoạn D nêu loại gỗ và chuỗi vòng khó diễn giải; C suy diễn thời gian cư trú từ các niên đại hạn chế.",
          "paraphrase": "analytical suitability ↔ ability to yield useful dates",
          "options": {
            "A": "The number of specimens was the main obstacle to identifying dates",
            "B": "The timber was difficult to date mainly because its outer growth layers had been removed",
            "C": "The confirmed dates provide a reliable estimate of the duration of occupation",
            "D": "Well-preserved timber may still be unsuitable for dating"
          }
        },
        {
          "id": "q08",
          "number": 8,
          "type": "mc",
          "prompt": "Which statement best captures the central argument of the passage?",
          "answer": "B",
          "paragraph": "F",
          "evidence": [
            "a year can be assigned to a ring with considerable confidence while the historical significance of that year remains uncertain."
          ],
          "explanation": "B đúng: định niên đại chính xác vẫn cần bằng chứng bối cảnh để giải thích lịch sử. A thu hẹp và nhầm niên đại gỗ với xây dựng; C gán nguyên nhân lựa chọn vật liệu không được xác lập; D đánh đồng độ chính xác với giá trị giải thích, điều tác giả bác bỏ.",
          "paraphrase": "historical significance remains uncertain ↔ meaning requires interpretation",
          "options": {
            "A": "A reference chronology is most useful for establishing when a building was completed",
            "B": "Accurate ring dates require contextual interpretation to explain human history",
            "C": "The environmental conditions of a site explain why its inhabitants chose particular building materials",
            "D": "The historical value of a beam depends primarily on how precisely its outer ring can be dated"
          }
        },
        {
          "id": "q09",
          "number": 9,
          "type": "summary",
          "prompt": "The method known as _____ compares sequences rather than simply counting annual layers.",
          "answer": "crossdating",
          "paragraph": "C",
          "evidence": [
            "Researchers therefore employ a method called crossdating."
          ],
          "explanation": "Sau method known as cần tên phương pháp. Đoạn C gọi trực tiếp phương pháp ghép chuỗi vòng theo mẫu hình là crossdating (một từ); counting chỉ là đếm vòng, không phải phương pháp được hỏi.",
          "paraphrase": "method compares sequences ↔ crossdating"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "summary",
          "prompt": "Trees need not produce rings with exactly the same _____.",
          "answer": "widths",
          "paragraph": "C",
          "evidence": [
            "their rings will not necessarily have identical widths."
          ],
          "explanation": "Exactly the same tương ứng với identical. Chỗ trống sau the same cần danh từ chỉ đặc điểm của nhiều vòng: widths, nguyên văn số nhiều. Không điền rings vì đề đã nêu rings.",
          "paraphrase": "exactly the same ↔ identical"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "summary",
          "prompt": "Overlapping records can lengthen a _____.",
          "answer": "reference chronology",
          "paragraph": "C",
          "evidence": [
            "researchers can extend a reference chronology into periods for which no living trees remain."
          ],
          "explanation": "Lengthen tương ứng với extend. Sau a cần danh từ đếm được số ít hoặc cụm danh từ; reference chronology là cụm hai từ chỉ niên biểu tham chiếu được kéo dài, không phải overlapping samples (phương tiện).",
          "paraphrase": "lengthen ↔ extend"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "summary",
          "prompt": "This can reach periods in which no _____ remain.",
          "answer": "living trees",
          "paragraph": "C",
          "evidence": [
            "periods for which no living trees remain."
          ],
          "explanation": "This chỉ niên biểu tham chiếu được kéo dài ở câu trước. Cụm no living trees remain xuất hiện nguyên văn ở C. Living trees (hai từ) giữ đúng phạm vi cây còn sống; không thay bằng samples hoặc bỏ tính từ living làm thay đổi nghĩa.",
          "paraphrase": "periods in which ↔ periods for which; no living trees remain (exact phrase)"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "summary",
          "prompt": "A proposed match needs to be assessed over _____ rather than relying on one striking ring.",
          "answer": "multiple years",
          "paragraph": "C",
          "evidence": [
            "A candidate match must be evaluated as a pattern across multiple years rather than accepted on the basis of a single conspicuous ring."
          ],
          "explanation": "Proposed match tương ứng candidate match; striking ring tương ứng conspicuous ring. Đoạn C yêu cầu đánh giá mẫu hình qua multiple years (hai từ), đối lập với chỉ một vòng nổi bật. Không điền single ring vì đó là phương pháp bị bác bỏ.",
          "paraphrase": "proposed ↔ candidate; striking ↔ conspicuous"
        }
      ],
      "vocabulary": [
        {
          "word": "felling",
          "meaning": "việc đốn cây",
          "context": "a reliable felling date"
        },
        {
          "word": "conspicuous",
          "meaning": "nổi bật",
          "context": "a single conspicuous ring"
        },
        {
          "word": "specimen",
          "meaning": "mẫu vật",
          "context": "a specimen can be dated"
        },
        {
          "word": "lower bound",
          "meaning": "giới hạn dưới",
          "context": "a lower bound on the date"
        },
        {
          "word": "chronology",
          "meaning": "niên biểu",
          "context": "a reference chronology"
        },
        {
          "word": "constrain",
          "meaning": "hạn chế, kìm hãm",
          "context": "conditions that constrain growth"
        },
        {
          "word": "interchangeable",
          "meaning": "có thể thay thế lẫn nhau",
          "context": "not interchangeable qualities"
        },
        {
          "word": "timber",
          "meaning": "gỗ dùng làm vật liệu",
          "context": "kinds of timber"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-003",
      "revision": 3,
      "title": "When studying feels easier than learning",
      "topic": "Psychology · Education",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition; sources support background facts; hypothetical cases and editorial interpretations are identified. Internally reviewed, not an official IELTS text or calibrated test.",
      "sources": [
        {
          "id": "cmu-retrieval",
          "title": "CMU Eberly Center — Retrieval Practice for Improved Learning",
          "url": "https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/retrievalpractice/",
          "scope": "Retrieval, feedback and retention; university teaching guidance."
        },
        {
          "id": "cmu-spacing",
          "title": "CMU Eberly Center — Spaced Practice",
          "url": "https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/spacedopractice/index.html",
          "scope": "Distribution of study sessions and distinction from slow initial instruction; university guidance."
        },
        {
          "id": "mit-learning",
          "title": "MIT Teaching + Learning Lab — Help Students Retain, Organize and Integrate Knowledge",
          "url": "https://tll.mit.edu/teaching-resources/how-to-teach/help-students-retain-organize-and-integrate-knowledge/",
          "scope": "Retrieval, transfer, explanatory questions and corrective feedback; indexed excerpt inspected, full page unavailable. CMU pages inspected directly."
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A student who reads a chapter for the third time may experience a satisfying reduction in effort. Sentences that once seemed obscure now appear familiar, and the student can follow the author's argument with little hesitation. Yet the conditions in which that sense of mastery arises differ from those in which knowledge may later be needed. In an examination, the chapter itself is not usually available. In a professional setting, the individual may have to recognise that a principle is relevant without being told which principle to use. I would argue that a study routine should therefore be judged partly by what it enables a learner to do after the materials have been put away. Ease during study is an inadequate substitute for evidence of independent understanding.",
          "vi": "Một sinh viên đọc chương sách lần thứ ba có thể cảm thấy dễ chịu vì nỗ lực giảm đi. Những câu từng có vẻ khó hiểu nay trở nên quen thuộc, và sinh viên có thể theo dõi lập luận của tác giả mà ít do dự. Tuy nhiên, điều kiện làm nảy sinh cảm giác thành thạo đó khác với điều kiện mà kiến thức có thể cần được sử dụng sau này. Trong kỳ thi, bản thân chương sách thường không có sẵn. Trong môi trường nghề nghiệp, cá nhân có thể phải nhận ra một nguyên lý có liên quan mà không được chỉ rõ nên dùng nguyên lý nào. Tôi cho rằng vì vậy một thói quen học tập nên được đánh giá một phần dựa trên những gì nó giúp người học làm được sau khi cất tài liệu. Cảm giác học dễ dàng không thể thay thế cho bằng chứng rằng người học thực sự hiểu kiến thức một cách độc lập.",
          "sources": [
            "cmu-retrieval",
            "mit-learning"
          ]
        },
        {
          "id": "B",
          "en": "Retrieval practice changes the role of a question in a course. Instead of being merely a device for discovering what students know, it becomes an opportunity for them to strengthen their learning by reconstructing an answer from memory. A hypothetical student of biology, for instance, might close a textbook and attempt to explain a process to an imaginary listener. The attempt may reveal that the student remembers the names of the components but cannot explain how they interact. Research summarised by university teaching centres indicates that such attempts to retrieve knowledge can support later retention and, in appropriate circumstances, its application to unfamiliar problems. The point is not that reading is dispensable: some initial encounter with a topic is ordinarily necessary before students have anything meaningful to retrieve.",
          "vi": "Luyện tập truy hồi thay đổi vai trò của câu hỏi trong một khóa học. Thay vì chỉ là công cụ phát hiện sinh viên biết gì, nó trở thành cơ hội để họ củng cố việc học bằng cách tái tạo câu trả lời từ trí nhớ. Ví dụ, một sinh viên sinh học giả định có thể đóng sách giáo khoa và cố gắng giải thích một quá trình cho người nghe tưởng tượng. Nỗ lực này có thể cho thấy sinh viên nhớ tên các thành phần nhưng không thể giải thích chúng tương tác ra sao. Các nghiên cứu được trung tâm giảng dạy đại học tổng hợp cho thấy những nỗ lực truy hồi kiến thức như vậy có thể hỗ trợ khả năng ghi nhớ về sau và, trong điều kiện thích hợp, việc áp dụng kiến thức vào vấn đề chưa quen. Điều này không có nghĩa là có thể bỏ qua việc đọc: thông thường sinh viên cần tiếp xúc ban đầu với một chủ đề trước khi có kiến thức có ý nghĩa để tự nhớ lại.",
          "sources": [
            "cmu-retrieval",
            "mit-learning"
          ]
        },
        {
          "id": "C",
          "en": "An unanswered question can be informative, provided that it is not the end of the learning process. Consider a student who confidently recalls an incorrect explanation and then moves on to another subject. In that situation the activity has not helped the student identify the discrepancy. Corrective feedback supplies information against which an attempted answer can be assessed. A useful response need not simply announce that an answer is wrong; it can also draw attention to the reasoning that distinguishes the correct answer from a plausible alternative. In my view, the time devoted to checking an answer should not be regarded as wasted practice time. The opportunity to revise a misunderstanding is a reason to include feedback, even when the principal aim of an exercise is to make remembering more durable.",
          "vi": "Một câu hỏi không được trả lời có thể cung cấp thông tin, miễn là đó không phải điểm kết thúc quá trình học. Hãy xét một sinh viên tự tin nhớ lại một lời giải thích sai rồi chuyển sang chủ đề khác. Trong tình huống đó, hoạt động chưa giúp sinh viên nhận ra sự sai lệch. Phản hồi sửa lỗi cung cấp thông tin để đánh giá câu trả lời đã thử đưa ra. Phản hồi hữu ích không nhất thiết chỉ dừng ở việc thông báo câu trả lời sai; nó cũng có thể hướng sự chú ý đến lập luận phân biệt câu trả lời đúng với một phương án khác có vẻ hợp lý. Theo tôi, thời gian dành cho kiểm tra câu trả lời không nên bị coi là thời gian luyện tập lãng phí. Cơ hội sửa một hiểu lầm là lý do để đưa phản hồi vào, ngay cả khi mục đích chính của bài tập là giúp ghi nhớ bền vững hơn.",
          "sources": [
            "cmu-retrieval",
            "mit-learning"
          ]
        },
        {
          "id": "D",
          "en": "Another consideration is the distribution of learning opportunities. Repeated work on a topic during one uninterrupted session is not the only way of organising a fixed amount of study time. The same amount may be divided among sessions on different days. In the latter arrangement a learner may find it harder to reconstruct the material because the previous encounter is no longer fresh. Research on distributed practice suggests that revisiting material after intervals can improve retention over the longer term. However, the relevant comparison is between repeated encounters with a topic, not between teaching a topic efficiently and simply stretching a first explanation over a longer period. Nor does this general finding justify promising that any one schedule will be optimal for every learner and every subject.",
          "vi": "Một điều cần cân nhắc khác là cách phân bổ cơ hội học tập. Làm việc lặp lại với một chủ đề trong một buổi không gián đoạn không phải cách duy nhất tổ chức một lượng thời gian học cố định. Cùng lượng thời gian đó có thể được chia cho các buổi ở những ngày khác nhau. Trong cách sắp xếp thứ hai, người học có thể thấy khó tái tạo nội dung hơn vì lần học trước không còn in rõ trong trí nhớ. Nghiên cứu về luyện tập ngắt quãng cho thấy việc quay lại tài liệu sau những khoảng nghỉ có thể cải thiện khả năng ghi nhớ dài hạn. Tuy nhiên, phép so sánh liên quan là giữa những lần tiếp xúc lặp lại với chủ đề, chứ không phải giữa giảng dạy chủ đề hiệu quả và chỉ kéo dài lần giải thích đầu tiên. Phát hiện chung này cũng không đủ căn cứ để cam kết rằng một lịch cụ thể sẽ tối ưu cho mọi người học và mọi môn học.",
          "sources": [
            "cmu-spacing",
            "mit-learning"
          ]
        },
        {
          "id": "E",
          "en": "How a learner checks progress matters as much as how often the checks occur. Suppose two students each answer ten questions correctly after working through an identical set of exercises. One student encounters the questions for the first time, whereas the other has already memorised the locations of the answers. Their equal marks do not warrant identical conclusions about their ability to apply the knowledge. A teacher could make the distinction more visible by asking students to explain why a principle applies to a new case, rather than inviting them to reproduce a previously rehearsed response. This is a proposed use of explanatory questioning, not a report of an experiment with those two students. It illustrates why a record of practice scores needs to be interpreted in light of the tasks that produced them.",
          "vi": "Cách người học kiểm tra tiến bộ quan trọng không kém tần suất kiểm tra. Giả sử hai sinh viên đều trả lời đúng mười câu sau khi làm qua cùng một bộ bài tập. Một người gặp các câu hỏi lần đầu, còn người kia đã nhớ vị trí các đáp án. Điểm số bằng nhau không đủ để đưa ra kết luận giống nhau về khả năng vận dụng kiến thức của họ. Giáo viên có thể làm sự phân biệt rõ ràng hơn bằng cách yêu cầu sinh viên giải thích tại sao một nguyên lý áp dụng được vào trường hợp mới, thay vì yêu cầu họ lặp lại một câu trả lời đã luyện trước đó. Đây là cách sử dụng câu hỏi giải thích được đề xuất, không phải báo cáo thí nghiệm với hai sinh viên đó. Nó minh họa vì sao hồ sơ điểm luyện tập cần được diễn giải dựa trên những dạng nhiệm vụ mà người học đã thực hiện để đạt số điểm đó.",
          "sources": [
            "mit-learning"
          ]
        },
        {
          "id": "F",
          "en": "There is no need, in my judgement, to turn every encounter with educational material into a graded examination. Short, low-stakes attempts to retrieve knowledge may be combined with reading, worked examples and opportunities to discuss ideas. The aim is to make recall and explanation an ordinary part of learning, not to impose a continuous sequence of high-pressure assessments. Likewise, difficulty is not by itself proof that a method is beneficial. A question that cannot be answered because a student has never encountered the relevant material presents a different problem from a question that requires effort to recover recently learned knowledge. A sensible study routine should make room for both acquiring information and testing what can be done with it, while ensuring that errors can be recognised and addressed.",
          "vi": "Theo đánh giá của tôi, không cần biến mọi lần tiếp xúc với tài liệu giáo dục thành một kỳ thi có chấm điểm. Những nỗ lực truy hồi kiến thức ngắn, ít áp lực có thể kết hợp với đọc, bài mẫu có lời giải và cơ hội thảo luận ý tưởng. Mục tiêu là biến việc chủ động nhớ lại và giải thích kiến thức thành một phần bình thường của việc học, chứ không áp đặt một chuỗi đánh giá áp lực cao liên tục. Tương tự, bản thân độ khó không phải bằng chứng rằng một phương pháp có lợi. Câu hỏi không thể trả lời vì sinh viên chưa từng tiếp xúc tài liệu liên quan đặt ra vấn đề khác với câu hỏi đòi hỏi nỗ lực khôi phục kiến thức mới học. Một thói quen học hợp lý nên dành chỗ cho cả việc tiếp thu thông tin và kiểm tra những gì có thể làm với thông tin đó, đồng thời bảo đảm lỗi có thể được nhận ra và xử lý.",
          "sources": [
            "cmu-retrieval",
            "mit-learning"
          ]
        }
      ],
      "groups": [
        {
          "type": "ynng",
          "instruction": "Questions 1–5: Do the following statements agree with the claims of the writer? Choose YES, NO or NOT GIVEN."
        },
        {
          "type": "mc",
          "instruction": "Questions 6–9: Choose ONE correct answer, A, B, C or D."
        },
        {
          "type": "fill",
          "instruction": "Questions 10–13: Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "ynng",
          "prompt": "The writer considers a feeling of ease during study insufficient evidence of mastery.",
          "answer": "YES",
          "paragraph": "A",
          "evidence": [
            "Ease during study is an inadequate substitute for evidence of independent understanding."
          ],
          "explanation": "YES: tác giả nói trực tiếp rằng cảm giác học dễ dàng không thể thay thế bằng chứng về hiểu biết độc lập. Cụm inadequate substitute tương ứng insufficient evidence; không có ý rằng học dễ là có hại.",
          "paraphrase": "insufficient evidence ↔ inadequate substitute for evidence"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "ynng",
          "prompt": "The writer believes retrieval exercises should replace all initial reading.",
          "answer": "NO",
          "paragraph": "B",
          "evidence": [
            "The point is not that reading is dispensable: some initial encounter with a topic is ordinarily necessary before students have anything meaningful to retrieve."
          ],
          "explanation": "NO: replace all là yêu cầu tuyệt đối, trái với câu the point is not that reading is dispensable. Tác giả vẫn xem tiếp xúc ban đầu với chủ đề là thường cần thiết; vì có bằng chứng mâu thuẫn nên không chọn NOT GIVEN.",
          "paraphrase": "replace all ↔ dispensable (bị phủ định)"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "ynng",
          "prompt": "The writer views time spent checking a response as an unproductive use of study time.",
          "answer": "NO",
          "paragraph": "C",
          "evidence": [
            "In my view, the time devoted to checking an answer should not be regarded as wasted practice time."
          ],
          "explanation": "NO: unproductive tương ứng wasted, nhưng tác giả dùng phủ định should not be regarded as wasted. Việc kiểm tra giúp sửa hiểu lầm; quan điểm này trái với nhận định, không phải thiếu thông tin.",
          "paraphrase": "unproductive ↔ wasted"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "ynng",
          "prompt": "The writer prefers digital feedback to feedback delivered on paper.",
          "answer": "NOT GIVEN",
          "paragraph": "C",
          "evidence": [
            "Corrective feedback supplies information against which an attempted answer can be assessed."
          ],
          "explanation": "NOT GIVEN: đoạn C nói phản hồi giúp đánh giá và sửa câu trả lời; toàn bài không so sánh phản hồi kỹ thuật số với phản hồi trên giấy. Không suy từ lợi ích của phản hồi thành ưu tiên một phương tiện; cũng không chọn NO vì tác giả không nói thích giấy hơn.",
          "paraphrase": "delivered on paper/digital: thông tin không xuất hiện",
          "absence": "No medium preference is stated anywhere in the passage."
        },
        {
          "id": "q05",
          "number": 5,
          "type": "ynng",
          "prompt": "The writer supports using low-pressure recall activities alongside other forms of learning.",
          "answer": "YES",
          "paragraph": "F",
          "evidence": [
            "Short, low-stakes attempts to retrieve knowledge may be combined with reading, worked examples and opportunities to discuss ideas."
          ],
          "explanation": "YES: low-pressure tương ứng low-stakes; alongside tương ứng may be combined with. Đoạn F chủ trương kết hợp truy hồi với đọc, bài mẫu và thảo luận, không biến mọi lần học thành bài thi chấm điểm.",
          "paraphrase": "low-pressure ↔ low-stakes; alongside ↔ combined with"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "mc",
          "prompt": "Why does the writer describe a biology student in paragraph B?",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "The attempt may reveal that the student remembers the names of the components but cannot explain how they interact."
          ],
          "explanation": "B đúng: lần thử truy hồi bộc lộ việc nhớ tên nhưng chưa hiểu tương tác. A đảo ngược ý: nhớ tên chưa chứng minh hiểu. C đảo thứ tự: ví dụ diễn ra sau khi đọc. D gán mục tiêu loại bỏ kiến thức về thành phần, không có trong bài.",
          "paraphrase": "gap in understanding ↔ cannot explain how they interact",
          "options": {
            "A": "To show how remembering component names can serve as evidence of understanding",
            "B": "To illustrate how recall attempts can expose a gap in understanding",
            "C": "To explain why a spoken account should precede reading about a process",
            "D": "To illustrate how explaining a process removes the need to identify its components"
          }
        },
        {
          "id": "q07",
          "number": 7,
          "type": "mc",
          "prompt": "What does the writer emphasise about distributing study time in paragraph D?",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "the relevant comparison is between repeated encounters with a topic, not between teaching a topic efficiently and simply stretching a first explanation over a longer period."
          ],
          "explanation": "D đúng: phân bố nhiều lần gặp lại kiến thức khác với kéo dài lần dạy đầu. A nhầm việc chia lời giải thích đầu tiên với ôn lặp lại. B coi khó nhớ là lý do phải rút ngắn khoảng cách, trong khi đoạn nói điều này có thể xảy ra khi ôn có lợi. C không có căn cứ về tiêu chí chính để chọn khoảng cách.",
          "paraphrase": "spread repeated encounters ↔ distributed practice",
          "options": {
            "A": "The benefit depends on dividing the initial explanation into several stages.",
            "B": "Reduced ease of recall after a delay is a reason to shorten the interval.",
            "C": "The intervals should be determined primarily by the total time available.",
            "D": "Spreading repeated encounters differs from prolonging initial instruction"
          }
        },
        {
          "id": "q08",
          "number": 8,
          "type": "mc",
          "prompt": "What is the purpose of the example involving two students in paragraph E?",
          "answer": "A",
          "paragraph": "E",
          "evidence": [
            "Their equal marks do not warrant identical conclusions about their ability to apply the knowledge."
          ],
          "explanation": "A đúng: cùng điểm chưa chứng minh cùng khả năng vận dụng. B gán lợi ích vận dụng cho việc nhớ vị trí đáp án; C bỏ qua loại nhiệm vụ, trái với trọng tâm; D hai người làm cùng bộ câu nhưng tác giả vẫn cảnh báo về so sánh điểm.",
          "paraphrase": "marks ↔ scores; apply knowledge ↔ ability to transfer learning",
          "options": {
            "A": "To question whether identical practice scores represent identical capabilities",
            "B": "To show how memorising answer positions improves later application of knowledge",
            "C": "To suggest that the value of a test depends mainly on how often it is administered",
            "D": "To illustrate how matching the difficulty of exercises makes scores comparable"
          }
        },
        {
          "id": "q09",
          "number": 9,
          "type": "mc",
          "prompt": "Which qualification about difficulty is made in the final paragraph?",
          "answer": "C",
          "paragraph": "F",
          "evidence": [
            "A question that cannot be answered because a student has never encountered the relevant material presents a different problem from a question that requires effort to recover recently learned knowledge."
          ],
          "explanation": "C đúng: tác giả phân biệt thiếu kiến thức ban đầu với nỗ lực truy hồi kiến thức đã học. A gán nguyên nhân cho khó khăn, B đồng nhất hai tình huống, D coi nỗ lực là bằng chứng đủ về lợi ích; cả ba đều không phù hợp.",
          "paraphrase": "lack of prior exposure ↔ never encountered; effortful recall ↔ effort to recover",
          "options": {
            "A": "Difficulty in retrieving knowledge indicates that initial instruction was inadequate",
            "B": "Questions on unfamiliar material offer the same kind of practice as delayed recall",
            "C": "Effortful recall and lack of prior exposure are not the same kind of difficulty",
            "D": "The benefits of retrieval can be inferred from the amount of effort a question requires"
          }
        },
        {
          "id": "q10",
          "number": 10,
          "type": "fill",
          "prompt": "In the biology example, the student tries to explain a process to an _____.",
          "answer": "imaginary listener",
          "paragraph": "B",
          "evidence": [
            "attempt to explain a process to an imaginary listener."
          ],
          "explanation": "Sau an cần cụm danh từ số ít bắt đầu bằng âm nguyên âm. Đoạn B nêu imaginary listener (hai từ); textbook là vật được đóng lại trước khi giải thích, không phải người tiếp nhận.",
          "paraphrase": "tries ↔ attempt"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "fill",
          "prompt": "An attempted answer can be evaluated using information supplied by _____.",
          "answer": "corrective feedback",
          "paragraph": "C",
          "evidence": [
            "Corrective feedback supplies information against which an attempted answer can be assessed."
          ],
          "explanation": "Đoạn C đảo trật tự so với câu hỏi: corrective feedback supplies information, còn đề dùng information supplied by. Điền corrective feedback (hai từ), không điền information vì đó là thứ được cung cấp.",
          "paraphrase": "evaluated ↔ assessed"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "fill",
          "prompt": "The two hypothetical students both get ten questions right, but one has memorised the _____ of the answers.",
          "answer": "locations",
          "paragraph": "E",
          "evidence": [
            "the other has already memorised the locations of the answers."
          ],
          "explanation": "Đoạn E phân biệt gặp câu hỏi lần đầu với đã ghi nhớ vị trí đáp án. Điền locations, giữ số nhiều nguyên văn; không thêm of the answers vì đề đã có phần đó.",
          "paraphrase": "get ten right ↔ answer ten questions correctly"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "fill",
          "prompt": "Instead of a previously rehearsed answer, a teacher might ask learners to apply a principle to a _____.",
          "answer": "new case",
          "paragraph": "E",
          "evidence": [
            "asking students to explain why a principle applies to a new case"
          ],
          "explanation": "Đề hỏi đối tượng mới mà nguyên lý được áp dụng, không hỏi phương pháp dạy. Đoạn E nêu applies to a new case, nên điền new case (hai từ), đối lập với previously rehearsed response.",
          "paraphrase": "previously rehearsed ↔ practised before; new case ↔ unfamiliar example"
        }
      ],
      "vocabulary": [
        {
          "word": "dispensable",
          "meaning": "có thể bỏ qua",
          "context": "reading is dispensable"
        },
        {
          "word": "discrepancy",
          "meaning": "sự sai lệch",
          "context": "identify the discrepancy"
        },
        {
          "word": "durable",
          "meaning": "bền vững",
          "context": "make remembering more durable"
        },
        {
          "word": "reconstruct",
          "meaning": "tái tạo",
          "context": "reconstruct the material"
        },
        {
          "word": "warrant",
          "meaning": "làm căn cứ cho",
          "context": "do not warrant identical conclusions"
        },
        {
          "word": "rehearsed",
          "meaning": "đã tập trước",
          "context": "previously rehearsed response"
        },
        {
          "word": "low-stakes",
          "meaning": "ít áp lực, ít hệ quả",
          "context": "low-stakes attempts"
        },
        {
          "word": "retention",
          "meaning": "khả năng ghi nhớ",
          "context": "improve retention"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-004",
      "revision": 1,
      "title": "Reading the landscape beneath our feet",
      "topic": "Earth science · Water management",
      "status": "pilot-reviewed",
      "difficulty": "Intermediate–advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted practice text; source-based scientific background, original illustrative scenarios and editorial reasoning. Not an official IELTS text. Internally reviewed, not independently calibrated.",
      "sources": [
        {
          "id": "usgs-aquifer",
          "title": "USGS — Aquifers and Groundwater",
          "url": "https://www.usgs.gov/water-science-school/science/aquifers-and-groundwater",
          "scope": "Aquifer properties, groundwater levels and withdrawal"
        },
        {
          "id": "usgs-confined",
          "title": "USGS — Confined and unconfined aquifers",
          "url": "https://www.usgs.gov/faqs/what-difference-between-a-confined-and-unconfined-water-table-aquifer",
          "scope": "Distinction between aquifer types"
        },
        {
          "id": "usgs-artesian",
          "title": "USGS — Artesian Water and Artesian Wells",
          "url": "https://www.usgs.gov/water-science-school/science/artesian-water-and-artesian-wells",
          "scope": "Pressure and water levels in artesian wells"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A village may receive its drinking water from a well whose surroundings look entirely dry. To a visitor, this can give the impression that the settlement has access to a hidden underground lake. Yet the storage of water below ground is often less dramatic than such an image suggests. Water can occupy openings within sediment or cracks in rock. A geological unit capable of supplying usable quantities of groundwater is called an aquifer. Its usefulness depends not only on the space available for storage but also on whether water can travel through the material. Imagine two samples with similar volumes of empty space: if the openings in one sample are poorly connected, extracting water from it may be much harder. The distinction is fundamental to understanding why a promising-looking site does not necessarily provide a productive well.",
          "vi": "Một ngôi làng có thể lấy nước uống từ một giếng mà vùng xung quanh trông hoàn toàn khô ráo. Với khách đến thăm, điều này có thể tạo cảm giác rằng khu dân cư tiếp cận được một hồ nước ngầm ẩn bên dưới. Tuy nhiên, cách nước được lưu giữ dưới lòng đất thường không giống hình ảnh ấn tượng ấy. Nước có thể nằm trong các khoảng trống của trầm tích hoặc khe nứt trong đá. Một đơn vị địa chất có khả năng cung cấp lượng nước ngầm sử dụng được gọi là tầng chứa nước. Tính hữu ích của nó không chỉ phụ thuộc vào không gian lưu trữ mà còn vào khả năng nước di chuyển qua vật liệu. Hãy hình dung hai mẫu có thể tích khoảng trống tương tự: nếu các khoảng trống trong một mẫu kết nối kém, việc khai thác nước từ đó có thể khó hơn nhiều. Sự khác biệt này rất quan trọng để hiểu vì sao một vị trí trông đầy hứa hẹn chưa chắc cho một giếng có khả năng khai thác nước tốt.",
          "sources": [
            "usgs-aquifer"
          ]
        },
        {
          "id": "B",
          "en": "Consider a simplified cross-section of a valley. In the upper part of the ground, some of the openings contain air as well as water. Below the water table, the openings in the upper aquifer are saturated. This upper body of groundwater lies in an unconfined aquifer. Beneath it, a relatively poorly permeable confining layer restricts movement between the two water-bearing units. The deeper unit in the illustration, the confined aquifer, is bounded below by another low-permeability layer. A shallow well ends in the upper aquifer, whereas a deeper well passes through the intervening layer to reach the lower one. The drawing is not a universal geological arrangement; it is a conceptual model designed to distinguish the positions of the units from the levels to which water may rise.",
          "vi": "Hãy xem một mặt cắt đơn giản hóa của thung lũng. Ở phần trên của nền đất, một số khoảng trống chứa cả không khí lẫn nước. Bên dưới mặt nước ngầm, các khoảng trống trong tầng chứa nước phía trên đã bão hòa. Khối nước ngầm phía trên này nằm trong một tầng chứa nước không áp (unconfined aquifer). Bên dưới nó, một lớp ngăn có độ thấm tương đối thấp hạn chế sự di chuyển của nước giữa hai tầng chứa nước. Đơn vị sâu hơn trong hình, tầng chứa nước có áp, có ranh giới phía dưới là một lớp thấm kém khác. Đáy giếng nông nằm trong tầng phía trên, trong khi giếng sâu hơn xuyên qua lớp ở giữa để tới tầng dưới. Hình vẽ không phải cấu trúc địa chất phổ biến ở mọi nơi; đó là mô hình khái niệm nhằm phân biệt vị trí các tầng với độ cao mà nước có thể dâng tới.",
          "sources": [
            "usgs-confined",
            "usgs-artesian"
          ]
        },
        {
          "id": "C",
          "en": "The difference between the two wells becomes apparent even when neither is being pumped. In the shallow well, the standing water indicates the height of the water table at that location, under the simplified conditions of the drawing. In the deeper well, pressure can cause water to rise above the top of the lower aquifer. Such a well is known as an artesian well. It need not discharge at the ground surface: that happens only when the pressure is sufficient to raise the water beyond the outlet. In the illustrated case, the level remains below ground. Consequently, the mere observation that a well is deep, or that its water stands high within the casing, does not establish that it can provide a continuous supply without mechanical assistance.",
          "vi": "Sự khác biệt giữa hai giếng trở nên rõ ràng ngay cả khi cả hai giếng đều không được bơm nước. Trong giếng nông, mặt nước tĩnh cho biết độ cao mực nước ngầm tại vị trí đó, trong các điều kiện đơn giản hóa của hình vẽ. Trong giếng sâu hơn, áp suất có thể khiến nước dâng lên trên đỉnh tầng chứa nước phía dưới. Giếng như vậy gọi là giếng có áp (artesian well). Nó không nhất thiết tự chảy ra mặt đất: điều đó chỉ xảy ra khi áp suất đủ để nâng nước lên quá miệng thoát. Trong trường hợp minh họa, mực nước vẫn ở dưới mặt đất. Do đó, chỉ quan sát thấy giếng sâu hoặc nước dâng cao trong ống giếng không đủ để xác định rằng giếng có thể cung cấp nước liên tục mà không cần hỗ trợ của thiết bị cơ khí.",
          "sources": [
            "usgs-artesian"
          ]
        },
        {
          "id": "D",
          "en": "The water removed through a well is not automatically replaced at the same rate. Recharge occurs when water enters the groundwater system, for example after precipitation infiltrates the ground. For a confined unit, entry may take place at a distant location where the geological arrangement permits it. Water can then move towards the valley rather than arriving vertically from the land immediately above the well. An administrator who assesses the security of supply solely by looking at rainfall near the pumping station could therefore overlook part of the system. Conversely, a prolonged decline in groundwater levels may reflect withdrawals as well as weather. A record of the amount extracted is needed alongside observations of water levels if the relative contribution of those factors is to be investigated.",
          "vi": "Nước được lấy ra qua giếng không tự động được bổ sung với cùng tốc độ. Quá trình bổ cập xảy ra khi nước đi vào hệ thống nước ngầm, ví dụ sau khi nước từ giáng thủy (như mưa) thấm vào đất. Đối với một tầng có áp, nước có thể đi vào ở vị trí xa nơi cấu trúc địa chất cho phép. Sau đó nước có thể di chuyển về phía thung lũng thay vì đi thẳng đứng từ mặt đất ngay phía trên giếng. Vì vậy, một nhà quản lý đánh giá mức độ bảo đảm nguồn cung cấp nước chỉ bằng lượng mưa gần trạm bơm có thể bỏ qua một phần hệ thống. Ngược lại, sự suy giảm kéo dài của mực nước ngầm có thể phản ánh cả việc khai thác lẫn thời tiết. Cần có hồ sơ về lượng nước khai thác cùng với quan sát mực nước nếu muốn nghiên cứu mức đóng góp tương đối của các yếu tố đó.",
          "sources": [
            "usgs-aquifer",
            "usgs-artesian"
          ]
        },
        {
          "id": "E",
          "en": "Suppose a town wants to increase pumping to meet a summer demand that has not occurred before. One possible investigation would use an observation well situated away from the pumping well. Measurements taken before, during and after a trial would help distinguish the response to extraction from conditions observed when the pump is not operating. However, the town should not interpret a single short trial as a complete account of the long-term response. A useful programme would also compare observations across seasons and record changes in how much water is withdrawn. This is a proposed approach, rather than a report of a particular field experiment. Its purpose is to show why the sequence and context of measurements can matter just as much as the measurements themselves.",
          "vi": "Giả sử một thị trấn muốn tăng bơm nước để đáp ứng nhu cầu mùa hè chưa từng xuất hiện trước đó. Một cách khảo sát có thể sử dụng giếng quan trắc đặt cách xa giếng bơm. Các phép đo trước, trong và sau một lần thử sẽ giúp phân biệt phản ứng của hệ thống nước ngầm trước việc khai thác với điều kiện quan sát khi máy bơm không hoạt động. Tuy nhiên, thị trấn không nên diễn giải một lần thử ngắn là mô tả đầy đủ phản ứng dài hạn. Một chương trình hữu ích còn cần so sánh quan sát giữa các mùa và ghi lại thay đổi về lượng nước lấy ra. Đây là cách tiếp cận được đề xuất chứ không phải báo cáo của một thí nghiệm thực địa cụ thể. Mục đích là cho thấy trình tự và bối cảnh đo đạc có thể quan trọng không kém bản thân các phép đo.",
          "sources": [
            "usgs-aquifer"
          ]
        },
        {
          "id": "F",
          "en": "In planning discussions, a cross-section is valuable because it gives people a common language for the underground structures they cannot see. Its limitations are equally important. The lines on a conceptual drawing are not surveyed boundaries, and the thickness of a coloured band cannot be read as an estimate of the volume of usable water. Nor does the presence of a low-permeability layer on a drawing guarantee that contamination can never reach the deeper groundwater. The sensible use of such an illustration is to identify questions for further investigation, not to replace geological observations. A town that distinguishes the role of a model from the role of measurement is better placed to decide which evidence it still needs before expanding its supply.",
          "vi": "Trong thảo luận quy hoạch, mặt cắt có giá trị vì nó cung cấp ngôn ngữ chung cho những cấu trúc dưới đất mà mọi người không nhìn thấy. Các giới hạn của nó cũng quan trọng không kém. Những đường trên bản vẽ khái niệm không phải ranh giới đã khảo sát, và không thể dựa vào độ dày dải màu để ước tính thể tích nước có thể khai thác. Sự hiện diện của lớp có độ thấm thấp trên hình cũng không bảo đảm chất ô nhiễm không bao giờ xâm nhập vào nguồn nước ngầm ở tầng sâu hơn. Cách sử dụng hợp lý hình minh họa như vậy là xác định các câu hỏi cần khảo sát thêm, không phải thay thế quan sát địa chất. Một thị trấn phân biệt vai trò của mô hình và vai trò của phép đo sẽ có điều kiện tốt hơn để quyết định còn cần bằng chứng nào trước khi mở rộng nguồn cung.",
          "sources": [
            "usgs-aquifer",
            "usgs-confined"
          ]
        }
      ],
      "groups": [
        {
          "type": "diagram",
          "instruction": "Complete the labels on the cross-section. Choose NO MORE THAN TWO WORDS from paragraph B for each answer.",
          "maxWords": 2,
          "diagram": "aquifer"
        },
        {
          "type": "short",
          "instruction": "Answer the questions below. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "maxWords": 3
        },
        {
          "type": "tfng",
          "instruction": "Do the statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN."
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "diagram",
          "prompt": "Label 1",
          "answer": "water table",
          "paragraph": "B",
          "evidence": [
            "Below the water table, the openings in the upper aquifer are saturated."
          ],
          "explanation": "Mũi chỉ số 1 kết thúc tại đường đứt nét, ranh giới trên vùng bão hòa. Đoạn B dùng water table (hai từ). Không điền unconfined aquifer vì đó là cả tầng chứa nước phía trên, ứng với số 2.",
          "paraphrase": "upper boundary of saturation → water table"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "diagram",
          "prompt": "Label 2",
          "answer": "unconfined aquifer",
          "paragraph": "B",
          "evidence": [
            "This upper body of groundwater lies in an unconfined aquifer."
          ],
          "explanation": "Số 2 nằm bên trong vùng màu xanh phía trên. Đoạn B gọi đây là unconfined aquifer (hai từ); water table chỉ đường ranh giới phía trên vùng bão hòa, không phải cả tầng.",
          "paraphrase": "upper water-bearing unit → unconfined aquifer"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "diagram",
          "prompt": "Label 3",
          "answer": "confining layer",
          "paragraph": "B",
          "evidence": [
            "Beneath it, a relatively poorly permeable confining layer restricts movement between the two water-bearing units."
          ],
          "explanation": "Số 3 chỉ dải màu nâu giữa hai vùng xanh. Đoạn B mô tả confining layer (hai từ) hạn chế nước di chuyển giữa các tầng. Không nhầm với confined aquifer, vốn là tầng chứa nước có áp bên dưới.",
          "paraphrase": "restricts movement → confining layer"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "diagram",
          "prompt": "Label 4",
          "answer": "confined aquifer",
          "paragraph": "B",
          "evidence": [
            "The deeper unit in the illustration, the confined aquifer, is bounded below by another low-permeability layer."
          ],
          "explanation": "Số 4 nằm trong vùng xanh sâu hơn, phía dưới lớp ngăn. Đoạn B gọi đó là confined aquifer (hai từ); không dùng confining layer, tên của lớp hạn chế dòng nước ở số 3.",
          "paraphrase": "deeper water-bearing unit → confined aquifer"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "short",
          "prompt": "What can lift water above the top of the lower aquifer?",
          "answer": "pressure",
          "paragraph": "C",
          "evidence": [
            "In the deeper well, pressure can cause water to rise above the top of the lower aquifer."
          ],
          "explanation": "Lift tương ứng cause water to rise. Đoạn C chỉ rõ nguyên nhân là pressure (một từ); không phải độ sâu của giếng hay bản thân mực nước.",
          "paraphrase": "lift → cause to rise"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "short",
          "prompt": "What is a well reaching the pressurised lower unit called?",
          "answer": "artesian well",
          "paragraph": "C",
          "evidence": [
            "Such a well is known as an artesian well."
          ],
          "explanation": "Cụm such a well ở đoạn C chỉ giếng sâu tới tầng có áp vừa được mô tả. Artesian well là tên gọi nguyên văn; an artesian well cũng được chấp nhận trong giới hạn ba từ. Không chỉ điền artesian vì thiếu danh từ well.",
          "paraphrase": "pressurised lower unit → artesian",
          "acceptedAnswers": [
            "an artesian well"
          ]
        },
        {
          "id": "q07",
          "number": 7,
          "type": "short",
          "prompt": "What term describes water entering the groundwater system?",
          "answer": "Recharge",
          "paragraph": "D",
          "evidence": [
            "Recharge occurs when water enters the groundwater system, for example after precipitation infiltrates the ground."
          ],
          "explanation": "Đoạn D định nghĩa trực tiếp Recharge occurs when water enters the groundwater system. Điền recharge (một từ, không phân biệt hoa thường); precipitation là một nguồn có thể dẫn tới bổ cập chứ không phải tên quá trình.",
          "paraphrase": "water entering groundwater → recharge"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "short",
          "prompt": "What weather-related input might a manager examine near the pumping station?",
          "answer": "rainfall",
          "paragraph": "D",
          "evidence": [
            "An administrator who assesses the security of supply solely by looking at rainfall near the pumping station could therefore overlook part of the system."
          ],
          "explanation": "Near the pumping station là cụm định vị quan trọng. Đoạn D nêu rainfall near the pumping station; điền rainfall. Bài cảnh báo chỉ xem lượng mưa tại đó có thể bỏ sót nơi bổ cập ở xa.",
          "paraphrase": "weather-related input → rainfall"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "short",
          "prompt": "What additional type of well is proposed for the trial?",
          "answer": "observation well",
          "paragraph": "E",
          "evidence": [
            "One possible investigation would use an observation well situated away from the pumping well."
          ],
          "explanation": "Đoạn E đề xuất observation well ở xa pumping well để quan trắc phản ứng. Điền observation well hoặc an observation well (đều trong giới hạn ba từ); pumping well là giếng đang bơm chứ không phải giếng bổ sung được hỏi.",
          "paraphrase": "additional monitoring well → observation well",
          "acceptedAnswers": [
            "an observation well"
          ]
        },
        {
          "id": "q10",
          "number": 10,
          "type": "tfng",
          "prompt": "A geological material with many openings is necessarily easy to extract water from.",
          "answer": "FALSE",
          "paragraph": "A",
          "evidence": [
            "Imagine two samples with similar volumes of empty space: if the openings in one sample are poorly connected, extracting water from it may be much harder."
          ],
          "explanation": "FALSE: necessarily easy là khẳng định tuyệt đối. Đoạn A đưa ra phản ví dụ: hai mẫu có thể tích lỗ rỗng tương tự nhưng mẫu có lỗ kém kết nối khó khai thác hơn. Bằng chứng mâu thuẫn trực tiếp, không phải NOT GIVEN.",
          "paraphrase": "necessarily easy ↔ may be much harder"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "tfng",
          "prompt": "In the drawing, water from the deeper well flows out onto the ground without pumping.",
          "answer": "FALSE",
          "paragraph": "C",
          "evidence": [
            "In the illustrated case, the level remains below ground."
          ],
          "explanation": "FALSE: nhận định nói nước tự chảy lên mặt đất trong chính hình minh họa. Đoạn C nói mức nước vẫn dưới mặt đất; hình cũng thể hiện như vậy. Một số giếng có áp có thể tự chảy, nhưng điều đó không đúng với trường hợp được hỏi.",
          "paraphrase": "flows out ↔ remains below ground"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "tfng",
          "prompt": "Recharge of a confined unit can take place some distance from the well.",
          "answer": "TRUE",
          "paragraph": "D",
          "evidence": [
            "For a confined unit, entry may take place at a distant location where the geological arrangement permits it."
          ],
          "explanation": "TRUE: some distance from the well tương ứng distant location. Đoạn D xác nhận nước có thể đi vào tầng có áp tại nơi xa nếu cấu trúc địa chất cho phép; câu hỏi dùng can, không nói luôn xảy ra.",
          "paraphrase": "some distance → distant location"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "tfng",
          "prompt": "The proposed trial would cost less than drilling a replacement pumping well.",
          "answer": "NOT GIVEN",
          "paragraph": "E",
          "evidence": [
            "One possible investigation would use an observation well situated away from the pumping well."
          ],
          "explanation": "NOT GIVEN: đoạn E đề xuất giếng quan trắc và đo trước/trong/sau thử nghiệm. Toàn bài không cho chi phí thử nghiệm hoặc chi phí khoan giếng thay thế; không thể kết luận rẻ hơn hay đắt hơn. Câu trích chỉ là ngữ cảnh liên quan.",
          "paraphrase": "cost comparison → not specified",
          "absence": true
        }
      ],
      "vocabulary": [
        {
          "word": "aquifer",
          "meaning": "tầng chứa nước",
          "context": "is called an aquifer"
        },
        {
          "word": "saturated",
          "meaning": "bão hòa",
          "context": "the openings in the upper aquifer are saturated"
        },
        {
          "word": "permeable",
          "meaning": "có khả năng cho chất lỏng thấm qua",
          "context": "poorly permeable confining layer"
        },
        {
          "word": "casing",
          "meaning": "ống giếng",
          "context": "within the casing"
        },
        {
          "word": "recharge",
          "meaning": "bổ cập nước ngầm",
          "context": "Recharge occurs when water enters the groundwater system"
        },
        {
          "word": "withdrawal",
          "meaning": "sự khai thác/rút nước",
          "context": "may reflect withdrawals as well as weather"
        },
        {
          "word": "observation well",
          "meaning": "giếng quan trắc",
          "context": "use an observation well"
        },
        {
          "word": "cross-section",
          "meaning": "mặt cắt",
          "context": "a simplified cross-section"
        }
      ]
    },
    {
      "id": "lab-005",
      "revision": 4,
      "title": "The ocean’s changing chemistry: what counts as evidence?",
      "topic": "Marine science · Research methods",
      "status": "pilot-reviewed",
      "difficulty": "Intermediate–advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted practice text; source-based scientific background, original illustrative scenarios and editorial reasoning. Not an official IELTS text. Internally reviewed, not independently calibrated.",
      "sources": [
        {
          "id": "noaa-chem",
          "title": "NOAA — Ocean acidification",
          "url": "https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification",
          "scope": "CO₂, pH, carbonate and shell-building organisms"
        },
        {
          "id": "noaa-bio",
          "title": "NOAA Ocean Acidification Program — Biological Response",
          "url": "https://oceanacidification.noaa.gov/ocean-acidification-research/ocean-acidification-biological-response/",
          "scope": "Laboratory experiments, field cruises and biological responses"
        },
        {
          "id": "noaa-monitor",
          "title": "NOAA Ocean Acidification Program — Monitoring",
          "url": "https://oceanacidification.noaa.gov/ocean-acidification-research/ocean-acidification-monitoring/",
          "scope": "Monitoring, modelling and uncertainty"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "The term ocean acidification can be misleading to someone encountering it for the first time. It describes a shift in the chemistry of seawater, not a claim that the ocean as a whole has already become acidic in the everyday sense of the word. As additional carbon dioxide from the atmosphere dissolves in seawater, the balance of dissolved substances changes and the pH declines. A lower pH corresponds to greater acidity, even when the water is still on the alkaline side of the scale. Distinguishing a change in a measurement from the category into which the measurement falls is particularly important when explaining this process to the public. A report that simply announces that the ocean has become acidic may therefore obscure the very change it is attempting to describe.",
          "vi": "Thuật ngữ axit hóa đại dương có thể gây hiểu nhầm cho người lần đầu gặp nó. Nó mô tả sự thay đổi trong hóa học nước biển, chứ không khẳng định rằng toàn bộ đại dương đã trở thành môi trường axit theo nghĩa thông thường. Khi lượng carbon dioxide bổ sung từ khí quyển hòa tan trong nước biển, sự cân bằng của các chất hòa tan thay đổi và pH giảm. pH thấp hơn tương ứng với độ axit cao hơn, ngay cả khi nước vẫn có pH thuộc vùng kiềm. Phân biệt sự thay đổi của giá trị đo với trạng thái mà giá trị đó được xếp vào đặc biệt quan trọng khi giải thích quá trình này cho công chúng. Do đó, một báo cáo chỉ tuyên bố đại dương đã trở thành môi trường axit có thể che khuất chính sự thay đổi mà nó định mô tả.",
          "sources": [
            "noaa-chem"
          ]
        },
        {
          "id": "B",
          "en": "One reason for concern is that the chemistry of seawater affects the material from which many marine organisms construct protective or supporting structures. As acidification progresses, carbonate ions become less readily available for the production of calcium carbonate. For organisms that depend on this substance to build a shell or skeleton, changes in the surrounding water can make maintenance and growth more difficult. This does not mean that every species responds in an identical manner. The biological importance of a chemical change depends on the organism and the conditions under which it lives. A useful investigation must therefore distinguish the chemical mechanism from the size of the response in a particular population. Knowing that the mechanism exists does not by itself reveal how a given species will fare in its natural habitat.",
          "vi": "Một lý do đáng lo là hóa học nước biển ảnh hưởng đến vật liệu mà nhiều sinh vật biển dùng để tạo cấu trúc bảo vệ hoặc nâng đỡ. Khi axit hóa tiến triển, lượng ion cacbonat sẵn có để hình thành canxi cacbonat giảm đi. Đối với sinh vật phụ thuộc vào chất này để xây dựng vỏ hoặc bộ xương, những thay đổi trong nước xung quanh có thể khiến việc duy trì và tăng trưởng khó khăn hơn. Điều này không có nghĩa mọi loài đều phản ứng giống hệt nhau. Ý nghĩa sinh học của thay đổi hóa học phụ thuộc vào sinh vật và điều kiện sống của nó. Vì vậy, một cuộc khảo sát hữu ích phải phân biệt cơ chế hóa học với mức độ phản ứng của một quần thể cụ thể. Biết cơ chế tồn tại tự nó không cho biết một loài nhất định sẽ tồn tại và phát triển ra sao trong môi trường tự nhiên.",
          "sources": [
            "noaa-chem",
            "noaa-bio"
          ]
        },
        {
          "id": "C",
          "en": "A controlled laboratory experiment offers one way to separate factors that might otherwise change together. Researchers can vary a selected condition while attempting to keep other conditions comparable. Imagine that two groups of the same shell-building species are raised in tanks with different water chemistry but similar temperatures and food supplies. A difference in shell growth would be more informative about the selected chemical treatment than a comparison in which food and temperature also differed. The example is hypothetical, and even a carefully controlled experiment has limits. Its results describe responses under the chosen experimental conditions. Whether they also describe animals exposed to fluctuating conditions, competitors and predators in the sea is a further question that the experiment alone cannot settle.",
          "vi": "Một thí nghiệm có kiểm soát trong phòng thí nghiệm cung cấp một cách tách các yếu tố vốn có thể thay đổi cùng nhau. Nhà nghiên cứu có thể thay đổi một điều kiện đã chọn trong khi cố gắng giữ các điều kiện khác tương đương. Hãy hình dung hai nhóm cùng một loài tạo vỏ được nuôi trong các bể có thành phần hóa học của nước khác nhau nhưng nhiệt độ và nguồn thức ăn tương tự. Sự khác biệt về tăng trưởng vỏ sẽ giúp đánh giá tác động của điều kiện hóa học được thử nghiệm rõ hơn so với trường hợp cả thức ăn và nhiệt độ cũng khác nhau. Ví dụ này là giả định, và ngay cả thí nghiệm được kiểm soát cẩn thận cũng có giới hạn. Kết quả mô tả phản ứng trong điều kiện thí nghiệm đã chọn. Liệu chúng có mô tả cả động vật tiếp xúc với điều kiện biến động, đối thủ cạnh tranh và động vật săn mồi ngoài biển hay không là một câu hỏi khác mà riêng thí nghiệm đó không giải quyết được.",
          "sources": [
            "noaa-bio"
          ]
        },
        {
          "id": "D",
          "en": "Field research cruises provide a complementary form of evidence. By collecting biological observations and chemical measurements in the same area at approximately the same time, a research team can investigate whether particular patterns occur together. Such surveys have the advantage of observing organisms in the surroundings in which they actually live. Their disadvantage is that several environmental influences may vary at once. In a hypothetical coastal survey, fewer young shellfish might be found at locations with lower pH. The association would justify further study, but differences in food supply or other conditions could also be relevant. A survey may identify an important relationship without demonstrating that changing one variable would necessarily produce the observed biological effect.",
          "vi": "Các chuyến khảo sát thực địa trên biển cung cấp một dạng bằng chứng bổ sung. Bằng cách thu thập quan sát sinh học và phép đo hóa học ở cùng khu vực vào khoảng cùng thời điểm, nhóm nghiên cứu có thể khảo sát liệu các mẫu hình cụ thể có xuất hiện cùng nhau hay không. Những khảo sát như vậy có ưu điểm là quan sát sinh vật trong chính môi trường sống thực tế. Nhược điểm là nhiều tác động môi trường có thể thay đổi đồng thời. Trong một khảo sát ven biển giả định, có thể tìm thấy ít động vật có vỏ ở giai đoạn non hơn ở nơi pH thấp hơn. Mối liên hệ này đáng được nghiên cứu thêm, nhưng khác biệt về nguồn thức ăn hoặc điều kiện khác cũng có thể liên quan. Khảo sát có thể xác định một mối quan hệ quan trọng mà không chứng minh rằng thay đổi một biến số nhất thiết sẽ tạo ra hiệu ứng sinh học đã quan sát.",
          "sources": [
            "noaa-bio"
          ]
        },
        {
          "id": "E",
          "en": "A third approach uses ecosystem models to explore consequences that may extend beyond the organisms directly affected. A population does not exist in isolation: a change in the abundance of one species can alter the conditions experienced by others through their feeding relationships. A model offers a framework in which scientists can represent some of these interactions and examine alternative future conditions. It can therefore help researchers ask questions that would be difficult to answer through a tank experiment or a single cruise. Yet an output is not a measurement of the future. Its reliability depends on assumptions, available observations and the quality of the relationships represented. A forecast should be interpreted with its uncertainty rather than presented as a guaranteed ecological outcome.",
          "vi": "Cách tiếp cận thứ ba sử dụng mô hình hệ sinh thái để khám phá các hệ quả có thể lan xa hơn những sinh vật chịu ảnh hưởng trực tiếp. Một quần thể không tồn tại biệt lập: thay đổi về số lượng của một loài có thể làm thay đổi điều kiện sống của các loài khác thông qua quan hệ dinh dưỡng. Mô hình cung cấp khung để các nhà khoa học biểu diễn một số tương tác này và xem xét những điều kiện tương lai khác nhau. Do đó, mô hình có thể giúp nhà nghiên cứu đặt những câu hỏi khó trả lời bằng thí nghiệm trong bể hoặc một chuyến khảo sát duy nhất. Tuy nhiên, kết quả mô hình không phải là phép đo tương lai. Độ tin cậy phụ thuộc vào giả định, quan sát hiện có và chất lượng các mối quan hệ được biểu diễn. Dự báo cần được diễn giải cùng mức độ bất định của nó thay vì trình bày như một kết quả sinh thái chắc chắn.",
          "sources": [
            "noaa-monitor"
          ]
        },
        {
          "id": "F",
          "en": "These approaches need not compete for the status of being the single best source of evidence. In the writer’s view, a better research strategy would use each to expose the limitations of the others. A laboratory finding could prompt a search for the same pattern in the sea; a field observation could motivate a new experiment; and a model could indicate which interactions deserve closer investigation. If the results disagree, that disagreement should be treated as an opportunity to refine the explanation, not immediately as evidence that one approach has failed. For a community deciding how to respond to changing coastal conditions, the most valuable result may be an honest account of what is known, what remains uncertain and which additional observations would reduce that uncertainty.",
          "vi": "Các cách tiếp cận này không cần cạnh tranh để trở thành nguồn bằng chứng tốt nhất duy nhất. Theo quan điểm tác giả, chiến lược nghiên cứu tốt hơn sẽ dùng mỗi cách để làm rõ giới hạn của những cách khác. Phát hiện trong phòng thí nghiệm có thể thúc đẩy việc tìm kiếm mẫu hình tương tự ngoài biển; quan sát thực địa có thể tạo động lực cho thí nghiệm mới; và mô hình có thể chỉ ra tương tác nào đáng được khảo sát kỹ hơn. Nếu kết quả không thống nhất, sự bất đồng nên được xem là cơ hội hoàn thiện cách giải thích, chứ không ngay lập tức là bằng chứng một cách tiếp cận đã thất bại. Với cộng đồng đang quyết định cách ứng phó điều kiện ven biển thay đổi, kết quả có giá trị nhất có thể là mô tả trung thực về điều đã biết, điều còn chưa chắc chắn và những quan sát bổ sung nào sẽ giảm sự bất định đó.",
          "sources": [
            "noaa-bio",
            "noaa-monitor"
          ]
        }
      ],
      "groups": [
        {
          "type": "features",
          "instruction": "Match each statement with the research approach, A–C. You may use any option more than once.",
          "options": {
            "A": "Controlled laboratory experiments",
            "B": "Field research cruises",
            "C": "Ecosystem models"
          }
        },
        {
          "type": "endings",
          "instruction": "Complete each sentence with the correct ending, A–F. There are more endings than beginnings.",
          "options": {
            "A": "it has crossed the neutral point on the scale.",
            "B": "carbonate ions are less readily available for mineral formation.",
            "C": "differences in growth can then be related more directly to the chemical treatment.",
            "D": "a survey can isolate a chemical influence by measuring organisms and water at the same time.",
            "E": "its reliability depends on the assumptions and observations used.",
            "F": "a forecast represents ecological conditions already observed at sea."
          }
        },
        {
          "type": "mc",
          "instruction": "Choose the correct letter, A, B, C or D."
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "features",
          "prompt": "Can suggest how changes in one population may affect other species.",
          "answer": "C",
          "paragraph": "E",
          "evidence": [
            "A population does not exist in isolation: a change in the abundance of one species can alter the conditions experienced by others through their feeding relationships."
          ],
          "explanation": "C (mô hình hệ sinh thái): đoạn E nói thay đổi số lượng một loài có thể ảnh hưởng loài khác qua quan hệ dinh dưỡng; mô hình biểu diễn những tương tác này. Thí nghiệm bể và khảo sát không được mô tả với mục đích dự báo tác động lan truyền như vậy.",
          "paraphrase": "feeding relationships → effects on other species"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "features",
          "prompt": "Allows researchers to isolate a selected factor by keeping others similar.",
          "answer": "A",
          "paragraph": "C",
          "evidence": [
            "Researchers can vary a selected condition while attempting to keep other conditions comparable."
          ],
          "explanation": "A (thí nghiệm kiểm soát): selected factor tương ứng selected condition; keeping others similar tương ứng keep other conditions comparable. Đoạn D nói nhiều yếu tố có thể biến đổi đồng thời khi khảo sát, nên B không đáp ứng điều kiện kiểm soát.",
          "paraphrase": "isolate a factor → vary selected condition"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "features",
          "prompt": "Combines chemical and biological observations in matching locations and periods.",
          "answer": "B",
          "paragraph": "D",
          "evidence": [
            "By collecting biological observations and chemical measurements in the same area at approximately the same time, a research team can investigate whether particular patterns occur together."
          ],
          "explanation": "B (khảo sát thực địa): matching locations and periods tương ứng same area at approximately the same time. Thu thập đồng thời phép đo hóa học và quan sát sinh học cho thấy sự cùng xuất hiện, chưa chứng minh nhân quả.",
          "paraphrase": "matching locations and periods → same area and time"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "features",
          "prompt": "May yield a future scenario rather than direct observations of that future.",
          "answer": "C",
          "paragraph": "E",
          "evidence": [
            "Yet an output is not a measurement of the future."
          ],
          "explanation": "C (mô hình): đoạn E nêu output is not a measurement of the future. Mô hình khảo sát các điều kiện tương lai khác nhau, còn độ tin cậy phụ thuộc vào giả định và dữ liệu; không đánh đồng kịch bản với quan trắc.",
          "paraphrase": "future scenario → output, not a measurement"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "features",
          "prompt": "Findings from this approach may not represent animals exposed to predators in the sea.",
          "answer": "A",
          "paragraph": "C",
          "evidence": [
            "Whether they also describe animals exposed to fluctuating conditions, competitors and predators in the sea is a further question that the experiment alone cannot settle."
          ],
          "explanation": "A (thí nghiệm kiểm soát): đoạn C nêu rõ kết quả trong bể không tự xác nhận phản ứng của động vật ngoài biển với biến động, cạnh tranh và vật săn mồi. B quan sát ngay môi trường sống tự nhiên nên không phải phương pháp đang được mô tả.",
          "paraphrase": "may not represent → cannot settle"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "endings",
          "prompt": "A decline in pH does not necessarily mean that",
          "answer": "A",
          "paragraph": "A",
          "evidence": [
            "A lower pH corresponds to greater acidity, even when the water is still on the alkaline side of the scale."
          ],
          "explanation": "A đúng: nước có thể vẫn kiềm khi pH giảm. B nói về hệ quả hóa học khác, không phải ngưỡng trung tính; C–F không giải thích sự phân biệt giữa xu hướng và trạng thái pH.",
          "paraphrase": "decline in pH → lower pH; neutral point ↔ still alkaline"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "endings",
          "prompt": "Acidification can affect the construction of shells because",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "As acidification progresses, carbonate ions become less readily available for the production of calcium carbonate."
          ],
          "explanation": "B đúng: ion carbonate trở nên ít sẵn có hơn. A nhầm quá trình với việc vượt ngưỡng trung tính; C–F nói về phương pháp hoặc dự báo, không phải cơ chế tạo khoáng.",
          "paraphrase": "less readily available → amount available"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "endings",
          "prompt": "In the hypothetical tank experiment, food and temperature are kept similar so that",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "Researchers can vary a selected condition while attempting to keep other conditions comparable."
          ],
          "explanation": "C đúng: việc giữ điều kiện tương đương giúp liên hệ khác biệt tăng trưởng với xử lý hóa học. D nhầm khảo sát đồng thời với kiểm soát biến; A, B, E, F không nêu mục đích thiết kế này.",
          "paraphrase": "kept similar → comparable; related more directly → more informative about the selected treatment"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "endings",
          "prompt": "When interpreting the output of an ecosystem model, it is important to recognise that",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "Its reliability depends on assumptions, available observations and the quality of the relationships represented."
          ],
          "explanation": "E đúng: độ tin cậy phụ thuộc giả định, quan sát và quan hệ biểu diễn. F nhầm đầu ra dự báo với quan sát thực tế; A–D không mô tả giới hạn của mô hình.",
          "paraphrase": "model output reliability ↔ depends on assumptions and available observations"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "mc",
          "prompt": "What is the main warning in paragraph A?",
          "answer": "B",
          "paragraph": "A",
          "evidence": [
            "A report that simply announces that the ocean has become acidic may therefore obscure the very change it is attempting to describe."
          ],
          "explanation": "B đúng: giảm pH là một xu hướng, không nhất thiết nước đã chuyển sang loại axit. A thêm điều kiện về tác động sinh học; C nhầm trạng thái kiềm với không có xu hướng axit hóa; D giới hạn thuật ngữ vào so sánh địa điểm mà đoạn không nêu.",
          "paraphrase": "change vs category → distinguish trend from classification",
          "options": {
            "A": "A chemical change should be described only once its biological effect is known.",
            "B": "A description can confuse a trend with a classification.",
            "C": "A reading on the alkaline side is evidence against acidification.",
            "D": "The term should describe differences between samples from separate locations."
          }
        },
        {
          "id": "q11",
          "number": 11,
          "type": "mc",
          "prompt": "What does the hypothetical coastal survey in paragraph D illustrate?",
          "answer": "C",
          "paragraph": "D",
          "evidence": [
            "A survey may identify an important relationship without demonstrating that changing one variable would necessarily produce the observed biological effect."
          ],
          "explanation": "C đúng: dữ liệu đồng thời cho thấy liên hệ, chưa tách được các nguyên nhân. A nhầm quan sát với kiểm soát biến; B suy ra nhân quả từ tương quan; D xếp hạng một nguyên nhân khi bài chỉ nêu khả năng.",
          "paraphrase": "relationship ≠ demonstrated causation",
          "options": {
            "A": "Measuring pH and shellfish numbers together separates the effect of food supply from that of pH.",
            "B": "Observing shellfish in their habitat establishes the direction of the causal relationship.",
            "C": "An observed association may have several possible explanations.",
            "D": "Variation in food supply is the most likely cause of the observed pattern."
          }
        },
        {
          "id": "q12",
          "number": 12,
          "type": "mc",
          "prompt": "What does the writer recommend when different methods produce conflicting results?",
          "answer": "D",
          "paragraph": "F",
          "evidence": [
            "If the results disagree, that disagreement should be treated as an opportunity to refine the explanation, not immediately as evidence that one approach has failed."
          ],
          "explanation": "D đúng: tác giả xem bất đồng là cơ hội tinh chỉnh giải thích. A ưu tiên kết quả khớp dự đoán, B làm mất dấu bất đồng trước khi hiểu nguyên nhân, C coi sự trùng khớp là mục tiêu; không phải khuyến nghị trong bài.",
          "paraphrase": "conflict → opportunity to refine",
          "options": {
            "A": "Use the method that agrees most closely with the initial prediction to resolve the conflict.",
            "B": "Combine the results into a single estimate before investigating their differences.",
            "C": "Repeat the original measurements until the different methods produce the same result.",
            "D": "Use the disagreement to improve the explanation."
          }
        },
        {
          "id": "q13",
          "number": 13,
          "type": "mc",
          "prompt": "What is the main purpose of the passage?",
          "answer": "A",
          "paragraph": "F",
          "evidence": [
            "In the writer’s view, a better research strategy would use each to expose the limitations of the others."
          ],
          "explanation": "A đúng: mục đích toàn bài là phối hợp thí nghiệm, khảo sát và mô hình. B là một nội dung có thật nhưng chủ yếu thuộc đoạn B. C hẹp hơn toàn bài, tập trung vào giới hạn thí nghiệm. D áp đặt thứ tự ưu tiên mà đoạn F không đề xuất.",
          "paraphrase": "expose limitations of others → complementary evidence",
          "options": {
            "A": "To explain how different approaches can complement one another in studying ocean acidification.",
            "B": "To explain why chemical changes have different consequences for different marine organisms.",
            "C": "To examine how controlled experiments can be extended to conditions found at sea.",
            "D": "To show why model-based forecasts should provide the starting point for other investigations."
          }
        }
      ],
      "vocabulary": [
        {
          "word": "acidification",
          "meaning": "sự axit hóa",
          "context": "ocean acidification"
        },
        {
          "word": "alkaline",
          "meaning": "có tính kiềm",
          "context": "alkaline side of the scale"
        },
        {
          "word": "carbonate ions",
          "meaning": "ion carbonate",
          "context": "carbonate ions become less readily available"
        },
        {
          "word": "hypothetical",
          "meaning": "giả định",
          "context": "a hypothetical coastal survey"
        },
        {
          "word": "fluctuating",
          "meaning": "biến động",
          "context": "fluctuating conditions"
        },
        {
          "word": "association",
          "meaning": "mối liên hệ",
          "context": "the association would justify further study"
        },
        {
          "word": "abundance",
          "meaning": "số lượng/mức độ phong phú",
          "context": "abundance of one species"
        },
        {
          "word": "uncertainty",
          "meaning": "sự bất định",
          "context": "interpreted with its uncertainty"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-006",
      "revision": 2,
      "title": "When a river gauge is not enough",
      "topic": "Hydrology · Measurement and inference",
      "status": "pilot-reviewed",
      "difficulty": "Mixed-format skill drill (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition. Source facts checked against USGS educational pages; town, flood and planning illustrations are hypothetical, and recommendations in F are editorial. Not an official IELTS text. Five small groups are deliberately combined for format practice, not a replica of an exam passage.",
      "sources": [
        {
          "id": "usgs-method",
          "title": "USGS — How Streamflow is Measured",
          "url": "https://www.usgs.gov/water-science-school/science/how-streamflow-measured",
          "scope": "Datum, benchmarks, field measurements, curves, channel changes; page inspected"
        },
        {
          "id": "usgs-curve",
          "title": "USGS — Creating the Rating Curve",
          "url": "https://www.usgs.gov/centers/wyoming-montana-water-science-center/creating-rating-curve",
          "scope": "Site-specific relation and refinement with measurements; page inspected"
        },
        {
          "id": "usgs-qa",
          "title": "USGS — Does stage tell you how much water is flowing?",
          "url": "https://www.usgs.gov/water-science-school/science/water-qa-does-stage-tell-you-how-much-water-flowing",
          "scope": "Distinction of stage and discharge; search excerpt checked"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A river can appear to be a simple object of measurement: an observer stands on a bridge and records how high the water has risen. Yet the height of the surface and the quantity of water moving downstream are different properties. Hydrologists call the measured height stage, whereas discharge describes a volume passing a cross-section during a given interval. A narrow channel and a broad one can convey very different quantities even if their gauges show identical numbers. Imagine two such channels in a hypothetical town. Comparing their heights alone would not reveal which one could supply more water to an industrial user. A measurement can be precise without being sufficient for the question that someone wishes to answer.",
          "vi": "Một con sông có vẻ là một đối tượng đo lường đơn giản: một người quan sát đứng trên cầu và ghi lại nước đã dâng cao đến đâu. Tuy nhiên, độ cao mặt nước và lượng nước chảy về hạ lưu là hai đại lượng khác nhau. Các nhà thủy văn gọi độ cao đo được là mực nước, trong khi lưu lượng biểu thị thể tích nước đi qua một mặt cắt trong một khoảng thời gian nhất định. Một lòng sông hẹp và một lòng sông rộng có thể dẫn những lượng nước rất khác nhau dù các thiết bị đo hiển thị cùng một giá trị. Hãy hình dung hai lòng sông như vậy ở một thị trấn giả định. Chỉ so sánh độ cao nước sẽ không cho biết lòng sông nào có thể cung cấp nhiều nước hơn cho một đơn vị sử dụng nước công nghiệp. Một phép đo có thể chính xác mà vẫn không đủ để trả lời câu hỏi người ta muốn đặt ra.",
          "sources": [
            "usgs-method",
            "usgs-qa"
          ]
        },
        {
          "id": "B",
          "en": "The first task at a monitoring station is to establish what its measurements refer to. A gauge reports height relative to a fixed datum, not necessarily the depth of the deepest part of the channel. Technicians may check the instrument against permanent benchmarks on land. These checks matter because a measuring structure can move or settle. Even if its electronic components continue to operate normally, a shift in its position could alter the readings. Recording the height at frequent intervals provides a detailed time series. However, the resulting record contains no direct observations of water velocity. It is therefore an essential input to a calculation rather than a complete description of the flow.",
          "vi": "Nhiệm vụ đầu tiên tại một trạm quan trắc là xác lập điểm tham chiếu của phép đo. Thiết bị đo báo độ cao so với một mốc chuẩn cố định, không nhất thiết là độ sâu tại phần sâu nhất của lòng sông. Kỹ thuật viên có thể kiểm tra thiết bị dựa trên các mốc cố định trên đất liền. Những kiểm tra này quan trọng vì kết cấu đo có thể dịch chuyển hoặc lún. Ngay cả khi các bộ phận điện tử vẫn hoạt động bình thường, sự thay đổi vị trí có thể làm thay đổi giá trị đo. Ghi độ cao ở những khoảng thời gian ngắn tạo ra chuỗi số liệu chi tiết theo thời gian. Tuy nhiên, chuỗi số liệu ấy không chứa phép quan trắc trực tiếp nào về vận tốc nước. Vì thế, nó là đầu vào thiết yếu cho phép tính chứ không phải mô tả hoàn chỉnh dòng chảy.",
          "sources": [
            "usgs-method"
          ]
        },
        {
          "id": "C",
          "en": "To obtain a separate estimate of discharge, a field team can divide the wetted cross-section into narrow subsections. For each subsection, the team uses width and depth to estimate its area and measures the velocity of the water. Multiplying the area by a representative velocity gives the contribution of that subsection to the total. The individual contributions are then added together. This procedure allows the team to account for variations in flow across the river instead of treating a reading taken near the bank as representative of the entire channel. An acoustic instrument can provide information about the movement of water at many points, although the choice of equipment depends on conditions at the site. No particular instrument eliminates the need to interpret what has actually been measured.",
          "vi": "Để có một ước tính lưu lượng độc lập, nhóm khảo sát thực địa có thể chia phần mặt cắt ngang ngập nước thành các phần nhỏ hẹp. Với mỗi phần, nhóm dùng chiều rộng và độ sâu để ước tính diện tích rồi đo vận tốc nước. Nhân diện tích với vận tốc đại diện cho phần đó sẽ cho biết phần đóng góp của nó vào tổng lưu lượng. Sau đó cộng các phần đóng góp riêng lẻ lại. Quy trình này giúp nhóm tính đến sự biến thiên của dòng chảy theo chiều ngang mặt cắt thay vì xem một số đo gần bờ là đại diện cho toàn bộ lòng sông. Thiết bị âm học có thể cung cấp thông tin về chuyển động của nước tại nhiều điểm, dù việc lựa chọn thiết bị phụ thuộc điều kiện tại địa điểm đo. Không có thiết bị cụ thể nào loại bỏ được nhu cầu diễn giải những gì thực sự đã được đo.",
          "sources": [
            "usgs-method"
          ]
        },
        {
          "id": "D",
          "en": "The field measurements have a second purpose. At each visit the team records the stage associated with its discharge estimate, forming a pair of values. Repeating the procedure under different flow conditions provides a collection of pairs. Analysts use these to construct a mathematical relationship known as a rating curve. Once the relationship has been established, the station can use its frequent measurements of stage to produce estimates of discharge between visits. Measurements at unusually low or high stages are particularly valuable because they extend the range over which the relationship is supported by observations. A smooth-looking curve is not, by itself, evidence that its predictions remain reliable beyond that range.",
          "vi": "Các phép đo thực địa còn có mục đích thứ hai. Trong mỗi lần khảo sát, nhóm ghi mực nước tương ứng với ước tính lưu lượng, tạo thành một cặp giá trị. Lặp lại quy trình dưới các điều kiện dòng chảy khác nhau tạo ra tập hợp các cặp. Chuyên viên phân tích dùng chúng để xây dựng quan hệ toán học gọi là đường quan hệ mực nước–lưu lượng. Khi quan hệ được thiết lập, trạm có thể dùng các phép đo mực nước thường xuyên để ước tính lưu lượng giữa các lần khảo sát. Các phép đo ở mực nước thấp hoặc cao bất thường đặc biệt có giá trị vì chúng mở rộng phạm vi mà mối quan hệ này có căn cứ từ các quan trắc thực tế. Bản thân một đường cong trông trơn tru không phải là bằng chứng rằng dự báo của nó vẫn đáng tin cậy bên ngoài phạm vi đó.",
          "sources": [
            "usgs-method",
            "usgs-curve"
          ]
        },
        {
          "id": "E",
          "en": "A difficulty arises when the channel itself changes. During a flood, erosion may remove material from its bed; at other times, sediment may accumulate. Vegetation and obstructions can also modify the way water passes through a section. The numerical relationship between height and flow may consequently change even though the gauge remains perfectly functional. Imagine a simplified example in which a flood deepens the central part of a river. Applying the old relationship without further checks might produce a misleading estimate of the flow. New field measurements can be compared with the established curve to see whether it requires adjustment. The curve is thus best understood as a description that must be maintained, rather than a permanent law that can be transferred unchanged to any river.",
          "vi": "Một khó khăn nảy sinh khi chính lòng sông thay đổi. Trong một trận lũ, xói mòn có thể cuốn vật liệu khỏi đáy sông; ở thời điểm khác, trầm tích có thể tích tụ. Thực vật và vật cản cũng có thể thay đổi cách nước đi qua một mặt cắt. Vì thế, quan hệ định lượng giữa mực nước và lưu lượng có thể thay đổi dù trạm đo vẫn hoạt động hoàn toàn bình thường. Hãy hình dung một ví dụ đơn giản hóa trong đó trận lũ làm sâu phần giữa sông. Áp dụng quan hệ cũ mà không kiểm tra thêm có thể cho một ước tính lưu lượng sai lệch. Các phép đo thực địa mới có thể được so sánh với đường cong đã thiết lập để xem có cần điều chỉnh không. Do đó, nên hiểu đường cong là một mô tả cần được duy trì thay vì một quy luật vĩnh viễn có thể chuyển nguyên vẹn sang bất cứ dòng sông nào.",
          "sources": [
            "usgs-method",
            "usgs-curve"
          ]
        },
        {
          "id": "F",
          "en": "For a person using published river data, the distinction between measurement and inference has practical consequences. Suppose, in an imagined planning exercise, two stations display the same number of decimal places. That similarity says little about whether their estimates of discharge are supported by equally good field evidence. One station may have recent observations covering the conditions of interest, while the other may be relying on a relationship that has not yet been tested after a major change in the channel. In the writer's view, a useful report would make such limitations visible instead of treating a neat numerical presentation as a guarantee of accuracy. The aim of monitoring should be to provide information whose reliability can be assessed, not merely to supply a continuous stream of numbers.",
          "vi": "Đối với người sử dụng dữ liệu sông đã công bố, sự khác biệt giữa phép đo và suy luận có những hệ quả thực tế. Giả sử trong một bài tập quy hoạch giả định, hai trạm hiển thị cùng số chữ số thập phân. Sự giống nhau ấy không nói được nhiều về việc các ước tính lưu lượng của chúng có được hỗ trợ bởi bằng chứng thực địa tốt như nhau hay không. Một trạm có thể có các quan trắc gần đây bao quát những điều kiện cần xem xét, trong khi trạm kia có thể dựa vào quan hệ chưa được kiểm tra sau một thay đổi lớn của lòng sông. Theo quan điểm tác giả, một báo cáo hữu ích sẽ làm rõ những giới hạn như vậy thay vì coi cách trình bày số liệu gọn gàng là sự bảo đảm về độ chính xác. Mục đích quan trắc nên là cung cấp thông tin có thể đánh giá độ tin cậy, không chỉ đơn thuần cung cấp một chuỗi số liệu liên tục.",
          "sources": [
            "usgs-method",
            "usgs-curve"
          ]
        }
      ],
      "groups": [
        {
          "type": "multi",
          "instruction": "Questions 1–2. Choose TWO letters, A–E. Each correct selection earns one mark; order does not matter.",
          "choose": 2,
          "prompt": "Which TWO statements about stage measurements are supported by the passage?",
          "options": {
            "A": "A stage record is sufficient to compare discharge between channels of different widths.",
            "B": "A gauge can continue operating even after its position has changed.",
            "C": "Frequent stage readings also provide direct measurements of changes in water velocity.",
            "D": "A gauge uses a defined height reference.",
            "E": "Stage readings are depths measured from the deepest point of the channel."
          }
        },
        {
          "type": "note",
          "instruction": "Questions 3–5. Complete the notes. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2,
          "heading": "Notes: monitoring the gauge"
        },
        {
          "type": "table",
          "instruction": "Questions 6–8. Complete the table. Choose ONE WORD from the passage for each answer.",
          "maxWords": 1,
          "heading": "Field discharge measurements"
        },
        {
          "type": "flow",
          "instruction": "Questions 9–11. Complete the flow chart. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2,
          "heading": "From field observations to routine estimates"
        },
        {
          "type": "bank",
          "instruction": "Questions 12–13. Complete the summary using the list of words A–E below. Choose the correct letter for each gap.",
          "heading": "Interpreting the published figures",
          "options": {
            "A": "permanent",
            "B": "uncertainty",
            "C": "identical",
            "D": "transferred",
            "E": "assessed"
          }
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "multi",
          "prompt": "Correct selection 1",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "Even if its electronic components continue to operate normally, a shift in its position could alter the readings."
          ],
          "explanation": "B đúng: thiết bị điện tử vẫn có thể hoạt động khi kết cấu đo dịch chuyển. A sai vì cùng mực nước có thể tương ứng với lưu lượng khác nhau (đoạn A); C sai vì chuỗi mực nước không đo trực tiếp vận tốc (đoạn B); E sai vì mực nước được đo so với mốc tham chiếu, không nhất thiết là độ sâu lớn nhất (đoạn B).",
          "paraphrase": "continue operating ↔ components continue to operate normally"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "multi",
          "prompt": "Correct selection 2",
          "answer": "D",
          "paragraph": "B",
          "evidence": [
            "A gauge reports height relative to a fixed datum, not necessarily the depth of the deepest part of the channel."
          ],
          "explanation": "D đúng: gauge reports height relative to a fixed datum. B cũng đúng theo đoạn B. A nhầm mực nước với lưu lượng, C nhầm dữ liệu đầu vào với phép đo vận tốc, E nhầm mốc tham chiếu với đáy sâu nhất.",
          "paraphrase": "defined height reference ↔ fixed datum"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "note",
          "prompt": "Reference checks: use ____ on land",
          "answer": "permanent benchmarks",
          "paragraph": "B",
          "evidence": [
            "Technicians may check the instrument against permanent benchmarks on land."
          ],
          "explanation": "Reference checks định vị câu Technicians may check the instrument against permanent benchmarks on land. Điền permanent benchmarks hoặc benchmarks, đều giữ ý mốc kiểm tra và không quá hai từ. Fixed datum là mốc tham chiếu của độ cao, không phải cụm được nêu cho thao tác kiểm tra này.",
          "paraphrase": "reference checks ↔ check the instrument against",
          "acceptedAnswers": [
            "benchmarks"
          ]
        },
        {
          "id": "q04",
          "number": 4,
          "type": "note",
          "prompt": "Possible movement of the ____ can distort readings",
          "answer": "measuring structure",
          "paragraph": "B",
          "evidence": [
            "These checks matter because a measuring structure can move or settle."
          ],
          "explanation": "Movement tương ứng move or settle. Đoạn B nêu measuring structure có thể dịch chuyển hoặc lún; điền measuring structure hoặc structure. Electronic components vẫn có thể hoạt động bình thường, nên không phải thứ được nêu là dịch chuyển.",
          "paraphrase": "movement ↔ move or settle",
          "acceptedAnswers": [
            "structure"
          ]
        },
        {
          "id": "q05",
          "number": 5,
          "type": "note",
          "prompt": "What the time series lacks: direct measurements of ____",
          "answer": "water velocity",
          "paragraph": "B",
          "evidence": [
            "However, the resulting record contains no direct observations of water velocity."
          ],
          "explanation": "Lacks tương ứng contains no direct observations. Đoạn B nêu water velocity; velocity cũng được chấp nhận, không quá hai từ. Đừng nhầm chuỗi mực nước đo trực tiếp với vận tốc hay lưu lượng được suy ra.",
          "paraphrase": "lacks ↔ contains no direct observations",
          "acceptedAnswers": [
            "velocity"
          ]
        },
        {
          "id": "q06",
          "number": 6,
          "type": "table",
          "prompt": "Subsection | dimensions recorded: width and ____",
          "answer": "depth",
          "paragraph": "C",
          "evidence": [
            "For each subsection, the team uses width and depth to estimate its area and measures the velocity of the water."
          ],
          "explanation": "Bảng hỏi kích thước để ước tính diện tích từng phần mặt cắt. Đoạn C nêu width and depth. Điền depth (một từ), không điền velocity vì vận tốc được đo riêng để tính lưu lượng.",
          "paraphrase": "dimensions recorded ↔ width and depth"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "table",
          "prompt": "Subsection | area multiplied by representative ____",
          "answer": "velocity",
          "paragraph": "C",
          "evidence": [
            "Multiplying the area by a representative velocity gives the contribution of that subsection to the total."
          ],
          "explanation": "Đoạn C nói multiplying the area by a representative velocity. Điền velocity (một từ); diện tích nhân vận tốc đại diện cho lưu lượng của phần mặt cắt đó.",
          "paraphrase": "multiplied by ↔ multiplying ... by"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "table",
          "prompt": "Whole channel | add individual ____",
          "answer": "contributions",
          "paragraph": "C",
          "evidence": [
            "The individual contributions are then added together."
          ],
          "explanation": "Đoạn C nêu the individual contributions are then added together. Điền contributions, giữ số nhiều và giới hạn một từ. Đây là các phần lưu lượng được cộng, không chỉ cộng diện tích hoặc vận tốc.",
          "paraphrase": "add individual ↔ added together"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "flow",
          "prompt": "Record associated stage and discharge at each visit to form a ____ of values",
          "answer": "pair",
          "paragraph": "D",
          "evidence": [
            "At each visit the team records the stage associated with its discharge estimate, forming a pair of values."
          ],
          "explanation": "Đoạn D nói mỗi lần khảo sát ghi mực nước tương ứng với ước tính lưu lượng, forming a pair of values. Điền pair; đề đã có a và of values nên không lặp lại.",
          "paraphrase": "form ↔ forming"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "flow",
          "prompt": "Use observations under different conditions to build a ____",
          "answer": "rating curve",
          "paragraph": "D",
          "evidence": [
            "Analysts use these to construct a mathematical relationship known as a rating curve."
          ],
          "explanation": "Build tương ứng construct. Các cặp giá trị ở nhiều điều kiện dòng chảy tạo nên rating curve (hai từ), quan hệ mực nước–lưu lượng. Không nhầm với chính các cặp quan sát dùng để dựng đường.",
          "paraphrase": "build ↔ construct"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "flow",
          "prompt": "Between visits, apply the relationship to frequent measurements of ____",
          "answer": "stage",
          "paragraph": "D",
          "evidence": [
            "Once the relationship has been established, the station can use its frequent measurements of stage to produce estimates of discharge between visits."
          ],
          "explanation": "Đoạn D nói dùng frequent measurements of stage để ước tính discharge giữa các lần khảo sát. Điền stage (đầu vào đo thường xuyên), không điền discharge (đại lượng được ước tính).",
          "paraphrase": "apply relationship ↔ use frequent measurements ... to produce estimates"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "bank",
          "prompt": "A report should expose ____ rather than conceal limitations behind polished numbers.",
          "answer": "B",
          "paragraph": "F",
          "evidence": [
            "In the writer's view, a useful report would make such limitations visible instead of treating a neat numerical presentation as a guarantee of accuracy."
          ],
          "explanation": "Chọn B (uncertainty): expose uncertainty diễn đạt ý make such limitations visible. Permanent, identical, transferred và assessed không phải danh từ phù hợp ở vị trí này. Đây là chọn từ trong danh sách, không bắt buộc từ nguyên văn trong bài.",
          "paraphrase": "expose uncertainty ↔ make limitations visible"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "bank",
          "prompt": "The reliability of the information should be capable of being ____.",
          "answer": "E",
          "paragraph": "F",
          "evidence": [
            "The aim of monitoring should be to provide information whose reliability can be assessed, not merely to supply a continuous stream of numbers."
          ],
          "explanation": "Chọn E (assessed): capable of being assessed tương ứng can be assessed, nói về độ tin cậy cần đánh giá được. Transferred có thể đứng sau being nhưng không phù hợp nghĩa; các từ khác không tạo được ý tương đương.",
          "paraphrase": "capable of being assessed ↔ can be assessed"
        }
      ],
      "vocabulary": [
        {
          "word": "discharge",
          "meaning": "lưu lượng",
          "context": "discharge describes a volume"
        },
        {
          "word": "datum",
          "meaning": "mốc chuẩn tham chiếu",
          "context": "relative to a fixed datum"
        },
        {
          "word": "benchmark",
          "meaning": "mốc kiểm tra cố định",
          "context": "permanent benchmarks on land"
        },
        {
          "word": "cross-section",
          "meaning": "mặt cắt ngang",
          "context": "the wetted cross-section"
        },
        {
          "word": "representative",
          "meaning": "có tính đại diện",
          "context": "a representative velocity"
        },
        {
          "word": "rating curve",
          "meaning": "đường quan hệ mực nước–lưu lượng",
          "context": "known as a rating curve"
        },
        {
          "word": "erosion",
          "meaning": "xói mòn",
          "context": "erosion may remove material"
        },
        {
          "word": "inference",
          "meaning": "suy luận từ dữ liệu",
          "context": "measurement and inference"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-007",
      "revision": 2,
      "title": "The price of seeing the original",
      "topic": "Cultural heritage · Museum conservation",
      "status": "pilot-reviewed",
      "difficulty": "Intermediate–advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition, grounded in CCI educational guidance and a Smithsonian search excerpt. Examples in B, D and E are hypothetical; ethical and planning advice is editorial. Not an official IELTS text.",
      "sources": [
        {
          "id": "cci-light",
          "title": "Canadian Conservation Institute — Light, ultraviolet and infrared",
          "url": "https://www.canada.ca/en/conservation-institute/services/agents-deterioration/light.html",
          "scope": "Cumulative light dose, variability in sensitivity and visibility; page inspected"
        },
        {
          "id": "cci-paper",
          "title": "Canadian Conservation Institute — Caring for paper objects",
          "url": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/paper-objects.html",
          "scope": "Display rotation, sensors, exposure logs and reproductions; page inspected"
        },
        {
          "id": "smithsonian",
          "title": "Smithsonian National Postal Museum — To Rotate or Not to Rotate?",
          "url": "https://postalmuseum.si.edu/to-rotate-or-not-to-rotate",
          "scope": "Rotation may require changed exhibit descriptions; indexed excerpt checked"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A museum that places a delicate drawing in a darkened room may seem to be failing in its duty to the public. A visitor who has travelled a considerable distance wants to inspect the work, not simply to discover that it has been protected from view. Yet exhibiting some objects involves consuming part of the resource that gives them their value. Exposure to light can alter sensitive colourants and the effects accumulate. A rest in darkness cannot undo fading that has already occurred. Unlike a mechanical fault in a display cabinet, the loss of an original colour cannot normally be repaired by replacing a component. Conservation therefore involves a conflict between access in the present and access to a substantially intact object in the future.",
          "vi": "Một bảo tàng đặt bức tranh vẽ dễ hư tổn trong căn phòng tối có vẻ như không làm tròn trách nhiệm với công chúng. Một khách tham quan đã đi một quãng đường xa muốn quan sát tác phẩm chứ không chỉ để biết rằng nó đã được bảo quản mà không thể xem. Tuy nhiên, việc trưng bày một số hiện vật đồng nghĩa với việc tiêu hao một phần nguồn lực tạo nên giá trị của chúng. Tiếp xúc với ánh sáng có thể làm biến đổi các chất tạo màu nhạy sáng và tác động tích lũy theo thời gian. Một khoảng thời gian bảo quản trong bóng tối không thể đảo ngược sự phai màu đã xảy ra. Không giống trục trặc cơ học của tủ trưng bày, sự mất màu nguyên bản thường không thể khắc phục bằng cách thay một linh kiện. Do đó, bảo tồn liên quan đến sự xung đột giữa khả năng tiếp cận ở hiện tại và khả năng tiếp cận hiện vật còn tương đối nguyên vẹn trong tương lai.",
          "sources": [
            "cci-light",
            "cci-paper"
          ]
        },
        {
          "id": "B",
          "en": "One way to plan exhibitions is to consider not just brightness but the duration of illumination. The amount of visible light reaching a surface per unit area is expressed in lux. For a constant light level, multiplying the level by the exposure time in hours gives a quantity expressed in lux hours. Consider an imaginary gallery where the same drawing could be illuminated at 60 lux for five hours or at 30 lux for ten hours. Both arrangements would contribute the same numerical dose of 300 lux hours. This arithmetic is useful for budgeting exposure, but it cannot alone establish how much a particular drawing will fade. Its materials and their sensitivity must be considered, and a different spectral composition of the light can complicate comparison.",
          "vi": "Một cách lập kế hoạch triển lãm là xem xét không chỉ độ sáng mà cả thời gian chiếu sáng. Độ rọi của ánh sáng khả kiến trên bề mặt được biểu thị bằng lux. Với mức chiếu sáng không đổi, nhân mức đó với thời gian tiếp xúc tính bằng giờ cho ra đại lượng biểu thị bằng lux-giờ. Hãy xét một phòng trưng bày giả định, nơi cùng bức tranh có thể được chiếu sáng ở mức 60 lux trong năm giờ hoặc 30 lux trong mười giờ. Hai cách bố trí đều tạo ra liều chiếu sáng tính được là 300 lux-giờ. Phép tính này hữu ích để lập kế hoạch giới hạn mức phơi sáng, nhưng riêng nó không thể xác định bức tranh cụ thể sẽ phai đến mức nào. Cần xem xét vật liệu và độ nhạy của chúng, và thành phần phổ ánh sáng khác nhau có thể khiến việc so sánh phức tạp hơn.",
          "sources": [
            "cci-light"
          ]
        },
        {
          "id": "C",
          "en": "It would be tempting to introduce a single rule requiring every room to use the lowest practicable level of illumination. However, the ability to distinguish details varies with the characteristics of the object and of the observer. A dark image containing subtle differences in tone can be more difficult to examine than a strongly contrasting pattern. Older viewers may also need brighter conditions to perceive the same detail. Sudden movement from a brightly lit corridor into a dim gallery can impose a further obstacle because visual adaptation takes time. The problem is therefore not merely to decide how many lux are permissible. Museums must also consider whether their arrangement allows the available light to be used effectively by the people for whom the exhibition was designed.",
          "vi": "Có thể người ta muốn đưa ra một quy định duy nhất buộc mọi phòng sử dụng mức chiếu sáng thấp nhất có thể áp dụng trong thực tế. Tuy nhiên, khả năng phân biệt chi tiết thay đổi tùy theo đặc điểm của hiện vật và người quan sát. Một hình ảnh tối với khác biệt sắc độ tinh tế có thể khó quan sát hơn một hình có độ tương phản mạnh. Người xem lớn tuổi cũng có thể cần điều kiện sáng hơn để nhận biết cùng chi tiết. Việc đột ngột di chuyển từ hành lang sáng vào phòng trưng bày tối có thể tạo thêm trở ngại vì sự thích nghi thị giác cần thời gian. Vì vậy, vấn đề không đơn thuần là quyết định được phép dùng bao nhiêu lux. Bảo tàng còn phải xem cách bố trí có cho phép những người mà triển lãm hướng tới tận dụng hiệu quả lượng ánh sáng sẵn có hay không.",
          "sources": [
            "cci-light"
          ]
        },
        {
          "id": "D",
          "en": "One approach is exhibition rotation. Instead of leaving a particular work in the same case throughout a long exhibition, a curator can periodically substitute another object with a related theme. Such a system reduces the exposure of an individual item if it spends the intervening period in protected storage. It also allows a larger selection of the collection to become visible over time. The approach nevertheless creates work beyond the physical movement of objects. In an imagined exhibition of historical letters, a replacement might illustrate a different event, requiring the accompanying explanation to be rewritten. An exhibition that rotates items must communicate clearly which originals can be seen at any particular time.",
          "vi": "Một cách tiếp cận là luân phiên trưng bày. Thay vì để một tác phẩm cụ thể trong cùng tủ suốt triển lãm dài ngày, người phụ trách có thể định kỳ thay bằng hiện vật khác có chủ đề liên quan. Hệ thống như vậy giảm mức phơi sáng của từng hiện vật nếu nó được bảo quản an toàn trong khoảng thời gian xen giữa. Nó cũng cho phép nhiều hiện vật hơn trong bộ sưu tập được nhìn thấy theo thời gian. Dù vậy, cách này tạo thêm công việc ngoài việc di chuyển hiện vật. Trong triển lãm giả định về thư từ lịch sử, hiện vật thay thế có thể minh họa sự kiện khác, đòi hỏi phải viết lại lời thuyết minh kèm theo. Triển lãm luân phiên hiện vật phải thông báo rõ những bản gốc nào có thể xem tại từng thời điểm.",
          "sources": [
            "cci-paper",
            "smithsonian"
          ]
        },
        {
          "id": "E",
          "en": "A second approach is to limit the hours during which a displayed object is actually illuminated. A motion detector can activate a lamp when someone approaches a case, allowing the object to remain unlit when the area is empty. This need not alter the brightness experienced during an individual visit, although the overall light dose depends on how often the device is activated. In a hypothetical quiet study gallery the savings might be substantial; in a crowded gallery the lamp might remain on for nearly the whole day. Institutions wishing to assess the success of this policy should therefore record actual operating time rather than merely count the number of sensors that have been installed.",
          "vi": "Cách tiếp cận thứ hai là giới hạn số giờ hiện vật trưng bày thực sự được chiếu sáng. Cảm biến chuyển động có thể bật đèn khi ai đó đến gần tủ, giúp hiện vật không bị chiếu sáng khi khu vực vắng người. Điều này không nhất thiết làm thay đổi độ sáng mà khách trải nghiệm trong một lần tham quan, dù tổng liều sáng phụ thuộc vào tần suất thiết bị được kích hoạt. Trong phòng trưng bày phục vụ nghiên cứu yên tĩnh trong ví dụ giả định, mức giảm liều chiếu sáng có thể đáng kể; tại phòng đông khách, đèn có thể bật gần như cả ngày. Vì vậy, các tổ chức muốn đánh giá thành công của chính sách nên ghi thời gian hoạt động thực tế thay vì chỉ đếm số cảm biến đã được lắp.",
          "sources": [
            "cci-paper"
          ]
        },
        {
          "id": "F",
          "en": "A third possibility is the use of a facsimile, a reproduction that allows the original to remain in storage. A carefully produced copy can provide access to the arrangement of the text or the general appearance of an image without illuminating the historic object. It is not a complete replacement for the original, particularly when a researcher needs to inspect the physical material rather than its depicted content. In the author's view, the ethical merit of this approach depends partly on clear identification: visitors should not be encouraged to mistake the copy for the historic artefact. No single policy will suit all exhibitions. A museum should make choices in the light of both the vulnerability of its objects and the kind of access it intends to provide.",
          "vi": "Khả năng thứ ba là sử dụng bản sao tái hiện nguyên bản, một bản tái tạo cho phép giữ bản gốc trong kho. Một bản sao được chế tác cẩn thận có thể giúp tiếp cận cách bố trí văn bản hoặc hình thức chung của hình ảnh mà không phải chiếu sáng hiện vật lịch sử. Nó không thể thay thế hoàn toàn bản gốc, đặc biệt khi nhà nghiên cứu cần khảo sát chất liệu thực tế của hiện vật thay vì nội dung được thể hiện. Theo quan điểm tác giả, giá trị đạo đức của cách này một phần phụ thuộc vào việc nhận diện rõ ràng: không nên khiến khách tham quan nhầm bản sao với hiện vật lịch sử. Không có chính sách duy nhất phù hợp mọi triển lãm. Bảo tàng nên cân nhắc cả mức dễ hư tổn của hiện vật và loại hình tiếp cận mà mình muốn cung cấp khi lựa chọn.",
          "sources": [
            "cci-paper",
            "cci-light"
          ]
        }
      ],
      "groups": [
        {
          "type": "headings",
          "instruction": "Questions 1–4. Choose the correct heading for paragraphs A, B, C and F from the list i–vi. Do not use a heading more than once.",
          "options": {
            "i": "Making scarce illumination work for different viewers",
            "ii": "A substitute with benefits and limits",
            "iii": "The competing claims of present and future audiences",
            "iv": "Rotating exhibits to distribute exposure across a collection",
            "v": "Combining intensity and duration to plan exposure",
            "vi": "Reducing exposure by controlling when lamps operate"
          }
        },
        {
          "type": "features",
          "instruction": "Questions 5–8. Match each statement with the conservation approach A–C. You may use any letter more than once.",
          "options": {
            "A": "Exhibition rotation",
            "B": "Lighting activated by visitors",
            "C": "Display of a facsimile"
          }
        },
        {
          "type": "short",
          "instruction": "Questions 9–13. Answer the questions using NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "headings",
          "prompt": "Paragraph A",
          "answer": "iii",
          "paragraph": "A",
          "evidence": [
            "Conservation therefore involves a conflict between access in the present and access to a substantially intact object in the future."
          ],
          "explanation": "iii bao quát mâu thuẫn giữa tiếp cận hiện tại và bảo tồn cho tương lai. iv và vi là các phương án giảm phơi sáng ở D–E, không phải vấn đề trung tâm của A; v thuộc cách tính liều ở B.",
          "paraphrase": "competing claims ↔ conflict between access in the present and access ... in the future"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "headings",
          "prompt": "Paragraph B",
          "answer": "v",
          "paragraph": "B",
          "evidence": [
            "One way to plan exhibitions is to consider not just brightness but the duration of illumination."
          ],
          "explanation": "v bao quát việc kết hợp độ sáng với thời lượng và giới hạn của phép tính. vi mô tả phương pháp bật/tắt đèn ở E; đoạn B chưa đề xuất dùng cảm biến. i nói về nhu cầu thị giác ở C.",
          "paraphrase": "intensity and duration ↔ brightness ... duration of illumination"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "headings",
          "prompt": "Paragraph C",
          "answer": "i",
          "paragraph": "C",
          "evidence": [
            "Museums must also consider whether their arrangement allows the available light to be used effectively by the people for whom the exhibition was designed."
          ],
          "explanation": "i bao quát việc sử dụng ánh sáng hữu hạn có hiệu quả cho các nhóm người xem khác nhau. v là cách tính liều ở B; vi là cách kiểm soát thời gian bật đèn ở E, không phải khả năng nhìn chi tiết.",
          "paraphrase": "make ... work ↔ be used effectively"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "headings",
          "prompt": "Paragraph F",
          "answer": "ii",
          "paragraph": "F",
          "evidence": [
            "It is not a complete replacement for the original, particularly when a researcher needs to inspect the physical material rather than its depicted content."
          ],
          "explanation": "ii bao quát lợi ích của bản sao và giới hạn khi cần tiếp cận vật liệu gốc. iv và vi giảm phơi sáng nhưng vẫn trưng bày bản gốc; đoạn F tập trung vào bản sao và việc ghi nhãn trung thực.",
          "paraphrase": "substitute ↔ reproduction; limits ↔ not a complete replacement"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "features",
          "prompt": "May require changes to the written information accompanying the display.",
          "answer": "A",
          "paragraph": "D",
          "evidence": [
            "In an imagined exhibition of historical letters, a replacement might illustrate a different event, requiring the accompanying explanation to be rewritten."
          ],
          "explanation": "A. Đoạn D: thay thư bằng thư nói về sự kiện khác nên phần thuyết minh có thể phải viết lại. May require tương ứng với might ... requiring; không phải mọi lần luân phiên đều bắt buộc viết lại. B kiểm soát thời gian bật đèn, C dùng bản sao.",
          "paraphrase": "written information ↔ accompanying explanation"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "features",
          "prompt": "May offer little saving in a space that is continually busy.",
          "answer": "B",
          "paragraph": "E",
          "evidence": [
            "In a hypothetical quiet study gallery the savings might be substantial; in a crowded gallery the lamp might remain on for nearly the whole day."
          ],
          "explanation": "B. Đoạn E: khi phòng liên tục đông khách, đèn có thể bật gần cả ngày, nên ít giảm liều chiếu sáng. Saving ở đây là giảm mức phơi sáng, không phải tiết kiệm chi phí. A và C không dựa vào tần suất kích hoạt cảm biến.",
          "paraphrase": "continually busy ↔ crowded; little saving ↔ lamp ... on for nearly the whole day"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "features",
          "prompt": "Requires honesty about the status of the item on view.",
          "answer": "C",
          "paragraph": "F",
          "evidence": [
            "In the author's view, the ethical merit of this approach depends partly on clear identification: visitors should not be encouraged to mistake the copy for the historic artefact."
          ],
          "explanation": "C. Đoạn F yêu cầu nhận diện rõ bản sao để khách không nhầm là hiện vật lịch sử. A cũng cần thông báo hiện vật nào đang có mặt, nhưng status of the item on view hỏi tính bản gốc hay bản sao.",
          "paraphrase": "honesty about status ↔ clear identification"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "features",
          "prompt": "Can increase the variety of actual collection items that are displayed over a period.",
          "answer": "A",
          "paragraph": "D",
          "evidence": [
            "It also allows a larger selection of the collection to become visible over time."
          ],
          "explanation": "A. Đoạn D nêu a larger selection of the collection: luân phiên giúp nhiều hiện vật gốc khác nhau được xem theo thời gian. C trưng bày bản sao, không làm tăng số hiện vật gốc được trưng bày; B chỉ thay đổi thời gian chiếu sáng.",
          "paraphrase": "increase the variety ↔ a larger selection"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "short",
          "prompt": "In what unit is the level of light reaching a surface expressed?",
          "answer": "lux",
          "paragraph": "B",
          "evidence": [
            "The amount of visible light reaching a surface per unit area is expressed in lux."
          ],
          "explanation": "Đơn vị độ rọi là lux, không phải lux hours (liều sáng tích lũy).",
          "paraphrase": "unit ... level ↔ expressed in"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "short",
          "prompt": "What process takes time when people enter a dim gallery from a bright corridor?",
          "answer": "visual adaptation",
          "paragraph": "C",
          "evidence": [
            "Sudden movement from a brightly lit corridor into a dim gallery can impose a further obstacle because visual adaptation takes time."
          ],
          "explanation": "visual adaptation (hai từ), hoặc adaptation theo biến thể đã chấp nhận. Đoạn C nói quá trình thích nghi của mắt cần thời gian khi đi từ sáng vào tối; câu hỏi hỏi quá trình, không hỏi địa điểm hay mức lux.",
          "paraphrase": "enter ... from ↔ movement from ... into",
          "acceptedAnswers": [
            "adaptation"
          ]
        },
        {
          "id": "q11",
          "number": 11,
          "type": "short",
          "prompt": "What might the replacement letter illustrate in the imaginary exhibition?",
          "answer": "different event",
          "paragraph": "D",
          "evidence": [
            "In an imagined exhibition of historical letters, a replacement might illustrate a different event, requiring the accompanying explanation to be rewritten."
          ],
          "explanation": "different event: cụm hai từ nguyên văn từ D. Mạo từ a trong a different event sẽ làm đáp án vượt giới hạn TWO WORDS. Không điền historical letters vì đó là loại hiện vật, không phải điều thư thay thế minh họa.",
          "paraphrase": "replacement letter ↔ a replacement"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "short",
          "prompt": "What device can switch on illumination when a visitor approaches?",
          "answer": "motion detector",
          "paragraph": "E",
          "evidence": [
            "A motion detector can activate a lamp when someone approaches a case, allowing the object to remain unlit when the area is empty."
          ],
          "explanation": "motion detector (hai từ). Đoạn E: thiết bị phát hiện chuyển động kích hoạt đèn khi có người đến gần; lamp là thiết bị được bật, không phải thiết bị kích hoạt.",
          "paraphrase": "switch on illumination ↔ activate a lamp"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "short",
          "prompt": "What might a researcher need to examine instead of the content shown in a reproduction?",
          "answer": "physical material",
          "paragraph": "F",
          "evidence": [
            "It is not a complete replacement for the original, particularly when a researcher needs to inspect the physical material rather than its depicted content."
          ],
          "explanation": "physical material (hai từ), hoặc material theo biến thể đã chấp nhận. Rather than nối hai đối tượng đối lập: chất liệu vật lý của hiện vật và nội dung được thể hiện; depicted content là vế bị loại.",
          "paraphrase": "examine ↔ inspect; content shown ↔ depicted content",
          "acceptedAnswers": [
            "material"
          ]
        }
      ],
      "vocabulary": [
        {
          "word": "colourant",
          "meaning": "chất tạo màu",
          "context": "sensitive colourants"
        },
        {
          "word": "intact",
          "meaning": "nguyên vẹn",
          "context": "a substantially intact object"
        },
        {
          "word": "illumination",
          "meaning": "sự chiếu sáng",
          "context": "duration of illumination"
        },
        {
          "word": "dose",
          "meaning": "liều tiếp xúc tích lũy",
          "context": "the same numerical dose"
        },
        {
          "word": "spectral composition",
          "meaning": "thành phần phổ",
          "context": "a different spectral composition"
        },
        {
          "word": "substitute",
          "meaning": "thay thế",
          "context": "substitute another object"
        },
        {
          "word": "facsimile",
          "meaning": "bản sao mô phỏng",
          "context": "use of a facsimile"
        },
        {
          "word": "vulnerability",
          "meaning": "mức dễ hư tổn",
          "context": "vulnerability of its objects"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-008",
      "revision": 2,
      "title": "What an inflation figure can and cannot tell us",
      "topic": "Economics · Measurement",
      "status": "pilot-reviewed",
      "difficulty": "Intermediate–advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition; source facts checked against the listed public agency pages. Numerical scenarios and design recommendations are illustrative or editorial, not reported research. Not an official IELTS text.",
      "sources": [
        {
          "id": "bls-faq",
          "title": "BLS — Consumer Price Index Frequently Asked Questions",
          "url": "https://www.bls.gov/cpi/questions-and-answers.htm",
          "scope": "Definition, expenditure survey, sampling, cost-of-living distinction"
        },
        {
          "id": "bls-personal",
          "title": "BLS — Why the Published Averages Don’t Always Match an Individual’s Inflation Experience",
          "url": "https://www.bls.gov/cpi/factsheets/averages-and-individual-experiences-differ.htm",
          "scope": "Expenditure weights and differences between individual and aggregate experience"
        },
        {
          "id": "bls-quality",
          "title": "BLS — Quality Adjustment in the CPI",
          "url": "https://www.bls.gov/cpi/quality-adjustment/",
          "scope": "Replacement products and estimated quality adjustment"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A newspaper headline may announce that inflation has slowed, yet a shopper returning to a supermarket may find that the bill is higher than it was a month earlier. There is no necessary contradiction between these observations. A decline in a positive rate of inflation means that prices are still rising, but at a slower pace. The distinction between a price level and its rate of change is crucial. Moreover, an inflation figure is not normally constructed by following the purchases of a single household. In the United States, the Bureau of Labor Statistics produces consumer price indexes designed to represent price movements for defined populations of urban consumers. Such a measure answers a question about changes over time rather than providing a complete account of the economic circumstances of every person.",
          "vi": "Một tít báo có thể thông báo rằng lạm phát đã chậm lại, nhưng một người mua sắm quay lại siêu thị có thể thấy hóa đơn cao hơn một tháng trước. Hai quan sát này không nhất thiết mâu thuẫn. Khi tỷ lệ lạm phát giảm nhưng vẫn dương, giá vẫn tăng, nhưng với tốc độ chậm hơn. Sự phân biệt giữa mức giá và tốc độ thay đổi của nó rất quan trọng. Hơn nữa, một chỉ số lạm phát thường không được xây dựng bằng cách theo dõi các khoản mua sắm của một hộ gia đình duy nhất. Tại Hoa Kỳ, Cục Thống kê Lao động xây dựng các chỉ số giá tiêu dùng nhằm phản ánh biến động giá của những nhóm dân cư đô thị được xác định. Thước đo như vậy trả lời câu hỏi về sự thay đổi theo thời gian thay vì cung cấp mô tả đầy đủ về hoàn cảnh kinh tế của từng người.",
          "sources": [
            "bls-faq"
          ]
        },
        {
          "id": "B",
          "en": "An index that gave identical importance to every item would be easy to explain but would fail to represent the relative importance of different purchases. The American consumer price index draws on information about household expenditure to assign weights to categories. Consider a deliberately simplified basket containing only rent and fruit. Suppose rent accounts for four fifths of the original expenditure. If rent rises by five per cent while fruit rises by ten per cent, the larger percentage rise does not make fruit the larger contributor to the change in the total cost of this basket. The rent increase adds four percentage points to the total and the fruit increase adds two. The example is a teaching device, not a description of the full official calculation. It illustrates why the size of a price rise cannot by itself establish its influence on an aggregate index.",
          "vi": "Một chỉ số gán tầm quan trọng giống nhau cho mọi mặt hàng sẽ dễ giải thích nhưng không phản ánh được tầm quan trọng tương đối của các khoản mua khác nhau. Chỉ số giá tiêu dùng Hoa Kỳ dựa vào thông tin chi tiêu hộ gia đình để gán trọng số cho các nhóm. Hãy xét một giỏ hàng được đơn giản hóa có chủ đích, chỉ gồm tiền thuê nhà và trái cây. Giả sử tiền thuê chiếm bốn phần năm chi tiêu ban đầu. Nếu tiền thuê tăng 5% trong khi trái cây tăng 10%, mức tăng theo phần trăm lớn hơn không khiến trái cây đóng góp nhiều hơn vào sự thay đổi tổng chi phí của giỏ này. Mức tăng tiền thuê đóng góp bốn điểm phần trăm vào tỷ lệ tăng tổng chi phí, còn trái cây đóng góp hai điểm phần trăm. Ví dụ này là công cụ giảng dạy, không phải mô tả toàn bộ cách tính chính thức. Nó minh họa vì sao chỉ riêng mức tăng giá không thể xác định ảnh hưởng của nó lên một chỉ số tổng hợp.",
          "sources": [
            "bls-faq",
            "bls-personal"
          ]
        },
        {
          "id": "C",
          "en": "The collection of price observations presents a separate problem. Even a well-designed index cannot depend on recording every transaction in the economy. Statistical sampling is used to obtain information from selected locations, businesses and products. This does not mean that whatever happens to be available to an investigator becomes a representative observation. The selection process is organised to reflect the market that the index intends to describe. A price collector may also encounter a difficulty that has nothing to do with the number of observations: a product that was available during the previous collection period may have disappeared. Repeating exactly the same comparison then becomes impossible. The problem calls for a decision about the relationship between the old product and its replacement, rather than simply a larger sample of prices for unrelated goods.",
          "vi": "Việc thu thập các quan sát về giá đặt ra một vấn đề riêng. Ngay cả một chỉ số được thiết kế tốt cũng không thể dựa vào việc ghi nhận mọi giao dịch trong nền kinh tế. Lấy mẫu thống kê được sử dụng để thu thập thông tin từ những địa điểm, doanh nghiệp và sản phẩm được lựa chọn. Điều này không có nghĩa là bất cứ thứ gì sẵn có đối với người điều tra đều trở thành một quan sát mang tính đại diện. Quy trình lựa chọn được tổ chức để phản ánh thị trường mà chỉ số định mô tả. Nhân viên thu thập số liệu giá cũng có thể gặp một khó khăn không liên quan đến số lượng quan sát: một sản phẩm có mặt trong kỳ thu thập trước có thể đã biến mất. Khi đó việc lặp lại chính xác phép so sánh trở nên bất khả thi. Vấn đề đòi hỏi quyết định về mối quan hệ giữa sản phẩm cũ và sản phẩm thay thế, chứ không đơn thuần là lấy thêm nhiều mức giá của các hàng hóa không liên quan.",
          "sources": [
            "bls-faq",
            "bls-quality"
          ]
        },
        {
          "id": "D",
          "en": "Imagine that a model of a household appliance is replaced by one with improved features. Its higher selling price might reflect both a genuine price increase and an improvement in what the buyer receives. An index seeking to track price changes at comparable quality needs some way of separating these two elements. One technique estimates the value of changed product characteristics and adjusts the price comparison accordingly. This is not equivalent to deducting the entire difference between the two prices. Nor does the existence of a technique guarantee that the value of an improvement can be established without uncertainty. I would argue that the most informative explanation of such an adjustment makes its purpose and assumptions visible, rather than suggesting that a methodological decision is unnecessary.",
          "vi": "Hãy tưởng tượng một mẫu thiết bị gia dụng được thay thế bằng mẫu có tính năng cải tiến. Giá bán cao hơn của nó có thể phản ánh cả mức tăng giá thực sự lẫn sự cải thiện về những gì người mua nhận được. Một chỉ số muốn theo dõi biến động giá ở chất lượng tương đương cần có cách tách hai yếu tố này. Một kỹ thuật ước tính giá trị của các đặc tính sản phẩm đã thay đổi và điều chỉnh phép so sánh giá tương ứng. Điều này không đồng nghĩa với việc trừ đi toàn bộ chênh lệch giữa hai mức giá. Sự tồn tại của một kỹ thuật cũng không bảo đảm rằng giá trị của sự cải tiến có thể được xác định mà không có bất định. Tôi cho rằng cách giải thích hữu ích nhất về sự điều chỉnh như vậy là làm rõ mục đích và các giả định của nó, thay vì gợi ý rằng quyết định về phương pháp tính là không cần thiết.",
          "sources": [
            "bls-quality"
          ]
        },
        {
          "id": "E",
          "en": "A national average may conceal substantial differences between households even when the observations underlying it are accurate. Two hypothetical families may shop in the same stores and encounter identical price increases for each product, but the family that devotes a larger share of its budget to a rapidly rising category will face a different change in its overall expenses. This discrepancy need not reveal a fault in the national figure. The two calculations use different expenditure patterns. Nevertheless, a person trying to decide how much money to reserve for the next year would be poorly served by assuming that the national index must exactly predict the change in that person's budget. In my view, the appropriate response is to retain the common statistical measure while recognising when a more individual calculation is needed.",
          "vi": "Một mức trung bình quốc gia có thể che khuất những khác biệt đáng kể giữa các hộ gia đình ngay cả khi các quan sát làm cơ sở cho nó là chính xác. Hai gia đình giả định có thể mua hàng ở cùng các cửa hàng và gặp mức tăng giá giống nhau đối với từng sản phẩm, nhưng gia đình dành tỷ trọng ngân sách lớn hơn cho một nhóm tăng giá nhanh sẽ có mức thay đổi tổng chi tiêu khác với hộ còn lại. Sự khác biệt này không nhất thiết cho thấy sai sót trong số liệu quốc gia. Hai phép tính sử dụng các mô hình chi tiêu khác nhau. Tuy vậy, một người đang quyết định cần dành bao nhiêu tiền cho năm tới sẽ không có căn cứ tốt để lập ngân sách nếu giả định rằng chỉ số quốc gia phải dự đoán chính xác thay đổi ngân sách của mình. Theo tôi, phản ứng thích hợp là giữ lại thước đo thống kê chung đồng thời nhận ra khi nào cần một phép tính sát với hoàn cảnh cá nhân hơn.",
          "sources": [
            "bls-personal"
          ]
        },
        {
          "id": "F",
          "en": "There is also a distinction between the price of market purchases and the broader cost of maintaining a standard of living. Changes in public safety or environmental conditions, for instance, can affect people's welfare without being captured fully by prices at shops. A consumer price index is therefore not a comprehensive welfare indicator. Its limitations do not imply that it should be abandoned: a clearly defined statistical series allows changes to be compared across time on a consistent basis. My recommendation is that public discussion should begin by identifying what a particular measure was built to track. A precise indicator of a limited phenomenon is more useful than an apparently comprehensive number whose meaning is unclear. The task is not to make every indicator answer every question, but to choose an indicator appropriate to the question being asked.",
          "vi": "Cũng có sự phân biệt giữa giá hàng hóa và dịch vụ mua trên thị trường và chi phí rộng hơn để duy trì một mức sống. Chẳng hạn, thay đổi về an toàn công cộng hoặc điều kiện môi trường có thể ảnh hưởng đến phúc lợi của con người mà không được phản ánh đầy đủ qua giá tại cửa hàng. Vì vậy, chỉ số giá tiêu dùng không phải là chỉ báo phúc lợi toàn diện. Những hạn chế của nó không có nghĩa là nên từ bỏ nó: một chuỗi thống kê được xác định rõ cho phép so sánh các thay đổi theo thời gian trên cơ sở nhất quán. Tôi đề xuất rằng thảo luận công khai nên bắt đầu bằng việc xác định thước đo cụ thể được xây dựng để theo dõi điều gì. Một chỉ báo chính xác về một hiện tượng có giới hạn hữu ích hơn một con số có vẻ toàn diện nhưng ý nghĩa không rõ. Nhiệm vụ không phải là khiến mọi chỉ báo trả lời mọi câu hỏi, mà là chọn chỉ báo phù hợp với câu hỏi đang được đặt ra.",
          "sources": [
            "bls-faq"
          ]
        }
      ],
      "groups": [
        {
          "type": "info",
          "instruction": "Which paragraph contains the following information? Choose A–F. You may use any letter more than once.",
          "options": {
            "A": "Paragraph A",
            "B": "Paragraph B",
            "C": "Paragraph C",
            "D": "Paragraph D",
            "E": "Paragraph E",
            "F": "Paragraph F"
          }
        },
        {
          "type": "ynng",
          "instruction": "Do the statements agree with the views of the writer? Choose YES, NO or NOT GIVEN."
        },
        {
          "type": "endings",
          "instruction": "Complete each sentence with the correct ending, A–F. There are more endings than beginnings.",
          "options": {
            "A": "their spending is distributed differently across categories.",
            "B": "the latest price change is used to reset the item's initial expenditure weight.",
            "C": "a comparable item may no longer be obtainable.",
            "D": "the original cost share must also be considered.",
            "E": "the index is based on households' own assessments of their standard of living.",
            "F": "some non-market influences on welfare are outside its scope."
          }
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "info",
          "prompt": "a numerical illustration in which the faster-rising price has less effect on the total",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "The rent increase adds four percentage points to the total and the fruit increase adds two."
          ],
          "explanation": "B. Giỏ giả định có tiền thuê chiếm 80%, trái cây 20%. Tiền thuê tăng 5% đóng góp 4 điểm phần trăm; trái cây tăng 10% nhưng chỉ đóng góp 2. Faster-rising nói về tỷ lệ tăng của riêng mặt hàng, không phải mức đóng góp vào tổng.",
          "paraphrase": "faster-rising price → fruit; less effect → two vs four percentage points"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "info",
          "prompt": "an obstacle to making a like-for-like comparison even when more observations could be collected",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "a product that was available during the previous collection period may have disappeared.",
            "Repeating exactly the same comparison then becomes impossible."
          ],
          "explanation": "C. Sản phẩm kỳ trước có thể đã biến mất, khiến việc so sánh đúng cùng mặt hàng không còn khả thi. Thêm giá của hàng hóa không liên quan không giải quyết được vấn đề; D giải thích một phương pháp điều chỉnh chất lượng chứ không nêu trở ngại ban đầu.",
          "paraphrase": "like-for-like → exactly the same comparison"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "info",
          "prompt": "an explanation of why a slowing rate does not necessarily lower the amount paid",
          "answer": "A",
          "paragraph": "A",
          "evidence": [
            "A decline in a positive rate of inflation means that prices are still rising, but at a slower pace."
          ],
          "explanation": "A. Khi tỷ lệ lạm phát vẫn dương, mức giá vẫn tăng dù tốc độ tăng giảm. Câu hỏi không khẳng định hóa đơn của mọi hộ đều tăng; E bàn về sự khác nhau giữa các hộ, không phải phân biệt mức giá và tốc độ thay đổi.",
          "paraphrase": "slowing rate → decline in a positive rate"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "info",
          "prompt": "a non-commercial influence on people’s well-being",
          "answer": "F",
          "paragraph": "F",
          "evidence": [
            "Changes in public safety or environmental conditions, for instance, can affect people's welfare without being captured fully by prices at shops."
          ],
          "explanation": "F. An toàn công cộng và điều kiện môi trường có thể ảnh hưởng phúc lợi mà giá tại cửa hàng không phản ánh đầy đủ. Không suy ra các yếu tố ấy hoàn toàn không liên quan đến thị trường.",
          "paraphrase": "well-being → welfare; non-commercial → not fully captured by shop prices"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "info",
          "prompt": "a method of valuing changes to the features of a replacement product",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "One technique estimates the value of changed product characteristics and adjusts the price comparison accordingly."
          ],
          "explanation": "D. Changed product characteristics tương ứng với changes to the features. Kỹ thuật ước lượng giá trị phần đặc tính thay đổi để điều chỉnh so sánh giá, không mặc định toàn bộ chênh lệch giá là do chất lượng.",
          "paraphrase": "features → characteristics; valuing → estimates the value"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "ynng",
          "prompt": "Explanations of quality adjustment should disclose the reasoning behind the calculation.",
          "answer": "YES",
          "paragraph": "D",
          "evidence": [
            "I would argue that the most informative explanation of such an adjustment makes its purpose and assumptions visible, rather than suggesting that a methodological decision is unnecessary."
          ],
          "explanation": "YES. Ở D, I would argue giới thiệu quan điểm tác giả: mục đích và giả định của việc điều chỉnh cần được làm rõ. Câu hỏi diễn đạt lại ý này, không yêu cầu công bố mọi dữ liệu hay loại bỏ mọi bất định.",
          "paraphrase": "disclose reasoning → make purpose and assumptions visible"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "ynng",
          "prompt": "A difference between personal and national inflation is a sufficient reason to discard the national measure.",
          "answer": "NO",
          "paragraph": "E",
          "evidence": [
            "In my view, the appropriate response is to retain the common statistical measure while recognising when a more individual calculation is needed."
          ],
          "explanation": "NO. Đoạn E đề xuất retain the common statistical measure, trái với discard. Tác giả chấp nhận cần phép tính riêng trong một số trường hợp nhưng không coi chênh lệch là đủ lý do bỏ chỉ số chung.",
          "paraphrase": "discard ↔ retain (opposites)"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "ynng",
          "prompt": "The writer believes schools should make the calculation of personal inflation a compulsory subject.",
          "answer": "NOT GIVEN",
          "paragraph": "E",
          "evidence": [
            "In my view, the appropriate response is to retain the common statistical measure while recognising when a more individual calculation is needed."
          ],
          "explanation": "NOT GIVEN. Đoạn E nói về nhu cầu tính toán riêng, nhưng toàn bài không nêu quan điểm về việc đưa phép tính vào chương trình học bắt buộc. Không biến sự im lặng của tác giả thành NO.",
          "paraphrase": "individual calculation ≠ compulsory school subject",
          "absence": "No opinion about compulsory school instruction is expressed anywhere in the passage."
        },
        {
          "id": "q09",
          "number": 9,
          "type": "ynng",
          "prompt": "An indicator with a clearly limited purpose can be preferable to a broader but poorly defined measure.",
          "answer": "YES",
          "paragraph": "F",
          "evidence": [
            "A precise indicator of a limited phenomenon is more useful than an apparently comprehensive number whose meaning is unclear."
          ],
          "explanation": "YES. Đoạn F so sánh một chỉ báo có mục đích giới hạn nhưng rõ ràng với một chỉ báo có vẻ bao quát nhưng mơ hồ. Can be preferable giữ đúng quan hệ so sánh, không khẳng định mọi chỉ báo hẹp đều tốt hơn.",
          "paraphrase": "clearly limited → precise / limited; poorly defined → meaning unclear"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "endings",
          "prompt": "Even if two households encounter the same changes in individual prices, their overall expenses may change differently because",
          "answer": "A",
          "paragraph": "E",
          "evidence": [
            "The two calculations use different expenditure patterns."
          ],
          "explanation": "A đúng: cùng mức tăng giá nhưng tỷ trọng chi tiêu khác nhau. B nhầm thay đổi giá với trọng số ban đầu; C nói về sản phẩm biến mất; D nói về phép tính giỏ hàng; E và F không giải thích chênh lệch giữa hai hộ.",
          "paraphrase": "distributed differently → different expenditure patterns"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "endings",
          "prompt": "To assess the effect of a change in the price of one item on the simplified basket,",
          "answer": "D",
          "paragraph": "B",
          "evidence": [
            "Suppose rent accounts for four fifths of the original expenditure.",
            "It illustrates why the size of a price rise cannot by itself establish its influence on an aggregate index."
          ],
          "explanation": "D đúng: phải tính tỷ trọng chi tiêu ban đầu. B đảo quan hệ giữa trọng số và mức tăng giá; A mô tả sự khác biệt giữa hộ gia đình, C nói về thay thế sản phẩm, E/F về phạm vi phúc lợi.",
          "paraphrase": "original cost share → weight / original expenditure"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "endings",
          "prompt": "A price comparison between consecutive collection periods can be complicated because",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "a product that was available during the previous collection period may have disappeared.",
            "The problem calls for a decision about the relationship between the old product and its replacement, rather than simply a larger sample of prices for unrelated goods."
          ],
          "explanation": "C đúng: sản phẩm kỳ trước có thể không còn để so sánh. B không phải cách xử lý trọng số trong ví dụ; A/D nói về cơ cấu chi tiêu, E/F về ý nghĩa chỉ số.",
          "paraphrase": "no longer obtainable → disappeared / replacement"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "endings",
          "prompt": "A consumer price index cannot provide a complete measure of living standards because",
          "answer": "F",
          "paragraph": "F",
          "evidence": [
            "Changes in public safety or environmental conditions, for instance, can affect people's welfare without being captured fully by prices at shops.",
            "A consumer price index is therefore not a comprehensive welfare indicator."
          ],
          "explanation": "F đúng: an toàn và môi trường có thể ảnh hưởng phúc lợi ngoài giá hàng hóa. E nhầm dữ liệu giá với đánh giá chủ quan về đời sống; A–D không nêu giới hạn phi thị trường.",
          "paraphrase": "non-market influences → public safety / environmental conditions"
        }
      ],
      "vocabulary": [
        {
          "word": "expenditure",
          "meaning": "chi tiêu",
          "context": "household expenditure"
        },
        {
          "word": "aggregate",
          "meaning": "tổng hợp",
          "context": "aggregate index"
        },
        {
          "word": "contributor",
          "meaning": "yếu tố đóng góp",
          "context": "larger contributor"
        },
        {
          "word": "representative",
          "meaning": "mang tính đại diện",
          "context": "representative observation"
        },
        {
          "word": "accordingly",
          "meaning": "tương ứng",
          "context": "adjusts the price comparison accordingly"
        },
        {
          "word": "conceal",
          "meaning": "che khuất",
          "context": "conceal substantial differences"
        },
        {
          "word": "discrepancy",
          "meaning": "sự khác biệt",
          "context": "This discrepancy"
        },
        {
          "word": "welfare",
          "meaning": "phúc lợi",
          "context": "welfare indicator"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-009",
      "revision": 2,
      "title": "From sunlight to useful electricity",
      "topic": "Technology · Energy systems",
      "status": "pilot-reviewed",
      "difficulty": "Intermediate–advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition; source facts checked against the listed public agency pages. Numerical scenarios and design recommendations are illustrative or editorial, not reported research. Not an official IELTS text.",
      "sources": [
        {
          "id": "doe-design",
          "title": "US DOE — Solar Photovoltaic System Design Basics",
          "url": "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics",
          "scope": "Mounting, inverter arrangements, grid use"
        },
        {
          "id": "doe-efficiency",
          "title": "US DOE — Solar Photovoltaic Performance and Efficiency Basics",
          "url": "https://www.energy.gov/cmei/systems/solar-photovoltaic-performance-and-efficiency-basics",
          "scope": "Efficiency, temperature, reflection, standard test conditions"
        },
        {
          "id": "doe-inverter",
          "title": "US DOE — Solar Integration: Inverters and Grid Services Basics",
          "url": "https://www.energy.gov/cmei/systems/solar-integration-inverters-and-grid-services-basics",
          "scope": "DC/AC conversion, monitoring, designed backup systems"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "Photovoltaic systems are often compared using the efficiency of the devices that collect sunlight. A high conversion efficiency is certainly desirable: it indicates that a greater fraction of incident solar energy is transformed into electrical energy under the stated conditions. Yet a household is unlikely to purchase a system simply to demonstrate a laboratory record. What matters to its occupants is how much useful electricity the installation supplies over time and under local conditions. Efficiency is a ratio, not an amount of energy delivered over a year. A highly efficient device on a poorly illuminated roof may produce less electricity than a less efficient device receiving more light. This hypothetical comparison illustrates why the characteristics of the site and the design of the whole installation must enter the discussion.",
          "vi": "Các hệ thống quang điện thường được so sánh bằng hiệu suất của thiết bị thu ánh sáng mặt trời. Hiệu suất chuyển đổi cao chắc chắn là điều đáng mong muốn: nó cho thấy tỷ lệ lớn hơn của năng lượng mặt trời chiếu tới thiết bị được chuyển thành điện năng trong các điều kiện đã nêu. Tuy nhiên, một hộ gia đình khó có thể mua hệ thống chỉ để chứng minh một kỷ lục phòng thí nghiệm. Điều quan trọng với người sống trong nhà là hệ thống cung cấp bao nhiêu điện hữu ích theo thời gian và trong điều kiện địa phương. Hiệu suất là một tỷ số, không phải lượng điện năng được cung cấp trong một năm. Một thiết bị hiệu suất cao trên mái nhà thiếu ánh sáng có thể tạo ra ít điện hơn thiết bị hiệu suất thấp hơn nhưng nhận nhiều ánh sáng hơn. Phép so sánh giả định này minh họa vì sao đặc điểm địa điểm và thiết kế toàn bộ hệ thống phải được đưa vào thảo luận.",
          "sources": [
            "doe-efficiency",
            "doe-design"
          ]
        },
        {
          "id": "B",
          "en": "Consider a simplified grid-connected installation without a battery. Its solar modules are grouped together to collect light and generate direct current. A cable carries this electrical output to an inverter, where the direction of the electrical flow is repeatedly switched and the resulting output is conditioned for use with alternating current equipment. On the other side of the converter, electricity can supply the building's loads or pass into the electricity grid, subject to the connection arrangement. The accompanying diagram represents these four elements and the form of electricity on each side of the converter. It is deliberately conceptual: it does not show all the protection devices, meters or wiring needed for a real installation. The drawing is intended to clarify relationships between components, not to provide instructions for connecting equipment.",
          "vi": "Hãy xét một hệ thống nối lưới được đơn giản hóa, không có pin lưu trữ. Các mô-đun mặt trời được tập hợp để thu ánh sáng và tạo dòng điện một chiều. Một dây dẫn đưa điện năng được tạo ra đến bộ biến tần, nơi hướng dòng điện được đảo liên tục và điện đầu ra được điều chỉnh để phù hợp với thiết bị sử dụng dòng xoay chiều. Ở phía bên kia bộ chuyển đổi, điện có thể cung cấp cho các tải của tòa nhà hoặc đi vào lưới điện, tùy theo cách đấu nối. Sơ đồ đi kèm minh họa bốn thành phần này và dạng dòng điện ở hai phía bộ chuyển đổi. Đây là sơ đồ khái niệm có chủ đích: nó không thể hiện tất cả thiết bị bảo vệ, công tơ hoặc dây dẫn cần thiết cho một hệ thống thực. Hình vẽ nhằm làm rõ quan hệ giữa các thành phần, không phải cung cấp hướng dẫn đấu nối thiết bị.",
          "sources": [
            "doe-design",
            "doe-inverter"
          ]
        },
        {
          "id": "C",
          "en": "The amount of electricity generated by a photovoltaic cell is affected by temperature as well as illumination. Some of the energy arriving at its surface becomes heat rather than electricity. At higher temperatures, changes in the electrical properties of the cell can reduce its efficiency. A laboratory comparison therefore has to control relevant conditions if it is to reveal differences between devices rather than differences in their surroundings. Standard measurements maintain a specified cell temperature and illumination while electrical behaviour is assessed. This is valuable for comparing products, but the measurements cannot be treated as a direct record of what any particular roof will deliver. The roof may experience variations in wind, temperature and sunlight that are absent during the controlled test, and these conditions may vary even within a single day.",
          "vi": "Lượng điện do một tế bào quang điện tạo ra chịu ảnh hưởng của nhiệt độ cũng như ánh sáng. Một phần năng lượng đến bề mặt của nó trở thành nhiệt thay vì điện. Ở nhiệt độ cao hơn, những thay đổi trong tính chất điện của tế bào có thể làm giảm hiệu suất của nó. Vì thế, phép so sánh trong phòng thí nghiệm phải kiểm soát các điều kiện liên quan nếu muốn làm rõ sự khác biệt giữa thiết bị thay vì sự khác biệt về môi trường xung quanh. Các phép đo tiêu chuẩn duy trì nhiệt độ tế bào và độ chiếu sáng xác định trong khi đánh giá đặc tính điện. Điều này có giá trị trong việc so sánh sản phẩm, nhưng không thể coi các phép đo là bản ghi trực tiếp về lượng điện mà hệ thống trên một mái nhà cụ thể sẽ tạo ra. Mái nhà có thể trải qua những biến đổi về gió, nhiệt độ và ánh nắng không có trong phép thử trong điều kiện được kiểm soát, và các điều kiện này có thể biến đổi ngay trong một ngày.",
          "sources": [
            "doe-efficiency"
          ]
        },
        {
          "id": "D",
          "en": "The way modules are connected to conversion equipment is another consideration. Some installations use a single inverter for the collection of modules, while others place smaller conversion units at individual modules. The central arrangement can be simpler to service because the equipment is concentrated in one location. A module-level arrangement, on the other hand, allows panels to operate independently, which may be particularly useful when one portion of a roof is shaded. These advantages concern different aspects of system performance. It would be misleading to conclude from them that one arrangement must be superior on every roof. Consider two hypothetical buildings, one with a largely unobstructed roof and another with intermittent shade across different areas. Their owners have different reasons to investigate the alternatives, even before taking the relative costs into account.",
          "vi": "Cách các mô-đun được kết nối với thiết bị chuyển đổi là một yếu tố khác cần cân nhắc. Một số hệ thống sử dụng một bộ biến tần chung cho tập hợp mô-đun, trong khi những hệ thống khác đặt các bộ chuyển đổi nhỏ hơn ở từng mô-đun. Bố trí tập trung có thể dễ bảo trì hơn vì thiết bị được tập trung ở một vị trí. Ngược lại, bố trí ở cấp mô-đun cho phép các tấm hoạt động độc lập, điều này có thể đặc biệt hữu ích khi một phần mái nhà bị che bóng. Những ưu điểm này liên quan đến các khía cạnh khác nhau về hoạt động của hệ thống. Sẽ gây hiểu nhầm nếu kết luận từ đó rằng một bố trí phải vượt trội trên mọi mái nhà. Hãy xét hai tòa nhà giả định, một có mái phần lớn không bị che khuất và một có bóng râm xuất hiện từng lúc ở các vùng khác nhau. Chủ của chúng có những lý do khác nhau để khảo sát các lựa chọn, ngay cả trước khi tính đến chi phí tương đối.",
          "sources": [
            "doe-design"
          ]
        },
        {
          "id": "E",
          "en": "An inverter need not be merely a converter of electricity. Modern units may also monitor operation and communicate with other systems. This additional capability can be useful to owners who wish to understand performance and to utilities seeking to manage networks. It is important, however, not to confuse a normal connection to the electricity grid with a guarantee of electricity during a grid failure. Some solar systems paired with batteries and suitably designed inverters can operate independently of the grid when required. Such operation depends on the design of the whole system, not simply on the fact that a building has solar modules. A customer who regards backup power as an essential function should therefore investigate that function specifically rather than infer it from a general description of the equipment.",
          "vi": "Bộ biến tần không nhất thiết chỉ là thiết bị chuyển đổi điện. Các thiết bị hiện đại cũng có thể giám sát hoạt động và giao tiếp với những hệ thống khác. Khả năng bổ sung này có thể hữu ích với chủ sở hữu muốn hiểu hiệu quả vận hành và các đơn vị điện lực muốn quản lý mạng lưới. Tuy nhiên, điều quan trọng là không nhầm lẫn việc nối lưới thông thường với khả năng bảo đảm có điện khi lưới gặp sự cố. Một số hệ thống mặt trời kết hợp pin lưu trữ và bộ biến tần được thiết kế phù hợp có thể hoạt động độc lập với lưới khi cần. Hoạt động như vậy phụ thuộc vào thiết kế toàn bộ hệ thống, chứ không chỉ vì một tòa nhà có mô-đun mặt trời. Do đó, khách hàng coi nguồn điện dự phòng là chức năng thiết yếu nên tìm hiểu cụ thể chức năng đó thay vì suy ra nó từ mô tả chung về thiết bị.",
          "sources": [
            "doe-inverter"
          ]
        },
        {
          "id": "F",
          "en": "The practical lesson is to ask which quantity a measurement represents and which operating conditions it assumes. A test of cell efficiency, a record of energy produced by a roof and an assessment of backup capability are not interchangeable. Each has a legitimate role in evaluating an installation. In a hypothetical procurement exercise, an engineer might first compare the devices under equivalent test conditions, then examine the likely output at the proposed site, and finally check that the design meets the intended operational needs. Such a sequence does not diminish the importance of efficiency research. It places the research result within a wider decision about the application of technology. A good technical comparison should reduce the distance between what a test actually establishes and what a prospective user needs to know.",
          "vi": "Bài học thực tế là cần hỏi phép đo biểu thị đại lượng nào và giả định những điều kiện vận hành nào. Phép thử hiệu suất tế bào, bản ghi điện năng do hệ thống trên mái nhà tạo ra và đánh giá khả năng cấp điện dự phòng không thể thay thế cho nhau. Mỗi loại đều có vai trò riêng trong đánh giá hệ thống. Trong một quy trình mua sắm giả định, kỹ sư có thể trước hết so sánh các thiết bị trong điều kiện thử nghiệm tương đương, rồi xem xét sản lượng có khả năng đạt được tại địa điểm dự kiến, và cuối cùng kiểm tra thiết kế có đáp ứng nhu cầu vận hành mong muốn không. Trình tự như vậy không làm giảm tầm quan trọng của nghiên cứu hiệu suất. Nó đặt kết quả nghiên cứu vào một quyết định rộng hơn về ứng dụng công nghệ. Một phép so sánh kỹ thuật tốt cần thu hẹp khoảng cách giữa điều mà phép thử thực sự xác lập và điều mà người sử dụng tương lai cần biết.",
          "sources": [
            "doe-design",
            "doe-efficiency",
            "doe-inverter"
          ]
        }
      ],
      "groups": [
        {
          "type": "diagram",
          "instruction": "Complete labels 1–4. Choose NO MORE THAN TWO WORDS from paragraph B for each answer.",
          "maxWords": 2,
          "diagram": "solar"
        },
        {
          "type": "info",
          "instruction": "Which paragraph contains the following information? Choose A–F. You may use any letter more than once.",
          "options": {
            "A": "Paragraph A",
            "B": "Paragraph B",
            "C": "Paragraph C",
            "D": "Paragraph D",
            "E": "Paragraph E",
            "F": "Paragraph F"
          }
        },
        {
          "type": "endings",
          "instruction": "Complete each sentence with the correct ending, A–F. There are more endings than beginnings.",
          "options": {
            "A": "the equipment must have been designed to support that mode.",
            "B": "the sunlight received at the two sites may differ.",
            "C": "shade on one module determines the output of all independently operated modules.",
            "D": "the surroundings do not account for the measured differences.",
            "E": "the conversion equipment is concentrated in one place.",
            "F": "the rating from a standard test specifies the energy delivered over an entire year."
          }
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "diagram",
          "prompt": "Label 1",
          "answer": "solar modules",
          "paragraph": "B",
          "evidence": [
            "Its solar modules are grouped together to collect light and generate direct current."
          ],
          "explanation": "solar modules: nhãn 1 chỉ cụm tấm màu xanh bên trái. Đoạn B gọi tên các mô-đun thu ánh sáng và tạo dòng một chiều; không điền direct current vì đó là dạng điện trên mũi tên số 2.",
          "paraphrase": "light-collecting units → solar modules"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "diagram",
          "prompt": "Label 2",
          "answer": "direct current",
          "paragraph": "B",
          "evidence": [
            "Its solar modules are grouped together to collect light and generate direct current."
          ],
          "explanation": "direct current: nhãn 2 chỉ mũi tên từ các mô-đun đến hộp chuyển đổi, trước khi điện qua inverter. Hai từ chỉ dạng dòng điện, không phải tên dây dẫn hay thiết bị.",
          "paraphrase": "electrical output before conversion → direct current"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "diagram",
          "prompt": "Label 3",
          "answer": "inverter",
          "paragraph": "B",
          "evidence": [
            "A cable carries this electrical output to an inverter, where the direction of the electrical flow is repeatedly switched and the resulting output is conditioned for use with alternating current equipment."
          ],
          "explanation": "inverter: nhãn 3 chỉ hộp ở giữa hai mũi tên, nơi chuyển đổi điện. Không điền alternating current vì đó là dạng điện đầu ra, không phải tên thiết bị.",
          "paraphrase": "converter → inverter"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "diagram",
          "prompt": "Label 4",
          "answer": "alternating current",
          "paragraph": "B",
          "evidence": [
            "A cable carries this electrical output to an inverter, where the direction of the electrical flow is repeatedly switched and the resulting output is conditioned for use with alternating current equipment."
          ],
          "explanation": "alternating current: nhãn 4 chỉ mũi tên sau inverter đi về tải tòa nhà và lưới. Dùng đúng hai từ trong B, không thêm equipment vì nhãn hỏi dạng điện.",
          "paraphrase": "output after conversion → alternating current"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "info",
          "prompt": "a reason why conversion efficiency is not sufficient to predict yearly energy output",
          "answer": "A",
          "paragraph": "A",
          "evidence": [
            "Efficiency is a ratio, not an amount of energy delivered over a year."
          ],
          "explanation": "A. Efficiency là tỷ số, không phải lượng điện giao trong một năm; mái ít nắng có thể cho ít điện dù hiệu suất cao. C bàn về điều kiện phép thử, F tổng hợp các thước đo; A nêu trực tiếp lý do và ví dụ.",
          "paraphrase": "yearly output → energy delivered over a year"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "info",
          "prompt": "a description of conditions held stable during a standard measurement",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "Standard measurements maintain a specified cell temperature and illumination while electrical behaviour is assessed."
          ],
          "explanation": "C. Standard measurements maintain a specified cell temperature and illumination. Held stable diễn đạt lại maintain a specified ...; D và E mô tả cấu hình và vận hành, không phải điều kiện chuẩn của phép đo.",
          "paraphrase": "held stable → maintain specified"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "info",
          "prompt": "an example of two sites for which different equipment arrangements merit consideration",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "A module-level arrangement, on the other hand, allows panels to operate independently, which may be particularly useful when one portion of a roof is shaded.",
            "Consider two hypothetical buildings, one with a largely unobstructed roof and another with intermittent shade across different areas."
          ],
          "explanation": "D. Hai mái giả định khác nhau về bóng râm; thiết bị tập trung có thể dễ bảo trì còn chuyển đổi ở cấp mô-đun có thể hữu ích khi che bóng cục bộ. B chỉ trình bày một cấu hình, không so sánh hai địa điểm.",
          "paraphrase": "sites → buildings; arrangements → central / module-level"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "info",
          "prompt": "a warning against assuming that connection to a network ensures a service during a disruption",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "It is important, however, not to confuse a normal connection to the electricity grid with a guarantee of electricity during a grid failure."
          ],
          "explanation": "E. Kết nối lưới thông thường không bảo đảm nguồn điện khi lưới gặp sự cố; khả năng độc lập phụ thuộc thiết kế toàn hệ thống. B mô tả kết nối, không đưa ra cảnh báo này.",
          "paraphrase": "network → electricity grid; disruption → grid failure"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "info",
          "prompt": "a proposed order for considering equipment, site and intended use",
          "answer": "F",
          "paragraph": "F",
          "evidence": [
            "In a hypothetical procurement exercise, an engineer might first compare the devices under equivalent test conditions, then examine the likely output at the proposed site, and finally check that the design meets the intended operational needs."
          ],
          "explanation": "F. First compare thiết bị trong điều kiện tương đương, then examine sản lượng tại địa điểm, finally check nhu cầu vận hành. Câu hỏi hỏi trình tự của một đánh giá giả định, không hỏi cấu tạo hay quy trình đấu nối.",
          "paraphrase": "intended use → intended operational needs"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "endings",
          "prompt": "A device with greater conversion efficiency can nevertheless produce less electricity than another because",
          "answer": "B",
          "paragraph": "A",
          "evidence": [
            "A highly efficient device on a poorly illuminated roof may produce less electricity than a less efficient device receiving more light."
          ],
          "explanation": "B đúng: lượng ánh sáng ở hai vị trí có thể khác nhau. F nhầm hiệu suất thử nghiệm với sản lượng năm; C trái với hoạt động độc lập từng module; A/D/E không giải thích sự khác biệt sản lượng này.",
          "paraphrase": "poorly illuminated → receives less sunlight"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "endings",
          "prompt": "Laboratory conditions are controlled so that",
          "answer": "D",
          "paragraph": "C",
          "evidence": [
            "A laboratory comparison therefore has to control relevant conditions if it is to reveal differences between devices rather than differences in their surroundings."
          ],
          "explanation": "D đúng: kiểm soát điều kiện giúp tách khác biệt thiết bị khỏi môi trường. F nhầm phép đo chuẩn với sản lượng thực tế; A/B/C/E không nêu mục đích kiểm soát.",
          "paraphrase": "surroundings do not account for → differences between devices rather than surroundings"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "endings",
          "prompt": "Servicing a system with a central inverter may be easier because",
          "answer": "E",
          "paragraph": "D",
          "evidence": [
            "The central arrangement can be simpler to service because the equipment is concentrated in one location."
          ],
          "explanation": "E đúng: thiết bị chuyển đổi tập trung ở một vị trí. C nhầm ảnh hưởng bóng râm với hoạt động độc lập; A/B/D/F không giải thích thuận lợi bảo trì của inverter trung tâm.",
          "paraphrase": "central → concentrated in one place"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "endings",
          "prompt": "If a solar installation is expected to function independently during a grid failure,",
          "answer": "A",
          "paragraph": "E",
          "evidence": [
            "Such operation depends on the design of the whole system, not simply on the fact that a building has solar modules."
          ],
          "explanation": "A đúng: thiết kế hệ thống phải hỗ trợ chế độ độc lập. F nhầm hiệu suất với khả năng vận hành; B/C/D/E không xác lập khả năng cung cấp điện khi lưới hỏng.",
          "paraphrase": "independent operation → design of the whole system"
        }
      ],
      "vocabulary": [
        {
          "word": "incident",
          "meaning": "chiếu tới",
          "context": "incident solar energy"
        },
        {
          "word": "fraction",
          "meaning": "tỷ phần",
          "context": "greater fraction"
        },
        {
          "word": "conditioned",
          "meaning": "được xử lý",
          "context": "output is conditioned"
        },
        {
          "word": "illumination",
          "meaning": "độ chiếu sáng",
          "context": "temperature and illumination"
        },
        {
          "word": "intermittent",
          "meaning": "gián đoạn, từng lúc",
          "context": "intermittent shade"
        },
        {
          "word": "unobstructed",
          "meaning": "không bị che khuất",
          "context": "unobstructed roof"
        },
        {
          "word": "procurement",
          "meaning": "quy trình mua sắm",
          "context": "procurement exercise"
        },
        {
          "word": "prospective",
          "meaning": "tiềm năng, tương lai",
          "context": "prospective user"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-010",
      "revision": 2,
      "title": "Reading an old map as evidence",
      "topic": "History · Cartography · Historical reasoning",
      "status": "pilot-reviewed",
      "difficulty": "Advanced reasoning (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition. Library of Congress and USGS public pages inspected; hypothetical comparisons and editorial recommendations are original, not reported historical cases. Not an official IELTS text.",
      "sources": [
        {
          "id": "loc",
          "title": "Library of Congress — Interpreting Sanborn Maps",
          "url": "https://guides.loc.gov/fire-insurance-maps/sanborn-interpreting",
          "scope": "Insurance purpose, material colours, symbol keys and evolving conventions"
        },
        {
          "id": "dates",
          "title": "USGS — Multiple copies of historical maps with the same date",
          "url": "https://www.usgs.gov/faqs/there-are-multiple-copies-same-map-your-historical-topographic-map-collection-all-have-same",
          "scope": "Edition and date distinctions"
        },
        {
          "id": "archive",
          "title": "USGS — Can I still get the older topographic maps?",
          "url": "https://www.usgs.gov/faqs/can-i-still-get-older-topographic-maps",
          "scope": "Scanned historical paper maps; digital availability"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "An old map can give the impression that the past has been preserved in a form that is more objective than a written account. Streets appear in measured positions, and buildings are represented by shapes that seem to leave little room for disagreement. Yet the apparent precision of a map is not the same as completeness. A map is a selection of features made for a particular purpose, not a miniature version of everything that existed. Imagine two surveyors working in the same town, one interested in the movement of goods and the other in the risk of fire. They might produce quite different descriptions of the same streets without either surveyor making a mistake. The first task of a historian is therefore to establish what the document was designed to reveal.",
          "vi": "Một bản đồ cũ có thể tạo ấn tượng rằng quá khứ đã được lưu giữ dưới hình thức khách quan hơn một bản tường thuật bằng chữ. Đường phố xuất hiện ở các vị trí đã được đo đạc, và các tòa nhà được biểu thị bằng những hình dạng dường như ít có khả năng gây tranh cãi. Tuy nhiên, độ chính xác bề ngoài của bản đồ không đồng nghĩa với tính đầy đủ. Bản đồ là sự lựa chọn các đặc điểm phục vụ một mục đích cụ thể, chứ không phải phiên bản thu nhỏ của mọi thứ từng tồn tại. Hãy tưởng tượng hai người khảo sát làm việc trong cùng một thị trấn, một người quan tâm đến việc vận chuyển hàng hóa và người kia quan tâm đến nguy cơ hỏa hoạn. Họ có thể tạo ra những mô tả khá khác nhau về cùng các con phố mà không ai mắc lỗi. Do đó, nhiệm vụ đầu tiên của nhà sử học là xác định tài liệu được thiết kế để cho thấy điều gì.",
          "sources": [
            "loc"
          ]
        },
        {
          "id": "B",
          "en": "The fire insurance maps produced by the Sanborn company illustrate this principle particularly well. Their original customers needed to assess the vulnerability of property to fire rather than to obtain a general portrait of urban life. Details of building materials consequently received considerable attention. In the examples discussed by the Library of Congress, yellow was used to represent wooden structures, while reddish shades identified brick or tile. Colour enabled a considerable amount of information to occupy a relatively small space. However, the conventions were not entirely fixed: additional symbols appeared over time, and their application could vary. A researcher who relies on a familiar colour without consulting the relevant legend may therefore assign the wrong meaning to a feature. The very efficiency of the visual system depends on its reader possessing the appropriate key.",
          "vi": "Các bản đồ bảo hiểm hỏa hoạn do công ty Sanborn sản xuất minh họa rất rõ nguyên tắc này. Khách hàng ban đầu của họ cần đánh giá mức độ dễ bị hỏa hoạn gây thiệt hại của tài sản thay vì có được bức tranh chung về đời sống đô thị. Vì vậy, các chi tiết về vật liệu xây dựng được chú ý đáng kể. Trong các ví dụ được Thư viện Quốc hội Hoa Kỳ thảo luận, màu vàng biểu thị công trình bằng gỗ, còn các sắc đỏ biểu thị gạch hoặc ngói. Màu sắc cho phép chứa một lượng thông tin đáng kể trong không gian tương đối nhỏ. Tuy nhiên, các quy ước không hoàn toàn cố định: những ký hiệu bổ sung xuất hiện theo thời gian và cách áp dụng chúng có thể thay đổi. Do đó, nhà nghiên cứu dựa vào một màu quen thuộc mà không tra chú giải liên quan có thể gán sai ý nghĩa cho một đặc điểm. Chính tính hiệu quả của hệ thống trực quan phụ thuộc vào việc người đọc có bảng chú giải ký hiệu phù hợp.",
          "sources": [
            "loc"
          ]
        },
        {
          "id": "C",
          "en": "A second complication concerns the date attached to a map. The United States Geological Survey explains that historical topographic sheets bearing the same principal year may represent different editions. The principal date can refer to the compilation of the map or to a substantial revision, whereas other dates may record printing, field surveys or changes derived from photographs. This distinction matters when a researcher attempts to determine when a road first appeared. Suppose a hypothetical sheet compiled in 1930 was subsequently updated using photographs taken in 1940. A road introduced during the update cannot safely be assigned to 1930 merely because that year is displayed prominently. Equally, the year in which a sheet was printed need not be the year in which every feature was observed. The dates in the margin are part of the evidence, not simply administrative decoration.",
          "vi": "Một vấn đề phức tạp thứ hai liên quan đến ngày tháng gắn với bản đồ. Cơ quan Khảo sát Địa chất Hoa Kỳ giải thích rằng các tờ bản đồ địa hình lịch sử mang cùng năm ghi nổi bật có thể là những ấn bản khác nhau. Mốc năm chính có thể chỉ thời điểm biên soạn bản đồ hoặc một lần sửa đổi đáng kể, trong khi các ngày khác có thể ghi lại việc in ấn, khảo sát thực địa hoặc những thay đổi dựa trên ảnh chụp. Sự phân biệt này quan trọng khi nhà nghiên cứu cố xác định thời điểm một con đường xuất hiện lần đầu. Giả sử một tờ bản đồ giả định được biên soạn năm 1930 sau đó được cập nhật bằng ảnh chụp năm 1940. Một con đường được bổ sung trong lần cập nhật không thể được quy về năm 1930 một cách đáng tin cậy chỉ vì năm đó được hiển thị nổi bật. Tương tự, năm in tờ bản đồ không nhất thiết là năm mọi đặc điểm được quan sát. Các mốc thời gian ở lề bản đồ là một phần của bằng chứng, không chỉ là thông tin hành chính trang trí.",
          "sources": [
            "dates"
          ]
        },
        {
          "id": "D",
          "en": "Digital access has made it easier to compare documents that were previously held in separate collections. The historical topographic map collection of the US Geological Survey brings scanned paper maps into a searchable digital archive. Such access does not, however, remove the need to examine the documents themselves. Consider a hypothetical comparison in which a researcher places two digitised maps of a town side by side. An apparent shift in the position of a river might reflect a change in its course, but it might also be a consequence of different surveying methods or an imperfect alignment of the images. Before interpreting the shift as a physical event, the researcher could compare several fixed landmarks. If those landmarks also appear to move in the same direction, a technical explanation deserves serious consideration.",
          "vi": "Việc truy cập kỹ thuật số đã giúp so sánh các tài liệu trước đây được lưu giữ trong những bộ sưu tập riêng biệt dễ dàng hơn. Bộ sưu tập bản đồ địa hình lịch sử của Cơ quan Khảo sát Địa chất Hoa Kỳ đưa các bản đồ giấy đã quét vào kho lưu trữ số có thể tìm kiếm. Tuy nhiên, việc truy cập như vậy không loại bỏ nhu cầu kiểm tra chính các tài liệu. Hãy xét một phép so sánh giả định trong đó nhà nghiên cứu đặt hai bản đồ đã số hóa của một thị trấn cạnh nhau. Sự dịch chuyển vị trí một con sông trên hình ảnh có thể phản ánh sự thay đổi đường đi của dòng sông, nhưng cũng có thể là hệ quả của các phương pháp khảo sát khác nhau hoặc việc căn chỉnh hình ảnh chưa chính xác. Trước khi diễn giải sự dịch chuyển là một thay đổi thực tế ngoài tự nhiên, nhà nghiên cứu có thể so sánh một số mốc cố định. Nếu những mốc đó cũng có vẻ dịch chuyển cùng hướng, một lời giải thích kỹ thuật đáng được xem xét nghiêm túc.",
          "sources": [
            "archive"
          ]
        },
        {
          "id": "E",
          "en": "Even when the location of a feature can be established confidently, its absence from a later map raises a different problem. A building might have been demolished, but it might instead have ceased to meet the criteria for inclusion. In an illustrative investigation of an industrial district, a historian could compare a detailed insurance plan with a regional map intended for travellers. The regional map might omit individual workshops even though they were still operating. A difference between the documents would thus be insufficient, on its own, to demonstrate a decline in manufacturing. Independent records, such as business directories or photographs, could help distinguish a change in the town from a change in the information selected for display. Agreement between documents is most persuasive when their underlying sources of information are not identical.",
          "vi": "Ngay cả khi vị trí một đặc điểm có thể được xác định một cách chắc chắn, sự vắng mặt của nó trên bản đồ sau này đặt ra một vấn đề khác. Một tòa nhà có thể đã bị phá dỡ, nhưng cũng có thể không còn đáp ứng các tiêu chí để được đưa vào bản đồ. Trong một cuộc khảo sát minh họa về khu công nghiệp, nhà sử học có thể so sánh một bản đồ bảo hiểm chi tiết với bản đồ khu vực dành cho khách đi lại. Bản đồ khu vực có thể bỏ qua từng xưởng riêng lẻ dù chúng vẫn hoạt động. Vì vậy, sự khác biệt giữa các tài liệu, tự nó, không đủ để chứng minh sự suy giảm sản xuất. Các hồ sơ độc lập, như danh bạ doanh nghiệp hoặc ảnh chụp, có thể giúp phân biệt sự thay đổi trong thị trấn với sự thay đổi trong thông tin được chọn để hiển thị. Sự phù hợp giữa các tài liệu có sức thuyết phục nhất khi các nguồn thông tin nền tảng của chúng không giống hệt nhau.",
          "sources": [
            "loc",
            "archive"
          ]
        },
        {
          "id": "F",
          "en": "A careful historical account should make the limits of its evidence as visible as its conclusions. In my view, uncertainty need not be treated as a defect to be concealed. A map that is unsuitable for reconstructing the activities of every resident may still provide excellent evidence about building construction. Conversely, a beautifully preserved sheet may offer little assistance with a question that its creators never considered. It is more useful to define a question precisely and select appropriate records than to assemble a large collection simply because the documents are attractive or easy to obtain. Where an interpretation remains uncertain, the researcher should identify what additional material would help resolve it. The objective is not to make a map disclose everything about the past, but to establish which claims it can reasonably support.",
          "vi": "Một bản tường thuật lịch sử cẩn trọng nên làm rõ các giới hạn của bằng chứng như làm rõ kết luận. Theo quan điểm của tôi, sự bất định không nhất thiết phải bị coi là một khiếm khuyết cần che giấu. Một bản đồ không phù hợp để tái dựng hoạt động của mọi cư dân vẫn có thể cung cấp bằng chứng rất tốt về kết cấu công trình. Ngược lại, một tờ bản đồ được bảo quản rất tốt có thể ít hữu ích đối với câu hỏi mà những người tạo ra nó chưa từng xem xét. Xác định câu hỏi chính xác và lựa chọn hồ sơ thích hợp hữu ích hơn việc tập hợp một bộ sưu tập lớn chỉ vì tài liệu hấp dẫn hoặc dễ có được. Khi cách diễn giải vẫn chưa chắc chắn, nhà nghiên cứu nên xác định tư liệu bổ sung nào sẽ giúp giải quyết điều đó. Mục tiêu không phải là khiến bản đồ tiết lộ mọi thứ về quá khứ, mà là xác định những nhận định nào có thể dựa vào nó làm căn cứ một cách hợp lý.",
          "sources": [
            "loc",
            "dates",
            "archive"
          ]
        }
      ],
      "groups": [
        {
          "type": "headings",
          "instruction": "Questions 1–4. Choose the correct heading for each paragraph A–D from headings i–vii. Use each heading at most once.",
          "options": {
            "i": "The need to decode a specialised visual language",
            "ii": "Separating apparent movement from actual geographical change",
            "iii": "The selective nature of even accurate maps",
            "iv": "Why a single displayed year can be misleading",
            "v": "Using independent records to investigate missing features",
            "vi": "Selecting documents to answer a defined historical question",
            "vii": "The use of colour to compress visual information"
          }
        },
        {
          "type": "tfng",
          "instruction": "Questions 5–9. Choose TRUE if the statement agrees with the passage, FALSE if it contradicts it, or NOT GIVEN if the passage does not provide the information."
        },
        {
          "type": "fill",
          "instruction": "Questions 10–13. Complete each sentence using NO MORE THAN TWO WORDS from the passage.",
          "maxWords": 2
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "headings",
          "prompt": "Paragraph A",
          "answer": "iii",
          "paragraph": "A",
          "evidence": [
            "A map is a selection of features made for a particular purpose, not a miniature version of everything that existed.",
            "They might produce quite different descriptions of the same streets without either surveyor making a mistake."
          ],
          "explanation": "iii bao quát tính chọn lọc của bản đồ dù đo chính xác. vi nói về chọn tài liệu theo câu hỏi nghiên cứu ở F; đoạn A tập trung vào mục đích tạo lập bản đồ. v là cách kiểm chứng đặc điểm bị thiếu ở E.",
          "paraphrase": "selective → selection of features; accurate → without making a mistake"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "headings",
          "prompt": "Paragraph B",
          "answer": "i",
          "paragraph": "B",
          "evidence": [
            "However, the conventions were not entirely fixed: additional symbols appeared over time, and their application could vary.",
            "The very efficiency of the visual system depends on its reader possessing the appropriate key."
          ],
          "explanation": "i bao quát hệ ký hiệu chuyên dụng và nhu cầu tra đúng chú giải. vii là một chi tiết đúng về màu sắc nhưng hẹp hơn ý chính; iv thuộc các loại ngày ở C.",
          "paraphrase": "decode → possess the appropriate key; specialised → insurance purpose"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "headings",
          "prompt": "Paragraph C",
          "answer": "iv",
          "paragraph": "C",
          "evidence": [
            "The United States Geological Survey explains that historical topographic sheets bearing the same principal year may represent different editions.",
            "The principal date can refer to the compilation of the map or to a substantial revision, whereas other dates may record printing, field surveys or changes derived from photographs."
          ],
          "explanation": "iv bao quát ý nghĩa khác nhau của các ngày và nguy cơ gán sai niên đại. v nói về kiểm chứng đặc điểm bị thiếu ở E; ii nói về sai lệch vị trí ở D, không phải sai lệch thời gian.",
          "paraphrase": "single displayed year → principal date; misleading → different editions"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "headings",
          "prompt": "Paragraph D",
          "answer": "ii",
          "paragraph": "D",
          "evidence": [
            "An apparent shift in the position of a river might reflect a change in its course, but it might also be a consequence of different surveying methods or an imperfect alignment of the images."
          ],
          "explanation": "ii bao quát sự phân biệt thay đổi địa lý với sai lệch đo đạc hoặc căn chỉnh. v là kiểm chứng sự vắng mặt của đặc điểm ở E, còn D kiểm tra sự dịch chuyển biểu kiến bằng các mốc cố định.",
          "paraphrase": "actual geographical change → change in its course; apparent movement → apparent shift"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "tfng",
          "prompt": "Two maps of the same place can differ even if both surveyors have worked accurately.",
          "answer": "TRUE",
          "paragraph": "A",
          "evidence": [
            "They might produce quite different descriptions of the same streets without either surveyor making a mistake."
          ],
          "explanation": "TRUE. Đoạn A: hai người khảo sát có mục đích khác nhau nên chọn các đặc điểm khác nhau mà không ai mắc lỗi. Can giữ nguyên mức độ khả năng; không suy ra mọi khác biệt đều do mục đích.",
          "paraphrase": "worked accurately → without making a mistake"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "tfng",
          "prompt": "The application of the Sanborn map symbols remained unchanged throughout the period of their use.",
          "answer": "FALSE",
          "paragraph": "B",
          "evidence": [
            "However, the conventions were not entirely fixed: additional symbols appeared over time, and their application could vary."
          ],
          "explanation": "FALSE. Đoạn B nêu conventions were not entirely fixed và application could vary. Unchanged throughout là khẳng định tuyệt đối bị bác bỏ; việc màu sắc có ý nghĩa quen thuộc không chứng minh mọi quy ước bất biến.",
          "paraphrase": "remained unchanged ↔ could vary"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "tfng",
          "prompt": "Most Sanborn customers received instruction in interpreting the colour conventions before purchasing maps.",
          "answer": "NOT GIVEN",
          "paragraph": "B",
          "evidence": [
            "The very efficiency of the visual system depends on its reader possessing the appropriate key."
          ],
          "explanation": "Đoạn cho biết cần bảng giải mã, không cho biết khách hàng có được đào tạo trước khi mua hay không, càng không có tỷ lệ most.",
          "paraphrase": "possessing a key ≠ receiving instruction before purchasing",
          "absence": "No information on customer training, its timing or proportion."
        },
        {
          "id": "q08",
          "number": 8,
          "type": "tfng",
          "prompt": "Every feature on a historical sheet was observed in the year in which that sheet was printed.",
          "answer": "FALSE",
          "paragraph": "C",
          "evidence": [
            "Equally, the year in which a sheet was printed need not be the year in which every feature was observed."
          ],
          "explanation": "FALSE. Đoạn C phân biệt năm in với năm quan sát đặc điểm và nêu ví dụ cập nhật ảnh chụp năm 1940 trên bản đồ biên soạn năm 1930. Every feature là khẳng định bao quát mà need not be phủ nhận.",
          "paraphrase": "every feature observed in printing year ↔ need not be"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "tfng",
          "prompt": "The digital archive was established primarily to support research on river movement.",
          "answer": "NOT GIVEN",
          "paragraph": "D",
          "evidence": [
            "The historical topographic map collection of the US Geological Survey brings scanned paper maps into a searchable digital archive.",
            "Consider a hypothetical comparison in which a researcher places two digitised maps of a town side by side."
          ],
          "explanation": "Sông là ví dụ giả định về so sánh bản đồ; không có thông tin mục đích chính khi thành lập kho.",
          "paraphrase": "hypothetical use ≠ primary purpose of establishment",
          "absence": "No founding purpose prioritising river movement is stated."
        },
        {
          "id": "q10",
          "number": 10,
          "type": "fill",
          "prompt": "To investigate whether an apparent shift is technical, researchers could examine the positions of ______.",
          "answer": "fixed landmarks",
          "paragraph": "D",
          "evidence": [
            "Before interpreting the shift as a physical event, the researcher could compare several fixed landmarks."
          ],
          "explanation": "fixed landmarks (hai từ): các mốc cố định để kiểm tra xem sự dịch chuyển có cùng hướng hay không. Nếu cả mốc cũng dịch chuyển thì cần xét nguyên nhân kỹ thuật; không điền river vì đó là đối tượng đang được kiểm tra.",
          "paraphrase": "examine positions → compare; technical shift vs physical event"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "fill",
          "prompt": "A structure may disappear from a map because it no longer satisfies the ______ for inclusion.",
          "answer": "criteria",
          "paragraph": "E",
          "evidence": [
            "A building might have been demolished, but it might instead have ceased to meet the criteria for inclusion."
          ],
          "explanation": "criteria (một từ). Meet the criteria for inclusion tương ứng với satisfies the criteria for inclusion. Đáp án là điều kiện đưa vào bản đồ, không phải demolished, vốn là một khả năng khác.",
          "paraphrase": "no longer satisfies → ceased to meet"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "fill",
          "prompt": "In addition to photographs, ______ are suggested as independent evidence of industrial activity.",
          "answer": "business directories",
          "paragraph": "E",
          "evidence": [
            "Independent records, such as business directories or photographs, could help distinguish a change in the town from a change in the information selected for display."
          ],
          "explanation": "business directories (hai từ). Đoạn E nêu hai ví dụ hồ sơ độc lập là danh bạ doanh nghiệp và ảnh chụp; câu đã có photographs nên chỉ điền ví dụ còn lại.",
          "paraphrase": "in addition to photographs → business directories or photographs"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "fill",
          "prompt": "The writer argues that ______ should not automatically be regarded as something to hide.",
          "answer": "uncertainty",
          "paragraph": "F",
          "evidence": [
            "In my view, uncertainty need not be treated as a defect to be concealed."
          ],
          "explanation": "uncertainty là chủ ngữ; không điền defect vì câu hỏi hỏi thứ bị coi là khiếm khuyết.",
          "paraphrase": "regarded as something to hide → treated as a defect to be concealed"
        }
      ],
      "vocabulary": [
        {
          "word": "completeness",
          "meaning": "tính đầy đủ",
          "context": "the same as completeness"
        },
        {
          "word": "vulnerability",
          "meaning": "mức độ dễ bị tổn hại",
          "context": "the vulnerability of property"
        },
        {
          "word": "conventions",
          "meaning": "quy ước",
          "context": "the conventions were not entirely fixed"
        },
        {
          "word": "compilation",
          "meaning": "việc biên soạn, tổng hợp",
          "context": "the compilation of the map"
        },
        {
          "word": "alignment",
          "meaning": "sự căn chỉnh",
          "context": "an imperfect alignment of the images"
        },
        {
          "word": "demolished",
          "meaning": "bị phá dỡ",
          "context": "might have been demolished"
        },
        {
          "word": "persuasive",
          "meaning": "có sức thuyết phục",
          "context": "is most persuasive"
        },
        {
          "word": "concealed",
          "meaning": "bị che giấu",
          "context": "a defect to be concealed"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-011",
      "revision": 2,
      "title": "A water level is more than a number",
      "topic": "Ocean science · Measurement",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition. NOAA historical and modern measurement descriptions and FAQ consulted; imagined examples and authorial judgements are original. Not official IELTS; no independent calibration.",
      "sources": [
        {
          "id": "old",
          "title": "NOAA — How are Tides Measured? The Old System",
          "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides10_oldmeasure.html",
          "scope": "Float, stilling well, manual scale, clock and maintenance"
        },
        {
          "id": "new",
          "title": "NOAA — How are Tides Measured? The New System",
          "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides11_newmeasure.html",
          "scope": "Acoustic measurement, transmission, meteorological observations"
        },
        {
          "id": "faq",
          "title": "NOAA — Tides and Currents FAQ",
          "url": "https://www.tidesandcurrents.noaa.gov/faq.html",
          "scope": "Astronomical predictions versus observations, benchmark relationships"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A harbour authority has a practical interest in the height of the sea, but a single number describing that height is unlikely to satisfy all its needs. A ship captain may want to know whether there is sufficient depth to enter a harbour at a particular hour, whereas a researcher investigating changes over decades requires a series of observations that can be compared across time. A prediction of the tide is a calculation of an expected pattern, not a direct observation of the water. If a storm alters the water level, the two values may diverge substantially. The discrepancy is not necessarily a sign that the instrument is defective. It may instead be evidence of a process which the tidal prediction was never intended to represent. In my view, the distinction between predictions and observations should be made explicit whenever both are presented to the public.",
          "vi": "Cơ quan quản lý cảng có nhu cầu thực tế về độ cao mặt biển, nhưng một con số duy nhất mô tả độ cao đó khó đáp ứng tất cả nhu cầu. Thuyền trưởng có thể muốn biết liệu có đủ độ sâu để vào cảng tại một giờ cụ thể hay không, trong khi nhà nghiên cứu khảo sát biến đổi qua nhiều thập kỷ cần một chuỗi quan trắc có thể so sánh theo thời gian. Dự báo thủy triều là phép tính về diễn biến dự kiến của thủy triều, không phải quan trắc trực tiếp nước biển. Nếu bão làm thay đổi mực nước, hai giá trị có thể chênh lệch đáng kể. Sự chênh lệch không nhất thiết là dấu hiệu thiết bị bị lỗi. Thay vào đó, nó có thể là bằng chứng của một quá trình mà dự báo thủy triều vốn không nhằm mô tả. Theo tôi, sự khác biệt giữa dự báo và quan trắc cần được làm rõ mỗi khi cả hai được trình bày cho công chúng.",
          "sources": [
            "faq"
          ]
        },
        {
          "id": "B",
          "en": "One traditional solution to the problem of measuring a restless surface is illustrated here. A sheltered recording unit is installed above the water on a supporting platform. A vertical pipe extending below the surface, known as a stilling well, communicates with the sea and reduces the effect of brief surface disturbances. Inside the pipe, a float moves vertically as the water level changes. A wire links the moving object to the mechanism in the recording unit above. The resulting movement can be recorded as a function of time. Outside the pipe, a tidal staff fixed to a support provides a graduated scale for manual readings. Unlike the moving component inside the pipe, this scale remains stationary. Although the arrangement is mechanically simple, its ability to provide useful observations depends on the condition of several separate parts.",
          "vi": "Một giải pháp truyền thống cho vấn đề đo một bề mặt luôn chuyển động được minh họa ở đây. Một bộ ghi có mái che được lắp phía trên mặt nước, trên một sàn đỡ. Một ống thẳng đứng kéo dài xuống dưới mặt nước, gọi là giếng giảm dao động, thông với biển và làm giảm tác động của những dao động ngắn hạn trên mặt nước. Bên trong ống, một phao chuyển động theo phương thẳng đứng khi mực nước thay đổi. Một dây nối vật chuyển động với cơ cấu trong bộ ghi bên trên. Chuyển động đó có thể được ghi lại theo thời gian. Bên ngoài ống, một thước đo thủy triều cố định trên trụ đỡ cung cấp thang chia độ để đọc thủ công. Khác với bộ phận chuyển động bên trong ống, thang đo này đứng yên. Dù cấu tạo đơn giản về cơ khí, khả năng cung cấp quan trắc hữu ích của hệ thống phụ thuộc vào tình trạng của nhiều bộ phận riêng biệt.",
          "sources": [
            "old"
          ]
        },
        {
          "id": "C",
          "en": "The value of the separate scale becomes apparent when a record looks unusual. An observer can compare the automatic record with an independent reading taken at the station. The comparison does not establish that either device is infallible, but disagreement gives the observer a reason to investigate. A clock running at the wrong rate could also distort a record even if the measured heights were correct, so checking the instrument involves more than verifying a vertical distance. Another challenge for equipment in seawater is biological fouling: organisms may accumulate on submerged surfaces and interfere with operation. Historical monitoring programmes therefore relied on regular maintenance as well as on the initial design of their instruments. I would resist the temptation to judge the reliability of an entire historical record solely by the age of the technology that produced it.",
          "vi": "Giá trị của thang đo riêng trở nên rõ ràng khi bản ghi có vẻ bất thường. Người quan trắc có thể so sánh bản ghi tự động với một giá trị đo độc lập tại trạm. Phép so sánh không chứng minh được thiết bị nào là không thể sai, nhưng sự chênh lệch là lý do để người quan trắc tìm hiểu nguyên nhân. Đồng hồ chạy sai tốc độ cũng có thể làm sai lệch bản ghi ngay cả khi các độ cao đo được là đúng, vì vậy kiểm tra thiết bị không chỉ là xác minh một khoảng cách thẳng đứng. Một thách thức khác với thiết bị trong nước biển là sinh vật bám: sinh vật có thể tích tụ trên các bề mặt ngập nước và cản trở hoạt động. Do đó, các chương trình quan trắc trong lịch sử phụ thuộc vào bảo trì định kỳ cũng như thiết kế ban đầu của thiết bị. Tôi sẽ không vội đánh giá độ tin cậy của cả một chuỗi ghi chép lịch sử chỉ dựa vào tuổi đời của công nghệ tạo ra nó.",
          "sources": [
            "old"
          ]
        },
        {
          "id": "D",
          "en": "Electronic instruments have changed both the collection and the distribution of observations. In one acoustic system, a pulse of sound is directed towards the water and the return time of the echo is used to infer the distance to the surface. Measurements can be transmitted without waiting for a visitor to collect a physical record. In addition, stations may gather meteorological information that assists the interpretation of unexpected changes in water level. Suppose that two stations observe a temporary rise, but only one has information about local wind conditions. The extra record may help explain the rise, although it cannot by itself establish the cause. A fast transmission system is particularly useful when decisions cannot be deferred. Nevertheless, the speed with which a reading becomes available is a different property from the accuracy of the reading itself.",
          "vi": "Thiết bị điện tử đã thay đổi cả việc thu thập lẫn phân phối dữ liệu quan trắc. Trong một hệ thống âm học, một xung âm được hướng về phía nước và thời gian để tiếng vọng quay trở lại được dùng để suy ra khoảng cách tới bề mặt. Các phép đo có thể được truyền đi mà không cần chờ người tới thu một bản ghi vật lý. Ngoài ra, các trạm có thể thu thập thông tin khí tượng hỗ trợ giải thích những biến đổi bất ngờ của mực nước. Giả sử hai trạm quan sát thấy mực nước tăng tạm thời, nhưng chỉ một trạm có thông tin về điều kiện gió tại chỗ. Bản ghi bổ sung có thể giúp giải thích sự gia tăng, mặc dù bản thân nó không thể xác lập nguyên nhân. Hệ thống truyền dữ liệu nhanh đặc biệt hữu ích khi quyết định không thể trì hoãn. Tuy vậy, tốc độ cung cấp số liệu đo là một thuộc tính khác với độ chính xác của chính số đọc đó.",
          "sources": [
            "new"
          ]
        },
        {
          "id": "E",
          "en": "Comparisons over long periods introduce a further problem: the reference from which a height is measured. Survey benchmarks near a station can help establish a relationship between the water level reference and an elevation system used on land. Not all historical stations possess the information needed to establish such a relationship. Imagine that a monitoring instrument is replaced and its new zero is slightly higher than that of its predecessor. Without an adjustment for the difference, a graph might show a sudden fall that has nothing to do with the behaviour of the sea. The apparent discontinuity could be a consequence of a change in the measuring arrangement. In such circumstances I favour preserving the original readings alongside any adjusted series, rather than silently substituting one for the other.",
          "vi": "So sánh trong những khoảng thời gian dài đặt ra một vấn đề nữa: mốc tham chiếu dùng để đo độ cao. Các mốc trắc địa gần trạm có thể giúp thiết lập mối quan hệ giữa mốc tham chiếu mực nước và hệ cao độ dùng trên đất liền. Không phải mọi trạm lịch sử đều có thông tin cần thiết để thiết lập mối quan hệ như vậy. Hãy hình dung một thiết bị quan trắc được thay thế và mốc 0 mới của nó cao hơn một chút so với thiết bị trước. Nếu không điều chỉnh sự khác biệt đó, đồ thị có thể cho thấy một sự giảm đột ngột không liên quan gì đến diễn biến của biển. Sự gián đoạn biểu kiến có thể là hệ quả của thay đổi trong cách bố trí phép đo. Trong hoàn cảnh như vậy, tôi ủng hộ giữ các giá trị đo gốc cùng với mọi chuỗi đã điều chỉnh, thay vì âm thầm thay thế chuỗi này bằng chuỗi kia.",
          "sources": [
            "faq"
          ]
        },
        {
          "id": "F",
          "en": "A longer record is not automatically a better answer to every question. For a particular operational decision, a recent observation may matter more than a century of earlier readings. For the study of long-term change, however, an uninterrupted series is of considerable interest, provided that its reference and the circumstances of measurement are adequately documented. The purpose of the inquiry should therefore determine which qualities of a dataset deserve priority. It would be a mistake to require every historical observation to meet the delivery speed expected of a modern station. Equally, modern equipment should not be exempt from scrutiny simply because it is technically sophisticated. The most valuable investment, in my judgement, is one that matches the measurement system to the question being asked, while ensuring that subsequent users have enough information to understand what the recorded numbers actually mean.",
          "vi": "Một bản ghi dài hơn không mặc nhiên là câu trả lời tốt hơn cho mọi câu hỏi. Đối với một quyết định vận hành cụ thể, một quan trắc gần đây có thể quan trọng hơn cả dữ liệu đo trong cả một thế kỷ trước đó. Tuy nhiên, để nghiên cứu biến đổi dài hạn, một chuỗi liên tục có giá trị đáng kể, với điều kiện mốc tham chiếu và hoàn cảnh đo được ghi chép đầy đủ. Vì vậy, mục đích nghiên cứu nên quyết định những đặc tính nào của tập dữ liệu cần được ưu tiên. Sẽ là sai lầm nếu yêu cầu mọi quan trắc lịch sử đáp ứng tốc độ cung cấp dữ liệu được mong đợi ở trạm hiện đại. Tương tự, thiết bị hiện đại không nên được bỏ qua việc xem xét kỹ lưỡng chỉ vì nó tinh vi về kỹ thuật. Theo đánh giá của tôi, khoản đầu tư có giá trị nhất là khoản đầu tư làm cho hệ thống đo phù hợp với câu hỏi đặt ra, đồng thời đảm bảo người dùng sau này có đủ thông tin để hiểu các con số đã ghi thực sự có ý nghĩa gì.",
          "sources": [
            "old",
            "new",
            "faq"
          ]
        }
      ],
      "groups": [
        {
          "type": "diagram",
          "instruction": "Complete the labels on the schematic. Choose NO MORE THAN TWO WORDS from paragraph B for each answer.",
          "maxWords": 2,
          "diagram": "tide"
        },
        {
          "type": "short",
          "instruction": "Answer the questions. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "maxWords": 3
        },
        {
          "type": "ynng",
          "instruction": "Do the statements agree with the claims of the writer? Choose YES, NO or NOT GIVEN."
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "diagram",
          "prompt": "Label 1",
          "answer": "stilling well",
          "paragraph": "B",
          "evidence": [
            "A vertical pipe extending below the surface, known as a stilling well, communicates with the sea and reduces the effect of brief surface disturbances."
          ],
          "explanation": "stilling well: nhãn 1 chạm thành ống thẳng đứng kéo dài xuống dưới mặt nước. Ống giảm nhiễu do dao động mặt nước; float nằm bên trong, không phải tên cả ống.",
          "paraphrase": "vertical pipe → stilling well"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "diagram",
          "prompt": "Label 2",
          "answer": "float",
          "paragraph": "B",
          "evidence": [
            "Inside the pipe, a float moves vertically as the water level changes."
          ],
          "explanation": "float: nhãn 2 chỉ vật hình bầu dục bên trong ống tại mực nước. Đoạn B mô tả vật này di chuyển lên xuống; tidal staff là thước cố định bên ngoài.",
          "paraphrase": "moving object → float"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "diagram",
          "prompt": "Label 3",
          "answer": "wire",
          "paragraph": "B",
          "evidence": [
            "A wire links the moving object to the mechanism in the recording unit above."
          ],
          "explanation": "wire: nhãn 3 chỉ đường thẳng nối vật nổi với bộ ghi phía trên. Không điền recording unit vì đó là bộ phận ở đầu dây, không phải dây nối.",
          "paraphrase": "links → connects"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "diagram",
          "prompt": "Label 4",
          "answer": "tidal staff",
          "paragraph": "B",
          "evidence": [
            "Outside the pipe, a tidal staff fixed to a support provides a graduated scale for manual readings."
          ],
          "explanation": "tidal staff: nhãn 4 chỉ thước chia vạch bên ngoài ống, dùng đọc mực nước thủ công. Hai từ nguyên văn; không nhầm với float chuyển động bên trong.",
          "paraphrase": "graduated scale → tidal staff"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "short",
          "prompt": "What problem can arise when organisms accumulate on submerged equipment?",
          "answer": "biological fouling",
          "paragraph": "C",
          "evidence": [
            "Another challenge for equipment in seawater is biological fouling: organisms may accumulate on submerged surfaces and interfere with operation."
          ],
          "explanation": "Biological fouling là hiện tượng sinh vật bám làm ảnh hưởng thiết bị. Fouling cũng được chấp nhận vì câu hỏi đã chỉ rõ nguyên nhân là sinh vật tích tụ. Organisms chỉ gọi tên sinh vật, không gọi tên vấn đề.",
          "paraphrase": "organisms accumulate on submerged equipment ↔ biological fouling; interfere with operation",
          "acceptedAnswers": [
            "fouling"
          ]
        },
        {
          "id": "q06",
          "number": 6,
          "type": "short",
          "prompt": "Which property of an echo is used to calculate distance in the acoustic example?",
          "answer": "return time",
          "paragraph": "D",
          "evidence": [
            "In one acoustic system, a pulse of sound is directed towards the water and the return time of the echo is used to infer the distance to the surface."
          ],
          "explanation": "return time, hoặc the return time trong giới hạn ba từ. Đoạn D dùng thời gian tiếng vọng quay lại để suy ra khoảng cách; echo là tín hiệu, không phải thuộc tính thời gian được hỏi.",
          "paraphrase": "calculate → infer",
          "acceptedAnswers": [
            "the return time"
          ]
        },
        {
          "id": "q07",
          "number": 7,
          "type": "short",
          "prompt": "What additional category of data can help interpret unexpected water levels?",
          "answer": "meteorological information",
          "paragraph": "D",
          "evidence": [
            "In addition, stations may gather meteorological information that assists the interpretation of unexpected changes in water level."
          ],
          "explanation": "meteorological information (hai từ). Ví dụ thông tin gió giúp diễn giải mực nước tăng bất thường, nhưng không tự chứng minh nguyên nhân; câu hỏi hỏi loại dữ liệu, không hỏi kết luận nhân quả.",
          "paraphrase": "assist interpretation → help interpret"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "short",
          "prompt": "What fixed reference points near a station may link water and land elevations?",
          "answer": "survey benchmarks",
          "paragraph": "E",
          "evidence": [
            "Survey benchmarks near a station can help establish a relationship between the water level reference and an elevation system used on land."
          ],
          "explanation": "survey benchmarks, hoặc benchmarks theo biến thể đã chấp nhận. Các mốc trắc địa gần trạm liên hệ mốc tham chiếu mực nước với hệ cao độ đất liền; không phải thước đọc mực nước tại trạm.",
          "paraphrase": "link → establish a relationship",
          "acceptedAnswers": [
            "benchmarks"
          ]
        },
        {
          "id": "q09",
          "number": 9,
          "type": "ynng",
          "prompt": "The writer believes public information should distinguish expected tidal patterns from measured water levels.",
          "answer": "YES",
          "paragraph": "A",
          "evidence": [
            "In my view, the distinction between predictions and observations should be made explicit whenever both are presented to the public."
          ],
          "explanation": "YES. In my view ở A dẫn quan điểm phải phân biệt dự báo thủy triều với quan trắc khi công bố cả hai. Không đồng nhất dự báo với giá trị thực đo khi bão làm nước dâng.",
          "paraphrase": "distinguish → distinction made explicit"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "ynng",
          "prompt": "The age of a measuring system is sufficient to judge the reliability of its entire historical record.",
          "answer": "NO",
          "paragraph": "C",
          "evidence": [
            "I would resist the temptation to judge the reliability of an entire historical record solely by the age of the technology that produced it."
          ],
          "explanation": "NO. Solely by the age ở C là cách đánh giá mà tác giả phản đối. Tuổi công nghệ có thể là thông tin liên quan nhưng không đủ để đánh giá cả chuỗi quan trắc.",
          "paraphrase": "sufficient → solely (bị phủ định)"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "ynng",
          "prompt": "The writer thinks that stations should transmit all their records to the public free of charge.",
          "answer": "NOT GIVEN",
          "paragraph": "D",
          "evidence": [
            "Measurements can be transmitted without waiting for a visitor to collect a physical record."
          ],
          "explanation": "NOT GIVEN. D bàn về truyền dữ liệu nhanh và A nói về trình bày thông tin cho công chúng, nhưng không có quan điểm về miễn phí hoặc công bố toàn bộ hồ sơ. Không lấy khả năng truyền dữ liệu làm bằng chứng về chính sách phí.",
          "paraphrase": "free of charge → điều kiện không được đề cập",
          "absence": true
        },
        {
          "id": "q12",
          "number": 12,
          "type": "ynng",
          "prompt": "When a measurement reference changes, the author prefers the original values to remain available with the corrected ones.",
          "answer": "YES",
          "paragraph": "E",
          "evidence": [
            "In such circumstances I favour preserving the original readings alongside any adjusted series, rather than silently substituting one for the other."
          ],
          "explanation": "YES. Đoạn E: tác giả ủng hộ giữ giá trị đo gốc alongside chuỗi đã điều chỉnh; không phải cấm điều chỉnh, mà phản đối thay thế âm thầm.",
          "paraphrase": "remain available with → preserving alongside"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "ynng",
          "prompt": "The writer advocates exempting advanced measuring equipment from critical examination.",
          "answer": "NO",
          "paragraph": "F",
          "evidence": [
            "Equally, modern equipment should not be exempt from scrutiny simply because it is technically sophisticated."
          ],
          "explanation": "NO. Đoạn F nói thiết bị hiện đại không nên được miễn scrutiny chỉ vì tinh vi. Exempting ... from critical examination diễn đạt chính điều tác giả phản đối.",
          "paraphrase": "critical examination → scrutiny"
        }
      ],
      "vocabulary": [
        {
          "word": "diverge",
          "meaning": "chênh lệch, tách xa",
          "context": "may diverge substantially"
        },
        {
          "word": "graduated",
          "meaning": "có chia độ",
          "context": "a graduated scale"
        },
        {
          "word": "infallible",
          "meaning": "không thể sai",
          "context": "either device is infallible"
        },
        {
          "word": "fouling",
          "meaning": "sự bám bẩn, sinh vật bám",
          "context": "biological fouling"
        },
        {
          "word": "deferred",
          "meaning": "bị trì hoãn",
          "context": "decisions cannot be deferred"
        },
        {
          "word": "discontinuity",
          "meaning": "sự gián đoạn",
          "context": "The apparent discontinuity"
        },
        {
          "word": "substituting",
          "meaning": "thay thế",
          "context": "silently substituting one for the other"
        },
        {
          "word": "scrutiny",
          "meaning": "sự xem xét kỹ lưỡng",
          "context": "exempt from scrutiny"
        }
      ],
      "textRevision": 1
    },
    {
      "id": "lab-012",
      "revision": 1,
      "textRevision": 1,
      "title": "What makes a satellite map reliable?",
      "topic": "Geography · Remote sensing · Evidence evaluation",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition. USGS studies support limited factual examples; hypothetical cases and editorial reasoning are identified. Internally reviewed, not an official or calibrated test.",
      "sources": [
        {
          "id": "usgs-nlcd",
          "title": "USGS — Thematic accuracy assessment of the National Land Cover Database (NLCD2021)",
          "url": "https://pubs.usgs.gov/publication/70275777",
          "scope": "Public abstract: primary versus primary-or-alternate reference-label agreement; accuracy by class."
        },
        {
          "id": "usgs-lcmap",
          "title": "USGS — Validation of annual land cover products 1985–2017",
          "url": "https://pubs.usgs.gov/publication/70223301",
          "scope": "Public abstract: annual change detection and exact-year agreement."
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A satellite map of land cover can look remarkably authoritative. Every location has been assigned a colour, and the boundaries between colours may be drawn with great precision. Yet a map of this kind is not a photograph with a convenient legend attached: it is the outcome of a classification procedure. A continuous landscape has been divided into categories whose definitions are chosen for a particular purpose. A patch containing both trees and grass, for instance, may be assigned to a single category even though neither component occupies the entire patch. The apparent exactness of the boundaries should therefore not be mistaken for certainty about the nature of the surface. A useful assessment begins by asking what the labels are intended to represent, rather than how attractive the finished map looks.",
          "vi": "Bản đồ lớp phủ đất từ vệ tinh có thể trông hết sức đáng tin cậy. Mỗi vị trí được gán một màu, và ranh giới giữa các màu có thể được vẽ rất chính xác. Tuy nhiên, loại bản đồ này không phải một bức ảnh được gắn thêm chú giải thuận tiện: nó là kết quả của quy trình phân loại. Cảnh quan liên tục được chia thành các lớp có định nghĩa được lựa chọn cho một mục đích cụ thể. Chẳng hạn, một mảng đất có cả cây gỗ và cỏ có thể được xếp vào một nhóm duy nhất dù không thành phần nào chiếm toàn bộ mảng đất. Vì vậy, không nên nhầm sự chính xác biểu kiến của đường ranh với sự chắc chắn về bản chất của bề mặt. Một phép đánh giá hữu ích bắt đầu bằng câu hỏi các nhãn nhằm biểu thị điều gì, chứ không phải bản đồ hoàn thiện đẹp đến đâu.",
          "sources": [
            "usgs-nlcd"
          ]
        },
        {
          "id": "B",
          "en": "Imagine an authority that wishes to protect a rare habitat. Its new map is assessed using a set of independently interpreted locations, and nine out of every ten labels agree with the reference labels. This figure might appear reassuring until the distribution of the errors is examined. Suppose that almost all locations belong to common land-cover classes and that the map performs particularly badly for the habitat of interest. A high overall accuracy would then coexist with poor identification of that habitat. Conversely, a map that is less successful across the landscape as a whole might still be better for locating the rare habitat. The relevant distinction is not between a good map and a bad one in the abstract, but between different kinds of error and their consequences for the intended decision. In this hypothetical case, a single aggregate figure would be an inadequate basis for choosing between maps.",
          "vi": "Hãy hình dung một cơ quan muốn bảo vệ một sinh cảnh hiếm. Bản đồ mới của họ được đánh giá bằng một tập hợp các vị trí được diễn giải độc lập, và cứ mười nhãn thì có chín nhãn khớp với nhãn tham chiếu. Con số này có vẻ đáng yên tâm cho đến khi xem xét sự phân bố của các lỗi. Giả sử gần như mọi vị trí đều thuộc các nhóm lớp phủ phổ biến, còn bản đồ lại nhận diện đặc biệt kém sinh cảnh cần quan tâm. Khi đó, độ chính xác tổng thể cao vẫn có thể đi cùng khả năng nhận diện sinh cảnh ấy thấp. Ngược lại, một bản đồ kém chính xác hơn trên toàn cảnh quan vẫn có thể hữu ích hơn trong việc xác định sinh cảnh hiếm. Điều quan trọng không phải phân biệt bản đồ tốt hay xấu một cách chung chung mà là phân biệt các loại lỗi và hậu quả đối với quyết định dự kiến. Trong tình huống giả định này, một chỉ số tổng hợp duy nhất không đủ làm căn cứ lựa chọn bản đồ.",
          "sources": [
            "usgs-nlcd"
          ]
        },
        {
          "id": "C",
          "en": "Even the reference labels against which a map is assessed deserve scrutiny. Where the surface is heterogeneous, two interpreters may reasonably disagree about which category best describes it. In a US Geological Survey assessment of the 2021 National Land Cover Database, the reported agreement for a detailed set of classes was higher when a map label could match either of two reference interpretations than when it had to match the primary one. That comparison illustrates how the definition of agreement can influence a reported accuracy figure without any alteration to the map itself. It does not follow that either reference interpretation should always be accepted. Rather, the criteria for resolving ambiguous cases should be made explicit so that users can understand what the statistic actually measures.",
          "vi": "Ngay cả các nhãn tham chiếu dùng để đánh giá bản đồ cũng cần được xem xét kỹ. Khi bề mặt không đồng nhất, hai người diễn giải có thể bất đồng một cách hợp lý về nhóm nào mô tả nó tốt nhất. Trong một nghiên cứu của Cơ quan Khảo sát Địa chất Hoa Kỳ về Cơ sở dữ liệu lớp phủ đất quốc gia năm 2021, mức độ trùng khớp được báo cáo đối với một tập nhóm phân loại chi tiết cao hơn khi nhãn bản đồ được phép khớp với một trong hai cách diễn giải tham chiếu, thay vì chỉ với cách diễn giải chính. So sánh đó minh họa cách định nghĩa sự trùng khớp có thể ảnh hưởng đến chỉ số độ chính xác được báo cáo mà không cần thay đổi bản đồ. Điều này không có nghĩa là lúc nào cũng nên chấp nhận một trong hai cách diễn giải. Thay vào đó, cần công khai tiêu chí giải quyết các trường hợp mơ hồ để người dùng hiểu chỉ số thực sự đo điều gì.",
          "sources": [
            "usgs-nlcd"
          ]
        },
        {
          "id": "D",
          "en": "The task becomes more demanding when the object of interest is change rather than the state of the landscape on a single date. Consider two annual maps in which a field is labelled as grassland in the first year and cultivated land in the second. Such a difference is consistent with a genuine change, but it could also result from an error in one of the classifications. Furthermore, a real conversion may have been recorded a year later than it occurred. Whether that delay matters depends on the question being investigated. A researcher studying the response to an event in a specified year may require a much closer temporal match than a planner estimating the total area converted during a decade. A USGS validation of annual land-cover products from 1985 to 2017 separately assessed the ability to identify changes in the exact year in which they occurred. This distinction is especially important when accuracy for an individual map is used to justify claims about a sequence of maps.",
          "vi": "Nhiệm vụ trở nên khó hơn khi đối tượng quan tâm là sự thay đổi thay vì trạng thái cảnh quan tại một thời điểm. Hãy xét hai bản đồ hằng năm trong đó một thửa đất được gán nhãn đồng cỏ vào năm thứ nhất và đất canh tác vào năm thứ hai. Sự khác biệt này phù hợp với khả năng có thay đổi thực sự, nhưng cũng có thể do lỗi ở một trong hai lần phân loại. Hơn nữa, một sự chuyển đổi có thật có thể được ghi nhận muộn hơn một năm so với lúc xảy ra. Độ trễ ấy có quan trọng hay không tùy thuộc câu hỏi nghiên cứu. Người nghiên cứu phản ứng trước một sự kiện trong một năm xác định có thể cần mức độ khớp thời gian chặt chẽ hơn nhiều so với nhà quy hoạch ước tính tổng diện tích chuyển đổi trong một thập kỷ. Một nghiên cứu kiểm chứng của USGS về các sản phẩm lớp phủ đất hằng năm giai đoạn 1985–2017 đã đánh giá riêng khả năng nhận diện thay đổi đúng năm xảy ra. Sự phân biệt này đặc biệt quan trọng khi dùng độ chính xác của một bản đồ riêng lẻ để biện minh cho các kết luận về cả chuỗi bản đồ.",
          "sources": [
            "usgs-lcmap"
          ]
        },
        {
          "id": "E",
          "en": "A further hypothetical example concerns the way an assessment sample is collected. If accessible locations beside roads were chosen merely because they could be inspected quickly, their labels might be checked very thoroughly while remote locations remained poorly represented. Increasing the number of roadside locations would not by itself remedy the lack of coverage. A more defensible approach would be to establish a sampling design that accounts for the types of landscape about which conclusions are required. Rare classes could receive extra attention, provided that their representation in the assessment is taken into account when results are combined. The aim is not necessarily to inspect every location; it is to make the relation between the observations and the intended population sufficiently clear to justify the conclusions. The cost of collecting evidence is a practical constraint, but convenience alone is a weak justification for the choice of locations.",
          "vi": "Một ví dụ giả định khác liên quan đến cách thu thập mẫu đánh giá. Nếu chọn các vị trí dễ tiếp cận ven đường chỉ vì có thể kiểm tra nhanh, nhãn của chúng có thể được kiểm tra rất kỹ trong khi các vị trí xa xôi vẫn không được đại diện đầy đủ trong mẫu. Việc tăng số vị trí ven đường tự nó không khắc phục được tình trạng thiếu bao phủ. Cách tiếp cận có cơ sở hơn là xây dựng thiết kế lấy mẫu có xét đến các loại cảnh quan cần đưa ra kết luận. Những nhóm hiếm có thể được chú ý nhiều hơn, với điều kiện mức độ đại diện của chúng trong đánh giá được tính đến khi tổng hợp kết quả. Mục đích không nhất thiết là kiểm tra mọi vị trí mà là làm rõ đủ mức quan hệ giữa các quan sát và tổng thể cần nghiên cứu để làm cơ sở cho kết luận. Chi phí thu thập bằng chứng là một ràng buộc thực tế, nhưng chỉ dựa vào sự thuận tiện là lý do thiếu thuyết phục để chọn vị trí.",
          "sources": [
            "usgs-nlcd",
            "usgs-lcmap"
          ]
        },
        {
          "id": "F",
          "en": "None of these difficulties warrants abandoning satellite mapping. On the contrary, a map accompanied by a transparent assessment can be more valuable than one advertised solely through a striking accuracy statistic. Publishing the distribution of errors, the reference criteria and the time interval used to judge change allows different users to draw appropriately qualified conclusions. A conservation officer, an agricultural analyst and a historian of landscape change need not rank the same products in the same order. Their disagreement may be entirely rational if each assigns different importance to the kinds of mistakes that an assessment reveals. The purpose of evaluation is therefore not to provide an unconditional certificate of quality, but to enable informed choices about the suitability of the available evidence.",
          "vi": "Không khó khăn nào trong số này là lý do để từ bỏ lập bản đồ bằng vệ tinh. Ngược lại, bản đồ đi kèm đánh giá minh bạch có thể có giá trị hơn bản đồ chỉ được quảng bá bằng một chỉ số độ chính xác ấn tượng. Công bố sự phân bố lỗi, tiêu chí tham chiếu và khoảng thời gian dùng để đánh giá thay đổi cho phép những người dùng khác nhau đưa ra kết luận với các giới hạn phù hợp. Một cán bộ bảo tồn, chuyên gia phân tích nông nghiệp và nhà nghiên cứu lịch sử biến đổi cảnh quan không nhất thiết xếp hạng các sản phẩm theo cùng thứ tự. Sự bất đồng ấy có thể hoàn toàn hợp lý nếu mỗi người coi trọng các loại sai sót mà đánh giá phát hiện ở mức độ khác nhau. Vì vậy, mục đích của đánh giá không phải cấp một chứng nhận chất lượng vô điều kiện mà là giúp đưa ra lựa chọn có căn cứ về mức độ phù hợp của bằng chứng hiện có.",
          "sources": [
            "usgs-nlcd",
            "usgs-lcmap"
          ]
        }
      ],
      "groups": [
        {
          "type": "info",
          "instruction": "Questions 1–4. Which paragraph contains the following information? Choose A–F. You may use any letter more than once.",
          "options": {
            "A": "Paragraph A",
            "B": "Paragraph B",
            "C": "Paragraph C",
            "D": "Paragraph D",
            "E": "Paragraph E",
            "F": "Paragraph F"
          }
        },
        {
          "type": "mc",
          "instruction": "Questions 5–8. Choose ONE correct answer, A, B, C or D."
        },
        {
          "type": "fill",
          "instruction": "Questions 9–13. Complete the sentences. Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "maxWords": 2
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "info",
          "prompt": "An instance in which the reported result changes despite the underlying product remaining the same.",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "the definition of agreement can influence a reported accuracy figure without any alteration to the map itself."
          ],
          "explanation": "C. Cùng một bản đồ, thống kê độ khớp có thể tăng khi cho phép nhãn khớp một trong hai cách diễn giải tham chiếu. Điều thay đổi là quy tắc tính agreement, không phải bản đồ; B so sánh khả năng nhận diện các lớp.",
          "paraphrase": "underlying product remaining the same ↔ without any alteration to the map itself"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "info",
          "prompt": "A reason why adding more observations of the same kind may fail to improve representativeness.",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "Increasing the number of roadside locations would not by itself remedy the lack of coverage."
          ],
          "explanation": "E. Tăng số điểm ven đường không giúp đại diện cho vị trí xa đường nếu vẫn bỏ sót chúng. Câu hỏi nói về tính đại diện của thiết kế lấy mẫu, không phải chỉ số độ chính xác ở B.",
          "paraphrase": "adding more observations ↔ increasing the number of roadside locations"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "info",
          "prompt": "A distinction between a visual representation and the process that produces its categories.",
          "answer": "A",
          "paragraph": "A",
          "evidence": [
            "it is the outcome of a classification procedure."
          ],
          "explanation": "A. Bản đồ màu là kết quả của quy trình phân loại, không phải đơn thuần là ảnh gắn chú giải. Ranh giới sắc nét không bảo đảm nhãn đúng; C bàn về cách đánh giá nhãn đã tạo ra.",
          "paraphrase": "process that produces categories ↔ classification procedure"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "info",
          "prompt": "An example of two investigations with differing requirements for the timing of recorded changes.",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "A researcher studying the response to an event in a specified year may require a much closer temporal match than a planner estimating the total area converted during a decade."
          ],
          "explanation": "D. Nghiên cứu phản ứng trong một năm cụ thể cần khớp thời điểm hơn phép ước tính diện tích chuyển đổi trong cả thập kỷ. Khác biệt ở yêu cầu thời gian, không phải số điểm lấy mẫu.",
          "paraphrase": "differing requirements ↔ much closer temporal match"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "mc",
          "prompt": "What is the main purpose of the hypothetical comparison in paragraph B?",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "A high overall accuracy would then coexist with poor identification of that habitat."
          ],
          "explanation": "B đúng: chỉ số chung có thể che khuất chất lượng ở nhóm cần quan tâm. A không phải so sánh chi phí; C không yêu cầu bỏ nhóm hiếm; D không khẳng định nhãn tham chiếu sai.",
          "paraphrase": "coexist ↔ mask a weakness in a particular class",
          "options": {
            "A": "To compare the cost of checking common and rare habitats",
            "B": "To show why an overall score can conceal a weakness relevant to a decision",
            "C": "To argue that rare habitats should be excluded from aggregate assessments",
            "D": "To demonstrate that reference labels are less reliable for common classes"
          }
        },
        {
          "id": "q06",
          "number": 6,
          "type": "mc",
          "prompt": "What conclusion does the writer draw from the USGS example in paragraph C?",
          "answer": "D",
          "paragraph": "C",
          "evidence": [
            "the criteria for resolving ambiguous cases should be made explicit so that users can understand what the statistic actually measures."
          ],
          "explanation": "D đúng: làm rõ tiêu chí. A và B áp đặt một cách xử lý, C nhầm thay đổi thống kê với thay đổi bản đồ.",
          "paraphrase": "made explicit ↔ clearly documented",
          "options": {
            "A": "The primary reference interpretation should be used in every assessment",
            "B": "Alternative interpretations should be treated as equally valid in every case",
            "C": "An increase in agreement indicates that the map has been improved",
            "D": "The rules for handling disputed classifications need to be clearly documented"
          }
        },
        {
          "id": "q07",
          "number": 7,
          "type": "mc",
          "prompt": "Which approach to assessment sampling does the writer favour?",
          "answer": "A",
          "paragraph": "E",
          "evidence": [
            "Rare classes could receive extra attention, provided that their representation in the assessment is taken into account when results are combined."
          ],
          "explanation": "A đúng: chú ý nhóm hiếm có điều kiện. B trái với lập luận về ven đường; C bỏ điều kiện tổng hợp; D nhầm mục đích với kiểm tra toàn bộ.",
          "paraphrase": "extra attention ↔ deliberate additional sampling",
          "options": {
            "A": "Giving rare classes additional attention while accounting for their representation",
            "B": "Maximising the number of easily inspected locations before considering other landscapes",
            "C": "Combining observations without considering the relative representation of classes",
            "D": "Inspecting every location before drawing conclusions about any class"
          }
        },
        {
          "id": "q08",
          "number": 8,
          "type": "mc",
          "prompt": "Which statement best expresses the writer’s overall position?",
          "answer": "C",
          "paragraph": "F",
          "evidence": [
            "The purpose of evaluation is therefore not to provide an unconditional certificate of quality, but to enable informed choices about the suitability of the available evidence."
          ],
          "explanation": "C đúng: đánh giá giúp chọn bằng chứng theo mục đích. A đảo ý về xếp hạng; B thu hẹp vào nhóm hiếm; D trái với việc cần nhiều thông tin hơn chỉ số chung.",
          "paraphrase": "suitability of evidence ↔ fitness for the intended use",
          "options": {
            "A": "A common ranking of products is needed to resolve disagreements among users",
            "B": "Rare land-cover classes should determine the overall quality of all maps",
            "C": "Assessment should clarify which evidence is suitable for a particular use",
            "D": "A single standardised accuracy statistic is sufficient if it is transparently reported"
          }
        },
        {
          "id": "q09",
          "number": 9,
          "type": "fill",
          "prompt": "Map categories are produced through a _____.",
          "answer": "classification procedure",
          "paragraph": "A",
          "evidence": [
            "it is the outcome of a classification procedure."
          ],
          "explanation": "classification procedure (hai từ). Sau a cần cụm danh từ số ít; đoạn A gọi bản đồ là kết quả của quy trình này, không phải chỉ là photograph.",
          "paraphrase": "produced through ↔ outcome of"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "fill",
          "prompt": "In the habitat example, an inadequate basis for map selection is a single _____.",
          "answer": "aggregate figure",
          "paragraph": "B",
          "evidence": [
            "a single aggregate figure would be an inadequate basis for choosing between maps."
          ],
          "explanation": "aggregate figure (hai từ). Single đã có trong câu, nên không lặp lại thành single aggregate figure vượt giới hạn. Đoạn B giải thích chỉ số tổng hợp có thể che khuất lỗi của lớp hiếm.",
          "paraphrase": "map selection ↔ choosing between maps"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "fill",
          "prompt": "The accuracy comparison in paragraph C depends on the definition of _____.",
          "answer": "agreement",
          "paragraph": "C",
          "evidence": [
            "the definition of agreement can influence a reported accuracy figure"
          ],
          "explanation": "agreement: sau definition of cần khái niệm được định nghĩa. C nói quy tắc khớp nhãn có thể đổi chỉ số mà không đổi bản đồ; accuracy figure là kết quả báo cáo, không phải khái niệm cần điền.",
          "paraphrase": "depends on ↔ can influence"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "fill",
          "prompt": "A conversion can be registered after it happens, creating a _____.",
          "answer": "delay",
          "paragraph": "D",
          "evidence": [
            "Whether that delay matters depends on the question being investigated."
          ],
          "explanation": "delay: đoạn D nêu thay đổi thật có thể được ghi nhận một năm sau khi xảy ra. Câu hỏi hỏi tên hiện tượng, không hỏi số năm; sau a cần danh từ số ít.",
          "paraphrase": "registered after it happens ↔ recorded a year later"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "fill",
          "prompt": "To justify conclusions about a population, researchers should establish a suitable _____.",
          "answer": "sampling design",
          "paragraph": "E",
          "evidence": [
            "establish a sampling design that accounts for the types of landscape about which conclusions are required."
          ],
          "explanation": "sampling design (hai từ). Đoạn E đề xuất thiết kế lấy mẫu xét các kiểu cảnh quan cần kết luận; thêm quan sát cùng loại không tự bảo đảm đại diện.",
          "paraphrase": "suitable ↔ accounts for the types of landscape"
        }
      ],
      "vocabulary": [
        {
          "word": "heterogeneous",
          "meaning": "không đồng nhất",
          "context": "surface is heterogeneous"
        },
        {
          "word": "aggregate figure",
          "meaning": "chỉ số tổng hợp",
          "context": "single aggregate figure"
        },
        {
          "word": "temporal match",
          "meaning": "độ khớp về thời gian",
          "context": "closer temporal match"
        },
        {
          "word": "defensible",
          "meaning": "có thể biện minh, có cơ sở",
          "context": "more defensible approach"
        },
        {
          "word": "sampling design",
          "meaning": "thiết kế lấy mẫu",
          "context": "establish a sampling design"
        },
        {
          "word": "coexist",
          "meaning": "cùng tồn tại",
          "context": "coexist with poor identification"
        },
        {
          "word": "unconditional",
          "meaning": "vô điều kiện",
          "context": "unconditional certificate"
        },
        {
          "word": "suitability",
          "meaning": "mức độ phù hợp",
          "context": "suitability of the available evidence"
        }
      ]
    },
    {
      "id": "lab-013",
      "revision": 1,
      "textRevision": 1,
      "title": "Counting work that has no price",
      "topic": "Economics · Society · Time-use statistics",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition. Sources support concepts and the Canadian case; invented examples are explicitly hypothetical. Internally reviewed, not an official test.",
      "sources": [
        {
          "id": "oecd",
          "title": "OECD — Unpaid housework: Bringing Household Services Out of the Shadows",
          "url": "https://www.oecd.org/en/publications/bringing-household-services-out-of-the-shadows_fbea8f6e-en/full-report/component-5.html",
          "scope": "Third-person criterion, alternative valuation methods and assumptions."
        },
        {
          "id": "un",
          "title": "UN Statistics Division — Survey instruments for collecting time-use data",
          "url": "https://unstats.un.org/UNSDWebsite/demographic-social/time-use/guidelines/III/",
          "scope": "Time-use diaries and recording simultaneous or secondary activities."
        },
        {
          "id": "canada",
          "title": "Statistics Canada — Estimating the economic value of unpaid household work in Canada, 2015 to 2019",
          "url": "https://www150.statcan.gc.ca/n1/pub/13-605-x/2022001/article/00001-eng.htm",
          "scope": "Valuation inputs and assumption of stable time use for 2015–2019; pandemic limit."
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A meal prepared at home and a meal bought from a restaurant may satisfy much the same need, yet their treatment in conventional economic statistics is different. The restaurant transaction has a recorded price, whereas the labour of the person cooking at home does not. It would be misleading to conclude that the latter activity makes no contribution to material well-being. One way of distinguishing household production from activities undertaken for personal enjoyment is to ask whether someone else could perform the task on the household's behalf. A person can hire someone to wash clothes, for example, but cannot hire someone to experience a holiday for them. This third-person criterion is a conceptual aid rather than a test of whether a household actually intends to purchase the service. The absence of a financial transaction is not, in itself, evidence of the absence of productive activity.",
          "vi": "Một bữa ăn nấu tại nhà và một bữa mua từ nhà hàng có thể đáp ứng nhu cầu tương tự, nhưng được xử lý khác nhau trong thống kê kinh tế thông thường. Giao dịch tại nhà hàng có mức giá được ghi nhận, trong khi lao động của người nấu ăn tại nhà thì không. Sẽ là sai lầm nếu kết luận hoạt động sau không đóng góp gì vào phúc lợi vật chất. Một cách phân biệt hoạt động sản xuất của hộ gia đình với hoạt động vì sở thích cá nhân là hỏi liệu người khác có thể làm thay công việc cho hộ hay không. Chẳng hạn, một người có thể thuê người giặt quần áo, nhưng không thể thuê ai trải nghiệm kỳ nghỉ thay mình. Tiêu chí người thứ ba này là công cụ khái niệm, chứ không phải phép kiểm tra xem hộ thực sự định mua dịch vụ hay không. Bản thân việc không có giao dịch tài chính không chứng tỏ không có hoạt động sản xuất.",
          "sources": [
            "oecd"
          ]
        },
        {
          "id": "B",
          "en": "Before a monetary estimate can be attempted, researchers need information about what people do with their time. A diary in which participants describe the activities of a recent day can reveal tasks that might not come to mind when they are asked simply how many hours they normally work. Even such a diary, however, can conceal important responsibilities. Imagine someone who prepares dinner while supervising a young child. If the recording system permits only one activity for each interval, the supervision may disappear from the record. Allowing participants to report secondary activities can reduce this omission, although it creates further decisions about how the time should be counted. An hour of cooking accompanied by an hour of supervision does not mean that two hours have elapsed. A study of service provision and a study of the amount of time available for rest may therefore require different treatments of overlapping activities.",
          "vi": "Trước khi ước tính giá trị bằng tiền, các nhà nghiên cứu cần biết mọi người sử dụng thời gian ra sao. Nhật ký ghi các hoạt động trong một ngày gần đây có thể cho thấy những công việc mà người tham gia không nhớ tới khi chỉ được hỏi thường làm việc bao nhiêu giờ. Tuy vậy, ngay cả nhật ký như thế cũng có thể bỏ sót trách nhiệm quan trọng. Hãy hình dung một người vừa chuẩn bị bữa tối vừa trông trẻ nhỏ. Nếu hệ thống chỉ cho ghi một hoạt động trong mỗi khoảng thời gian, việc trông trẻ có thể biến mất khỏi dữ liệu. Cho phép khai báo hoạt động phụ giúp giảm bỏ sót, nhưng lại đặt ra câu hỏi cách tính thời gian. Một giờ nấu ăn đồng thời với một giờ trông trẻ không có nghĩa hai giờ đã trôi qua. Do đó, nghiên cứu về cung cấp dịch vụ và nghiên cứu về thời gian có thể dành để nghỉ ngơi có thể cần xử lý hoạt động chồng lấn theo cách khác nhau.",
          "sources": [
            "un"
          ]
        },
        {
          "id": "C",
          "en": "There are also alternative ways of attaching a price to the hours identified by a survey. Under a replacement cost approach, a household task is valued by reference to the pay of a worker who might be employed to undertake it. In contrast, an opportunity cost approach estimates the earnings that the person performing the task might have obtained in paid employment. Consider two neighbours who each spend an hour doing the same kind of cleaning, one of whom has a substantially higher wage in her regular occupation. If the same market cleaner could replace both neighbours, the first approach would assign the two hours the same value. The second could produce different valuations. The contrast does not establish that one neighbour has cleaned more effectively. Rather, it reveals that the methods are answering distinct economic questions: the cost of obtaining a substitute service and the potential income sacrificed by the person providing it.",
          "vi": "Cũng có nhiều cách gán giá trị bằng tiền cho số giờ được xác định trong khảo sát. Theo phương pháp chi phí thay thế, công việc gia đình được định giá dựa vào tiền công của người có thể được thuê để thực hiện. Ngược lại, phương pháp chi phí cơ hội ước tính thu nhập mà người thực hiện có thể kiếm được nếu làm việc có trả công. Hãy xét hai người hàng xóm cùng dành một giờ để làm loại công việc dọn dẹp giống nhau, trong đó một người có mức lương ở công việc thường ngày cao hơn đáng kể. Nếu cùng một nhân viên dọn dẹp có thể làm thay cả hai, phương pháp thứ nhất sẽ gán hai giờ đó cùng giá trị. Phương pháp thứ hai có thể cho hai mức khác nhau. Sự khác biệt không chứng minh một người dọn dẹp hiệu quả hơn. Nó cho thấy hai phương pháp trả lời hai câu hỏi kinh tế khác nhau: chi phí mua dịch vụ thay thế và thu nhập tiềm năng mà người thực hiện phải từ bỏ.",
          "sources": [
            "canada",
            "oecd"
          ]
        },
        {
          "id": "D",
          "en": "Neither valuation should be confused with a direct observation of the amount of money a family could save or earn. A professional may be able to complete a job more rapidly than a household member, so a calculation using the household member's hours and the professional's hourly rate need not predict the actual cost of purchasing the service. Similarly, eliminating an hour of unpaid work does not guarantee that the person released from it can obtain an additional hour of paid employment. There may be no suitable vacancy, or an employer may offer work only in shifts of a fixed length. The assumption that every hour released can be converted into paid employment is therefore a strong one. These qualifications do not make valuation pointless, but they establish a distinction between a model-based estimate and a forecast of what would happen if a particular household changed its behaviour.",
          "vi": "Không nên nhầm phương pháp định giá nào với việc quan sát trực tiếp số tiền một gia đình có thể tiết kiệm hoặc kiếm được. Người làm chuyên nghiệp có thể hoàn thành công việc nhanh hơn thành viên hộ gia đình, nên phép tính dùng số giờ của thành viên hộ và mức lương theo giờ của người chuyên nghiệp chưa chắc dự báo đúng chi phí mua dịch vụ thực tế. Tương tự, loại bỏ một giờ lao động không lương không đảm bảo người được giải phóng khỏi công việc ấy sẽ có thêm một giờ làm việc trả công. Có thể không có vị trí tuyển dụng phù hợp, hoặc người sử dụng lao động chỉ bố trí ca làm có độ dài cố định. Vì vậy, giả định mọi giờ được giải phóng đều có thể chuyển thành việc làm trả công là một giả định mạnh. Những điều kiện giới hạn này không làm việc định giá trở nên vô nghĩa, mà phân biệt ước tính dựa trên mô hình với dự báo điều sẽ xảy ra nếu một hộ cụ thể thay đổi hành vi.",
          "sources": [
            "oecd"
          ]
        },
        {
          "id": "E",
          "en": "A further difficulty emerges when estimates are needed for years in which no new time-use survey has been carried out. In a study covering 2015 to 2019, Statistics Canada combined the time-use information for 2015 with wage information for successive years. Its calculations consequently depended on the assumption that household activity patterns had remained broadly stable over that period. The researchers did not extend the exercise beyond 2019 because the disruption associated with the pandemic made the assumption inappropriate. This example is a reminder that the date attached to a published estimate need not be the date of every observation on which it rests. Imagine that a new technology halves the time needed for a widely performed household task. Updating only its hourly valuation would fail to capture the change in labour input. A series of annual figures may thus be internally consistent in its method without providing direct evidence of annual changes in household behaviour.",
          "vi": "Khó khăn khác xuất hiện khi cần ước tính cho những năm không có khảo sát sử dụng thời gian mới. Trong nghiên cứu giai đoạn 2015–2019, Statistics Canada kết hợp dữ liệu sử dụng thời gian năm 2015 với dữ liệu tiền lương của các năm tiếp theo. Do đó, các phép tính phụ thuộc vào giả định rằng cách phân bổ hoạt động của hộ gia đình nhìn chung ổn định trong thời kỳ ấy. Các nhà nghiên cứu không mở rộng phép tính sau năm 2019 vì xáo trộn liên quan đến đại dịch làm giả định không còn phù hợp. Ví dụ này nhắc rằng năm gắn với ước tính công bố không nhất thiết là năm của mọi quan sát làm cơ sở cho nó. Hãy hình dung một công nghệ mới giảm một nửa thời gian cần cho một công việc gia đình phổ biến. Chỉ cập nhật đơn giá theo giờ sẽ không phản ánh được thay đổi về đầu vào lao động. Vì vậy, một chuỗi số liệu hằng năm có thể nhất quán về phương pháp mà không cung cấp bằng chứng trực tiếp về thay đổi hành vi hộ theo từng năm.",
          "sources": [
            "canada"
          ]
        },
        {
          "id": "F",
          "en": "The aim of measuring household production, in my view, should not be to replace every existing economic indicator with a single more inclusive number. Different indicators illuminate different aspects of economic life, and the availability of several estimates can itself be useful. A comparison of hours may draw attention to the allocation of responsibilities within households, while a valuation based on market substitutes may help investigate the cost of providing services outside the home. Neither alone is sufficient to describe a person's quality of life. I would favour publishing the assumptions and the measures of time alongside the monetary estimates, so that users can examine whether a change reflects a change in activities, a change in prices or merely a change in the method. The value of the exercise lies as much in making formerly unrecorded contributions open to examination as in producing a large monetary total.",
          "vi": "Theo tôi, mục tiêu đo lường sản xuất của hộ gia đình không nên là thay thế mọi chỉ số kinh tế hiện có bằng một con số bao quát hơn duy nhất. Các chỉ số khác nhau làm sáng tỏ những mặt khác nhau của đời sống kinh tế; việc có nhiều ước tính tự nó đã có thể hữu ích. So sánh số giờ có thể làm nổi bật cách phân bổ trách nhiệm trong hộ, còn định giá theo dịch vụ thay thế trên thị trường có thể hỗ trợ nghiên cứu chi phí cung cấp dịch vụ ngoài gia đình. Riêng từng cách đều không đủ để mô tả chất lượng sống của một người. Tôi ủng hộ công bố các giả định và số đo thời gian cùng với ước tính tiền tệ, để người dùng xem xét một biến động phản ánh thay đổi hoạt động, thay đổi giá cả hay chỉ thay đổi phương pháp. Giá trị của việc đo lường nằm ở cả khả năng đưa những đóng góp trước đây chưa được ghi nhận ra xem xét, chứ không chỉ ở việc tạo ra một tổng số tiền lớn.",
          "sources": [
            "oecd",
            "canada"
          ]
        }
      ],
      "groups": [
        {
          "type": "headings",
          "instruction": "Questions 1–4. Choose the correct heading for each paragraph A–D from the list i–vii. Use each heading at most once.",
          "options": {
            "i": "Two different meanings of the value of an hour",
            "ii": "Why a change in the price of labour cannot fully explain a trend",
            "iii": "Drawing a boundary between production and personal experience",
            "iv": "Why estimates should not be read as predictions of actual earnings or expenses",
            "v": "The difficulty of representing activities that overlap",
            "vi": "How to calculate a household’s actual expenditure on purchased services",
            "vii": "The use of a common cleaner to remove wage differences from the economy"
          }
        },
        {
          "type": "tfng",
          "instruction": "Questions 5–9. Choose TRUE if the statement agrees with the information, FALSE if it contradicts it, or NOT GIVEN if the information is not provided."
        },
        {
          "type": "short",
          "instruction": "Questions 10–13. Answer the questions. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "maxWords": 3
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "headings",
          "prompt": "Paragraph A",
          "answer": "iii",
          "paragraph": "A",
          "evidence": [
            "One way of distinguishing household production from activities undertaken for personal enjoyment is to ask whether someone else could perform the task on the household's behalf."
          ],
          "explanation": "iii bao quát tiêu chí phân biệt sản xuất với trải nghiệm cá nhân. i, iv, v là các đoạn sau; ii nói về biến động theo thời gian; vi không phải quy trình tính chi tiêu; vii chỉ liên quan ví dụ C.",
          "paraphrase": "drawing a boundary ↔ distinguishing"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "headings",
          "prompt": "Paragraph B",
          "answer": "v",
          "paragraph": "B",
          "evidence": [
            "A study of service provision and a study of the amount of time available for rest may therefore require different treatments of overlapping activities."
          ],
          "explanation": "v bao quát việc ghi và tính hoạt động đồng thời. Không phải định giá một giờ (i) hoặc dự báo chi phí (iv).",
          "paraphrase": "activities that overlap ↔ overlapping activities"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "headings",
          "prompt": "Paragraph C",
          "answer": "i",
          "paragraph": "C",
          "evidence": [
            "it reveals that the methods are answering distinct economic questions: the cost of obtaining a substitute service and the potential income sacrificed by the person providing it."
          ],
          "explanation": "i bao quát hai ý nghĩa kinh tế của giá trị thời gian; vii sai vì ví dụ không nhằm xóa chênh lệch lương.",
          "paraphrase": "different meanings ↔ distinct economic questions"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "headings",
          "prompt": "Paragraph D",
          "answer": "iv",
          "paragraph": "D",
          "evidence": [
            "These qualifications do not make valuation pointless, but they establish a distinction between a model-based estimate and a forecast of what would happen if a particular household changed its behaviour."
          ],
          "explanation": "iv bao quát hạn chế của cả hai phương pháp; vi chỉ đề cập chi phí và không nêu giới hạn dự báo.",
          "paraphrase": "predictions ↔ forecast"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "tfng",
          "prompt": "The third-person criterion requires evidence that a household plans to hire someone.",
          "answer": "FALSE",
          "paragraph": "A",
          "evidence": [
            "This third-person criterion is a conceptual aid rather than a test of whether a household actually intends to purchase the service."
          ],
          "explanation": "FALSE. Tiêu chí người thứ ba hỏi liệu người khác có thể làm thay công việc, không hỏi hộ có thật sự định thuê người. Requires evidence trái với rather than a test of whether ... actually intends.",
          "paraphrase": "plans to hire ↔ intends to purchase"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "tfng",
          "prompt": "A diary that records only one activity per interval may omit an ongoing responsibility.",
          "answer": "TRUE",
          "paragraph": "B",
          "evidence": [
            "If the recording system permits only one activity for each interval, the supervision may disappear from the record."
          ],
          "explanation": "TRUE. Đoạn B: nếu chỉ ghi một hoạt động mỗi khoảng thời gian, việc trông trẻ đồng thời nấu ăn có thể bị bỏ sót. May omit giữ mức độ khả năng; không khẳng định mọi nhật ký đều bỏ sót.",
          "paraphrase": "omit ↔ disappear from the record"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "tfng",
          "prompt": "The two neighbours in the hypothetical example have different numbers of children.",
          "answer": "NOT GIVEN",
          "paragraph": "C",
          "evidence": [
            "Consider two neighbours who each spend an hour doing the same kind of cleaning, one of whom has a substantially higher wage in her regular occupation."
          ],
          "explanation": "NOT GIVEN. Ví dụ C chỉ nêu hai người dọn dẹp cùng thời lượng và khác mức lương; không cho biết số con. Đoạn B có ví dụ trông trẻ khác, không được gán cho hai người ở C.",
          "paraphrase": "number of children ↔ household composition",
          "absence": "Không có thông tin về con cái của hai người trong ví dụ ở bất kỳ đoạn nào."
        },
        {
          "id": "q08",
          "number": 8,
          "type": "tfng",
          "prompt": "A person relieved of an hour of domestic work is certain to be able to work an extra paid hour.",
          "answer": "FALSE",
          "paragraph": "D",
          "evidence": [
            "Similarly, eliminating an hour of unpaid work does not guarantee that the person released from it can obtain an additional hour of paid employment."
          ],
          "explanation": "FALSE. Does not guarantee ở D trực tiếp phủ nhận certain. Có thêm thời gian không đồng nghĩa có việc phù hợp hoặc ca làm đúng một giờ.",
          "paraphrase": "relieved of ↔ released from"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "tfng",
          "prompt": "The Canadian estimates for different years used the same year of time-use information.",
          "answer": "TRUE",
          "paragraph": "E",
          "evidence": [
            "In a study covering 2015 to 2019, Statistics Canada combined the time-use information for 2015 with wage information for successive years."
          ],
          "explanation": "TRUE. E nêu dữ liệu thời gian năm 2015 được kết hợp với dữ liệu lương các năm 2015–2019. Không suy ra hành vi thực tế chắc chắn không đổi; đó là giả định của mô hình.",
          "paraphrase": "same year ↔ for 2015"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "short",
          "prompt": "What kind of job opening may be unavailable to a person who has freed up time for paid work?",
          "answer": "suitable vacancy",
          "paragraph": "D",
          "evidence": [
            "There may be no suitable vacancy, or an employer may offer work only in shifts of a fixed length."
          ],
          "explanation": "Có thể không có vị trí tuyển dụng phù hợp. Vacancy hoặc suitable vacancy đều xuất hiện trong câu và trả lời đúng câu hỏi.",
          "paraphrase": "job opening ↔ vacancy",
          "acceptedAnswers": [
            "vacancy"
          ]
        },
        {
          "id": "q11",
          "number": 11,
          "type": "short",
          "prompt": "In the technology example, what input is reduced when a household task takes half as long?",
          "answer": "labour input",
          "paragraph": "E",
          "evidence": [
            "Updating only its hourly valuation would fail to capture the change in labour input."
          ],
          "explanation": "labour input (hai từ). Thời gian cần thiết giảm một nửa nên phần đầu vào lao động thay đổi; hourly valuation là đơn giá theo giờ và việc chỉ cập nhật đơn giá không phản ánh thay đổi này.",
          "paraphrase": "input is reduced ↔ change in labour input"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "short",
          "prompt": "What aspect of life cannot be adequately described by either comparison of hours or monetary valuation alone?",
          "answer": "quality of life",
          "paragraph": "F",
          "evidence": [
            "Neither alone is sufficient to describe a person's quality of life."
          ],
          "explanation": "quality of life (ba từ). Neither alone ở F chỉ hai thước đo thời gian và giá trị tiền tệ; cả hai riêng lẻ không mô tả đủ chất lượng sống. Không điền monetary total vì đó là kết quả định giá.",
          "paraphrase": "adequately described ↔ sufficient to describe"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "short",
          "prompt": "What does the writer wish to publish together with the measures of time and the monetary estimates?",
          "answer": "assumptions",
          "paragraph": "F",
          "evidence": [
            "I would favour publishing the assumptions and the measures of time alongside the monetary estimates, so that users can examine whether a change reflects a change in activities, a change in prices or merely a change in the method."
          ],
          "explanation": "assumptions, hoặc the assumptions theo biến thể đã chấp nhận. Đoạn F muốn công bố giả định cùng số đo thời gian và ước tính tiền tệ để phân biệt thay đổi hoạt động, giá và phương pháp.",
          "paraphrase": "together with ↔ alongside",
          "acceptedAnswers": [
            "the assumptions"
          ]
        }
      ],
      "vocabulary": [
        {
          "word": "conceptual aid",
          "meaning": "công cụ hỗ trợ hiểu khái niệm",
          "context": "a conceptual aid"
        },
        {
          "word": "omission",
          "meaning": "sự bỏ sót",
          "context": "reduce this omission"
        },
        {
          "word": "replacement cost",
          "meaning": "chi phí thay thế",
          "context": "replacement cost approach"
        },
        {
          "word": "opportunity cost",
          "meaning": "chi phí cơ hội",
          "context": "opportunity cost approach"
        },
        {
          "word": "valuation",
          "meaning": "sự định giá, mức định giá",
          "context": "different valuations"
        },
        {
          "word": "vacancy",
          "meaning": "vị trí tuyển dụng còn trống",
          "context": "no suitable vacancy"
        },
        {
          "word": "successive",
          "meaning": "liên tiếp",
          "context": "successive years"
        },
        {
          "word": "allocation",
          "meaning": "sự phân bổ",
          "context": "allocation of responsibilities"
        }
      ]
    },
    {
      "id": "lab-014",
      "revision": 1,
      "textRevision": 1,
      "title": "When memories become historical evidence",
      "topic": "History · Oral history · Research methods",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition. OHA principles and practices informed the general method; the town, workshop and interviews are explicitly invented illustrations, not historical cases. Internally reviewed, not an official test.",
      "sources": [
        {
          "id": "oha-core",
          "title": "Oral History Association — Core Principles",
          "url": "https://oralhistory.org/oha-core-principles/",
          "scope": "Memory, interview relationship, ethical consent and access."
        },
        {
          "id": "oha-practice",
          "title": "Oral History Association — Oral History Best Practices",
          "url": "https://oralhistory.org/best-practices/",
          "scope": "Preparation, diverse voices, open questions, contextual records, preservation, interpretation and access."
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "When a recollection becomes a historical source, the historian has more than one kind of evidence to examine. Consider an imaginary town where a large workshop ceased production and the premises were subsequently converted into housing. Its former employees might be interviewed decades later. A researcher interested in the date of closure would have reason to consult administrative documents, whereas a researcher concerned with the meaning of the closure for families might find information in the interviews that the documents do not supply. A mistake about a date does not necessarily invalidate an account of the significance of an event. Nor does a moving account establish the accuracy of every detail within it. An interview can be informative in one respect and unreliable in another, and the distinction depends partly on the research question being asked.",
          "vi": "Khi một hồi ức trở thành nguồn sử liệu, nhà sử học có nhiều loại bằng chứng cần xem xét. Hãy hình dung một thị trấn có xưởng sản xuất lớn ngừng hoạt động, rồi mặt bằng được chuyển thành nhà ở. Những nhân viên cũ có thể được phỏng vấn nhiều thập niên sau đó. Nhà nghiên cứu quan tâm đến thời điểm đóng cửa có lý do để tra cứu hồ sơ hành chính, trong khi người quan tâm đến ý nghĩa của sự kiện đối với các gia đình có thể tìm thấy trong cuộc phỏng vấn thông tin mà hồ sơ không cung cấp. Sai sót về ngày tháng không nhất thiết làm mất giá trị của lời kể về ý nghĩa sự kiện. Một lời kể gây xúc động cũng không chứng minh mọi chi tiết đều chính xác. Cuộc phỏng vấn có thể hữu ích ở phương diện này nhưng thiếu tin cậy ở phương diện khác, và sự phân biệt ấy phụ thuộc một phần vào câu hỏi nghiên cứu.",
          "sources": [
            "oha-core"
          ]
        },
        {
          "id": "B",
          "en": "Imagine that the researcher has access to two interviews with former workers. One dates the closure to the year in which the last products left the workshop; the other associates it with the year in which the final wages were paid. An apparent disagreement might arise because the speakers are referring to different milestones rather than because either has forgotten the sequence of events. It would be premature to decide which account is more trustworthy without establishing what each speaker means by closure. A follow-up question asking what happened immediately before or after the event might reveal the distinction. Conversely, once both speakers have identified the same milestone, a discrepancy in the year still requires investigation. Agreement about the meaning of a term makes comparison possible but does not settle the factual issue that prompted it.",
          "vi": "Giả sử nhà nghiên cứu có hai cuộc phỏng vấn với nhân viên cũ. Một người xác định năm đóng cửa là năm những sản phẩm cuối cùng rời xưởng; người kia gắn sự kiện với năm khoản lương cuối cùng được trả. Sự bất đồng bề ngoài có thể xuất phát từ việc hai người nói về những mốc khác nhau chứ không phải do ai quên trình tự sự kiện. Sẽ là quá sớm nếu quyết định lời kể nào đáng tin hơn mà chưa xác định mỗi người hiểu đóng cửa là gì. Câu hỏi tiếp nối về những gì xảy ra ngay trước hoặc sau sự kiện có thể làm rõ sự khác biệt. Ngược lại, khi cả hai đã xác định cùng một mốc, chênh lệch về năm vẫn cần được điều tra. Thống nhất nghĩa của thuật ngữ giúp việc so sánh trở nên khả thi nhưng không giải quyết vấn đề thực tế khiến người ta phải so sánh.",
          "sources": [
            "oha-core",
            "oha-practice"
          ]
        },
        {
          "id": "C",
          "en": "A second difficulty concerns the relationship between an interview and the questions that produced it. Suppose that every worker is asked how the closure damaged the town. Even those who remember improvements in their own circumstances might first discuss losses because the wording invites them to do so. A collection of such responses would tell us something about the difficulties people remembered, but the relative frequency of positive and negative experiences could not safely be inferred from it. A less restrictive opening question would allow the interviewee to identify the consequences worth discussing. This need not prevent the interviewer from asking about specific problems later. What matters is that the resulting material should be interpreted in the light of the process by which it was obtained. The interviewer is not an invisible instrument through which an otherwise complete account of the past simply passes.",
          "vi": "Khó khăn thứ hai liên quan đến mối quan hệ giữa cuộc phỏng vấn và các câu hỏi tạo ra nó. Giả sử mọi công nhân đều được hỏi việc đóng cửa đã gây thiệt hại cho thị trấn như thế nào. Ngay cả những người nhớ rằng hoàn cảnh của họ được cải thiện cũng có thể nói về mất mát trước, vì cách đặt câu hỏi hướng họ về chủ đề đó. Tập hợp câu trả lời như vậy cho biết phần nào những khó khăn họ nhớ, nhưng không đủ cơ sở để suy ra tần suất tương đối của trải nghiệm tích cực và tiêu cực. Một câu hỏi mở đầu ít giới hạn hơn cho phép người được phỏng vấn tự xác định hệ quả đáng bàn. Điều này không nhất thiết ngăn người phỏng vấn hỏi về vấn đề cụ thể sau đó. Quan trọng là tư liệu thu được phải được diễn giải trong bối cảnh quá trình tạo ra nó. Người phỏng vấn không phải công cụ vô hình mà một lời kể vốn đã hoàn chỉnh về quá khứ đơn thuần đi qua.",
          "sources": [
            "oha-core",
            "oha-practice"
          ]
        },
        {
          "id": "D",
          "en": "The limits of a collection also depend on who is absent from it. In the hypothetical town, an association of retired workers might be a convenient means of finding participants. Its members, however, need not represent all those whose livelihoods were affected. Employees who moved away, people who worked only briefly at the workshop and relatives who never worked there might offer very different perspectives. Interviewing more members of the same association could deepen knowledge of that particular group's experience without extending the social range of the collection. A broader recruitment strategy is therefore valuable when the objective is to understand how the consequences were distributed. Nevertheless, a small collection restricted to one group might be entirely appropriate for a study explicitly concerned with that group. The inadequacy lies not in the number of interviews alone but in a mismatch between the sample and the claim.",
          "vi": "Giới hạn của một bộ sưu tập tư liệu còn phụ thuộc vào những người vắng mặt trong đó. Ở thị trấn giả định, hội công nhân nghỉ hưu có thể là cách thuận tiện để tìm người tham gia. Tuy nhiên, hội viên không nhất thiết đại diện cho tất cả những người có sinh kế bị ảnh hưởng. Nhân viên đã chuyển đi, người chỉ làm việc ở xưởng trong thời gian ngắn và người thân chưa từng làm ở đó có thể đưa ra những góc nhìn rất khác. Phỏng vấn thêm hội viên có thể giúp hiểu sâu trải nghiệm của chính nhóm ấy mà không mở rộng phạm vi xã hội của bộ sưu tập. Do đó, chiến lược tuyển người tham gia rộng hơn có giá trị khi mục tiêu là hiểu hệ quả phân bố ra sao. Dù vậy, một bộ sưu tập nhỏ giới hạn ở một nhóm có thể hoàn toàn phù hợp với nghiên cứu chủ đích tập trung vào nhóm đó. Sự bất cập không chỉ nằm ở số cuộc phỏng vấn mà ở sự không phù hợp giữa mẫu và nhận định.",
          "sources": [
            "oha-practice"
          ]
        },
        {
          "id": "E",
          "en": "Once an interview has been recorded, producing a searchable written version can make particular passages easier to locate. A transcript nevertheless offers a different form of access from an audio recording. In the imaginary project, an expression that looks unequivocal on the page might be preceded by hesitation or delivered with audible irony. A reader who consults only the written words may consequently overlook cues that are relevant to interpretation. This is a reason for retaining the original recording, not for rejecting transcription altogether. The circumstances of the interview are also worth documenting. A later researcher who finds a recording with no indication of when it was made will struggle to judge the interval between an event and its recollection. An archive can preserve the recording and its accompanying documentation together, enabling users to examine the material in context.",
          "vi": "Sau khi ghi âm cuộc phỏng vấn, việc tạo bản chép lời có thể tìm kiếm giúp định vị các đoạn cụ thể dễ hơn. Tuy vậy, bản chép lời là một hình thức tiếp cận khác với bản ghi âm. Trong dự án giả định, một cách diễn đạt có vẻ dứt khoát trên trang giấy có thể được nói sau một thoáng ngập ngừng hoặc bằng giọng điệu mỉa mai. Người chỉ đọc chữ vì thế có thể bỏ qua những tín hiệu quan trọng đối với việc diễn giải. Đây là lý do giữ bản ghi gốc, chứ không phải lý do bác bỏ hoàn toàn việc chép lời. Hoàn cảnh cuộc phỏng vấn cũng đáng được ghi lại. Nhà nghiên cứu sau này tìm thấy bản ghi không có thông tin về thời điểm thực hiện sẽ khó đánh giá khoảng cách thời gian giữa sự kiện và hồi ức. Kho lưu trữ có thể bảo quản bản ghi cùng tài liệu đi kèm, giúp người sử dụng xem xét tư liệu trong bối cảnh.",
          "sources": [
            "oha-practice"
          ]
        },
        {
          "id": "F",
          "en": "There is, finally, a distinction between preserving material and making it available without restriction. A participant might agree to discuss family difficulties on condition that the recording is not publicly accessible during a specified period. If the archive disregards that agreement on the grounds that the interview is historically valuable, it confuses the benefits of access with permission to provide it. I would argue that a successful project should be judged not simply by the quantity of material that can immediately be consulted but by the appropriateness of the arrangements under which the material is produced, kept and used. A restriction may limit what a future researcher can establish, and it is important to acknowledge that limitation. Yet removing every restriction is not a prerequisite for worthwhile historical research. The challenge is to formulate claims that the legitimately available evidence can support.",
          "vi": "Cuối cùng, cần phân biệt bảo quản tư liệu với việc cho phép tiếp cận không hạn chế. Người tham gia có thể đồng ý nói về khó khăn gia đình với điều kiện bản ghi không được công khai trong một khoảng thời gian nhất định. Nếu kho lưu trữ phớt lờ thỏa thuận vì cuộc phỏng vấn có giá trị lịch sử, họ đã nhầm lợi ích của việc tiếp cận với quyền cho phép tiếp cận. Theo tôi, không nên đánh giá dự án thành công chỉ bằng lượng tư liệu có thể tra cứu ngay, mà còn bằng tính phù hợp của các thỏa thuận điều chỉnh việc tạo lập, lưu giữ và sử dụng tư liệu. Hạn chế tiếp cận có thể giới hạn những gì nhà nghiên cứu tương lai xác lập được, và điều quan trọng là thừa nhận giới hạn ấy. Tuy nhiên, gỡ bỏ mọi hạn chế không phải điều kiện tiên quyết để nghiên cứu lịch sử có giá trị. Thách thức là đưa ra những nhận định mà bằng chứng được tiếp cận hợp lệ có thể hỗ trợ.",
          "sources": [
            "oha-core",
            "oha-practice"
          ]
        }
      ],
      "groups": [
        {
          "type": "info",
          "instruction": "Questions 1–4. Which paragraph contains the following information? Choose A–F. You may use any letter more than once.",
          "options": {
            "A": "Paragraph A",
            "B": "Paragraph B",
            "C": "Paragraph C",
            "D": "Paragraph D",
            "E": "Paragraph E",
            "F": "Paragraph F"
          }
        },
        {
          "type": "ynng",
          "instruction": "Questions 5–9. Do the following statements agree with the views of the writer? Choose YES, NO or NOT GIVEN."
        },
        {
          "type": "short",
          "instruction": "Questions 10–13. Answer the questions. Choose NO MORE THAN THREE WORDS from the passage for each answer.",
          "maxWords": 3
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "info",
          "prompt": "A possible explanation for disagreement about the timing of an event",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "An apparent disagreement might arise because the speakers are referring to different milestones"
          ],
          "explanation": "B đúng: người thứ nhất lấy mốc sản phẩm cuối rời xưởng, người thứ hai lấy mốc trả lương cuối. Hai mốc khác nhau có thể giải thích bất đồng về năm mà không cần giả định ai nhớ sai. A nói về mục tiêu nghiên cứu, không nêu nguyên nhân cụ thể của bất đồng này.",
          "paraphrase": "timing disagreement ↔ different milestones"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "info",
          "prompt": "An example of how a question can influence the balance of experiences reported",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "Even those who remember improvements in their own circumstances might first discuss losses because the wording invites them to do so."
          ],
          "explanation": "C đúng: câu hỏi giả định xưởng đóng cửa gây thiệt hại, nên ngay cả người có trải nghiệm tích cực cũng có thể kể mất mát trước. Tần suất chủ đề trong câu trả lời không tự chứng minh tần suất trải nghiệm thực tế.",
          "paraphrase": "influence the balance ↔ wording invites them"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "info",
          "prompt": "A reason why a larger number of interviews may not increase the diversity of perspectives",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "Interviewing more members of the same association could deepen knowledge of that particular group's experience without extending the social range of the collection."
          ],
          "explanation": "D đúng: phỏng vấn thêm thành viên cùng hội có thể tăng chiều sâu hiểu biết về nhóm đó nhưng không bổ sung nhóm vắng mặt. Câu hỏi hỏi độ đa dạng góc nhìn, không phải tổng số người.",
          "paraphrase": "diversity ↔ social range"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "info",
          "prompt": "An instance in which the delivery of spoken words may matter to their interpretation",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "an expression that looks unequivocal on the page might be preceded by hesitation or delivered with audible irony."
          ],
          "explanation": "E. Hesitation và audible irony là tín hiệu về cách lời nói được thể hiện, có thể bị mất khi chỉ đọc bản chép. C bàn về câu hỏi dẫn dắt, không bàn về ngữ điệu khi trả lời.",
          "paraphrase": "delivery ↔ hesitation or audible irony"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "ynng",
          "prompt": "The writer believes an inaccurate date can coexist with a useful account of an event’s significance.",
          "answer": "YES",
          "paragraph": "A",
          "evidence": [
            "A mistake about a date does not necessarily invalidate an account of the significance of an event."
          ],
          "explanation": "YES: tác giả nói sai ngày không nhất thiết làm mất giá trị của lời kể về ý nghĩa sự kiện. Đây là khả năng cùng tồn tại, không phải khẳng định mọi lời kể sai ngày đều hữu ích.",
          "paraphrase": "coexist ↔ does not necessarily invalidate"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "ynng",
          "prompt": "The writer considers it sufficient to agree on the definition of closure in order to resolve a disagreement about the year.",
          "answer": "NO",
          "paragraph": "B",
          "evidence": [
            "Agreement about the meaning of a term makes comparison possible but does not settle the factual issue that prompted it."
          ],
          "explanation": "NO: đoạn B nói thống nhất mốc chỉ tạo điều kiện so sánh, còn chênh lệch năm vẫn cần điều tra. Từ sufficient trái trực tiếp với does not settle, không phải NOT GIVEN.",
          "paraphrase": "sufficient ↔ does not settle"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "ynng",
          "prompt": "The writer recommends paying a fixed fee to every participant.",
          "answer": "NOT GIVEN",
          "paragraph": "D",
          "evidence": [
            "a small collection restricted to one group might be entirely appropriate for a study explicitly concerned with that group."
          ],
          "explanation": "NOT GIVEN: các đoạn nói về tuyển người tham gia, cách hỏi và điều kiện truy cập; không cho biết có trả phí hay mức phí cố định. Không suy ra NO chỉ vì không thấy đề xuất này.",
          "paraphrase": "fixed fee ↔ payment for participation",
          "absence": "Không có đề xuất về thù lao phỏng vấn ở bất kỳ đoạn nào; khoản lương ở B là lương công nhân trong ví dụ, không phải thù lao tham gia."
        },
        {
          "id": "q08",
          "number": 8,
          "type": "ynng",
          "prompt": "The writer accepts that a limited set of interviews may be suitable for a narrowly defined research objective.",
          "answer": "YES",
          "paragraph": "D",
          "evidence": [
            "a small collection restricted to one group might be entirely appropriate for a study explicitly concerned with that group."
          ],
          "explanation": "YES: đoạn D cho phép mẫu nhỏ khi mục tiêu nghiên cứu giới hạn đúng nhóm đó. Không suy rộng thành mọi mẫu nhỏ đều đại diện cho toàn bộ cộng đồng.",
          "paraphrase": "narrowly defined ↔ explicitly concerned with that group"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "ynng",
          "prompt": "The writer believes that worthwhile research requires the removal of all restrictions on access.",
          "answer": "NO",
          "paragraph": "F",
          "evidence": [
            "Yet removing every restriction is not a prerequisite for worthwhile historical research."
          ],
          "explanation": "NO: đoạn F nói bỏ mọi hạn chế không phải điều kiện tiên quyết của nghiên cứu có giá trị. Câu hỏi dùng requires để biến một lợi ích tiềm năng thành điều kiện bắt buộc, trái với bài.",
          "paraphrase": "requires ↔ prerequisite"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "short",
          "prompt": "What type of records might a researcher consult to establish the date of the workshop’s closure?",
          "answer": "administrative documents",
          "paragraph": "A",
          "evidence": [
            "A researcher interested in the date of closure would have reason to consult administrative documents"
          ],
          "explanation": "administrative documents (hai từ). A phân biệt mục tiêu xác định ngày đóng cửa với tìm hiểu ý nghĩa đối với gia đình. Phỏng vấn có thể hữu ích cho ý nghĩa, nhưng câu hỏi hỏi loại hồ sơ để xác định ngày.",
          "paraphrase": "records ↔ documents"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "short",
          "prompt": "What were paid in the year that the second worker associates with the closure?",
          "answer": "final wages",
          "paragraph": "B",
          "evidence": [
            "the other associates it with the year in which the final wages were paid."
          ],
          "explanation": "final wages, the final wages hoặc wages theo biến thể đã chấp nhận. Đoạn B: người thứ hai lấy năm trả lương cuối làm mốc; không nhầm với last products là mốc người thứ nhất.",
          "paraphrase": "associates ↔ dates by",
          "acceptedAnswers": [
            "the final wages",
            "wages"
          ]
        },
        {
          "id": "q12",
          "number": 12,
          "type": "short",
          "prompt": "What audible cue, other than irony, might precede an apparently unambiguous expression?",
          "answer": "hesitation",
          "paragraph": "E",
          "evidence": [
            "an expression that looks unequivocal on the page might be preceded by hesitation or delivered with audible irony."
          ],
          "explanation": "hesitation (một từ). Đoạn E dùng preceded by hesitation và delivered with audible irony; câu hỏi loại trừ irony và hỏi tín hiệu đứng trước lời nói.",
          "paraphrase": "unambiguous ↔ unequivocal"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "short",
          "prompt": "What original material does the writer say should be retained alongside transcription?",
          "answer": "original recording",
          "paragraph": "E",
          "evidence": [
            "This is a reason for retaining the original recording, not for rejecting transcription altogether."
          ],
          "explanation": "original recording, the original recording hoặc recording theo biến thể đã chấp nhận. Giữ bản ghi âm để bảo toàn tín hiệu giọng nói; tác giả không đề nghị bỏ bản chép lời.",
          "paraphrase": "retained ↔ retaining",
          "acceptedAnswers": [
            "the original recording",
            "recording"
          ]
        }
      ],
      "vocabulary": [
        {
          "word": "recollection",
          "meaning": "hồi ức",
          "context": "a recollection becomes"
        },
        {
          "word": "milestone",
          "meaning": "cột mốc",
          "context": "different milestones"
        },
        {
          "word": "premature",
          "meaning": "quá sớm",
          "context": "be premature"
        },
        {
          "word": "discrepancy",
          "meaning": "sự chênh lệch",
          "context": "a discrepancy in the year"
        },
        {
          "word": "livelihood",
          "meaning": "sinh kế",
          "context": "livelihoods were affected"
        },
        {
          "word": "recruitment strategy",
          "meaning": "chiến lược tuyển người tham gia",
          "context": "broader recruitment strategy"
        },
        {
          "word": "unequivocal",
          "meaning": "rõ ràng, không mơ hồ",
          "context": "looks unequivocal"
        },
        {
          "word": "prerequisite",
          "meaning": "điều kiện tiên quyết",
          "context": "a prerequisite for"
        }
      ]
    },
    {
      "id": "lab-015",
      "revision": 1,
      "textRevision": 1,
      "title": "What a wind turbine can deliver",
      "topic": "Engineering · Renewable energy · Measurement",
      "status": "pilot-reviewed",
      "difficulty": "Advanced (editorial estimate, uncalibrated)",
      "minutes": 20,
      "provenance": "Original AI-assisted composition; factual background from DOE and EIA sources. Site comparison hypothetical. Not an official IELTS text.",
      "sources": [
        {
          "id": "basics",
          "title": "US Department of Energy — How Do Wind Turbines Work?",
          "url": "https://www.energy.gov/cmei/systems/how-do-wind-turbines-work",
          "scope": "Energy conversion and turbine types"
        },
        {
          "id": "components",
          "title": "US Department of Energy — Explore a Wind Turbine — Text Version",
          "url": "https://www.energy.gov/cmei/systems/explore-wind-turbine-text-version",
          "scope": "Drivetrain, yaw and pitch components"
        },
        {
          "id": "curve",
          "title": "US Department of Energy — How Do Wind Turbines Survive Severe Weather and Storms?",
          "url": "https://www.energy.gov/cmei/wind/articles/how-do-wind-turbines-survive-severe-weather-and-storms",
          "scope": "Operating ranges and shutdown"
        },
        {
          "id": "site",
          "title": "US Department of Energy — Small Wind Guidebook",
          "url": "https://www.energy.gov/cmei/systems/windexchange/small-wind-guidebook",
          "scope": "Wind distribution, energy estimates, losses and capacity factor"
        },
        {
          "id": "eia",
          "title": "US EIA — Capacity factor glossary",
          "url": "https://www.eia.gov/tools/glossary/index.php?id=Capacity_factor",
          "scope": "Definition of capacity factor"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A wind turbine is often described as a device for producing electricity without burning fuel during operation. That description identifies a benefit but tells us little about the conditions under which the device can deliver electricity. A machine installed on an exposed ridge, for instance, may encounter a different distribution of wind speeds from an apparently identical machine in a sheltered valley. The comparison is not simply one between two machines: it also concerns the environments in which they operate. To understand the distinction, it is useful to follow the conversion of energy inside a turbine before examining the way its output is assessed. The examples of two sites in this passage are hypothetical, rather than observations from an actual wind farm.",
          "vi": "Tua-bin gió thường được mô tả là thiết bị sản xuất điện mà không đốt nhiên liệu trong quá trình vận hành. Mô tả đó nêu lên một lợi ích nhưng ít cho biết điều kiện để thiết bị cung cấp điện. Chẳng hạn, một máy đặt trên sống núi thoáng gió có thể gặp phân bố tốc độ gió khác với máy có vẻ giống hệt đặt trong thung lũng khuất gió. Đây không chỉ là so sánh hai máy mà còn là so sánh môi trường vận hành của chúng. Để hiểu sự khác biệt, nên theo dõi quá trình chuyển đổi năng lượng bên trong tua-bin trước khi xem xét cách đánh giá sản lượng. Hai địa điểm được nêu trong bài là giả định, không phải quan sát từ trang trại gió thực tế.",
          "sources": [
            "basics"
          ]
        },
        {
          "id": "B",
          "en": "Consider a simplified horizontal-axis turbine equipped with gears. The wind acts on the blades, which are shaped to produce an aerodynamic force that causes the assembly to turn. The blades meet at a central hub, and their rotation is conveyed along a main shaft into the enclosure at the top of the tower. Within that enclosure, a gearbox increases the rotational speed transmitted to the next machine. The latter is a generator, in which mechanical energy is converted into electrical energy. The enclosure around these components is called the nacelle. These parts can be distinguished in the side-view diagram, but the layout should not be interpreted as a blueprint for every commercial turbine. A design in which the rotor drives the generator directly dispenses with the gearbox.",
          "vi": "Hãy xét một tua-bin trục ngang giản lược có hộp số. Gió tác động lên các cánh được tạo hình để sinh lực khí động làm cụm này quay. Các cánh gặp nhau tại moay-ơ trung tâm, và chuyển động quay được truyền qua trục chính vào vỏ thiết bị trên đỉnh tháp. Trong vỏ đó, hộp số tăng tốc độ quay truyền sang máy tiếp theo. Máy thứ hai là máy phát điện, nơi cơ năng chuyển thành điện năng. Vỏ bao quanh các bộ phận này gọi là nacelle (vỏ khoang máy). Có thể phân biệt chúng trên sơ đồ nhìn ngang, nhưng không nên coi bố trí này là bản thiết kế của mọi tua-bin thương mại. Thiết kế mà rôto dẫn động trực tiếp máy phát không cần hộp số.",
          "sources": [
            "components"
          ]
        },
        {
          "id": "C",
          "en": "The components responsible for producing electricity are not the only ones that affect output. In the particular upwind design under discussion, the yaw system turns the enclosure horizontally in response to a change in wind direction. It is quite different from the pitch system, which alters the angle of individual blades. A change of blade angle can reduce the driving force exerted by the air, allowing the machine to limit the power it extracts. Neither system supplies the energy being converted: both regulate how the machine interacts with the wind. A control system may receive information from instruments measuring wind conditions. Thus, a description that identifies the generator as the source of electrical output need not imply that the other systems are irrelevant to the amount of energy eventually delivered.",
          "vi": "Các bộ phận tạo điện không phải là những bộ phận duy nhất ảnh hưởng đến sản lượng. Trong thiết kế đón gió đang xét, hệ thống yaw xoay khoang máy theo phương ngang khi hướng gió thay đổi. Nó khác hẳn hệ thống pitch, vốn điều chỉnh góc của từng cánh. Thay đổi góc cánh có thể giảm lực dẫn động do không khí tác động, giúp máy giới hạn công suất khai thác. Không hệ thống nào cung cấp năng lượng đang được chuyển đổi: cả hai điều tiết cách máy tương tác với gió. Hệ thống điều khiển có thể nhận thông tin từ thiết bị đo điều kiện gió. Vì vậy, việc xác định máy phát là nơi tạo điện không nhất thiết hàm ý rằng các hệ thống còn lại không liên quan đến lượng năng lượng cuối cùng được cung cấp.",
          "sources": [
            "components"
          ]
        },
        {
          "id": "D",
          "en": "An operating machine does not necessarily generate at its rated power whenever the wind is blowing. The relationship between wind speed and electrical power is conventionally represented by a power curve. At very low speeds a turbine may produce no electricity at all. Output generally increases as wind becomes stronger over part of the operating range; once the rated region is reached, controls can restrict further increases in output. At exceptionally high speeds the machine may shut down to protect itself. The curve is therefore not a straight line that extends indefinitely upwards. Even if a location experiences strong winds on several occasions, the length of time spent within each operating region still matters to the energy total. A brief episode of intense wind is not interchangeable with a sustained period of useful wind.",
          "vi": "Máy đang vận hành không nhất thiết phát điện ở công suất định mức mỗi khi có gió. Quan hệ giữa tốc độ gió và công suất điện thường được biểu diễn bằng đường cong công suất. Ở tốc độ rất thấp, tua-bin có thể không tạo điện. Trong một phần dải vận hành, công suất thường tăng khi gió mạnh hơn; khi đạt vùng định mức, hệ điều khiển có thể hạn chế mức tăng tiếp theo. Ở tốc độ đặc biệt cao, máy có thể dừng để tự bảo vệ. Vì thế, đường cong không phải đường thẳng kéo dài lên mãi. Ngay cả khi một địa điểm có gió mạnh vài lần, thời gian ở từng vùng vận hành vẫn ảnh hưởng đến tổng năng lượng. Một đợt gió mạnh ngắn không tương đương với thời gian kéo dài có gió hữu ích.",
          "sources": [
            "curve"
          ]
        },
        {
          "id": "E",
          "en": "This non-linear relationship makes a comparison based solely on average wind speed potentially misleading. Imagine two locations with equal average speeds over a year, one having relatively steady conditions and the other alternating between calm periods and much stronger winds. Without information on the frequency of the different speeds and the relevant turbine's response to them, there is no basis for asserting that the annual energy totals will be equal. Nor is it possible to identify a universal winner from that example alone. A site assessment instead combines information about the local wind regime with the characteristics of the proposed machine. Losses and periods when equipment is unavailable must also be considered. A prediction that disregards such factors may describe an ideal opportunity for generation rather than the electricity that can actually be delivered.",
          "vi": "Quan hệ phi tuyến này khiến việc so sánh chỉ dựa vào tốc độ gió trung bình có thể gây hiểu lầm. Hãy hình dung hai địa điểm có cùng tốc độ trung bình trong một năm: một nơi khá ổn định, nơi kia luân phiên giữa lặng gió và gió mạnh hơn nhiều. Nếu không có thông tin về tần suất của các tốc độ khác nhau và đặc tính đáp ứng của tua-bin đang xét, không có cơ sở để khẳng định tổng năng lượng hằng năm bằng nhau. Cũng không thể xác định nơi luôn có lợi hơn chỉ từ ví dụ đó. Đánh giá địa điểm kết hợp thông tin về chế độ gió địa phương và đặc tính của máy dự kiến. Cũng cần xét tổn thất và khoảng thời gian thiết bị không sẵn sàng. Dự báo bỏ qua các yếu tố đó có thể mô tả cơ hội phát điện lý tưởng chứ không phải lượng điện thực sự cung cấp được.",
          "sources": [
            "site"
          ]
        },
        {
          "id": "F",
          "en": "One useful way to express the relationship between actual production and a machine's rating is the capacity factor. For a specified period, the electricity actually generated is compared with the amount that would have been generated had the machine operated at its rated power throughout the same period. This ratio is not a direct measure of the aerodynamic efficiency of the blades. A low value could reflect a shortage of suitable wind, interruptions to operation or a combination of influences. Equally, two installations with the same capacity factor need not have supplied the same amount of electricity if their ratings differ. The indicator has a legitimate role in comparing production relative to capacity, provided that the period and the basis of the calculation are made explicit. What should be avoided is the substitution of a convenient indicator for a more demanding question that it cannot, by itself, answer.",
          "vi": "Một cách hữu ích để biểu thị quan hệ giữa sản lượng thực tế và công suất định mức là hệ số công suất. Trong một khoảng thời gian xác định, lượng điện thực sự phát được được so sánh với lượng điện lẽ ra phát được nếu máy vận hành ở công suất định mức suốt cùng khoảng thời gian. Tỷ số này không trực tiếp đo hiệu suất khí động của cánh. Giá trị thấp có thể phản ánh thiếu gió phù hợp, gián đoạn vận hành hoặc kết hợp nhiều yếu tố. Tương tự, hai công trình có cùng hệ số công suất không nhất thiết cung cấp cùng lượng điện nếu công suất định mức khác nhau. Chỉ số này hữu ích để so sánh sản lượng tương đối so với công suất, với điều kiện kỳ tính và cơ sở tính được nêu rõ. Điều cần tránh là dùng một chỉ số thuận tiện thay cho câu hỏi phức tạp hơn mà bản thân nó không thể trả lời.",
          "sources": [
            "eia",
            "site"
          ]
        }
      ],
      "groups": [
        {
          "type": "diagram",
          "instruction": "Questions 1–4. Complete the labels. Choose NO MORE THAN TWO WORDS from paragraph B for each answer.",
          "maxWords": 2,
          "diagram": "wind"
        },
        {
          "type": "features",
          "instruction": "Questions 5–9. Match each statement with the component A–D. You may use any letter more than once.",
          "options": {
            "A": "Rotor",
            "B": "Control system",
            "C": "Yaw system",
            "D": "Pitch system"
          }
        },
        {
          "type": "endings",
          "instruction": "Questions 10–13. Complete each sentence with the correct ending A–F. There are more endings than beginnings.",
          "options": {
            "A": "they may have supplied different amounts of electricity if their ratings differ.",
            "B": "the machine may stop operating to avoid damage.",
            "C": "the controls must increase power indefinitely.",
            "D": "because equipment is unavailable for part of the period.",
            "E": "the averages alone do not establish equal annual production.",
            "F": "the aerodynamic efficiency of the blades must be identical."
          }
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "diagram",
          "prompt": "Label 1",
          "answer": "hub",
          "paragraph": "B",
          "evidence": [
            "The blades meet at a central hub"
          ],
          "explanation": "hub, hoặc central hub. Nhãn 1 chỉ tâm tròn nơi các cánh gặp nhau, không phải cả rotor gồm cụm quay. Cả hai biến thể nằm trong giới hạn hai từ.",
          "paraphrase": "central meeting point → hub",
          "acceptedAnswers": [
            "central hub"
          ]
        },
        {
          "id": "q02",
          "number": 2,
          "type": "diagram",
          "prompt": "Label 2",
          "answer": "main shaft",
          "paragraph": "B",
          "evidence": [
            "their rotation is conveyed along a main shaft"
          ],
          "explanation": "main shaft, hoặc shaft. Nhãn 2 chỉ trục dài nằm giữa tâm cánh và hộp số, truyền chuyển động quay; không phải trục nối sau hộp số.",
          "paraphrase": "conveys rotation → main shaft",
          "acceptedAnswers": [
            "shaft"
          ]
        },
        {
          "id": "q03",
          "number": 3,
          "type": "diagram",
          "prompt": "Label 3",
          "answer": "gearbox",
          "paragraph": "B",
          "evidence": [
            "a gearbox increases the rotational speed"
          ],
          "explanation": "gearbox, hoặc a gearbox. Nhãn 3 chỉ máy đầu tiên bên trong vỏ khoang máy, tăng tốc độ quay truyền sang máy phát. Thiết kế direct-drive trong đoạn B không có bộ phận này.",
          "paraphrase": "speed-increasing unit → gearbox",
          "acceptedAnswers": [
            "a gearbox"
          ]
        },
        {
          "id": "q04",
          "number": 4,
          "type": "diagram",
          "prompt": "Label 4",
          "answer": "generator",
          "paragraph": "B",
          "evidence": [
            "The latter is a generator, in which mechanical energy is converted into electrical energy."
          ],
          "explanation": "generator, hoặc a generator. Nhãn 4 chỉ máy thứ hai trong khoang, chuyển cơ năng thành điện năng. Gearbox tăng tốc độ quay chứ không trực tiếp biến cơ năng thành điện.",
          "paraphrase": "mechanical to electrical conversion → generator",
          "acceptedAnswers": [
            "a generator"
          ]
        },
        {
          "id": "q05",
          "number": 5,
          "type": "features",
          "prompt": "Changes the orientation of the enclosure when the wind changes direction",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "the yaw system turns the enclosure horizontally in response to a change in wind direction"
          ],
          "explanation": "Yaw thay đổi hướng khoang máy theo phương ngang khi hướng gió đổi (C). Pitch (D) chỉ đổi góc từng cánh; không đồng nhất hai chuyển động này.",
          "paraphrase": "orientation → turns horizontally"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "features",
          "prompt": "Supplies the rotation to the electrical conversion unit in a direct-drive design",
          "answer": "A",
          "paragraph": "B",
          "evidence": [
            "A design in which the rotor drives the generator directly dispenses with the gearbox."
          ],
          "explanation": "Đoạn B nói rõ trong thiết kế direct-drive, rôto truyền chuyển động trực tiếp tới máy phát và không cần hộp số. Không suy rộng điều này cho mọi tua-bin.",
          "paraphrase": "direct mechanical drive → rotor drives directly"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "features",
          "prompt": "Adjusts the angle of individual blades",
          "answer": "D",
          "paragraph": "C",
          "evidence": [
            "the pitch system, which alters the angle of individual blades"
          ],
          "explanation": "Pitch điều chỉnh góc từng cánh (C), không xoay cả khoang máy như yaw. Cụm individual blades là dấu hiệu phân biệt hai hệ thống.",
          "paraphrase": "adjusts → alters"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "features",
          "prompt": "Can receive information about the wind from measuring instruments",
          "answer": "B",
          "paragraph": "C",
          "evidence": [
            "A control system may receive information from instruments measuring wind conditions."
          ],
          "explanation": "Đoạn C nêu hệ điều khiển có thể nhận thông tin từ các thiết bị đo điều kiện gió. Điều này nói về luồng thông tin, không phải nguồn cơ năng hay một cơ cấu quay.",
          "paraphrase": "information about wind → wind conditions"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "features",
          "prompt": "Can help restrict the driving force supplied by the air",
          "answer": "D",
          "paragraph": "C",
          "evidence": [
            "A change of blade angle can reduce the driving force exerted by the air"
          ],
          "explanation": "Đổi góc cánh (pitch) có thể giảm lực do gió tác dụng và từ đó giới hạn công suất. Câu hỏi hỏi cơ chế điều chỉnh lực, không hỏi hệ nào tạo ra điện.",
          "paraphrase": "restrict → reduce"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "endings",
          "prompt": "In the hypothetical comparison of two locations with equal average wind speeds,",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "there is no basis for asserting that the annual energy totals will be equal"
          ],
          "explanation": "E đúng: cùng tốc độ gió trung bình chưa đủ để suy ra cùng sản lượng vì quan hệ tốc độ–công suất phi tuyến. Bài cũng không khẳng định địa điểm nào chắc chắn có lợi hơn.",
          "paraphrase": "equal averages ≠ equal totals"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "endings",
          "prompt": "When wind speeds are exceptionally high,",
          "answer": "B",
          "paragraph": "D",
          "evidence": [
            "At exceptionally high speeds the machine may shut down to protect itself."
          ],
          "explanation": "B đúng: gió quá mạnh có thể khiến máy dừng để tự bảo vệ (D). C sai vì hệ điều khiển có thể giới hạn công suất; từ may trong bài không cho phép kết luận must.",
          "paraphrase": "shut down → stop operating"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "endings",
          "prompt": "A capacity factor may be low",
          "answer": "D",
          "paragraph": "F",
          "evidence": [
            "A low value could reflect a shortage of suitable wind, interruptions to operation or a combination of influences."
          ],
          "explanation": "D đúng: thiết bị không sẵn sàng trong một phần kỳ tính là một nguyên nhân có thể làm hệ số thấp (E–F). F sai: chỉ số không trực tiếp đo hiệu suất khí động; thiếu gió cũng là một nguyên nhân khác.",
          "paraphrase": "interruptions → periods of unavailability"
        },
        {
          "id": "q13",
          "number": 13,
          "type": "endings",
          "prompt": "Even when two installations have identical capacity factors,",
          "answer": "A",
          "paragraph": "F",
          "evidence": [
            "two installations with the same capacity factor need not have supplied the same amount of electricity if their ratings differ."
          ],
          "explanation": "A đúng: cùng tỷ số không bảo đảm cùng tử số nếu công suất định mức khác (F). F sai vì hệ số công suất không đo trực tiếp hiệu suất khí động của cánh. Cần phân biệt tỷ số sản lượng với lượng điện thực tế.",
          "paraphrase": "same ratio ≠ same amount"
        }
      ],
      "vocabulary": [
        {
          "word": "sheltered",
          "meaning": "khuất gió",
          "context": "a sheltered valley"
        },
        {
          "word": "convey",
          "meaning": "truyền, chuyển",
          "context": "is conveyed along"
        },
        {
          "word": "dispense with",
          "meaning": "không cần đến",
          "context": "dispenses with the gearbox"
        },
        {
          "word": "exert",
          "meaning": "tác dụng, tạo ra (lực)",
          "context": "force exerted by the air"
        },
        {
          "word": "interchangeable",
          "meaning": "có thể thay thế lẫn nhau",
          "context": "is not interchangeable with"
        },
        {
          "word": "non-linear",
          "meaning": "phi tuyến",
          "context": "This non-linear relationship"
        },
        {
          "word": "disregard",
          "meaning": "bỏ qua",
          "context": "disregards such factors"
        },
        {
          "word": "substitution",
          "meaning": "sự thay thế",
          "context": "the substitution of a convenient indicator"
        }
      ]
    }
  ]
};
if(typeof module!=='undefined'&&module.exports)module.exports=LIBRARY_DATA;
