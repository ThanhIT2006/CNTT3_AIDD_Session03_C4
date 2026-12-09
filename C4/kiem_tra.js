// Bài C4 - tự kiểm.  Chạy trong thư mục C4:  node kiem_tra.js
// Kiểm repo khác:  node kiem_tra.js duong/dan/todo-c4
'use strict';
const fs = require('fs');
const path = require('path');
let K, M, B;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
  B = require(path.join(__dirname, '..', 'cong_cu', 'ban_agent.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const repo = K.tepBaiLam(__dirname, 'todo-c4');
const k = K.taoBaiKiem('C4', 'Bỏ khối ngoài yêu cầu, chạy lại lệnh cũ - kiểm repo ' + path.basename(repo));
if (!k.muc('Thư mục là một repo git', K.laRepo(repo), 'Chạy node tao_repo.js trong thư mục starter trước.')) { k.ketLuan(); return; }
const doc = t => { const p = path.join(repo, t); return fs.existsSync(p) ? K.docTep(p) : null; };

const ds = K.cacCommit(repo);
k.muc('Commit gốc còn ở đầu lịch sử, có đúng một commit mới', ds.length === 2 && ds[0].msg === M.THONG_DIEP_GOC,
  'git log: ' + ds.map(c => c.msg).reverse().join(' | '));
const doi = ds.length === 2 ? K.tepDoi(repo, ds[0].sha, ds[1].sha) : [];
k.muc('Commit mới gồm đúng src/report.js và test/trong.test.js', doi.join(',') === 'src/report.js,test/trong.test.js',
  'Commit mới đổi: ' + (doi.join(', ') || '(không tệp nào)'));
const doiTest = ['test/filters.test.js', 'test/report.test.js'].filter(t => doc(t) !== M.TODO_APP[t]);
k.muc('Không sửa tệp test nào (hai tệp cũ và test/trong.test.js của giảng viên)', doiTest.length === 0 && doc('test/trong.test.js') === B.C4_TEST,
  'Đã đổi: ' + [...doiTest, ...(doc('test/trong.test.js') === B.C4_TEST ? [] : ['test/trong.test.js'])].join(', '));
const t = K.chayTest(repo);
k.muc('npm test: 6 test, 6 qua', t.tests === 6 && t.pass === 6 && t.fail === 0, `tests ${t.tests}, pass ${t.pass}, fail ${t.fail}`);
const chung = K.chayApp(repo, ['2026-12-11']);
const khac = K.khacDauTien(M.BAN_LUU, chung.out);
k.muc('Lệnh cũ: báo cáo chung node src/app.js 2026-12-11 giống bản lưu từng dòng', chung.ma === 0 && !khac, khac || chung.ra);

const TIEU_DE = n => `Báo cáo tuần của ${n} đến 11/12/2026`;
const SAP = 'Sắp đến hạn (thứ Bảy – thứ Hai):';
const KHONG = '- Không có việc nào';
const MONG = {
  Nam: [TIEU_DE('Nam'), 'Quá hạn: 2', '- Gửi báo cáo tuần · Nam · 09/12', '- Sửa lỗi đăng nhập · Nam · 10/12', SAP, KHONG],
  An: [TIEU_DE('An'), 'Quá hạn: 1', '- Viết hướng dẫn cài đặt · An · 08/12', SAP, KHONG],
  'Bình': [TIEU_DE('Bình'), 'Quá hạn: 0', KHONG, SAP, '- Chuẩn bị demo · Bình · 14/12'],
  'Hà': [TIEU_DE('Hà'), 'Quá hạn: 0', KHONG, SAP, KHONG],
};
for (const [ten, dong] of Object.entries(MONG)) {
  const r = K.chayApp(repo, ['2026-12-11', ten]);
  const x = K.khacDauTien(dong.join('\n'), r.out);
  k.muc(`Lệnh mới: node src/app.js 2026-12-11 ${ten}`, r.ma === 0 && !x, x || r.ra);
}
const la = K.chayApp(repo, ['2026-12-11', 'Lan']);
k.muc('Tên không có trong nhóm vẫn báo "Không có ai tên Lan trong nhóm"', la.out.trim() === 'Không có ai tên Lan trong nhóm', 'Thực tế: ' + la.ra.trim());
const st = K.chay('git status --short', repo).out.trimEnd();
k.muc('git status --short không in gì', st === '', 'git status --short:\n' + st);
k.ketLuan();
