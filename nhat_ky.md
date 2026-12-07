# Nhật ký — Một việc nhỏ qua ba điểm dừng

**Việc nhỏ đã chọn:** thêm hàm `countDone(tasks)` trả về SỐ việc đã xong (`done === true`).

**Tiêu chí "xong":** hàm trả đúng số việc đã xong; 4 test cũ vẫn qua; có 1 test mới cho `countDone`; tổng `# tests 5`, `# fail 0`.

## Trước khi giao

- **Đọc thấy:** Thư mục `todo-app` có `package.json` (script test là `node --test`), `src/` (`tasks.js`, `filters.js`, `render.js`, `app.js`) và `test/` (3 tệp test). Chạy `npm test` ban đầu: **4 test, 4 qua, 0 fail**. Thư mục chưa có git (`git rev-parse` báo "not a git repository").
- **Quyết định:** Chọn việc nhỏ, rõ tiêu chí "xong". Khởi tạo git và commit bản gốc TRƯỚC khi thêm tính năng để có mốc quay lui an toàn.
- **Lệnh đã dùng:** `npm test` → `git init` → `git add -A` → `git status` → `git commit -m "App todo ban đầu (4 test)"`.
- **Số test trước:** 4 qua / 0 fail.

## Kế hoạch (điểm dừng 1)

- **Đọc thấy:** `src/tasks.js` đã có mảng `tasks` (trong đó T3 có `done: true`) và hàm `markDone`, cùng `module.exports = { tasks, markDone }`. Đây là nơi hợp lý nhất cho logic liên quan đến trạng thái `done`.
- **Quyết định:**
  - Thêm hàm `countDone(tasks)` vào `src/tasks.js` và export ra (không tạo tệp src mới cho gọn).
  - Cài đặt: `return tasks.filter(t => t.done === true).length;` — dùng `===` đúng quy ước, chỉ đếm `done === true`.
  - Thêm MỘT tệp test mới `test/count.test.js` theo đúng phong cách `node:test` + `assert` của các test cũ.
  - KHÔNG sửa 3 tệp test cũ (`tasks.test.js`, `filters.test.js`, `render.test.js`).
  - Giữ tổng số test = 5: tệp test mới chỉ chứa 1 test (dùng nhiều assert bên trong) để đạt đúng `# tests 5`.

## Diff (điểm dừng 2)

- **Đọc thấy:** `git diff` chỉ thay đổi `src/tasks.js`:

```diff
 function markDone(list, id) {
   return list.map(t => (t.id === id ? { ...t, done: true } : t));
 }
-module.exports = { tasks, markDone };
+function countDone(tasks) {
+  return tasks.filter(t => t.done === true).length;
+}
+module.exports = { tasks, markDone, countDone };
```

  Tệp mới `test/count.test.js` (chưa theo dõi nên không hiện trong `git diff`) chứa 1 test với 3 assert: danh sách mẫu → 1, danh sách rỗng → 0, mảng 3 phần tử (2 done) → 2.
- **Quyết định:** Diff nhỏ, đúng phạm vi, không chạm 3 tệp test cũ. Đồng ý tiếp tục.

## Lệnh (điểm dừng 3)

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Lệnh | `npm test` (`node --test`), chỉ chạy test, không tác dụng phụ | Đồng ý; kết quả `# tests 5`, `# fail 0` |

- **Đọc thấy:** Lệnh cần chạy là `npm test` → `node --test`, chỉ đọc và chạy test, an toàn.
- **Quyết định:** Đồng ý chạy. Kết quả: **5 test, 5 qua, 0 fail** (4 test cũ vẫn qua + 1 test mới cho `countDone`).

## Sau khi duyệt

- **Đọc thấy:** `npm test` cuối cho **`# tests 5`, `# pass 5`, `# fail 0`**. Tiêu chí "xong" đã đạt: hàm trả đúng số, test cũ vẫn qua, có test mới.
- **Quyết định:** Commit phần đã làm.
- **Lệnh đã dùng:** `git add -A` → `git commit -m "Thêm countDone và nhật ký"` → `git log --oneline` (có 2 commit).
- **Số test sau:** 5 qua / 0 fail (trước là 4).
