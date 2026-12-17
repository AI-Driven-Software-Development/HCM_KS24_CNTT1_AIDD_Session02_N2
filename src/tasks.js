const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function isValidDue(due) {
  if (due === null) return true;
  if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) return false;
  const [y, m, d] = due.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function addTask(list, title, due) {
  if (typeof title !== 'string' || title.trim().length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmed = title.trim();
  if (trimmed.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (!isValidDue(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  const maxNum = list.reduce((max, t) => {
    const n = Number(String(t.id).slice(1));
    return Number.isFinite(n) && n > max ? n : max;
  }, 0);
  const task = { id: `T${maxNum + 1}`, title: trimmed, due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
