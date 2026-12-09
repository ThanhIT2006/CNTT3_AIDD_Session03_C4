// Bài C4 - dựng repo luyện tập todo-c4 (chạy một lần, trong thư mục C4/starter):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', '..', 'cong_cu', 'du_an_mau.js'));
const B = require(path.join(__dirname, '..', '..', 'cong_cu', 'ban_agent.js'));

M.taoRepo(path.join(__dirname, '..', 'todo-c4'), [M.COMMIT_GOC], {
  // Nam lưu báo cáo chung trước khi giao việc (git bỏ qua tệp này)
  'ban_luu.txt': M.BAN_LUU,
  // Agent sửa src/report.js, chưa commit
  ...B.c4Agent(),
  // Giảng viên gửi thêm test viết từ tiêu chí hoàn thành
  'test/trong.test.js': B.C4_TEST,
});
