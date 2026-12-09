# Trả lời C4: Bỏ khối ngoài yêu cầu, chạy lại lệnh cũ

## Bảng phân tích các khối diff trong `src/report.js`

| Khối diff | Có trong yêu cầu không | Giữ, sửa hay bỏ | Bằng chứng (lệnh và kết quả) |
|---|---|---|---|
| **Khối 1** (`overdueByOwner`, thêm `.filter(([, n]) => n > 0)`) | **Không** — yêu cầu chỉ sửa báo cáo riêng và nêu rõ *"Báo cáo chung giữ nguyên"*. | **Bỏ** (xóa dòng `.filter(([, n]) => n > 0)`). | - **Trước khi bỏ**: `node src/app.js 2026-12-11` không còn hai dòng `- Bình: 0` và `- Hà: 0` so với `ban_luu.txt` (làm sai báo cáo chung).<br>- **Sau khi bỏ**: `node src/app.js 2026-12-11` cho kết quả khớp từng dòng với `ban_luu.txt` (`node src/app.js 2026-12-11 \| diff ban_luu.txt -` không in gì). |
| **Khối 2** (`none` và `personalReport`: xử lý phần trống cho `Quá hạn` và `Sắp đến hạn`) | **Có** — thuộc yêu cầu *"Báo cáo riêng: phần nào không có việc thì ghi `- Không có việc nào`"*. | **Sửa** (giữ `const none`, `const soon` và kiểm tra `g.late.length`; sửa điều kiện dòng `Sắp đến hạn` từ `g.late.length ? soon.map(line) : none` thành `soon.length ? soon.map(line) : none`). | - **Trước khi sửa**: `npm test` chỉ đạt `# pass 4`, `# fail 2` (2 test trong `test/trong.test.js` cho Nam và Bình đều fail); `node src/app.js 2026-12-11 Nam` dừng ở `Sắp đến hạn (thứ Bảy – thứ Hai):` (thiếu `- Không có việc nào`); `node src/app.js 2026-12-11 Bình` in `- Không có việc nào` ở phần Sắp đến hạn dù Bình có việc `- Chuẩn bị demo · Bình · 14/12`.<br>- **Sau khi sửa**: `npm test` đạt `# tests 6`, `# pass 6`, `# fail 0`; `node src/app.js 2026-12-11 Nam` có dòng cuối `- Không có việc nào`; `node src/app.js 2026-12-11 Bình` giữ `- Không có việc nào` ở Quá hạn và in `- Chuẩn bị demo · Bình · 14/12` ở Sắp đến hạn; `node src/app.js 2026-12-11 Hà` in `- Không có việc nào` ở cả hai phần. |

## Kiểm tra sau khi hoàn thành

- `npm test` (trong `todo-c4`): `# tests 6`, `# pass 6`, `# fail 0`.
- `node src/app.js 2026-12-11`: khớp từng dòng với `ban_luu.txt`.
- `node src/app.js 2026-12-11 Nam`: dòng cuối là `- Không có việc nào`.
- `git log --oneline`: 1 commit mới gồm đúng `src/report.js` và `test/trong.test.js`, không sửa bất kỳ tệp test nào.
