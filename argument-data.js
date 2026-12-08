/* Editorial paragraph drills, not full IELTS items. Exact excerpts from Practice Library. */
const ARGUMENT_DATA = [
  {
    "id": "argument-01",
    "revision": 1,
    "passage": "lab-001",
    "paragraph": "C",
    "kind": "main",
    "prompt": "Which statement best captures the main point of the paragraph?",
    "options": {
      "A": "Pavement temperatures are more sensitive to vegetation than air temperatures in every setting.",
      "B": "The meaning of a temperature measurement matters when comparing evidence for urban planting.",
      "C": "Air temperature should replace surface temperature as the standard measure of urban cooling.",
      "D": "Researchers should reconcile different temperature readings by using their average."
    },
    "answer": "B",
    "rationales": {
      "A": "Ví dụ giả định không thiết lập quy luật cho mọi nơi.",
      "B": "Đúng: cần biết đại lượng được đo trước khi so sánh và áp dụng.",
      "C": "Tác giả không chọn một đại lượng duy nhất cho mọi mục tiêu.",
      "D": "Không có đề xuất tính trung bình hai đại lượng khác nhau."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "researchers do not always measure the same thing",
        "vi": "Các nghiên cứu có thể đo đại lượng khác nhau."
      },
      {
        "role": "Ví dụ",
        "evidence": "one team records the temperature of the pavement and another measures the surrounding air",
        "vi": "Hai phép đo giả định làm rõ sự khác biệt."
      },
      {
        "role": "Kết luận",
        "evidence": "it is particularly important to establish what a measurement represents",
        "vi": "Hiểu đại lượng trước khi dùng làm căn cứ."
      }
    ],
    "lesson": "Ý chính bao quát cả ví dụ và kết luận; không biến một ví dụ thành quy luật."
  },
  {
    "id": "argument-02",
    "revision": 1,
    "passage": "lab-001",
    "paragraph": "F",
    "kind": "function",
    "prompt": "Why does the writer suggest including a comparable unplanted site?",
    "options": {
      "A": "To estimate the number of trees needed for a different route.",
      "B": "To demonstrate that weather changes affect only sites without trees.",
      "C": "To make it easier to distinguish the effect of planting from changes in weather.",
      "D": "To replace measurements taken before planting with a more representative comparison."
    },
    "answer": "C",
    "rationales": {
      "A": "Không nhằm ước tính số cây.",
      "B": "Đoạn nói thời tiết có thể ảnh hưởng đến kết quả, không giới hạn ở nơi không trồng.",
      "C": "Đúng: đối chứng giúp tránh quy mọi thay đổi cho cây.",
      "D": "Tác giả đề xuất cả so sánh trước–sau lẫn địa điểm đối chứng."
    },
    "parts": [
      {
        "role": "Luận điểm",
        "evidence": "The purpose of planting should also determine how its success is assessed.",
        "vi": "Mục tiêu quyết định cách đánh giá."
      },
      {
        "role": "Đề xuất phương pháp",
        "evidence": "include a comparable unplanted site, so that a change in the weather is not immediately attributed to the trees",
        "vi": "Đối chứng hỗ trợ diễn giải nguyên nhân."
      },
      {
        "role": "Giới hạn",
        "evidence": "Such a design would not eliminate every possible source of error",
        "vi": "Không loại được mọi nguồn sai số."
      }
    ],
    "lesson": "Khi hỏi chức năng một chi tiết, tìm quan hệ giữa chi tiết và mục tiêu của phương pháp."
  },
  {
    "id": "argument-03",
    "revision": 1,
    "passage": "lab-002",
    "paragraph": "D",
    "kind": "main",
    "prompt": "Which heading best summarises the paragraph?",
    "options": {
      "A": "The need to distinguish preserved specimens from datable specimens",
      "B": "A method for obtaining confirmed dates from a larger timber collection",
      "C": "The significance of missing dates for reconstructing the timing of occupation",
      "D": "The timber choices that best preserve evidence of past environments"
    },
    "answer": "A",
    "rationales": {
      "A": "Đúng: bảo tồn được mẫu không đồng nghĩa có thể định niên đại.",
      "B": "Không trình bày cách tăng kích thước bộ mẫu.",
      "C": "Đoạn cảnh báo không suy từ thiếu ngày sang thiếu cư trú, đây chỉ là hệ quả.",
      "D": "Không xếp hạng các lựa chọn gỗ để bảo tồn chứng cứ môi trường."
    },
    "parts": [
      {
        "role": "Luận điểm",
        "evidence": "The availability of wood does not guarantee the availability of dates.",
        "vi": "Câu mở đầu xác định vấn đề."
      },
      {
        "role": "Bằng chứng",
        "evidence": "investigations produced hundreds of specimens, but relatively few could be assigned confirmed dates",
        "vi": "Trường hợp thực tế hỗ trợ luận điểm."
      },
      {
        "role": "Khái quát",
        "evidence": "preservation and analytical suitability are separate properties",
        "vi": "Tách hai thuộc tính."
      },
      {
        "role": "Hệ quả",
        "evidence": "The example also cautions against assuming that the absence of a confirmed date indicates the absence of human occupation during a particular period.",
        "vi": "Đây là suy diễn mà đoạn cảnh báo không nên thực hiện."
      }
    ],
    "lesson": "Đừng chọn heading chỉ vì nó chứa tên một địa điểm hay chi tiết nổi bật."
  },
  {
    "id": "argument-04",
    "revision": 1,
    "passage": "lab-002",
    "paragraph": "E",
    "kind": "function",
    "prompt": "What does the hypothetical beam with an earlier date illustrate?",
    "options": {
      "A": "The outermost surviving ring gives the precise year in which a building was completed.",
      "B": "A discrepancy between beam dates normally signals a mistake in the ring chronology.",
      "C": "Removal of outer layers is the primary explanation for early dates in a building.",
      "D": "A timber date may relate to a different event from the construction of the structure."
    },
    "answer": "D",
    "rationales": {
      "A": "Đoạn nói ngày vòng cây không tự động là ngày xây.",
      "B": "Không cho rằng chênh lệch là lỗi chuỗi vòng.",
      "C": "Đoạn nêu nhiều khả năng, ví dụ cụ thể là tái sử dụng gỗ.",
      "D": "Đúng: ngày của gỗ không tất yếu trùng với sự kiện xây dựng."
    },
    "parts": [
      {
        "role": "Giới hạn",
        "evidence": "Nor does a reliable felling date automatically identify the date of construction.",
        "vi": "Phân biệt ngày đốn và ngày xây."
      },
      {
        "role": "Lý do",
        "evidence": "Timber may have been stored, collected after a tree died or transferred from an earlier building.",
        "vi": "Các sự kiện trung gian có thể làm lệch ngày."
      },
      {
        "role": "Ví dụ",
        "evidence": "might be reused material rather than evidence that the entire structure is older",
        "vi": "Minh họa khả năng tái sử dụng, không khẳng định đây là sự kiện thật."
      }
    ],
    "lesson": "Ví dụ giả định cho thấy một khả năng, không chứng minh tần suất của khả năng đó."
  },
  {
    "id": "argument-05",
    "revision": 1,
    "passage": "lab-003",
    "paragraph": "C",
    "kind": "main",
    "prompt": "What is the central recommendation?",
    "options": {
      "A": "Learners should postpone feedback until they can reconstruct the correct answer independently.",
      "B": "Incorrect answers should be collected primarily to measure the difficulty of a course.",
      "C": "Practice should include feedback that helps learners identify and revise misunderstandings.",
      "D": "Feedback should concentrate on correct answers to make their retention more durable."
    },
    "answer": "C",
    "rationales": {
      "A": "Không có đề xuất trì hoãn.",
      "B": "Mục tiêu là sửa hiểu sai, không đo độ khó khóa học.",
      "C": "Đúng: phản hồi là cơ hội xác định và điều chỉnh lỗi.",
      "D": "Không giới hạn phản hồi vào đáp án đúng."
    },
    "parts": [
      {
        "role": "Điều kiện",
        "evidence": "An unanswered question can be informative, provided that it is not the end of the learning process.",
        "vi": "Câu trả lời chưa có vẫn hữu ích nếu tiếp tục học."
      },
      {
        "role": "Cơ chế",
        "evidence": "Corrective feedback supplies information against which an attempted answer can be assessed.",
        "vi": "Phản hồi cung cấp chuẩn so sánh."
      },
      {
        "role": "Khuyến nghị",
        "evidence": "The opportunity to revise a misunderstanding is a reason to include feedback",
        "vi": "Nêu lý do đưa phản hồi vào quá trình học."
      }
    ],
    "lesson": "Đọc cả điều kiện và lý do trước khi tóm tắt khuyến nghị."
  },
  {
    "id": "argument-06",
    "revision": 1,
    "passage": "lab-003",
    "paragraph": "E",
    "kind": "function",
    "prompt": "Why does the writer propose asking students to explain a principle in a new case?",
    "options": {
      "A": "To make differences in the ability to use knowledge more visible than familiar practice scores do.",
      "B": "To ensure that both students encounter exactly the same questions on a later test.",
      "C": "To establish the relative effect of memorising answer locations on long-term retention.",
      "D": "To replace the need to interpret scores with a single more difficult assessment."
    },
    "answer": "A",
    "rationales": {
      "A": "Đúng: trường hợp mới giúp bộc lộ khả năng vận dụng.",
      "B": "Hai người đã làm cùng bộ câu; mục đích không phải đồng nhất đề sau.",
      "C": "Đây không phải thực nghiệm đo hiệu ứng ghi nhớ.",
      "D": "Tác giả vẫn yêu cầu diễn giải điểm trong bối cảnh nhiệm vụ."
    },
    "parts": [
      {
        "role": "Ví dụ",
        "evidence": "Their equal marks do not warrant identical conclusions about their ability to apply the knowledge.",
        "vi": "Điểm bằng nhau chưa đủ căn cứ về năng lực."
      },
      {
        "role": "Đề xuất",
        "evidence": "explain why a principle applies to a new case",
        "vi": "Thay đổi nhiệm vụ để thấy khả năng vận dụng."
      },
      {
        "role": "Giới hạn",
        "evidence": "not a report of an experiment with those two students",
        "vi": "Không phải kết quả thực nghiệm."
      }
    ],
    "lesson": "Phân biệt mục đích của đề xuất với kết quả của một thí nghiệm."
  },
  {
    "id": "argument-07",
    "revision": 1,
    "passage": "lab-009",
    "paragraph": "D",
    "kind": "main",
    "prompt": "Which heading best reflects the paragraph?",
    "options": {
      "A": "The maintenance advantage of concentrating conversion equipment",
      "B": "The influence of shading on the output of individual modules",
      "C": "The cost of allowing panels to operate independently",
      "D": "Comparing conversion arrangements in relation to site conditions and needs"
    },
    "answer": "D",
    "rationales": {
      "A": "Chỉ bao quát một lợi thế của bố trí trung tâm.",
      "B": "Chỉ bao quát một lợi thế của bố trí cấp mô-đun.",
      "C": "Chi phí chỉ được nhắc như yếu tố chưa xét, không được phân tích.",
      "D": "Đúng: hai cấu hình có ưu thế khác nhau tùy điều kiện."
    },
    "parts": [
      {
        "role": "So sánh",
        "evidence": "The central arrangement can be simpler to service",
        "vi": "Ưu thế bảo trì."
      },
      {
        "role": "Đối chiếu",
        "evidence": "allows panels to operate independently",
        "vi": "Ưu thế vận hành của phương án còn lại."
      },
      {
        "role": "Giới hạn",
        "evidence": "It would be misleading to conclude from them that one arrangement must be superior on every roof.",
        "vi": "Không suy ra phương án tốt nhất cho mọi mái."
      }
    ],
    "lesson": "Heading tốt bao quát cả hai phía của phép so sánh."
  },
  {
    "id": "argument-08",
    "revision": 1,
    "passage": "lab-009",
    "paragraph": "F",
    "kind": "function",
    "prompt": "Why does the writer describe a hypothetical procurement exercise?",
    "options": {
      "A": "To identify the test conditions under which a cell reaches its highest efficiency.",
      "B": "To illustrate how standardised comparisons can be combined with site and operational assessments.",
      "C": "To argue that output at the proposed site is a sufficient basis for selecting equipment.",
      "D": "To establish the order in which manufacturers should redesign their devices."
    },
    "answer": "B",
    "rationales": {
      "A": "Không xác định điều kiện hiệu suất cao nhất.",
      "B": "Đúng: minh họa trình tự đưa kết quả thử vào quyết định thực tế.",
      "C": "Sản lượng tại chỗ là một bước, không đủ cho mọi nhu cầu.",
      "D": "Đề xuất cho kỹ sư mua sắm, không cho nhà sản xuất thiết kế lại."
    },
    "parts": [
      {
        "role": "Luận điểm",
        "evidence": "A test of cell efficiency, a record of energy produced by a roof and an assessment of backup capability are not interchangeable.",
        "vi": "Các phép đánh giá trả lời câu hỏi khác nhau."
      },
      {
        "role": "Ví dụ",
        "evidence": "then examine the likely output at the proposed site, and finally check that the design meets the intended operational needs",
        "vi": "Minh họa nối phép thử với ứng dụng."
      },
      {
        "role": "Kết luận",
        "evidence": "It places the research result within a wider decision about the application of technology.",
        "vi": "Xác định chức năng của ví dụ."
      }
    ],
    "lesson": "Xem ví dụ như cách cụ thể hóa lập luận, không phải một nghiên cứu mới."
  },
  {
    "id": "argument-09",
    "revision": 1,
    "passage": "lab-010",
    "paragraph": "C",
    "kind": "main",
    "prompt": "What is the main point of the paragraph?",
    "options": {
      "A": "Photographic updates provide a more reliable account of the past than field surveys.",
      "B": "The printing year is the most useful date when comparing historical map editions.",
      "C": "A prominent map date may not identify when particular features were recorded.",
      "D": "Historical sheets with the same principal year should be treated as equivalent editions."
    },
    "answer": "C",
    "rationales": {
      "A": "Không xếp hạng ảnh với khảo sát.",
      "B": "Bài nói ngày in không nhất thiết là ngày quan sát.",
      "C": "Đúng: cần giải thích các loại ngày trước khi định niên đại đặc điểm.",
      "D": "Các tờ cùng năm chính có thể là các ấn bản khác nhau."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "historical topographic sheets bearing the same principal year may represent different editions",
        "vi": "Cùng năm không nhất thiết cùng ấn bản."
      },
      {
        "role": "Ví dụ",
        "evidence": "A road introduced during the update cannot safely be assigned to 1930",
        "vi": "Không gán ngày biên soạn cho đặc điểm bổ sung sau."
      },
      {
        "role": "Kết luận",
        "evidence": "The dates in the margin are part of the evidence",
        "vi": "Ngày ở lề là chứng cứ cần diễn giải."
      }
    ],
    "lesson": "Phân biệt chủ đề chung với lời cảnh báo cụ thể của tác giả."
  },
  {
    "id": "argument-10",
    "revision": 1,
    "passage": "lab-010",
    "paragraph": "E",
    "kind": "function",
    "prompt": "Why does the writer suggest using business directories or photographs?",
    "options": {
      "A": "To help determine whether an omission reflects a real change or a difference in map selection.",
      "B": "To establish that regional maps are inherently unsuitable for historical research.",
      "C": "To confirm that all workshops on an insurance plan remained in operation.",
      "D": "To assess whether two mapmakers relied on precisely the same surveying equipment."
    },
    "answer": "A",
    "rationales": {
      "A": "Đúng: nguồn độc lập giúp phân biệt hai khả năng.",
      "B": "Không phủ định toàn bộ giá trị của bản đồ vùng.",
      "C": "Nguồn bổ sung hỗ trợ kiểm tra, không bảo đảm tất cả còn hoạt động.",
      "D": "Không nhằm xác định thiết bị khảo sát."
    },
    "parts": [
      {
        "role": "Khả năng",
        "evidence": "A building might have been demolished, but it might instead have ceased to meet the criteria for inclusion.",
        "vi": "Hai cách giải thích cho sự vắng mặt."
      },
      {
        "role": "Giới hạn",
        "evidence": "insufficient, on its own, to demonstrate a decline in manufacturing",
        "vi": "Một khác biệt chưa đủ chứng minh suy giảm."
      },
      {
        "role": "Đề xuất",
        "evidence": "could help distinguish a change in the town from a change in the information selected for display",
        "vi": "Dùng nguồn khác kiểm tra cách giải thích."
      }
    ],
    "lesson": "Chức năng của nguồn bổ sung là giảm bất định, không bảo đảm kết luận."
  },
  {
    "id": "argument-11",
    "revision": 1,
    "passage": "lab-011",
    "paragraph": "D",
    "kind": "main",
    "prompt": "Which statement best represents the paragraph?",
    "options": {
      "A": "Meteorological observations are a more accurate measure of the sea than acoustic instruments.",
      "B": "Electronic monitoring improves availability and context, but these gains do not establish accuracy or cause.",
      "C": "Fast delivery of observations makes additional records unnecessary during operational decisions.",
      "D": "Acoustic instruments are valuable chiefly because they identify the cause of unexpected water-level changes."
    },
    "answer": "B",
    "rationales": {
      "A": "Không so sánh độ chính xác theo cách này.",
      "B": "Đúng: lợi ích truyền tin và thông tin bổ sung không đồng nghĩa chính xác hay chứng minh nguyên nhân.",
      "C": "Bài nêu giá trị của dữ liệu bổ sung.",
      "D": "Cảm biến đo khoảng cách, không tự xác định nguyên nhân."
    },
    "parts": [
      {
        "role": "Lợi ích",
        "evidence": "Measurements can be transmitted without waiting for a visitor to collect a physical record.",
        "vi": "Truyền dữ liệu nhanh hơn."
      },
      {
        "role": "Giới hạn nguyên nhân",
        "evidence": "although it cannot by itself establish the cause",
        "vi": "Dữ liệu thêm chưa đủ chứng minh nguyên nhân."
      },
      {
        "role": "Kết luận",
        "evidence": "the speed with which a reading becomes available is a different property from the accuracy of the reading itself",
        "vi": "Tốc độ khác độ chính xác."
      }
    ],
    "lesson": "Một heading/summary tốt phải giữ cả mặt lợi và giới hạn khi đoạn có tương phản."
  },
  {
    "id": "argument-12",
    "revision": 1,
    "passage": "lab-011",
    "paragraph": "F",
    "kind": "function",
    "prompt": "Why does the writer contrast operational decisions with the study of long-term change?",
    "options": {
      "A": "To suggest that historical series should be used only when recent readings are unavailable.",
      "B": "To show that a monitoring system should be judged chiefly by how long it has been operating.",
      "C": "To argue that modern transmission standards can be applied to all historical observations.",
      "D": "To explain why a single quality criterion cannot serve every use of water-level data."
    },
    "answer": "D",
    "rationales": {
      "A": "Không đưa điều kiện loại trừ đó.",
      "B": "Độ dài không phải tiêu chí chủ yếu cho mọi mục đích.",
      "C": "Đoạn phản đối áp dụng tốc độ hiện đại cho mọi quan sát lịch sử.",
      "D": "Đúng: mục đích sử dụng quyết định tiêu chí ưu tiên."
    },
    "parts": [
      {
        "role": "Đối chiếu",
        "evidence": "a recent observation may matter more than a century of earlier readings",
        "vi": "Quyết định vận hành ưu tiên thông tin gần."
      },
      {
        "role": "Điều kiện",
        "evidence": "an uninterrupted series is of considerable interest, provided that its reference and the circumstances of measurement are adequately documented",
        "vi": "Nghiên cứu dài hạn cần chuỗi có hồ sơ tham chiếu."
      },
      {
        "role": "Khái quát",
        "evidence": "The purpose of the inquiry should therefore determine which qualities of a dataset deserve priority.",
        "vi": "Mục đích quyết định tiêu chí."
      }
    ],
    "lesson": "Tìm câu khái quát sau khi tác giả đặt hai trường hợp cạnh nhau."
  },
  {
    "id": "argument-13",
    "revision": 1,
    "passage": "lab-004",
    "paragraph": "E",
    "kind": "main",
    "prompt": "Which heading best summarises the paragraph?",
    "options": {
      "A": "The importance of measuring pumping responses in their temporal context",
      "B": "The selection of a location for the most productive pumping well",
      "C": "The use of a short trial to determine future seasonal water demand",
      "D": "The advantages of measuring water levels after extraction has stopped"
    },
    "answer": "A",
    "rationales": {
      "A": "Đúng: toàn đoạn giải thích chuỗi và bối cảnh đo, không chỉ một thời điểm.",
      "B": "Vị trí giếng quan sát là một chi tiết, không phải mục tiêu tối ưu sản lượng.",
      "C": "Đoạn cảnh báo thử nghiệm ngắn chưa đủ cho kết luận dài hạn.",
      "D": "Chỉ nêu một phần của trình tự đo."
    },
    "parts": [
      {
        "role": "Bối cảnh",
        "evidence": "Suppose a town wants to increase pumping",
        "vi": "Nêu nhu cầu tăng khai thác giả định."
      },
      {
        "role": "Phương pháp",
        "evidence": "Measurements taken before, during and after a trial",
        "vi": "So sánh theo các giai đoạn."
      },
      {
        "role": "Giới hạn",
        "evidence": "the town should not interpret a single short trial as a complete account of the long-term response",
        "vi": "Một thử nghiệm không đại diện dài hạn."
      },
      {
        "role": "Kết luận",
        "evidence": "the sequence and context of measurements can matter just as much as the measurements themselves",
        "vi": "Thời điểm và bối cảnh có giá trị giải thích."
      }
    ],
    "lesson": "Heading cần bao quát lý do dùng chuỗi quan trắc, không chỉ nhắc tới vị trí giếng."
  },
  {
    "id": "argument-14",
    "revision": 1,
    "passage": "lab-006",
    "paragraph": "E",
    "kind": "function",
    "prompt": "Why does the writer mention a flood that deepens the central part of a river?",
    "options": {
      "A": "To explain how a gauge can measure the shape of a channel.",
      "B": "To illustrate why an established height–flow relationship may need to be checked again.",
      "C": "To identify the point at which a measuring instrument becomes unreliable.",
      "D": "To show why a curve from one river can be applied to a neighbouring river."
    },
    "answer": "B",
    "rationales": {
      "A": "Đoạn không nói thiết bị đo hình dạng lòng sông.",
      "B": "Đúng: thay đổi lòng dẫn có thể làm quan hệ cũ không còn phù hợp.",
      "C": "Thiết bị có thể vẫn hoạt động bình thường.",
      "D": "Kết luận cảnh báo không chuyển nguyên đường cong sang sông khác."
    },
    "parts": [
      {
        "role": "Nguyên nhân",
        "evidence": "During a flood, erosion may remove material from its bed",
        "vi": "Xói mòn có thể thay đổi lòng dẫn."
      },
      {
        "role": "Ví dụ",
        "evidence": "a flood deepens the central part of a river",
        "vi": "Ví dụ giả định cụ thể hóa thay đổi hình dạng."
      },
      {
        "role": "Hệ quả",
        "evidence": "Applying the old relationship without further checks might produce a misleading estimate of the flow.",
        "vi": "Dùng quan hệ cũ có thể ước tính sai."
      },
      {
        "role": "Kiểm chứng",
        "evidence": "New field measurements can be compared with the established curve",
        "vi": "Đo mới để kiểm tra đường cong."
      }
    ],
    "lesson": "Ví dụ giải thích vì sao phép chuyển đổi cần cập nhật, không phải vì thiết bị bị hỏng."
  },
  {
    "id": "argument-15",
    "revision": 1,
    "passage": "lab-007",
    "paragraph": "B",
    "kind": "main",
    "prompt": "Which statement best captures the main point?",
    "options": {
      "A": "An exhibition should use the lower of two available light intensities.",
      "B": "Equivalent light doses establish that the same drawing will fade equally.",
      "C": "Combining brightness and duration helps budget exposure but does not fully predict damage.",
      "D": "A numerical dose can determine the spectral composition of gallery lighting."
    },
    "answer": "C",
    "rationales": {
      "A": "Không đề xuất chọn cường độ thấp hơn một cách mặc định.",
      "B": "Cùng liều số học không đủ dự báo phai màu.",
      "C": "Đúng: nêu cả ích lợi và giới hạn của phép tính.",
      "D": "Thành phần phổ là một yếu tố làm phức tạp so sánh, không suy ra từ liều."
    },
    "parts": [
      {
        "role": "Phương pháp",
        "evidence": "multiplying the level by the exposure time in hours",
        "vi": "Kết hợp độ rọi và thời gian."
      },
      {
        "role": "Ví dụ",
        "evidence": "Both arrangements would contribute the same numerical dose of 300 lux hours.",
        "vi": "Hai phương án có cùng liều số học."
      },
      {
        "role": "Giới hạn",
        "evidence": "it cannot alone establish how much a particular drawing will fade",
        "vi": "Liều chưa đủ dự báo tổn hại."
      },
      {
        "role": "Điều kiện",
        "evidence": "Its materials and their sensitivity must be considered",
        "vi": "Cần tính vật liệu và độ nhạy."
      }
    ],
    "lesson": "Một ý chính tốt thường giữ cả luận điểm lẫn giới hạn mà tác giả nhấn mạnh."
  },
  {
    "id": "argument-16",
    "revision": 1,
    "passage": "lab-008",
    "paragraph": "B",
    "kind": "function",
    "prompt": "What is the purpose of the rent-and-fruit example?",
    "options": {
      "A": "To show why the percentage increase in rent should be estimated from the price of fruit.",
      "B": "To demonstrate the official procedure for calculating every component of the CPI.",
      "C": "To explain why categories with similar weights may have different price increases.",
      "D": "To demonstrate how expenditure weights affect the contribution of a price increase."
    },
    "answer": "D",
    "rationales": {
      "A": "Hai mức tăng được cho trước, không suy ra từ nhau.",
      "B": "Tác giả nói đây chỉ là ví dụ dạy học.",
      "C": "Tỷ trọng trong ví dụ khác nhau, không tương tự.",
      "D": "Đúng: mức tăng lớn hơn không nhất thiết đóng góp lớn hơn khi trọng số thấp hơn."
    },
    "parts": [
      {
        "role": "Luận điểm",
        "evidence": "the relative importance of different purchases",
        "vi": "Chỉ số phải phản ánh tầm quan trọng tương đối."
      },
      {
        "role": "Giả định",
        "evidence": "rent accounts for four fifths of the original expenditure",
        "vi": "Tiền thuê chiếm 80% giỏ giả định."
      },
      {
        "role": "Kết quả",
        "evidence": "The rent increase adds four percentage points to the total and the fruit increase adds two.",
        "vi": "Đóng góp lần lượt là 4 và 2 điểm phần trăm."
      },
      {
        "role": "Giới hạn",
        "evidence": "The example is a teaching device, not a description of the full official calculation.",
        "vi": "Đây không phải thuật toán CPI đầy đủ."
      }
    ],
    "lesson": "Đọc ví dụ số để nhận ra quan hệ giữa trọng số và mức tăng, không nhầm với mô tả quy trình chính thức."
  },
  {
    "id": "argument-17",
    "revision": 1,
    "passage": "lab-012",
    "paragraph": "A",
    "kind": "main",
    "prompt": "Which heading best summarises this paragraph?",
    "options": {
      "A": "The distinction between visual precision and the meaning of mapped categories",
      "B": "The visual techniques needed to make satellite maps attractive",
      "C": "The benefits of assigning several categories to every location",
      "D": "The use of photographs to validate classification results"
    },
    "answer": "A",
    "rationales": {
      "A": "Đúng: đường ranh sắc nét không đảm bảo hiểu đúng bề mặt; phải xét ý nghĩa nhãn.",
      "B": "Tác giả không hướng dẫn trang trí bản đồ.",
      "C": "Không đề xuất gán nhiều nhãn cho mọi vị trí.",
      "D": "Không mô tả phương pháp kiểm định bằng ảnh."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "A satellite map of land cover can look remarkably authoritative.",
        "vi": "Hình thức tạo cảm giác có thẩm quyền."
      },
      {
        "role": "Giải thích",
        "evidence": "it is the outcome of a classification procedure.",
        "vi": "Bản đồ là kết quả phân loại."
      },
      {
        "role": "Ví dụ",
        "evidence": "A patch containing both trees and grass",
        "vi": "Bề mặt hỗn hợp có thể chỉ mang một nhãn."
      },
      {
        "role": "Kết luận",
        "evidence": "A useful assessment begins by asking what the labels are intended to represent",
        "vi": "Ưu tiên ý nghĩa của nhãn."
      }
    ],
    "lesson": "Tìm luận điểm bao quát sự đối lập giữa vẻ ngoài và ý nghĩa, không chọn chi tiết về màu sắc."
  },
  {
    "id": "argument-18",
    "revision": 1,
    "passage": "lab-012",
    "paragraph": "D",
    "kind": "function",
    "prompt": "Why does the writer contrast the researcher with the planner?",
    "options": {
      "A": "To suggest that the planner’s conversion estimates are less accurate",
      "B": "To illustrate why the necessary precision of change dates depends on the purpose of the inquiry",
      "C": "To show that only a researcher can identify classification errors",
      "D": "To establish that annual maps are more reliable than a decade-long record"
    },
    "answer": "B",
    "rationales": {
      "A": "Không so sánh độ chính xác kết quả của hai người.",
      "B": "Đúng: hai mục tiêu cần độ khớp thời gian khác nhau.",
      "C": "Không nói chỉ nhà nghiên cứu mới phát hiện lỗi.",
      "D": "Không xếp hạng độ tin cậy hai chuỗi."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "The task becomes more demanding when the object of interest is change",
        "vi": "Phân tích thay đổi khó hơn."
      },
      {
        "role": "Khả năng",
        "evidence": "a real conversion may have been recorded a year later than it occurred.",
        "vi": "Có thể ghi nhận trễ."
      },
      {
        "role": "Điều kiện",
        "evidence": "Whether that delay matters depends on the question being investigated.",
        "vi": "Tầm quan trọng tùy câu hỏi."
      },
      {
        "role": "Ví dụ",
        "evidence": "A researcher studying the response to an event in a specified year may require a much closer temporal match",
        "vi": "Ví dụ đối chiếu nhu cầu thời gian."
      }
    ],
    "lesson": "Ví dụ hai người dùng minh họa sự phụ thuộc vào mục tiêu, không phải sự hơn kém giữa nghề nghiệp."
  },
  {
    "id": "argument-19",
    "revision": 1,
    "passage": "lab-013",
    "paragraph": "E",
    "kind": "main",
    "prompt": "Which statement best captures the main point?",
    "options": {
      "A": "Annual wage statistics are less reliable than surveys of household activities.",
      "B": "Technological change necessarily lowers the monetary value of household work.",
      "C": "Updating prices can yield annual estimates without observing annual changes in household activities.",
      "D": "The Canadian study found that new technology had reduced time spent on domestic tasks."
    },
    "answer": "C",
    "rationales": {
      "A": "Không xếp hạng độ tin cậy hai nguồn.",
      "B": "Ví dụ chỉ nêu thời gian giảm; giá trị còn phụ thuộc đơn giá.",
      "C": "Đúng: cập nhật lương trên dữ liệu thời gian cố định không phải quan sát mới.",
      "D": "Công nghệ là ví dụ giả định, không phải kết quả Canada."
    },
    "parts": [
      {
        "role": "Dữ kiện",
        "evidence": "Statistics Canada combined the time-use information for 2015 with wage information for successive years.",
        "vi": "Dùng dữ liệu thời gian cố định và lương theo năm."
      },
      {
        "role": "Giả định",
        "evidence": "household activity patterns had remained broadly stable over that period.",
        "vi": "Giả định hoạt động ổn định."
      },
      {
        "role": "Ví dụ",
        "evidence": "a new technology halves the time needed for a widely performed household task.",
        "vi": "Giả định công nghệ làm giảm giờ công."
      },
      {
        "role": "Kết luận",
        "evidence": "without providing direct evidence of annual changes in household behaviour.",
        "vi": "Không phải bằng chứng trực tiếp về biến động hành vi."
      }
    ],
    "lesson": "Phân biệt năm của số liệu công bố với năm của dữ liệu đầu vào."
  },
  {
    "id": "argument-20",
    "revision": 1,
    "passage": "lab-013",
    "paragraph": "B",
    "kind": "function",
    "prompt": "What is the purpose of the example involving cooking and childcare?",
    "options": {
      "A": "To show that childcare always takes longer than meal preparation",
      "B": "To establish that every secondary activity should be counted as additional elapsed time",
      "C": "To suggest that a time-use diary is unable to record cooking accurately",
      "D": "To demonstrate a responsibility that a single-activity recording system might overlook"
    },
    "answer": "D",
    "rationales": {
      "A": "Không so sánh độ dài hai việc.",
      "B": "Tác giả nêu giới hạn của việc cộng thời gian.",
      "C": "Không nói việc nấu ăn bị ghi sai.",
      "D": "Đúng: trách nhiệm trông trẻ có thể biến mất khi chỉ ghi hoạt động chính."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "Even such a diary, however, can conceal important responsibilities.",
        "vi": "Nhật ký vẫn có thể bỏ sót trách nhiệm."
      },
      {
        "role": "Ví dụ",
        "evidence": "Imagine someone who prepares dinner while supervising a young child.",
        "vi": "Hai việc xảy ra đồng thời."
      },
      {
        "role": "Giải pháp",
        "evidence": "Allowing participants to report secondary activities can reduce this omission",
        "vi": "Ghi thêm hoạt động phụ giảm bỏ sót."
      },
      {
        "role": "Giới hạn",
        "evidence": "An hour of cooking accompanied by an hour of supervision does not mean that two hours have elapsed.",
        "vi": "Không đồng nhất thời lượng từng việc với thời gian đã trôi qua."
      }
    ],
    "lesson": "Nhận ra ví dụ hỗ trợ luận điểm về việc bỏ sót, không suy diễn quy tắc cộng giờ."
  },
  {
    "id": "argument-21",
    "revision": 1,
    "passage": "lab-014",
    "paragraph": "A",
    "kind": "main",
    "prompt": "Which statement best captures the main point of the paragraph?",
    "options": {
      "A": "An interview’s value depends on which aspect of the past is being investigated.",
      "B": "Administrative records are the most reliable evidence of how families experienced closure.",
      "C": "Mistakes about dates usually arise because interviews are delayed.",
      "D": "The emotional force of a recollection establishes its historical accuracy."
    },
    "answer": "A",
    "rationales": {
      "A": "Đúng: phân biệt giá trị bằng chứng theo câu hỏi.",
      "B": "Đảo vai trò hồ sơ và lời kể.",
      "C": "Không khẳng định nguyên nhân thường gặp.",
      "D": "Tác giả bác bỏ suy luận này."
    },
    "parts": [
      {
        "role": "Mở vấn đề",
        "evidence": "the historian has more than one kind of evidence to examine.",
        "vi": "Có nhiều loại bằng chứng."
      },
      {
        "role": "Ví dụ",
        "evidence": "A researcher interested in the date of closure would have reason to consult administrative documents",
        "vi": "Hồ sơ hữu ích cho ngày đóng cửa."
      },
      {
        "role": "Giới hạn",
        "evidence": "Nor does a moving account establish the accuracy of every detail within it.",
        "vi": "Xúc động không chứng minh mọi chi tiết đúng."
      },
      {
        "role": "Kết luận",
        "evidence": "An interview can be informative in one respect and unreliable in another",
        "vi": "Giá trị thay đổi theo khía cạnh."
      }
    ],
    "lesson": "Tìm luận điểm bao quát cả ví dụ và giới hạn."
  },
  {
    "id": "argument-22",
    "revision": 1,
    "passage": "lab-014",
    "paragraph": "C",
    "kind": "function",
    "prompt": "Why does the writer introduce a question about damage to the town?",
    "options": {
      "A": "To demonstrate that workshop closures necessarily harm most residents.",
      "B": "To illustrate how wording can shape what respondents choose to discuss.",
      "C": "To argue that researchers should avoid asking about losses at any stage.",
      "D": "To show that negative experiences can be measured more precisely than positive ones."
    },
    "answer": "B",
    "rationales": {
      "A": "Không có số liệu mức độ thiệt hại.",
      "B": "Đúng: cách hỏi gợi hướng trả lời.",
      "C": "Tác giả vẫn cho phép hỏi cụ thể sau.",
      "D": "Không so sánh độ chính xác phép đo."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "the relationship between an interview and the questions that produced it.",
        "vi": "Liên hệ câu hỏi và tư liệu."
      },
      {
        "role": "Ví dụ",
        "evidence": "Suppose that every worker is asked how the closure damaged the town.",
        "vi": "Ví dụ câu hỏi dẫn hướng."
      },
      {
        "role": "Giới hạn",
        "evidence": "the relative frequency of positive and negative experiences could not safely be inferred from it.",
        "vi": "Không đủ căn cứ suy ra tần suất."
      },
      {
        "role": "Giải pháp",
        "evidence": "A less restrictive opening question would allow the interviewee to identify the consequences worth discussing.",
        "vi": "Câu hỏi mở hơn để người kể chọn hệ quả."
      }
    ],
    "lesson": "Phân biệt mục đích minh họa với kết luận thống kê."
  },
  {
    "id": "argument-23",
    "revision": 1,
    "passage": "lab-014",
    "paragraph": "D",
    "kind": "main",
    "prompt": "Which statement best captures the main point of the paragraph?",
    "options": {
      "A": "The most reliable recruitment strategy is to interview retired workers.",
      "B": "The number of interviews alone determines how widely findings can be applied.",
      "C": "The appropriateness of a sample depends on the scope of the research claim.",
      "D": "A study restricted to one group cannot produce useful historical knowledge."
    },
    "answer": "C",
    "rationales": {
      "A": "Chỉ là ví dụ thuận tiện.",
      "B": "Tác giả phủ nhận chỉ xét số lượng.",
      "C": "Đúng: mẫu phù hợp phạm vi nhận định.",
      "D": "Mẫu hẹp có thể phù hợp mục tiêu hẹp."
    },
    "parts": [
      {
        "role": "Vấn đề",
        "evidence": "The limits of a collection also depend on who is absent from it.",
        "vi": "Chú ý người vắng mặt."
      },
      {
        "role": "Giới hạn mẫu",
        "evidence": "Its members, however, need not represent all those whose livelihoods were affected.",
        "vi": "Hội viên không nhất thiết đại diện tất cả."
      },
      {
        "role": "Điều kiện",
        "evidence": "a small collection restricted to one group might be entirely appropriate for a study explicitly concerned with that group.",
        "vi": "Mẫu hẹp phù hợp mục tiêu hẹp."
      },
      {
        "role": "Kết luận",
        "evidence": "a mismatch between the sample and the claim.",
        "vi": "Sai lệch giữa mẫu và phạm vi nhận định."
      }
    ],
    "lesson": "Không mặc định mẫu lớn luôn tốt hơn cho mọi câu hỏi."
  },
  {
    "id": "argument-24",
    "revision": 1,
    "passage": "lab-014",
    "paragraph": "E",
    "kind": "function",
    "prompt": "What is the purpose of the example involving hesitation and irony?",
    "options": {
      "A": "To recommend replacing written transcripts with complete recordings in every situation.",
      "B": "To explain why creating searchable transcripts generally reduces historical accuracy.",
      "C": "To establish that irony in a recording is always unambiguous.",
      "D": "To show that a transcript may omit cues relevant to the interpretation of speech."
    },
    "answer": "D",
    "rationales": {
      "A": "Không bác bỏ bản chép lời.",
      "B": "Không kết luận chung về giảm độ chính xác.",
      "C": "Không nói mỉa mai luôn rõ ràng.",
      "D": "Đúng: tín hiệu âm thanh có thể không xuất hiện trong chữ."
    },
    "parts": [
      {
        "role": "Lợi ích",
        "evidence": "producing a searchable written version can make particular passages easier to locate.",
        "vi": "Tìm đoạn dễ hơn."
      },
      {
        "role": "Ví dụ",
        "evidence": "an expression that looks unequivocal on the page might be preceded by hesitation or delivered with audible irony.",
        "vi": "Giọng nói bổ sung ngữ cảnh."
      },
      {
        "role": "Giới hạn",
        "evidence": "may consequently overlook cues that are relevant to interpretation.",
        "vi": "Có thể bỏ qua tín hiệu."
      },
      {
        "role": "Kết luận",
        "evidence": "This is a reason for retaining the original recording, not for rejecting transcription altogether.",
        "vi": "Giữ bản ghi, không bác bỏ bản chép."
      }
    ],
    "lesson": "Ví dụ hỗ trợ giới hạn của một hình thức tiếp cận, không phủ nhận giá trị của nó."
  }
];
if(typeof module!=='undefined'&&module.exports)module.exports=ARGUMENT_DATA;
