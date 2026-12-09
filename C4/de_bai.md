## C4. Bỏ khối ngoài yêu cầu, chạy lại lệnh cũ

- Mức AI: AI-0 (tự đọc diff, tự sửa; không nhờ AI)
- Mức: Cơ bản (bắt buộc khi được giao)
- Kiến thức: ba nguồn bằng chứng (test, diff, chạy ứng dụng gồm cả lệnh cũ), lời báo khác bằng chứng (Lesson 04)

**Bối cảnh.** Báo cáo riêng của Nam có phần Sắp đến hạn trống, chị Linh tưởng lỗi. Nam đã commit, lưu báo cáo chung vào `ban_luu.txt`, rồi giao: "Báo cáo riêng: phần nào không có việc thì ghi `- Không có việc nào`. Báo cáo chung giữ nguyên. Chỉ sửa `src/report.js`." Agent báo: "Đã xong, 4/4 test qua." Giảng viên gửi thêm `test/trong.test.js`, viết từ tiêu chí hoàn thành.

**Yêu cầu.** Kiểm bằng `npm test`, `git diff`, lệnh mới và lệnh báo cáo chung chị Linh chạy thứ Sáu. Tự sửa `src/report.js` cho đúng yêu cầu: bỏ khối ngoài yêu cầu, sửa chỗ test giảng viên bắt được. Không sửa tệp test. Commit một lần, gồm `src/report.js` và `test/trong.test.js`. Trong `tra_loi.md`, lập bảng: khối diff, có trong yêu cầu không, giữ, sửa hay bỏ, bằng chứng (lệnh và kết quả).

**Đầu vào.** Trong `C4/starter`, chạy `node tao_repo.js`: được `C4/todo-c4`.

**Đầu ra.** Repo `todo-c4`, `tra_loi.md`. Kết quả mong đợi:

| Lệnh (Git Bash, trong `todo-c4`) | Thấy |
|---|---|
| `npm test` | `# tests 6`, `# pass 6` |
| `node src/app.js 2026-12-11 \| diff ban_luu.txt -` | không in gì |
| `node src/app.js 2026-12-11 Nam` | dòng cuối `- Không có việc nào` |

**Tự kiểm.** Trong thư mục `C4`, chạy `node kiem_tra.js`. Dựng lại repo: `node tao_repo.js --lam-lai`.
