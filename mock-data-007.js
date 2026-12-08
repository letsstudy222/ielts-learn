/* Original AI-assisted practice, not official IELTS. All illustrative scenarios are hypothetical. */
const MOCK_DATA_007 = {
  "id": "mock-007",
  "revision": 1,
  "minutes": 60,
  "passages": [
    {
      "id": "mock-007-p1",
      "revision": 1,
      "title": "The second life of a sheet of paper",
      "topic": "Industrial processes · Materials",
      "sources": [
        {
          "title": "European Paper Recycling Council — The recycling process",
          "url": "https://www.paperforrecycling.eu/the-recycling-process/"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A discarded sheet of paper looks like a ready-made resource: its fibres have already been prepared for a previous use. Yet the decision to collect it is not equivalent to the decision to make a particular product from it. The material must travel through a system whose requirements depend on the intended output. A mill producing a brown protective carton need not achieve the same visual appearance as a mill supplying white writing paper. A collection scheme that increases the weight of material arriving at a sorting centre may therefore fail to increase the amount suitable for the latter mill. This is not necessarily a failure of the people who collected it. It reflects a distinction between the quantity of a resource and its suitability for a particular manufacturing purpose. The distinction matters when comparing recycling schemes.",
          "vi": "Một tờ giấy bị bỏ đi trông như tài nguyên có sẵn: sợi của nó đã được chuẩn bị cho lần sử dụng trước. Tuy nhiên, quyết định thu gom không đồng nghĩa với quyết định dùng nó để sản xuất một sản phẩm nhất định. Vật liệu phải đi qua hệ thống có yêu cầu phụ thuộc vào đầu ra mong muốn. Nhà máy sản xuất thùng bìa nâu bảo vệ hàng hóa không cần đạt vẻ ngoài giống nhà máy cung cấp giấy viết trắng. Vì vậy, chương trình thu gom làm tăng khối lượng vật liệu đưa đến trung tâm phân loại có thể không làm tăng lượng phù hợp với nhà máy thứ hai. Điều này chưa chắc là thất bại của người thu gom, mà phản ánh sự khác biệt giữa số lượng tài nguyên và độ phù hợp cho mục đích sản xuất cụ thể. Sự khác biệt quan trọng khi so sánh các chương trình tái chế."
        },
        {
          "id": "B",
          "en": "At the beginning of a simplified recycling route, used paper is collected and divided into grades. The purpose of this sorting is to direct material towards a process that can handle it, rather than to establish a universal ranking of all discarded sheets. At the mill, water and mechanical action convert the paper into a mixture of suspended fibres. This operation is known as pulping. The mixture is not yet a suitable feed for a paper machine, because it may contain fragments that are not cellulose fibres. Large contaminants are removed first, followed by repeated screening and cleaning. The precise equipment varies with the material and the desired grade. A factory may reject part of a delivery before the process begins if that material would interfere with the equipment or compromise the final product. Collection is thus only the first stage of recovery.",
          "vi": "Ở đầu tuyến tái chế giản lược, giấy đã qua sử dụng được thu gom và chia theo loại giấy. Mục đích phân loại là đưa vật liệu đến quy trình có thể xử lý nó, không phải xếp hạng phổ quát mọi tờ giấy bỏ đi. Tại nhà máy, nước và tác động cơ học biến giấy thành hỗn hợp sợi lơ lửng. Công đoạn này gọi là đánh tơi giấy thành bột. Hỗn hợp chưa phải nguyên liệu thích hợp cho máy xeo vì có thể chứa mảnh không phải sợi cellulose. Tạp chất kích thước lớn được loại trước, sau đó sàng lọc và làm sạch nhiều lần. Thiết bị cụ thể thay đổi theo vật liệu và loại giấy mong muốn. Nhà máy có thể từ chối một phần lô hàng trước khi bắt đầu nếu nó cản trở thiết bị hoặc ảnh hưởng sản phẩm cuối. Thu gom do đó chỉ là giai đoạn đầu của thu hồi."
        },
        {
          "id": "C",
          "en": "For some grades, a further operation is necessary because the presence of printing ink would make the product unacceptable. In a flotation system, air is introduced into the suspension. Under appropriate conditions, ink particles attach themselves to bubbles, which carry the particles towards the surface. A layer containing the ink can then be taken away. The desirable fibres remain in the suspension, although no separation process is perfectly selective. A measurement of the cleanliness of the remaining pulp consequently reveals only one aspect of the operation. Another useful quantity is the amount of fibre that is retained. Imagine two machines, one of which produces a very clean suspension but discards much more useful fibre than the other. Their relative merit cannot be established by comparing the appearance of their outputs alone. The producer must consider the quality requirement alongside the loss of material.",
          "vi": "Đối với một số cấp giấy, cần thêm công đoạn vì mực in khiến sản phẩm không đạt yêu cầu. Trong hệ thống tuyển nổi, không khí được đưa vào huyền phù. Trong điều kiện thích hợp, hạt mực bám vào bọt khí và được các bọt khí mang lên bề mặt. Lớp chứa mực sau đó được lấy đi. Sợi cần giữ vẫn ở trong huyền phù, dù không có quy trình phân tách nào đạt tính chọn lọc hoàn hảo. Vì thế phép đo độ sạch của bột còn lại chỉ phản ánh một khía cạnh. Đại lượng hữu ích khác là lượng sợi được giữ lại. Hãy hình dung hai máy, một máy cho huyền phù rất sạch nhưng loại bỏ nhiều sợi hữu ích hơn máy kia. Không thể xác định ưu thế tương đối chỉ bằng vẻ ngoài của đầu ra. Nhà sản xuất phải xét yêu cầu chất lượng cùng với tổn thất vật liệu."
        },
        {
          "id": "D",
          "en": "Depending on the intended use, the pulp may undergo bleaching after the removal of ink. It can also be combined with newly produced fibre before it enters the paper machine. Neither of these choices should be interpreted as a universal rule: certain paper products can be made entirely from recovered material, whereas the requirements of other products may favour a mixture. One way to assess the design of a printed item is to test how readily the ink can be separated from the fibres under specified laboratory conditions. Such tests allow comparisons that would be difficult to make in a full-scale mill, where several variables change at the same time. Their purpose is not to predict the precise operating cost at every factory. The result belongs to a defined procedure, and applying it to a different installation requires attention to the differences between the two settings.",
          "vi": "Tùy mục đích, bột giấy có thể được tẩy trắng sau khi loại mực. Nó cũng có thể được phối trộn với sợi mới sản xuất trước khi vào máy xeo. Không lựa chọn nào là quy tắc phổ quát: một số sản phẩm giấy làm hoàn toàn từ vật liệu thu hồi, còn yêu cầu sản phẩm khác có thể phù hợp hơn với hỗn hợp. Một cách đánh giá thiết kế ấn phẩm là thử mức độ dễ tách mực khỏi sợi trong điều kiện phòng thí nghiệm được quy định trước. Thử nghiệm cho phép so sánh khó thực hiện ở nhà máy quy mô đầy đủ, nơi nhiều biến cùng thay đổi. Mục đích không phải dự báo chi phí vận hành chính xác tại mọi nhà máy. Kết quả gắn với quy trình xác định; áp dụng sang cơ sở khác đòi hỏi xem xét sự khác biệt giữa hai bối cảnh."
        },
        {
          "id": "E",
          "en": "A further difficulty arises when the success of collection is reported as a percentage. Suppose an imaginary town collects sixty units out of one hundred units of paper discarded by its residents. A neighbouring town collects seventy. These figures tell us something important about participation and collection, but not how much material eventually becomes a saleable paper product. Moisture, contamination and losses during processing may affect the relationship between the two quantities. A separate measure, the usable output, is needed to answer the manufacturing question. There is also a problem of boundaries: a local authority may be able to record the weight it sends away but lack information about what happens at a distant factory. Its statistic can still be useful, provided the authority describes the stage at which it was measured and avoids presenting it as a complete account of the system.",
          "vi": "Khó khăn khác xuất hiện khi thành công thu gom được báo cáo dưới dạng phần trăm. Giả sử thị trấn giả định thu sáu mươi đơn vị trong một trăm đơn vị giấy cư dân bỏ đi. Thị trấn bên cạnh thu bảy mươi. Các số liệu nói điều quan trọng về tham gia và thu gom, nhưng không cho biết bao nhiêu vật liệu cuối cùng thành sản phẩm giấy bán được. Độ ẩm, tạp chất và tổn thất xử lý ảnh hưởng quan hệ giữa hai đại lượng. Cần thước đo riêng là đầu ra sử dụng được để trả lời câu hỏi sản xuất. Còn có vấn đề ranh giới: chính quyền địa phương có thể ghi khối lượng chuyển đi nhưng thiếu thông tin về những gì xảy ra tại nhà máy ở xa. Số liệu vẫn hữu ích nếu mô tả giai đoạn đo và tránh trình bày số liệu ấy như một bản mô tả đầy đủ về toàn bộ hệ thống."
        },
        {
          "id": "F",
          "en": "The design of the original paper product can influence several of these stages. A printer and a recycler may make decisions at different times, in different organisations, and with different immediate objectives. An ink that performs well during printing does not automatically perform well during separation. Similarly, a material chosen to protect a package from damage may complicate its recovery after use. It would be misleading to conclude that the aims of printing, packaging and recycling are always opposed. Rather, the consequences of a design decision may extend beyond the point at which its immediate benefits are evaluated. A useful assessment makes such consequences visible to the people making the decision. By tracing the material across successive stages, designers can consider where an apparent improvement in one part of the system might transfer a difficulty to another part instead of eliminating it.",
          "vi": "Thiết kế sản phẩm giấy ban đầu có thể tác động một số giai đoạn này. Nhà in và đơn vị tái chế có thể quyết định vào thời điểm khác nhau, ở tổ chức khác nhau và với mục tiêu trước mắt khác nhau. Mực hoạt động tốt khi in không tự động hoạt động tốt khi tách. Tương tự, vật liệu được chọn để bảo vệ kiện hàng khỏi hư hại có thể khiến thu hồi sau sử dụng phức tạp. Sẽ sai lệch nếu kết luận mục tiêu in, đóng gói và tái chế luôn đối lập. Đúng hơn, hệ quả quyết định thiết kế có thể vượt quá thời điểm đánh giá lợi ích tức thời. Đánh giá hữu ích làm các hệ quả ấy rõ với người quyết định. Bằng cách theo dõi vật liệu qua các giai đoạn liên tiếp, nhà thiết kế có thể xét nơi cải thiện có vẻ đạt được ở một phần hệ thống chỉ chuyển khó khăn sang phần khác thay vì loại bỏ."
        }
      ],
      "groups": [
        {
          "type": "flow",
          "instruction": "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "heading": "A simplified route for selected printing-paper grades",
          "maxWords": 2
        },
        {
          "type": "note",
          "instruction": "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "heading": "Evaluating recovery and processing",
          "maxWords": 2
        },
        {
          "type": "tfng",
          "instruction": "Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN."
        }
      ],
      "questions": [
        {
          "id": "q01",
          "number": 1,
          "type": "flow",
          "prompt": "Sort collected paper into ______.",
          "answer": "grades",
          "paragraph": "B",
          "evidence": [
            "used paper is collected and divided into grades"
          ],
          "explanation": "Giấy được phân thành các cấp chất lượng.",
          "paraphrase": "divided into = sort into"
        },
        {
          "id": "q02",
          "number": 2,
          "type": "flow",
          "prompt": "Mix paper with water and mechanical action: ______.",
          "answer": "pulping",
          "paragraph": "B",
          "evidence": [
            "This operation is known as pulping."
          ],
          "explanation": "Đây là tên công đoạn đánh tơi bột giấy.",
          "paraphrase": "operation = process"
        },
        {
          "id": "q03",
          "number": 3,
          "type": "flow",
          "prompt": "Remove large contaminants; repeat cleaning and ______.",
          "answer": "screening",
          "paragraph": "B",
          "evidence": [
            "followed by repeated screening and cleaning"
          ],
          "explanation": "Hai hoạt động lặp lại là sàng lọc và làm sạch.",
          "paraphrase": "repeated = repeat"
        },
        {
          "id": "q04",
          "number": 4,
          "type": "flow",
          "prompt": "Introduce ______ into the suspension to assist ink separation.",
          "answer": "air",
          "paragraph": "C",
          "evidence": [
            "air is introduced into the suspension"
          ],
          "explanation": "Không khí tạo bọt giúp tách mực.",
          "paraphrase": "introduced = supplied"
        },
        {
          "id": "q05",
          "number": 5,
          "type": "flow",
          "prompt": "For some products, after ink removal, carry out ______.",
          "answer": "bleaching",
          "paragraph": "D",
          "evidence": [
            "the pulp may undergo bleaching after the removal of ink"
          ],
          "explanation": "Tẩy trắng là công đoạn tùy sản phẩm.",
          "paraphrase": "undergo = carry out"
        },
        {
          "id": "q06",
          "number": 6,
          "type": "note",
          "prompt": "• Additional measure of separation: quantity of ______ retained.",
          "answer": "fibre",
          "paragraph": "C",
          "evidence": [
            "the amount of fibre that is retained"
          ],
          "explanation": "Đoạn C nêu lượng sợi được giữ lại là chỉ số bổ sung bên cạnh độ sạch của bột. Điền “fibre” để tạo cụm đúng ngữ pháp “quantity of fibre retained”.",
          "paraphrase": "amount = quantity"
        },
        {
          "id": "q07",
          "number": 7,
          "type": "note",
          "prompt": "• Controlled tests: compare designs under specified ______.",
          "answer": "laboratory conditions",
          "paragraph": "D",
          "evidence": [
            "under specified laboratory conditions"
          ],
          "explanation": "Bài nêu rõ điều kiện thí nghiệm xác định.",
          "paraphrase": "controlled tests = specified conditions"
        },
        {
          "id": "q08",
          "number": 8,
          "type": "note",
          "prompt": "• Manufacturing measure: ______, not just collection weight.",
          "answer": "usable output",
          "paragraph": "E",
          "evidence": [
            "A separate measure, the usable output, is needed to answer the manufacturing question."
          ],
          "explanation": "E: trọng lượng thu gom không cho biết lượng giấy thành phẩm bán được. “usable output” mới trả lời câu hỏi về sản xuất; không dùng tỷ lệ thu gom thay thế.",
          "paraphrase": "manufacturing measure = usable output"
        },
        {
          "id": "q09",
          "number": 9,
          "type": "note",
          "prompt": "• Collection figures: report the ______ where measurement took place.",
          "answer": "stage",
          "paragraph": "E",
          "evidence": [
            "describes the stage at which it was measured"
          ],
          "explanation": "Cần xác định công đoạn đo.",
          "paraphrase": "where measurement took place = at which it was measured"
        },
        {
          "id": "q10",
          "number": 10,
          "type": "tfng",
          "prompt": "A mill producing brown protective cartons must achieve the same appearance as a mill producing white writing paper.",
          "answer": "FALSE",
          "paragraph": "A",
          "evidence": [
            "need not achieve the same visual appearance"
          ],
          "explanation": "FALSE: A nói nhà máy hộp carton nâu không nhất thiết phải đạt vẻ ngoài giống giấy viết trắng. “Must” bị phủ định trực tiếp.",
          "paraphrase": "must = obligation; need not = no obligation"
        },
        {
          "id": "q11",
          "number": 11,
          "type": "tfng",
          "prompt": "All paper products must contain newly produced fibre.",
          "answer": "FALSE",
          "paragraph": "D",
          "evidence": [
            "certain paper products can be made entirely from recovered material"
          ],
          "explanation": "FALSE: D nói một số sản phẩm có thể làm hoàn toàn từ vật liệu thu hồi. “All ... must” bị bác bỏ bởi trường hợp ngoại lệ.",
          "paraphrase": "all must vs certain entirely recovered"
        },
        {
          "id": "q12",
          "number": 12,
          "type": "tfng",
          "prompt": "The imaginary town collecting seventy units has a higher recycling budget.",
          "answer": "NOT GIVEN",
          "paragraph": "E",
          "evidence": [
            "A neighbouring town collects seventy."
          ],
          "explanation": "NOT GIVEN: E chỉ đưa số lượng thu gom ở hai thị trấn giả định; không đề cập ngân sách. Nhiều vật liệu hơn không chứng minh chi nhiều hơn.",
          "paraphrase": "quantity does not establish budget",
          "absence": true
        },
        {
          "id": "q13",
          "number": 13,
          "type": "tfng",
          "prompt": "A design decision can move a processing problem to another stage rather than solve it.",
          "answer": "TRUE",
          "paragraph": "F",
          "evidence": [
            "might transfer a difficulty to another part instead of eliminating it"
          ],
          "explanation": "TRUE: F nêu một cải tiến tại một công đoạn có thể chuyển khó khăn sang công đoạn khác thay vì loại bỏ nó. “Can” phù hợp với “might”.",
          "paraphrase": "move a problem = transfer a difficulty"
        }
      ],
      "vocabulary": [
        {
          "phrase": "intended output",
          "vi": "đầu ra mong muốn",
          "paragraph": "A"
        },
        {
          "phrase": "suitability",
          "vi": "độ phù hợp",
          "paragraph": "A"
        },
        {
          "phrase": "suspended fibres",
          "vi": "sợi lơ lửng",
          "paragraph": "B"
        },
        {
          "phrase": "perfectly selective",
          "vi": "chọn lọc hoàn hảo",
          "paragraph": "C"
        },
        {
          "phrase": "relative merit",
          "vi": "ưu thế tương đối",
          "paragraph": "C"
        },
        {
          "phrase": "specified laboratory conditions",
          "vi": "điều kiện phòng thí nghiệm xác định",
          "paragraph": "D"
        },
        {
          "phrase": "usable output",
          "vi": "đầu ra sử dụng được",
          "paragraph": "E"
        },
        {
          "phrase": "successive stages",
          "vi": "các giai đoạn liên tiếp",
          "paragraph": "F"
        }
      ]
    },
    {
      "id": "mock-007-p2",
      "revision": 1,
      "title": "The unfinished biography of an object",
      "topic": "History · Museum research",
      "sources": [
        {
          "title": "Smithsonian National Museum of Asian Art — Provenance Research & Object Histories",
          "url": "https://asia.si.edu/research/provenance-program/"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "When an object enters a museum, the date of its arrival may be recorded with considerable precision. The entry may name the person who delivered it, assign it a number and identify its location in a collection. Such information is indispensable to the institution, but it need not explain the earlier life of the object. Provenance research concerns the successive ownership of an object and the circumstances in which it moved between owners. It can illuminate changes in the meaning and use of the same physical item. It can also reveal questions about the circumstances of a transfer that require further investigation. Unlike the act of entering a number in a register, this work has no obvious moment of completion. A new source may require a researcher to alter an account that appeared satisfactory when it was first published.",
          "vi": "Khi hiện vật vào bảo tàng, ngày tiếp nhận có thể được ghi rất chính xác. Mục hồ sơ có thể nêu người giao, cấp số và xác định vị trí trong bộ sưu tập. Thông tin thiết yếu với tổ chức nhưng chưa chắc giải thích lịch sử của hiện vật trước khi vào bảo tàng. Nghiên cứu lịch sử sở hữu xem xét các chủ sở hữu kế tiếp và hoàn cảnh hiện vật chuyển giữa họ. Nó có thể làm sáng tỏ thay đổi ý nghĩa và công dụng của cùng vật thể, đồng thời phát hiện câu hỏi về hoàn cảnh chuyển giao cần điều tra thêm. Khác với việc nhập số vào sổ, công việc này không có thời điểm hoàn tất rõ ràng. Nguồn mới có thể buộc nhà nghiên cứu sửa bản tường thuật từng có vẻ thỏa đáng khi công bố lần đầu."
        },
        {
          "id": "B",
          "en": "Consider an imaginary museum investigating a decorated bowl. Four kinds of material are available to the researcher. An acquisition register states that the bowl entered the institution in a particular year, but does not specify how the previous holder obtained it. A dated photograph shows an apparently identical bowl in a private room several decades earlier. The photograph is valuable because it records a physical setting, although the date of the photograph does not necessarily coincide with the date on which the owner acquired the bowl. A third source, an invoice, names the seller and purchaser in a commercial exchange. However, its description of the item is so brief that its connection with the bowl must be established independently. These sources address different questions. Their value depends on the claim for which they are being used, not merely on their age.",
          "vi": "Hãy xét bảo tàng giả định nghiên cứu một chiếc bát trang trí. Nhà nghiên cứu có bốn loại tư liệu. Sổ tiếp nhận ghi bát vào tổ chức năm cụ thể, nhưng không nêu người giữ trước đó có nó bằng cách nào. Ảnh ghi rõ ngày chụp cho thấy chiếc bát dường như giống hệt trong phòng riêng vài thập kỷ trước. Ảnh có giá trị vì ghi bối cảnh vật chất, dù ngày chụp chưa chắc trùng ngày chủ sở hữu có được bát. Nguồn thứ ba là hóa đơn ghi tên người bán và mua trong giao dịch thương mại. Tuy nhiên mô tả món đồ quá ngắn nên liên hệ với chiếc bát cần xác lập độc lập. Các nguồn trả lời câu hỏi khác nhau. Giá trị phụ thuộc nhận định mà chúng được dùng để hỗ trợ, chứ không chỉ phụ thuộc vào niên đại của tư liệu."
        },
        {
          "id": "C",
          "en": "The fourth source is a label attached to the underside of the bowl. It carries a handwritten number that resembles an entry in the catalogue of an old collection. This is a potentially useful clue, but similarity is not identity. The investigator must consider whether the system of numbering was distinctive, whether the label could have been moved from another item and whether the handwriting belongs to the relevant period. Examining the object itself may disclose features omitted from the written description, such as a repair visible on the rim. If the same unusual repair can be identified in the dated photograph, the connection between object and image becomes more convincing. Even then, the connection does not establish the conditions of every subsequent transfer. A successful identification of the object is an achievement in its own right, but should not be confused with a complete ownership history.",
          "vi": "Nguồn thứ tư là nhãn gắn dưới đáy bát. Nhãn có số viết tay giống một mục trong danh mục bộ sưu tập cũ. Đây là manh mối có thể hữu ích nhưng tương đồng không phải đồng nhất. Người điều tra phải xét hệ thống đánh số có đặc trưng không, nhãn có thể đã bị chuyển từ hiện vật khác sang hay không và chữ viết thuộc đúng thời kỳ không. Kiểm tra vật thể có thể phát hiện đặc điểm bị bỏ qua trong mô tả viết, như vết sửa ở vành. Nếu cùng vết sửa bất thường được nhận ra trong ảnh có ngày, liên hệ vật thể và ảnh thuyết phục hơn. Ngay cả vậy, liên hệ không xác lập hoàn cảnh của mọi lần chuyển giao sau đó. Nhận diện vật thể thành công tự nó là thành tựu, nhưng không nên nhầm với lịch sử sở hữu đầy đủ."
        },
        {
          "id": "D",
          "en": "The order in which findings are displayed creates another challenge. A chronological list is an efficient way of presenting what is known, but a reader may interpret neighbouring entries as evidence of a direct transfer. Suppose the bowl was observed with one collector in 1920 and documented with another in 1950. A list containing just those two entries might give the impression that the second collector bought the bowl from the first. That inference would be unwarranted without additional evidence. Several intermediaries might have been involved, or the object might have remained with the first collector for much of the interval. Explicit gaps can help prevent the format of a record from doing more work than the evidence supports. A date indicating that someone possessed an object by a certain year should not be silently converted into the year of acquisition.",
          "vi": "Thứ tự trình bày phát hiện tạo khó khăn khác. Danh sách theo thời gian là cách hiệu quả trình bày điều đã biết, nhưng độc giả có thể hiểu hai mục liền nhau là bằng chứng chuyển giao trực tiếp. Giả sử bát được thấy với một nhà sưu tập năm 1920 và ghi nhận với người khác năm 1950. Danh sách chỉ có hai mục dễ tạo ấn tượng người thứ hai mua bát từ người thứ nhất. Suy luận đó không có cơ sở nếu thiếu bằng chứng bổ sung. Có thể nhiều trung gian tham gia, hoặc vật ở với người đầu phần lớn khoảng thời gian. Nêu rõ khoảng trống giúp tránh để hình thức hồ sơ gợi ra kết luận vượt quá những gì bằng chứng hỗ trợ. Mốc cho thấy ai đó đã sở hữu vật muộn nhất vào một năm nhất định không nên âm thầm đổi thành năm tiếp nhận."
        },
        {
          "id": "E",
          "en": "An incomplete sequence is not in itself proof that a transfer was improper. Records may be absent because they were never produced, because they were discarded, or because the researcher has not yet located them. Equally, the existence of a detailed written record does not guarantee that the transaction it describes was legitimate. Evidence about the conditions of a transfer requires examination rather than an assumption based on the quantity of documentation. A museum may need to pursue particular lines of inquiry when circumstances raise concerns, and the resulting decision may involve legal and ethical considerations as well as historical ones. The researcher should make clear which information is established, which is a working interpretation and which remains unknown. These distinctions are especially important when the findings are made available to people whose knowledge or interests differ from those of the institution.",
          "vi": "Chuỗi chưa đầy đủ tự nó không chứng minh chuyển giao sai trái. Hồ sơ có thể thiếu vì chưa từng lập, bị vứt bỏ hoặc nhà nghiên cứu chưa tìm thấy. Tương tự, có hồ sơ viết chi tiết không đảm bảo giao dịch được mô tả là chính đáng hoặc hợp pháp. Bằng chứng về điều kiện chuyển giao cần xem xét thay vì giả định dựa trên lượng tài liệu. Bảo tàng có thể cần theo hướng điều tra cụ thể khi hoàn cảnh gây lo ngại; quyết định sau đó có thể liên quan cân nhắc pháp lý, đạo đức và lịch sử. Nhà nghiên cứu cần nêu rõ thông tin đã xác lập, diễn giải tạm thời và điều chưa biết. Phân biệt này đặc biệt quan trọng khi công bố cho người có kiến thức hay lợi ích khác tổ chức."
        },
        {
          "id": "F",
          "en": "Public access to an object history may itself contribute to its development. A researcher working with one archive may not know that related correspondence survives in another, and a person outside the museum may recognise a feature whose significance escaped the investigator. Publishing the basis for a conclusion makes it easier for others to suggest a correction or an additional source. There is a practical difference between making an account accessible and making it open to scrutiny: the latter requires enough detail for readers to understand why a claim has been made. A revision need not indicate that earlier research was worthless. If an institution distinguishes evidence from interpretation and makes revisions visible, changes can demonstrate that the account is responsive to new information. The object remains the same, but the explanation of its place in history becomes more precise.",
          "vi": "Việc công chúng được tiếp cận hồ sơ lịch sử hiện vật có thể góp phần hoàn thiện chính hồ sơ ấy. Nhà nghiên cứu làm với một kho lưu trữ có thể không biết thư từ liên quan còn ở kho khác; người ngoài bảo tàng có thể nhận ra đặc điểm mà người điều tra bỏ qua ý nghĩa. Công bố cơ sở kết luận giúp người khác đề xuất sửa hoặc bổ sung nguồn dễ hơn. Có sự khác biệt thực tế giữa làm bản tường thuật dễ tiếp cận và cho phép người đọc kiểm tra và phản biện: vế sau cần đủ chi tiết để người đọc hiểu vì sao nhận định được đưa ra. Sửa đổi chưa chắc nghĩa nghiên cứu trước vô giá trị. Nếu tổ chức phân biệt bằng chứng với diễn giải và công khai các lần sửa đổi, các sửa đổi thể hiện bản tường thuật đáp ứng thông tin mới. Hiện vật vẫn vậy nhưng giải thích vị trí lịch sử chính xác hơn."
        }
      ],
      "groups": [
        {
          "type": "table",
          "instruction": "Choose NO MORE THAN TWO WORDS from the passage for each answer.",
          "heading": "Evidence in the hypothetical bowl investigation",
          "columns": [
            "Source",
            "What the source can establish or suggest"
          ],
          "maxWords": 2
        },
        {
          "type": "features",
          "instruction": "Match each observation with the source (A–D). You may use any letter more than once.",
          "options": {
            "A": "Acquisition register",
            "B": "Dated photograph",
            "C": "Invoice",
            "D": "Attached label"
          }
        },
        {
          "type": "info",
          "instruction": "Which paragraph contains the following information? You may use any letter more than once.",
          "options": {
            "A": "A",
            "B": "B",
            "C": "C",
            "D": "D",
            "E": "E",
            "F": "F"
          }
        }
      ],
      "questions": [
        {
          "id": "q14",
          "number": 14,
          "type": "table",
          "prompt": "Acquisition register | Year the bowl entered the ______.",
          "answer": "institution",
          "paragraph": "B",
          "evidence": [
            "the bowl entered the institution in a particular year"
          ],
          "explanation": "Sổ ghi năm hiện vật vào tổ chức.",
          "paraphrase": "year entered = arrival date"
        },
        {
          "id": "q15",
          "number": 15,
          "type": "table",
          "prompt": "Dated photograph | Records a ______ in which a similar bowl appeared.",
          "answer": "physical setting",
          "paragraph": "B",
          "evidence": [
            "it records a physical setting"
          ],
          "explanation": "Ảnh lưu bối cảnh vật chất.",
          "paraphrase": "records = documents"
        },
        {
          "id": "q16",
          "number": 16,
          "type": "table",
          "prompt": "Invoice | Identifies participants in a ______.",
          "answer": "commercial exchange",
          "paragraph": "B",
          "evidence": [
            "names the seller and purchaser in a commercial exchange"
          ],
          "explanation": "Hóa đơn nêu các bên giao dịch.",
          "paraphrase": "participants = seller and purchaser"
        },
        {
          "id": "q17",
          "number": 17,
          "type": "table",
          "prompt": "Attached label | Contains a ______ resembling a catalogue entry.",
          "answer": "handwritten number",
          "paragraph": "C",
          "evidence": [
            "It carries a handwritten number that resembles an entry"
          ],
          "explanation": "Nhãn có số viết tay.",
          "paraphrase": "resembles = looks like"
        },
        {
          "id": "q18",
          "number": 18,
          "type": "features",
          "prompt": "May identify a transaction but requires independent confirmation of the object involved.",
          "answer": "C",
          "paragraph": "B",
          "evidence": [
            "its connection with the bowl must be established independently"
          ],
          "explanation": "C: hóa đơn nêu người bán và mua nhưng mô tả món đồ quá ngắn, cần xác lập độc lập liên hệ với chiếc bát. Nó khác sổ nhập kho chỉ ghi lúc tiếp nhận.",
          "paraphrase": "confirmation = established independently"
        },
        {
          "id": "q19",
          "number": 19,
          "type": "features",
          "prompt": "Could be compared with a physical repair on the actual bowl.",
          "answer": "B",
          "paragraph": "C",
          "evidence": [
            "the same unusual repair can be identified in the dated photograph"
          ],
          "explanation": "B: ảnh có thể đối chiếu với dấu sửa đặc biệt trên vành bát ở C. Điều đó củng cố nhận dạng, không chứng minh toàn bộ chuỗi sở hữu.",
          "paraphrase": "compared = identified in both"
        },
        {
          "id": "q20",
          "number": 20,
          "type": "features",
          "prompt": "Documents the moment of admission without describing an earlier acquisition.",
          "answer": "A",
          "paragraph": "B",
          "evidence": [
            "does not specify how the previous holder obtained it"
          ],
          "explanation": "Sổ ghi lúc vào bảo tàng, không ghi cách người giữ trước có vật.",
          "paraphrase": "earlier acquisition = previous holder obtained it"
        },
        {
          "id": "q21",
          "number": 21,
          "type": "features",
          "prompt": "Its usefulness depends partly on whether a numbering system was distinctive.",
          "answer": "D",
          "paragraph": "C",
          "evidence": [
            "whether the system of numbering was distinctive"
          ],
          "explanation": "Đặc trưng hệ thống số liên quan giá trị nhãn.",
          "paraphrase": "usefulness = evidential value"
        },
        {
          "id": "q22",
          "number": 22,
          "type": "features",
          "prompt": "Its recorded date does not necessarily establish when the owner acquired the item.",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "the date of the photograph does not necessarily coincide with the date on which the owner acquired the bowl"
          ],
          "explanation": "B: ngày chụp ảnh không nhất thiết là ngày mua bát. Ảnh chỉ hỗ trợ sự hiện diện trong bối cảnh tại thời điểm nhất định.",
          "paraphrase": "establish = coincide with"
        },
        {
          "id": "q23",
          "number": 23,
          "type": "info",
          "prompt": "A warning about the inference created by adjacent entries in a timeline.",
          "answer": "D",
          "paragraph": "D",
          "evidence": [
            "a reader may interpret neighbouring entries as evidence of a direct transfer"
          ],
          "explanation": "D: hai mục kế tiếp về thời gian có thể gợi ý chuyển trực tiếp, nhưng có thể có trung gian. Đây là rủi ro của cách trình bày, không phải khẳng định chuyển giao.",
          "paraphrase": "adjacent = neighbouring"
        },
        {
          "id": "q24",
          "number": 24,
          "type": "info",
          "prompt": "Reasons why documentation may be missing.",
          "answer": "E",
          "paragraph": "E",
          "evidence": [
            "they were never produced, because they were discarded, or because the researcher has not yet located them"
          ],
          "explanation": "Đoạn E liệt kê ba lý do.",
          "paraphrase": "missing = absent"
        },
        {
          "id": "q25",
          "number": 25,
          "type": "info",
          "prompt": "An explanation of how external readers might contribute new knowledge.",
          "answer": "F",
          "paragraph": "F",
          "evidence": [
            "a person outside the museum may recognise a feature whose significance escaped the investigator"
          ],
          "explanation": "F: người ngoài có thể nhận ra đặc điểm hoặc nguồn tài liệu mà nhà nghiên cứu bỏ sót. Công bố căn cứ giúp bổ sung và phản biện.",
          "paraphrase": "external readers = people outside the museum"
        },
        {
          "id": "q26",
          "number": 26,
          "type": "info",
          "prompt": "A distinction between a precise administrative record and research into earlier ownership.",
          "answer": "A",
          "paragraph": "A",
          "evidence": [
            "it need not explain the earlier life of the object"
          ],
          "explanation": "A là đáp án dự kiến vì A đối chiếu thông tin quản lý chính xác với mục tiêu nghiên cứu đời trước của hiện vật. Tuy nhiên B cũng nêu sổ nhập ghi năm tiếp nhận mà không mô tả việc sở hữu trước đó. Câu v1/v2 chưa phân biệt đủ rõ hai đoạn; giữ khóa A cho lịch sử, không coi câu này là bằng chứng chắc chắn về điểm yếu.",
          "paraphrase": "administrative record = entry at arrival"
        }
      ],
      "vocabulary": [
        {
          "phrase": "successive ownership",
          "vi": "quyền sở hữu kế tiếp",
          "paragraph": "A"
        },
        {
          "phrase": "physical setting",
          "vi": "bối cảnh vật chất",
          "paragraph": "B"
        },
        {
          "phrase": "commercial exchange",
          "vi": "trao đổi thương mại",
          "paragraph": "B"
        },
        {
          "phrase": "distinctive",
          "vi": "có tính đặc trưng",
          "paragraph": "C"
        },
        {
          "phrase": "intermediaries",
          "vi": "bên trung gian",
          "paragraph": "D"
        },
        {
          "phrase": "working interpretation",
          "vi": "diễn giải tạm thời",
          "paragraph": "E"
        },
        {
          "phrase": "open to scrutiny",
          "vi": "có thể được xem xét kỹ",
          "paragraph": "F"
        },
        {
          "phrase": "responsive to",
          "vi": "đáp ứng với",
          "paragraph": "F"
        }
      ]
    },
    {
      "id": "mock-007-p3",
      "revision": 1,
      "title": "A forecast that admits uncertainty",
      "topic": "Statistics · Weather and decision-making",
      "sources": [
        {
          "title": "National Academies — Completing the Forecast, chapter 3",
          "url": "https://www.nationalacademies.org/read/11699/chapter/5"
        },
        {
          "title": "ECMWF — Statistical Concepts: Probabilistic Data",
          "url": "https://confluence.ecmwf.int/spaces/FUG/pages/673551875/Section%2B12.B%2BStatistical%2BConcepts%2B-%2BProbabilistic%2BData"
        }
      ],
      "paragraphs": [
        {
          "id": "A",
          "en": "A probability forecast makes a different kind of claim from a prediction that an event will definitely occur. If a service assigns a probability of twenty per cent to rain at a specified place and time, an individual occasion on which rain falls does not demonstrate that the forecast was wrong. Nor does an occasion without rain demonstrate that the probability was correctly estimated. To assess the numerical value, the investigator must examine many occasions for which a comparable forecast was made, and compare the predicted probability with the observed proportion of occurrences. A complication is that the event itself must be specified consistently: a forecast concerning a brief shower cannot simply be evaluated using observations of continuous rain throughout the day. The question being answered must remain the same when the forecast is compared with the outcome.",
          "vi": "Dự báo xác suất đưa ra loại nhận định khác với dự đoán sự kiện chắc chắn xảy ra. Nếu dịch vụ gán xác suất mưa hai mươi phần trăm cho địa điểm và thời gian xác định, một lần mưa riêng lẻ không chứng minh dự báo sai. Một lần không mưa cũng không chứng minh xác suất được ước lượng đúng. Để đánh giá giá trị số, nhà nghiên cứu phải xét nhiều dịp có dự báo tương đương và so xác suất dự đoán với tỷ lệ số lần sự kiện thực sự xảy ra theo quan sát. Một khó khăn là sự kiện phải được định nghĩa nhất quán: dự báo mưa rào ngắn không thể đơn giản đánh giá bằng quan sát mưa liên tục cả ngày. Câu hỏi được trả lời phải giữ nguyên khi so dự báo với kết quả."
        },
        {
          "id": "B",
          "en": "Consider two imaginary forecasting systems, both operating in a region where a particular weather event occurs on half the days under examination. The first issues a probability of fifty per cent every day. If the observations agree with this overall frequency, the forecasts are well calibrated for the only probability value used. The system nevertheless supplies no information about how tomorrow differs from today. Its forecasts would offer little assistance to a user trying to decide which of two dates would be preferable for an outdoor activity. The second system separates days into groups using additional information. If the event occurs on ten per cent of the days in one group and ninety per cent in the other, forecasts of those respective probabilities would also be well calibrated. Unlike the first system, the second would distinguish between situations with substantially different chances of the event.",
          "vi": "Hãy xét hai hệ thống dự báo giả định cùng hoạt động ở vùng mà sự kiện thời tiết nhất định xảy ra một nửa số ngày đang xét. Hệ thống đầu đưa ra xác suất năm mươi phần trăm mỗi ngày. Nếu quan sát phù hợp tần suất tổng thể này, dự báo được hiệu chỉnh tốt cho giá trị xác suất duy nhất sử dụng. Tuy vậy hệ thống không cung cấp thông tin ngày mai khác hôm nay thế nào. Dự báo ít giúp người chọn ngày phù hợp hơn cho hoạt động ngoài trời. Hệ thống thứ hai chia các ngày thành nhóm bằng thông tin bổ sung. Nếu sự kiện xảy ra mười phần trăm số ngày trong nhóm này và chín mươi phần trăm nhóm kia, dự báo các xác suất tương ứng cũng được hiệu chỉnh tốt. Khác hệ thống đầu, hệ thống thứ hai phân biệt tình huống có xác suất xảy ra sự kiện khác nhau đáng kể."
        },
        {
          "id": "C",
          "en": "A useful feature of the second system is that its predictions depart from the overall frequency. In the vocabulary of forecast evaluation, the tendency to issue probabilities away from the usual frequency of the event is often discussed in terms of sharpness. Such a feature is desirable only in conjunction with adequate calibration. A third imaginary system could issue probabilities of zero or one by selecting them at random. Its predictions would look decisive, but the appearance of certainty would have no informational basis. Sharpness describes the distribution of forecast values, not whether each value is supported by what happens. The ability to distinguish situations in which an event is more likely from those in which it is less likely requires a relationship between the forecasts and the observations. Merely increasing the numerical distance between forecasts does not establish that such a relationship exists.",
          "vi": "Đặc điểm hữu ích của hệ thống thứ hai là dự đoán lệch khỏi tần suất tổng thể. Trong từ vựng đánh giá dự báo, xu hướng đưa xác suất xa tần suất thông thường của sự kiện thường được xét dưới khái niệm độ sắc nét (sharpness) của phân bố xác suất dự báo. Đặc điểm này chỉ đáng mong muốn khi đi cùng độ hiệu chỉnh đủ tốt. Hệ thống giả định thứ ba có thể đưa ra xác suất 0 hoặc 1 bằng cách chọn ngẫu nhiên. Dự đoán có vẻ dứt khoát nhưng vẻ chắc chắn không có cơ sở thông tin. Độ sắc nét mô tả phân bố giá trị dự báo, không nói mỗi giá trị được sự kiện thực tế hỗ trợ không. Khả năng phân biệt tình huống dễ xảy ra sự kiện hơn và ít xảy ra hơn đòi hỏi quan hệ giữa dự báo và quan sát. Chỉ tăng khoảng cách số giữa dự báo không xác lập quan hệ đó."
        },
        {
          "id": "D",
          "en": "A common quantitative approach is to assign a numerical outcome to each occasion: one if the specified event occurs and zero if it does not. The squared difference between the predicted probability, expressed on the scale from zero to one, and this outcome can then be calculated. Averaging such differences across a set of occasions produces the Brier score. A lower value indicates better performance by this measure. The score is sensitive both to probabilities that are too extreme for the observed outcomes and to probabilities that fail to reflect meaningful differences between occasions. However, a single average cannot communicate every aspect of a forecasting system. Two services with similar overall scores might differ considerably in performance for particular events or locations. Further analysis is needed if the purpose is to identify where a service should be improved.",
          "vi": "Cách định lượng phổ biến là gán một giá trị số cho kết quả của mỗi lần dự báo: một nếu sự kiện xác định xảy ra, không nếu không xảy ra. Sau đó tính bình phương chênh lệch giữa xác suất dự đoán trên thang không đến một và kết quả này. Lấy trung bình các bình phương chênh lệch trên tập hợp các lần dự báo cho điểm Brier. Giá trị thấp hơn thể hiện hiệu năng tốt hơn theo thước đo này. Điểm nhạy với xác suất quá cực đoan so với kết quả quan sát và xác suất không phản ánh khác biệt đáng kể giữa các dịp. Tuy nhiên trung bình duy nhất không truyền tải mọi khía cạnh hệ thống. Hai dịch vụ điểm tổng thể tương tự có thể rất khác khi dự báo sự kiện hoặc địa điểm cụ thể. Cần phân tích thêm nếu mục đích là xác định nơi cần cải thiện dịch vụ."
        },
        {
          "id": "E",
          "en": "Comparisons also require an appropriate reference. Imagine that a new service forecasts a rare event whose usual frequency is two per cent. A competitor that always predicts a very low probability might obtain a favourable score without using any current measurements. The relevant question is not merely whether the new service has achieved a small numerical error, but whether it has improved on a reasonable reference forecast. A reference derived from the long-term frequency of the event is one possibility. To evaluate competing systems fairly, the predictions should concern the same events and be checked against the same observations. A comparison that includes different seasons for the two services could confuse differences in their ability with differences in the difficulty of the forecasting task. An apparently superior result may thus depend on the choice of cases rather than the quality of the system.",
          "vi": "So sánh cũng cần mốc tham chiếu phù hợp. Hình dung dịch vụ mới dự báo sự kiện hiếm có tần suất thông thường hai phần trăm. Đối thủ luôn dự đoán xác suất rất thấp có thể đạt điểm thuận lợi mà không dùng phép đo hiện tại. Câu hỏi liên quan không chỉ dịch vụ mới đạt mức sai số thấp không mà còn có cải thiện so với dự báo tham chiếu hợp lý không. Tham chiếu dựa trên tần suất dài hạn của sự kiện là một khả năng. Để đánh giá công bằng, dự đoán phải về cùng sự kiện và kiểm tra với cùng quan sát. So sánh gồm các mùa khác nhau cho hai dịch vụ có thể nhầm khác biệt về năng lực với khác biệt về độ khó của nhiệm vụ dự báo. Kết quả có vẻ vượt trội có thể phụ thuộc cách chọn trường hợp chứ không phải chất lượng hệ thống."
        },
        {
          "id": "F",
          "en": "Finally, the value of a forecast for a particular user depends on a decision as well as on the quality of the forecast. Suppose a building manager can prevent damage by moving equipment indoors, but doing so requires staff time. A second user has equipment that is much cheaper to move. Given the same estimated probability of damaging weather, the two users may reasonably take different actions. Their thresholds for action reflect the consequences of the possible outcomes. It would be a mistake to interpret their different behaviour as evidence that one of them misunderstood the forecast. A forecasting service can provide a probability estimate, while a decision maker supplies information about costs and potential losses. Evaluating the service and evaluating the decision are therefore connected activities, but neither can wholly replace the other.",
          "vi": "Cuối cùng, giá trị dự báo với người dùng cụ thể phụ thuộc quyết định cũng như chất lượng dự báo. Giả sử quản lý tòa nhà có thể ngăn hư hại bằng chuyển thiết bị vào trong nhưng việc đó tốn thời gian nhân viên. Người dùng thứ hai có thiết bị mà chi phí di chuyển thấp hơn nhiều. Với cùng xác suất ước lượng thời tiết gây hại, việc hai người hành động khác nhau vẫn có thể hợp lý. Ngưỡng hành động phản ánh hệ quả của kết quả có thể xảy ra. Sẽ sai nếu hiểu hành vi khác nhau là bằng chứng một người hiểu sai dự báo. Dịch vụ dự báo cung cấp ước lượng xác suất, còn người quyết định cung cấp thông tin chi phí và tổn thất tiềm năng. Đánh giá dịch vụ và đánh giá quyết định vì vậy liên quan nhau, nhưng không hoạt động nào thay thế hoàn toàn hoạt động kia."
        }
      ],
      "groups": [
        {
          "type": "bank",
          "instruction": "Complete the summary using the list of words and phrases, A–H. Choose the correct letter for each gap. Each letter may be used once only.",
          "heading": "Interpreting probabilistic forecasts",
          "options": {
            "A": "costs",
            "B": "observations",
            "C": "sharpness",
            "D": "reference",
            "E": "randomness",
            "F": "calibration",
            "G": "certainty",
            "H": "locations"
          }
        },
        {
          "type": "endings",
          "instruction": "Complete each sentence with the correct ending, A–F. Each letter may be used once only.",
          "options": {
            "A": "depends partly on the consequences for that user.",
            "B": "can hide differences between particular kinds of events.",
            "C": "would be unjustified without checking equivalent cases.",
            "D": "does not by itself invalidate a nonzero probability forecast.",
            "E": "must necessarily be lower when the probabilities are more extreme.",
            "F": "eliminates the need for a reference forecast."
          }
        },
        {
          "type": "mc",
          "instruction": "Choose the correct letter, A, B, C or D."
        }
      ],
      "questions": [
        {
          "id": "q27",
          "number": 27,
          "type": "bank",
          "prompt": "In evaluating probability forecasts, correspondence between predicted probabilities and actual frequencies is known as ______.",
          "answer": "F",
          "paragraph": "B",
          "evidence": [
            "the forecasts are well calibrated for the only probability value used"
          ],
          "explanation": "Calibration là độ khớp xác suất với tần suất thực tế.",
          "paraphrase": "well calibrated = good calibration"
        },
        {
          "id": "q28",
          "number": 28,
          "type": "bank",
          "prompt": "A forecast distribution with values away from the usual event frequency can display ______ even if it is inaccurate.",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "Sharpness describes the distribution of forecast values, not whether each value is supported by what happens."
          ],
          "explanation": "C: sharpness là đặc điểm phân bố các giá trị dự báo, không phải bằng chứng rằng chúng khớp quan sát. F (calibration) đòi độ khớp; G (certainty) không phải thước đo được định nghĩa ở đây.",
          "paraphrase": "distribution = spread of forecast values"
        },
        {
          "id": "q29",
          "number": 29,
          "type": "bank",
          "prompt": "For competing services, predicted events should be assessed using identical ______.",
          "answer": "B",
          "paragraph": "E",
          "evidence": [
            "be checked against the same observations"
          ],
          "explanation": "So sánh cần cùng dữ liệu quan sát.",
          "paraphrase": "identical = same"
        },
        {
          "id": "q30",
          "number": 30,
          "type": "bank",
          "prompt": "A forecast based on long-term event frequency may serve as a ______.",
          "answer": "D",
          "paragraph": "E",
          "evidence": [
            "A reference derived from the long-term frequency of the event is one possibility."
          ],
          "explanation": "Tần suất dài hạn có thể là mốc tham chiếu.",
          "paraphrase": "serve as = be used as"
        },
        {
          "id": "q31",
          "number": 31,
          "type": "bank",
          "prompt": "In addition to the probability estimate, a user must consider potential losses and ______.",
          "answer": "A",
          "paragraph": "F",
          "evidence": [
            "information about costs and potential losses"
          ],
          "explanation": "Người quyết định cần xét chi phí và thiệt hại.",
          "paraphrase": "consider = supply information about"
        },
        {
          "id": "q32",
          "number": 32,
          "type": "endings",
          "prompt": "One instance of rain occurring",
          "answer": "D",
          "paragraph": "A",
          "evidence": [
            "an individual occasion on which rain falls does not demonstrate that the forecast was wrong"
          ],
          "explanation": "D: một lần có mưa không tự bác bỏ dự báo xác suất mưa khác 0. Cần nhiều dịp tương đương để đánh giá tần suất quan sát.",
          "paraphrase": "instance = individual occasion"
        },
        {
          "id": "q33",
          "number": 33,
          "type": "endings",
          "prompt": "An average Brier score",
          "answer": "B",
          "paragraph": "D",
          "evidence": [
            "a single average cannot communicate every aspect of a forecasting system"
          ],
          "explanation": "B: D nói điểm Brier trung bình có thể che khác biệt theo sự kiện hoặc địa điểm. E sai vì xác suất cực đoan không bảo đảm giảm sai số; F sai vì vẫn cần mốc tham chiếu.",
          "paraphrase": "hide differences = cannot communicate every aspect"
        },
        {
          "id": "q34",
          "number": 34,
          "type": "endings",
          "prompt": "A conclusion that one system is better than another",
          "answer": "C",
          "paragraph": "E",
          "evidence": [
            "An apparently superior result may thus depend on the choice of cases rather than the quality of the system."
          ],
          "explanation": "C: E yêu cầu cùng sự kiện và quan sát; nếu hai hệ được thử ở mùa khác nhau thì độ khó có thể khác. Không thể kết luận hệ tốt hơn trước khi kiểm tra trường hợp tương đương.",
          "paraphrase": "superior result = better system claim"
        },
        {
          "id": "q35",
          "number": 35,
          "type": "endings",
          "prompt": "The appropriate action for an individual user",
          "answer": "A",
          "paragraph": "F",
          "evidence": [
            "Their thresholds for action reflect the consequences of the possible outcomes."
          ],
          "explanation": "A: F nói chi phí di chuyển thiết bị và thiệt hại có thể khác nhau, làm ngưỡng hành động khác nhau dù xác suất giống nhau.",
          "paraphrase": "threshold = point for action"
        },
        {
          "id": "q36",
          "number": 36,
          "type": "mc",
          "prompt": "Why does the writer discuss the first forecasting system in paragraph B?",
          "answer": "B",
          "paragraph": "B",
          "evidence": [
            "The system nevertheless supplies no information about how tomorrow differs from today."
          ],
          "explanation": "B đúng: dự báo 50% mỗi ngày có thể được hiệu chỉnh đúng ở mức 50%, nhưng không phân biệt hai ngày. A nhầm tính không đổi với hiệu chỉnh kém; C không có ưu tiên ngày muộn; D không kết luận tăng mẫu luôn tăng chính xác.",
          "paraphrase": "supplies no information = limited usefulness",
          "options": {
            "A": "To show that a constant probability must be poorly calibrated.",
            "B": "To illustrate that calibration alone may offer little help in selecting between dates.",
            "C": "To establish that users should always choose the later date.",
            "D": "To demonstrate that observing more days makes all forecasts more accurate."
          }
        },
        {
          "id": "q37",
          "number": 37,
          "type": "mc",
          "prompt": "What is the point of the third system in paragraph C?",
          "answer": "C",
          "paragraph": "C",
          "evidence": [
            "Its predictions would look decisive, but the appearance of certainty would have no informational basis."
          ],
          "explanation": "C đúng: chọn ngẫu nhiên 0 hoặc 1 làm dự báo trông dứt khoát mà không có thông tin dự đoán. A cực đoan không bảo đảm tốt hơn; B không bảo đảm hiệu chỉnh; D vẫn cần quan sát để kiểm chứng dự báo.",
          "paraphrase": "look decisive = appearance of certainty",
          "options": {
            "A": "Its extreme predictions would necessarily outperform moderate ones.",
            "B": "Its random forecasts would necessarily be well calibrated.",
            "C": "Its apparent decisiveness would not establish predictive value.",
            "D": "Its outputs would make observations unnecessary."
          }
        },
        {
          "id": "q38",
          "number": 38,
          "type": "mc",
          "prompt": "Why might two services with similar Brier scores need further analysis?",
          "answer": "A",
          "paragraph": "D",
          "evidence": [
            "Two services with similar overall scores might differ considerably in performance for particular events or locations."
          ],
          "explanation": "A đúng: hai điểm Brier tổng thể tương tự có thể che khác biệt theo sự kiện hoặc địa điểm. B không có bằng chứng thang đo khác; C cùng trung bình không buộc từng dự báo giống nhau; D trái với cách tính dựa trên kết quả quan sát.",
          "paraphrase": "overall scores = aggregate measure",
          "options": {
            "A": "Their performance may differ for particular forecasting tasks.",
            "B": "Their scores must have been calculated on different numerical scales.",
            "C": "They must issue identical probabilities for every event.",
            "D": "Neither can be evaluated using observations."
          }
        },
        {
          "id": "q39",
          "number": 39,
          "type": "mc",
          "prompt": "What concern is illustrated by the rare event example in paragraph E?",
          "answer": "D",
          "paragraph": "E",
          "evidence": [
            "A competitor that always predicts a very low probability might obtain a favourable score without using any current measurements."
          ],
          "explanation": "D đúng: dự báo xác suất rất thấp cho sự kiện hiếm có thể đạt điểm thuận lợi mà không dùng dữ liệu hiện thời; cần so với dự báo tham chiếu hợp lý. A/B là kết luận tuyệt đối không được hỗ trợ; C trái với ví dụ dùng tần suất dài hạn làm mốc.",
          "paraphrase": "favourable score = small error, not necessarily skill",
          "options": {
            "A": "Rare events cannot be forecast using probabilities.",
            "B": "Current measurements always worsen forecasts of rare events.",
            "C": "The long-term frequency should never be used in evaluating forecasts.",
            "D": "A good-looking score may not show improvement over a simple reference."
          }
        },
        {
          "id": "q40",
          "number": 40,
          "type": "mc",
          "prompt": "Which statement best captures the conclusion of the passage?",
          "answer": "B",
          "paragraph": "F",
          "evidence": [
            "Evaluating the service and evaluating the decision are therefore connected activities, but neither can wholly replace the other."
          ],
          "explanation": "B đúng: chất lượng dự báo và giá trị quyết định liên quan nhưng cần đánh giá riêng; cùng xác suất có thể dẫn tới hành động khác vì chi phí khác. A đảo chiều suy luận từ quyết định sang độ chính xác; C trái ví dụ hai người dùng; D loại bỏ chất lượng dự báo.",
          "paraphrase": "connected but distinct = neither replaces the other",
          "options": {
            "A": "A useful decision proves the probability forecast was accurate.",
            "B": "Forecast quality and the value of a decision need related but separate evaluations.",
            "C": "Identical forecasts require all users to make identical decisions.",
            "D": "Decision makers should ignore forecast quality and consider costs alone."
          }
        }
      ],
      "vocabulary": [
        {
          "phrase": "observed proportion",
          "vi": "tỷ lệ quan sát được",
          "paragraph": "A"
        },
        {
          "phrase": "well calibrated",
          "vi": "được hiệu chỉnh tốt",
          "paragraph": "B"
        },
        {
          "phrase": "respective probabilities",
          "vi": "xác suất tương ứng",
          "paragraph": "B"
        },
        {
          "phrase": "in conjunction with",
          "vi": "kết hợp với",
          "paragraph": "C"
        },
        {
          "phrase": "squared difference",
          "vi": "bình phương chênh lệch",
          "paragraph": "D"
        },
        {
          "phrase": "reasonable reference",
          "vi": "mốc tham chiếu hợp lý",
          "paragraph": "E"
        },
        {
          "phrase": "choice of cases",
          "vi": "cách chọn trường hợp",
          "paragraph": "E"
        },
        {
          "phrase": "thresholds for action",
          "vi": "ngưỡng hành động",
          "paragraph": "F"
        }
      ]
    }
  ]
};
if(typeof module!=="undefined"&&module.exports)module.exports=MOCK_DATA_007;
