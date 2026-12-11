# IELTS Reading Lab v0.5.0 RC35 — Release candidate acceptance checklist

This release is a trial-ready static website, not a fully validated IELTS course. No paid API or backend. Existing 15 storage keys unchanged. Deployment archive is runtime HTML/CSS/JS + README and this checklist; tools, review manifests and project documents remain in the source archive.

**Current acceptance gate:** use RELEASE_ACCEPTANCE.md (A01–A12). Historical notes below are retained for reference.

## Deployment to existing GitHub Pages
1. On the current live site, open the backup page if available and export JSON. If the live version is the original site without backup, do not clear browser data; the original localStorage keys remain unchanged. For important legacy progress, use a desktop browser and the existing origin; the beta reads legacy records when first deployed. Export a backup immediately after upgrading.
2. Keep a copy of the old repository ZIP or use GitHub commit history for rollback. Unzip the deploy archive. Upload its *contents* to the same folder/branch that currently serves index.html. Overwrite existing matching files; do not upload the source archive or nest the extracted folder. Do not change the Pages URL if preserving browser data. The origin, not the repository path, determines localStorage scope.
3. Open the existing Pages URL after GitHub finishes deploying. Verify that the home greeting says v0.5.0 RC35 · BETA. Use a hard refresh if old content appears.
4. On the same browser, verify old progress and export a backup. Open Practice Library, do a short group, submit, and verify an incorrect/blank answer in Mistake Notebook. Reload both pages; data should still be there. Review a contextual vocabulary card, refresh and check the next due date. Do not start Mock if you want to reserve it for a fresh timed sitting.
5. On a phone, open the site; check the menu, passage/question navigation and audio with your English voice. If possible, transfer progress with a JSON backup or copy/paste; check destination data before replacing selected groups.
6. Report any issue with page name, device/browser, actions, and screenshot if available. Never post private backups or copyrighted personal texts publicly.

## Known limitations
- 36 original passages / 475 questions, 7 mocks. Internal review only; no independent content/difficulty validation. Legacy bank still unverified (6/82 passages and 89/1087 questions targeted-reviewed (12 flagged)).
- IPA: 111 unique terms across 120 practice cards, editorial UK reference. Selected Cambridge Dictionary pages returned indexed entries but full pronunciation pages were inaccessible; not a fully dictionary-verified corpus. TTS voice and audio not tested. 168 mock phrases remain separate and are not enriched with IPA.
- Real HTTPS navigation is blocked in test environment; browser tests inline local assets and use simulated storage. Actual deployment, origin persistence, mobile hardware, audio, and full accessibility conformance need real-device checks.
- Backup is manual, unencrypted. No cloud sync or direct PDF/DOCX import. Storage and backup quotas still apply. No changes to the public site made by this release.

## v0.4.1 follow-up
Expected greeting: BETA v0.4.1. Practice Library 10 passages and 130 items; 80 contextual cards. Combined original content 16 passages / 210 items. Check the new optional filter before and after submitting a group. An old summary-only score does not mean the item is unseen. All previous beta cautions remain.

## v0.4.2 follow-up
Expected greeting BETA v0.4.2. Library 11 passages / 143 questions, 88 contextual cards, 33 deep exercises; combined 17 passages / 223 questions. Try lab-011 diagram and notebook review on phone, confirm actual persistence across pages, backup first.

## v0.4.3 follow-up
Expected greeting BETA v0.4.3; select Mock 003 from the three mock choices. Check a completed prior attempt can still be reviewed, and verify backup/restore and cross-page notebook on the live origin. Keep the new mock unseen until a timed sitting.

## v0.4.4 follow-up
Open Logic Lab from Practice Library or Intensive Reading. Submit a wrong and correct answer, then verify separate logic progress on Performance. If old lab-003/005 results exist, check that they appear under the old revision label before and after a retake; check old notebook notes under the read-only archive. Verify unchanged SRS and paraphrase progress and export a new backup.

## v0.4.5 follow-up
Expected greeting BETA v0.4.5. Verify lab-002 prior scores and notes are preserved as old revision after a retake; verify SRS and prior deep results unchanged. Try fresh-only in Deep (39 exercises), Logic Lab (18), and self-tag due notebook mistakes. Check Study Plan and Performance recommendations count only due cards, and links point to the expected exercise page. No automatic cause inference or cloud sync.

## v0.4.6 follow-up
Expected greeting BETA v0.4.6 and 13 modules including direct Logic Lab and Paragraph Lab links. Open Paragraph Lab, answer one item, check argument map/translation after submit, switch between main/function and fresh/wrong, confirm Performance reports its results separately. Export backup and check same results after restoring on a second device. Previous lab-003/005 revision 1 or 2 scores should not enter current analytics; check old score/note archives and unchanged SRS. Verify on actual GitHub Pages and physical phone; inlined tests do not establish actual persistence.

## v0.4.7 follow-up
Expected BETA v0.4.7. Verify the Paragraph Lab count is 16, and prior results on the first 12 remain visible. Open each revised endings group (lab-005/008/009), try a group, verify its current revision and read-only archive of prior scores/notes. Ensure the SRS schedule and earlier paraphrase remain intact; back up before and after. Use the same existing Pages origin and test cross-page persistence on a real browser/phone. Do not infer deployment stability or IELTS band from inlined tests.

## v0.4.8 acceptance gate (manual, not yet passed)
- Confirm BETA v0.4.9 on the existing Pages origin, no console errors, all module links open. Back up before and after.
- In lab-001/007/010 verify heading options and complete one group; prior assessment revision 1 scores and notes should remain separate, current results revision 2. Reload and navigate to Notebook and Performance; verify data persists. Verify prior SRS/deep progress remains.
- On a separate browser or device, import a non-sensitive test backup, verify selected groups and unchanged unselected groups. Check phone layout, mock resume across refresh, and actual TTS audio. Do not use a fresh held-back mock just for smoke testing.
- Mark each gate passed only after observing it on the live site; keep release Beta until actual deployment issues are addressed.

## v0.4.9 follow-up (manual, not yet passed)
- Expected greeting BETA v0.4.9. Trial the revised lab-006 choose-two group, then verify old scores/notes remain separate and current revision 2 results persist across pages.
- In lab-011 try `fouling` on q05 (or `biological fouling`), ensure the revised answer is accepted. Verify SRS/deep records still use text revision 1. Back up before/after; use non-sensitive data for a second-device restore test.
- Internal Practice Library editorial coverage now 143/143; no independent review or learner calibration. Continue to use authentic unseen tests for readiness, not a mock-to-band conversion.

## v0.5.0 RC1 — manual acceptance still open
- Back up before replacing files. Home should show v0.5.0 RC1 · BETA. Complete a short library group; reload and check Notebook and Performance; review a vocabulary card and verify next due date.
- Test with non-sensitive backup data on a second browser/device; verify selected groups and unaffected groups. Check mobile navigation, keyboard and audible speech.
- If testing Mock, use a previously seen test. Open the same active mock in two tabs; change an answer in tab A, verify tab B stops and displays reload. Reload tab B and verify answer and original deadline. Repeat with a restored backup. Never use two tabs to actually take a timed test; this mitigation is best effort and not atomic. Verify no stale notebook/history entries.
- Mark stable only after checking these steps on actual Pages; content is still AI-assisted and uncalibrated.

## v0.5.0 RC2 — manual acceptance still open
- Expected home greeting v0.5.0 RC2 · BETA. The updated Mock 002/003 translations appear only in post-submit review; old attempts should retain their original score and deadline. Do not spoil an unseen mock merely to test the review.
- In a test browser with non-sensitive progress, preview a backup, then change a selected setting in another tab. Confirm restore is rejected without replacing any selected value. Preview again, verify the current target data and explicitly confirm. If only an unselected key changed, that key should remain untouched. Close other tabs for real imports; this check is best effort, not atomic.
- All RC1 manual checks still apply. Verify actual Pages persistence, restore on another device, phone UI, audio and tab behavior; these remain unverified.

## v0.5.0 RC3 — manual acceptance still open
- Home greeting v0.5.0 RC3 · BETA. Existing result revisions should not change after upgrading. Submit a previously attempted Practice passage and verify updated Vietnamese translation, unchanged scoring and retained other passage scores.
- In a disposable test browser, open Practice Library in two tabs, open different passages, submit one then the other. Reload and verify both scores remain. For actual study use one tab; sequential re-read/merge is best effort, not atomic. Check RC1/RC2 mock conflict and backup acceptance steps too.
- Local HTTP navigation was blocked in automated environment; live Pages, actual persistence, physical phone, TTS and multi-tab behavior remain unverified. Do not mark stable until actual acceptance.

## v0.5.0 RC5
Verify home says RC4; new lab-012 displays 13 questions, 6 bilingual paragraphs and 2 source links. Try correct and blank submissions, 8 new context cards, 3 deep items, notebook retry and backup across pages. Earlier scores/revisions should not change. Standalone notebook regression timed out in the test environment; manual notebook check remains open along with actual Pages, audio, physical devices, concurrent writes and independent validation.

## v0.5.0 RC6
- [ ] On Pages, verify picker has 5 versions, default Mock 001 v2. Start v2, answer and resume; version label and deadline unchanged.
- [ ] With an old v1 session/history, confirm exact v1 options and points, then v2 starts a separate attempt. Do not treat v2 as unseen material if v1 was studied.
- [ ] Submit each version; verify notebook scopes, historical review read-only, backup export/restore in RC6. Avoid downgrade to older software after v2 data is written.
- [ ] Complete actual storage, physical mobile, TTS, and multi-tab tests listed above.

## v0.5.0 RC7
- [ ] Start Mock 004; confirm 40 question buttons and correct deadline, then resume after closing/reopening browser.
- [ ] Submit, verify separate Mock 004 v1 history, 18 translations, 24 phrases and notebook scope.
- [ ] Backup and restore in RC7; verify earlier v1/v2 history remains readable and Mock 004 resumes. Do not downgrade to RC6 after Mock 004 data has been written.

## v0.5.0 RC8
- [ ] Open lab-014, submit, review all six bilingual paragraphs, verify Q11 accepts “the final wages”, retry it in notebook without changing reading score.
- [ ] Open new lab-014 SRS cards and test TTS on physical device.
- [ ] Confirm 48 paraphrase, 30 logic and 24 paragraph drills; previous scores still visible.
- [ ] Back up before update; avoid downgrading after using new items.

## v0.5.0 RC9
- [ ] Confirm Mock 005 appears alongside six earlier selectable versions; start, resume and submit on real Pages (use a test profile if reserving fresh content).
- [ ] Verify Mock 005 v1 has 40 review items, 18 translations and 24 contextual expressions; verify its history and notebook entries and backup/restore with older versions.
- [ ] Verify layout and audio on real mobile hardware; avoid simultaneous writes; retain RC designation until acceptance. Do not downgrade after saving Mock 005 data.

## v0.5.0 RC10
- [ ] Study Plan / Performance: compare coverage suggestion with actual saved Practice Library results; verify four missing-family links.
- [ ] Open filtered practice and confirm only groups with remaining items appear; mixed groups may contain repeated items.
- [ ] Mock picker: five independent tests and two older revisions, resume and review old results.
- [ ] Export, restore and review both v1/v2 sessions. Use a backup first.
- [ ] Real-device, cross-tab, audio and storage acceptance still pending.


## v0.5.0 RC11
- [ ] Home greeting RC11; picker contains six independent tests and two older revisions. Reserve Mock 006 for a fresh sitting; test controls on a separate browser profile if needed.
- [ ] Passage 1 diagram labels and expandable equivalent text readable at phone width; no answers displayed before submit. Passage 2 matching options visible; summary answers saved after reload. Submit only when ready.
- [ ] Review Mock 006, open passage translation/diagram; verify correct, wrong and blank answers, archive and notebook retries for diagram/summary/features/endings. Plan/Performance state all 11 mock families represented.
- [ ] Export backup before switching devices. Do not downgrade to RC10 or earlier after storing a Mock 006 session. Real-origin persistence, multi-tab behavior and physical device acceptance remain unchecked.


## v0.5.0 RC12
- [ ] Home greeting RC12; seven independent mocks and two historical revisions. Use a separate profile for acceptance if reserving Mock 007.
- [ ] At phone width verify flow arrows, note prompts, table row labels and input focus, word-bank choices, flags and clear answer. Reload during an active trial; verify timer and answers.
- [ ] Submit trial; verify translations, option labels, notebook retries, history and backup. No downgrade to RC11 after recording Mock 007 data.
- [ ] Confirm same-origin persistence, actual mobile layout, audio and manual backup transfer before marking live acceptance complete.


## v0.5.0 RC13
- [ ] Home greeting RC13; seven independent mocks and three historical revisions.
- [ ] Mock 007 v2: choose two, refuse third, unselect, flags for both slots, resume, partial credit and group error retry. Old v1 retains exact score; do not downgrade after saving v2.
- [ ] Test actual mobile browser and localStorage, backup/restore, archive review, timer and TTS in deployment.

## v0.5.0 RC14
- [ ] Home greeting RC14; 15 practice passages, 195 practice items, 120 SRS entries, 51 intensive/paraphrase items; seven independent mocks and ten versions.
- [ ] Open lab-015, check wind diagram and text description on phone, answer 13 questions, submit, inspect translations/evidence. Verify central hub accepted on retry; confirm group filters and separate score.
- [ ] Reload on actual Pages origin; verify persistence of new and prior results, backup/restore, mobile readability and audio. No real acceptance assumed.


## v0.5.0 RC15
- [ ] Home greeting RC15; inventory footer displays 120 cards / 111 unique terms.
- [ ] In a disposable test profile or after backup, open SRS in two tabs: grade different cards sequentially; both results persist. If the same card changes in the other tab, stale grading is refused and queue refreshed.
- [ ] Open Study Plan in two tabs; add separate test entries sequentially and verify both remain after reload. Confirm a stale delete does not remove a changed entry. Remove temporary entries after acceptance.
- [ ] Review lab-015 q05–q13 explanations and verify previously stored scores remain unchanged. Actual origin, simultaneous writes, mobile hardware and speech still require acceptance.

## v0.5.0 RC16
- [ ] Home greeting RC16; seven independent mocks / eleven versions. Mock 004 v2 selected by default among its versions; v1 picker and q13 review disclose ambiguity. Prior results remain separately reviewable. Do not downgrade after saving Mock 004 v2.
- [ ] Back up first; in a disposable test profile open Mistake Notebook in two tabs. Sequentially edit different records and verify both persist; edit the same record elsewhere, verify stale save/grade is refused, copy draft if needed and reselect. Verify due queue skips items reviewed elsewhere. Real simultaneous writes are not guaranteed atomic.
- [ ] Complete original deployment steps, physical-device layout, audio, actual-origin reload and backup transfer. Not assumed passed.

## v0.5.0 RC17
- [ ] Home greeting RC17; seven independent mocks / twelve versions; Mock 007 v3 latest, v1/v2 picker and q26 review caveat. Verify all prior scores remain reviewable. Do not downgrade after saving 007 v3.
- [ ] After backup, in disposable test data open Study Plan in two tabs: check different tasks, add different review entries, save a new profile and attempt to overwrite from a stale draft. Both unrelated changes persist; stale edit/grade/delete blocked, draft retained. Explicit reload profile must confirm replacement. Check storage failure without modifying production data.
- [ ] Complete actual-origin reload/persistence, mobile/desktop layouts, audio, backup/restore transfer. Do not label stable until live acceptance; simultaneous writes are not guaranteed atomic.

## RC18 additional acceptance (manual, not yet performed at Pages origin)
- Open the same website in two tabs; use disposable personal-reading documents, not private materials. Edit different documents, save sequentially and ensure both edits persist after reload. For the same document, save one tab then attempt to save the other; expect draft retained, no overwrite, and optional explicit save-as-new. Verify deletion in one tab does not resurrect a record from the other; restore test backup only after inspecting destination groups. Avoid truly simultaneous writes: this release does not provide atomic transactions.
- Open Mock 004 after submitting a disposable practice session (or use an existing saved attempt to avoid spoiling a fresh test); verify updated Vietnamese review, original version-specific score, and old v1 caveat. Check lab-012–015 Deep grammar and pronunciation notation for the checked vocabulary terms. Actual TTS playback requires an available English voice on the device.

## RC19 acceptance supplement
- On Reading legacy archive verify 40 total, 38 unverified available, 2 quarantined (19–1 and 19–2). Try opening both blocked sets; their old scores remain displayed as history but are excluded from aggregate accuracy. Main learning path uses Practice Library/Mock. Do not treat legacy content as verified.
- Check omission IPA /əʊˈmɪʃ.ən/ and retained SRS schedule. In lab-014 check updated rationales after submission. Existing scores/revisions unchanged.


## RC20 acceptance supplement (historical baseline; count superseded by RC22)
- [ ] Open Context Vocabulary: footer shows 49/111 compared; checked cards link to Cambridge, unchecked cards show internal reference status. Verify specimen and expenditure notation, fluctuating variant note, aggregate part of speech. Open a reference only when needed; no third-party service required for local study. Confirm old SRS dates after upgrading; real device audio still pending.


## RC21 acceptance supplement (historical baseline; count superseded by RC22)
- [ ] Context Vocabulary shows 94/111 source-compared entries; verify corrected facsimile, saturated, opportunity cost and noun discharge note; check lemma-derived notes and pending recharge. No change to SRS keys or dates.


## RC22 — IPA closure with one explicit exception; Practice Library recheck
- 110/111 distinct terms have reference evidence (16 new component/lemma comparisons); noun recharge remains provisional. Three IPA fields and eight example translations refined; links identify the source headword; phrase and derived-form limitations explicit.
- Rechecked all 13 lab-001 questions against six paragraphs; improved five explanations and two Vietnamese paragraph translations. No assessment revisions, prompts, answer keys, card IDs, storage keys or schedule changes.
- Next: continue lab-002–015 (182 questions), and resolve noun recharge if reliable UK noun evidence becomes available. No independent educational, audio or live Pages acceptance claimed.

- [ ] RC22: Context Vocabulary footer shows 110/111; source links name the headwords. Check carbonate ions, attributed to and aggregate figure; recharge displays provisional status. Confirm existing SRS dates; listen on actual device if possible.
- [ ] RC22: review lab-001 after a disposable attempt or an existing saved result; confirm new explanations, unchanged score and Vietnamese text.


## RC23 — Practice Library focused second review (2026-12-08)
- Reread lab-002–006, all 65 questions and 30 English paragraphs; checked answer support, competing choices, exact completion wording, limits, diagram labels, and missing-information claims. Together with RC22 lab-001: 78/195 questions, 6/15 passages in this second review. No key changes warranted by this internal review; not independent validation or a fresh factual source audit.
- Revised 47 explanations (9/9/13/5/11 respectively), 18 Vietnamese paragraph fields (4/3/3/4/4), and two paraphrase fields (lab-002 q12; lab-005 q09). Existing English passages, prompts, options, evidence, answer keys, accepted variants, IDs, revision numbers, storage and scoring unchanged. No new items or dependencies.
- Next: lab-007–015 (117 questions), then targeted legacy triage, learning feedback and real GitHub Pages/device acceptance. IPA unchanged: 110/111 source-compared; noun recharge remains provisional.

- [ ] On deployed origin, review lab-002–006 with existing or disposable attempts; confirm updated explanations/translations, unchanged scoring and saved progress. Complete remaining browser suites before Stable.


## RC24 — Complete Practice Library internal second review (2026-12-08)
- Reread all 54 English paragraphs and 117 scored questions of lab-007–015, including choices, cited evidence, completion limits, accepted variants and whole-passage absence checks. Inspected the solar, tide and wind SVG leader endpoints and text alternatives against paragraph B. Total across RC22–24: 195/195 questions and 15/15 passages internally rechecked.
- Revised 70 Vietnamese explanations and 14 Vietnamese paragraph translations. No answer, prompt, English passage, choice, evidence, accepted variant, ID, revision, grading or storage change. No new dependencies, keys or content inventory growth. All non-library JS/CSS/JSON files byte-identical to RC23; only release labels changed in HTML.
- Internal editorial review, not external subject-matter revalidation, independent educational review, a complete bilingual proofreading pass or empirical difficulty calibration. IPA remains 110/111 source-compared; hydrological noun recharge provisional.
- Next RC25: targeted legacy triage (75/1087 distinct items previously reviewed, 9 flagged); prioritize known risks and safe separation from core learning rather than mass relabeling. Then cross-module learning feedback and live/device acceptance.

- [ ] On deployed origin, review lab-007–015; check updated explanations and translations, same scoring, saved progress, diagram labels and actual device layouts.

## RC25 — Archive acceptance (manual pending)
- Verify RC25 greeting. Open Kho Reading cũ: 40 stored, 38 reference-only, 2 quarantined. Old records and marks visible. Try opening a pending set before opting in: blocked, focus moves to checkbox. Opt in and open a pending set; exit, uncheck, verify no new launch. Reload: unchecked by default. Quarantined sets remain blocked even after opt-in. Old scores still export/import. No archive scores in core analytics. Verify on existing Pages origin and real phone; no external service.

## RC26 — Connected learning flow acceptance (manual pending)
- Verify RC26 greeting. Open Study Plan / Performance and check today’s panel and three independent queue links. With existing due errors, the main suggestion should open Notebook. With only known due vocabulary, it should open SRS review-only; no fresh card enters that queue. With empty review queues, check the Practice fresh-filter link. If an actual Mock is active, finish it first.
- Submit a Practice passage with errors, open its scoped Notebook link, confirm the passage filter. Review and return to today’s panel; check updated counts after navigation. Check empty review state and separate new vocabulary link. Do not deliberately corrupt real learner storage; corrupt-state behavior was tested on simulated data.
- Confirm real device layout, back/forward navigation, persistent localStorage and audio; these remain manual acceptance tasks.

## RC27 — UX acceptance (manual pending)
- Tab first on each page, activate skip link, confirm focus moves past repeated navigation. Use Practice catalog toggle, font size, jumps, and blank navigation; confirm answers/timer remain and blank button disables after submission. On phone, verify touch areas and zoom.
- Start a disposable Mock attempt only if appropriate; check passage/question jumps and numeric navigation on narrow/short viewport; ensure keyboard focus is not hidden by sticky toolbar. Test actual phone, screen reader, browser zoom and audio separately. Reference WCAG 2.2: https://www.w3.org/TR/WCAG22/ ; not a conformance certification.

## RC28 — Performance and deployment acceptance (manual pending)
- Backup first. Upload the complete RC28 deploy archive contents to the same branch/path, including both new generated assets. Verify greeting RC28.
- Open Study Plan and Performance; verify dashboard-data.js loads, no 404, no full Practice/Mock files on these pages. Verify actual counts with existing progress and previous submitted Mock review links.
- Open Context Vocabulary, Deep, Logic and Paragraph; verify library-support-data.js loads; check same source paragraphs, translations, vocabulary and scoring.
- Check mobile network with cold/warm cache; verify loading, navigation, persistence after reload, backup/restore and English audio. No real network speed, offline support or full security/accessibility certification claimed.
- Do not upload personal backup files to public repository. Keep old deployment for rollback; mixed cached assets can require hard refresh.


## RC29 — Current consolidated gate
Use RELEASE_ACCEPTANCE.md A01–A12 instead of repeating all historical checklist sections. Actual Pages/device acceptance and the remaining RC29 browser suites are pending. Keep RC label.

## RC30 — Final automated regression (2026-12-08)
- PASS 28/28 Node.js suites and 27/27 Chromium/smoke suites, all exit 0 on RC30. All 17 missing RC29 results are now confirmed. No runtime bug required a code change in this run.
- Static asset audit passes for 14 pages; both generated projections fresh (`node tools/build-dashboard.cjs --check`). All JavaScript, CSS, JSON data, test scripts and grading/storage implementation byte-identical to RC29; HTML changes limited to version label RC29 → RC30.
- Chromium actual HTTP localhost and local file navigation both returned ERR_BLOCKED_BY_ADMINISTRATOR. Tests inject assets in about:blank with simulated storage; do not establish live deployment, real persistence, physical devices/audio, real multi-tab atomicity, complete accessibility or security assurance.
- RELEASE_ACCEPTANCE.md A01–A12 remains the manual gate. No production deployment performed. Keep RC30 candidate status pending actual acceptance and documented limitations. No new feature or paid service.


## RC31 — Thiết kế lại giao diện, đợt 1 (2026-12-08)
- Người dùng xác nhận đã triển khai RC30 và báo lỗi font, bố cục, nội dung khó hiểu. GitHub main/index.html SHA 51b63a0fdce615cb419e9dec1a2d20a6eb5abb67 trùng RC30. Truy cập Pages qua công cụ web không thành công; Chromium chặn file/local HTTP, nên đánh giá từ bản nguồn và ảnh chụp tài nguyên nạp trực tiếp.
- Tạo study-design.css dùng chung 14 trang: nền trung tính, 1 màu nhấn xanh, font hệ thống hỗ trợ Unicode, giãn dòng, kích thước chữ và vùng bấm. Không thêm font tải ngoài. Thay toàn bộ bố cục trang chủ: ưu tiên kế hoạch hôm nay và chọn bài, 13 module vẫn truy cập được, nhóm tài liệu và kho cũ thu gọn. Rút ngắn tiêu đề/hướng dẫn của các module, Việt hóa điều hướng, menu phụ dạng details; thêm lối tắt trong Study Plan. Kho cũ giữ logic, bỏ Lora chưa được cung cấp, trang trí và cuộn lồng trên mobile.
- Không thay đổi các file JS, CSS cũ, JSON/data, thuật toán chấm điểm, mã thẻ, lịch SRS hoặc khóa lưu trữ. Không thay đổi GitHub. Chỉ thay HTML, thêm CSS mới, tài liệu và kiểm thử. Không tuyên bố sửa hết vấn đề font trên thiết bị thật.
- Kiểm thử: 28/28 Node đạt ở giai đoạn thiết kế trước chỉnh thứ tự liên kết cuối (mã JS/data không đổi); 7/7 browser trọng điểm đạt sau chỉnh giao diện/menu, trước chỉnh thứ tự menu cuối. Vòng mới nhất 9/27 browser xác nhận đạt, các bộ còn lại chưa có kết quả vì giới hạn thực thi; không cộng gộp thành kết quả hồi quy đầy đủ. 56 kiểm tra chiều rộng (14 trang x 320/390/768/1280) không phát hiện tràn ngang ở trạng thái mở trang, không lỗi JS sau sửa mockCount. Link/anchor/resource nội bộ đạt trên bản cuối; UTF-8 hợp lệ, không phát hiện U+FFFD trong HTML/JS/CSS/JSON gốc. Không phải chứng nhận WCAG, không đo trực tiếp trên thiết bị người dùng hay xác minh âm thanh/persistence thực.
- Tiếp: RC32 làm mới luồng Study Plan / Practice Library (chia tác vụ, tự đưa người dùng vào bài, hướng dẫn theo ngữ cảnh); RC33 tập trung chữa bài/SRS/Mock, rồi kiểm định hình ảnh trên desktop/mobile, nghiệm thu và chỉ gắn Stable khi đủ căn cứ. Không mở rộng ngân hàng đề.


## RC32 — Kế hoạch học và Luyện đọc (2026-12-08)
- Nền RC31. Đưa nhiệm vụ hôm nay lên đầu, nút Bắt đầu, các thống kê cần thiết; giữ thời lượng học hiện diện. Thu gọn lịch tuần và các biểu mẫu/điểm yếu/nhật ký/ôn thủ công, mở liên kết sâu đúng phần, giữ bản nháp khi thu gọn. Cảnh báo lưu trữ nằm ngoài vùng thu gọn.
- Luyện đọc: tên chủ đề, loại câu và độ khó bằng tiếng Việt; giữ nguyên câu hỏi tiếng Anh. Tự thu danh sách khi mở bài, có nút mở lại; bài đọc sticky desktop từ 1000px và đủ chiều cao, mobile một cột; tiến độ trả lời, nút chữa bài; không thay đổi nội dung, chấm điểm, mã thẻ, lịch ôn hay schema dữ liệu. Chỉ đổi JS trình bày, không đổi thuật toán đề xuất.
- Nguồn thiết kế: https://www.nngroup.com/articles/progressive-disclosure/ ; https://design-system.service.gov.uk/components/accordion/ . Không thêm dịch vụ/nguồn tải bắt buộc.
- Kiểm thử: 28/28 Node. 21/28 bộ browser/smoke có dòng PASS; gồm bài kiểm thử mới ở 320/390/768/1280px: mở chi tiết và liên kết sâu, giữ bản nháp, mở bài và bộ đếm, nộp/chữa bài, evidence jump, reset; kiểm tra ảnh chụp ở 390/1280px. Lượt hồi quy mở rộng bị ngắt; không tuyên bố đạt toàn bộ. Test cũ điều chỉnh để mở phần thu gọn theo UI mới. Môi trường dùng HTML/CSS/JS nạp trực tiếp và localStorage mô phỏng, không thay thế nghiệm thu GitHub Pages, lưu thật, font trên thiết bị thật hoặc kiểm tra toàn diện WCAG.
- Công việc tiếp theo RC33: cải thiện chữa bài, bằng chứng, bản dịch, phân tích câu và ôn từ. Sau đó RC34 thi thử và tiến độ; đánh giá hình ảnh và nghiệm thu, không mở rộng đề.

## RC33 — Chữa bài, phân tích câu và ôn từ (2026-12-08)
- Nền RC32. Luyện đọc: 195 câu giữ nguyên, lời giải tách câu hỏi gốc, câu trả lời và đáp án, bằng chứng/ngữ cảnh (phân biệt NOT GIVEN), lý do và phần diễn đạt tương đương có thể mở. Bản dịch đối chiếu từng đoạn Anh–Việt, từ vựng chia theo mục. Giữ điều hướng đến bằng chứng, lọc câu sai và liên kết sang sổ câu sai.
- Phân tích câu dài: 51 bài giữ nguyên; thứ tự nghĩa cả câu → từng cụm → điểm cần nhớ. Chế độ học cấu trúc thực sự đặt phần phân tích trước câu hỏi; chế độ tự kiểm tra giữ phân tích ẩn đến khi trả lời. Hiển thị lựa chọn của người học và lý do từng phương án.
- Ôn từ vựng: giữ 120 thẻ/111 từ-cụm, 110/111 mục có nguồn đối chiếu IPA theo phạm vi đã công bố. Thu gọn nguồn và lưu ý IPA, giữ liên kết/chú thích; thanh tiến độ phiên ôn (số thẻ đã đi qua, kể cả bỏ qua, không phải số từ thuộc). Đưa nút tự đánh giá ngay sau nghĩa/lịch ôn, ví dụ và cụm từ phía dưới. Lấy nét vào nghĩa khi mở; phần nguồn tự đóng khi sang thẻ. Sổ câu sai thêm câu vừa trả lời, tiêu đề lý do, thu gọn paraphrase, giữ lịch sử và ghi chú.
- Không thay đổi dữ liệu nội dung, các mã ID, công thức chấm điểm, lịch SRS, khóa lưu trữ, schema sao lưu hoặc thêm dịch vụ. Chỉ sửa HTML/CSS/JS trình bày. Giữ mặc định chữa tất cả câu; lọc câu sai tự chọn. Không cập nhật GitHub. Chi phí mới 0.
- Kiểm thử: 28/28 Node đạt trên bản cuối. 11/29 bộ Chromium/smoke có kết quả PASS trong đợt RC33 (workspace, library, deep, notebook, context vocab, review-workspace mới, notebook-conflict, learning-flow, UX, beta, smoke); 18 chưa chạy lại. Test mới kiểm tra 4 chiều rộng 320/390/768/1280, bài chữa, lọc, bản dịch, chuyển sang sổ câu sai, thứ tự phân tích, mở nguồn IPA, tiến độ ôn và reset; ảnh chụp 390/1280. Test từ vựng mở details IPA trước khi kiểm tra toàn bộ 120 thẻ. Sau chỉnh vị trí nút ôn, chạy lại test từ vựng và test mới đều đạt. Audit assets 14 trang và hai projection fresh đạt. Không tuyên bố toàn bộ 29 bộ browser đã đạt.
- Hạn chế: kiểm thử HTML/CSS/JS nạp trực tiếp và localStorage mô phỏng; chưa nghiệm thu Pages, font trên thiết bị thật, âm thanh, screen reader, bảo mật sâu; chưa kiểm định độc lập nội dung. Không đổi phạm vi audit cũ. Tiếp RC34: cải thiện thi thử và báo cáo tiến độ, kiểm tra trạng thái trong quá trình thi, chữa đề và lịch sử; tiếp theo nghiệm thu hình ảnh và thực tế. Không mở rộng ngân hàng đề.


## RC35 — Kiểm định tổng thể UI/UX (2026-12-09)
- Nền RC34; giữ nguyên 36 bài đọc gốc, 475 câu hỏi, 105 bài bổ trợ, 120 thẻ SRS, 7 đề/12 phiên bản, tất cả JS độc lập, khóa và schema lưu trữ. Không thêm backend, font hoặc chi phí.
- Kho từ vựng cũ: sửa bộ đếm tĩnh sai (10 chủ đề/300 từ) thành số liệu từ VOCAB_DATA (19 chủ đề, 760 cơ bản + 760 mở rộng); bỏ gắn band chưa hiệu chỉnh, ghi rõ kho tham khảo; Việt hóa thao tác, nhãn bộ lọc, ví dụ/cụm từ. Thẻ từ có thể lấy nét và lật bằng Enter; không chặn hành vi Enter/Space của nút hoặc link đang có nét. Không thay đổi nội dung hoặc trạng thái từng từ.
- Hai kho cũ: bỏ hình trang trí thừa, đồng bộ thống kê, chữ và nút; nút thẻ từ chia 2 cột ở màn hình hẹp. Logic: thu gọn giải thích 3 đáp án, vẫn mở được; tăng khoảng chạm nhãn lựa chọn và checklist. Tài liệu cá nhân: Việt hóa tên Kế hoạch học.
- Kết quả: 28/28 Node; 30/30 bộ Chromium/smoke cũ + 1 bộ visual/legacy mới, tổng 59/59. 56/56 kiểm tra mở trang (14 trang × 320/390/768/1280px), không tràn ngang hoặc uncaught page error; font-family tính toán của các tiêu đề hiển thị thống nhất system-ui. 28 ảnh mở trang và 2 ảnh thẻ từ ở 390/1280px. Kiểm tra số liệu, Enter lật thẻ và kích hoạt nút, danh sách/quiz, bố cục thẻ/danh sách 4 chiều rộng. Kiểm thử nạp trực tiếp HTML/CSS/JS và localStorage mô phỏng; không phải kiểm thử live origin hoặc thiết bị thật. Không chứng nhận WCAG, không xác minh font glyph theo từng OS, audio, độ tương phản toàn bộ trạng thái, screen reader, hiệu năng mạng, chất lượng nội dung độc lập.
- Đủ điều kiện bàn giao nghiệm thu RC35. Người dùng sao lưu, upload bản Deploy vào GitHub Pages hiện có rồi thực hiện A01–A12 + kiểm tra UI. Chưa Stable; không tự cập nhật repo. Không tạo phiên bản tiếp nếu không có lỗi hoặc yêu cầu mới.
