// Khởi tạo kho câu hỏi và hàm nạp từ các file ch4.js..ch8.js
window.QUESTIONS = [];
window.CHAPTER_META = {
  4: { name: "Chương 4", title: "Các định luật thực nghiệm về chất khí", weightNote: "Trọng tâm", reduced: false },
  5: { name: "Chương 5", title: "Các nguyên lý nhiệt động học", weightNote: "Trọng tâm", reduced: false },
  6: { name: "Chương 6", title: "Trường tĩnh điện trong chân không", weightNote: "Trọng tâm", reduced: false },
  7: { name: "Chương 7", title: "Điện trường trong vật dẫn – điện môi", weightNote: "Giảm tải", reduced: true },
  8: { name: "Chương 8", title: "Trường tĩnh từ trong chân không", weightNote: "Trọng tâm", reduced: false },
};
window.TYPE_META = {
  lt: { label: "Lý thuyết", short: "Lý thuyết", badge: "badge-lt" },
  dl: { label: "Định luật & Định lý", short: "Định lý / Định luật", badge: "badge-dl" },
  tt: { label: "Ứng dụng & Thực tế", short: "Ứng dụng / Thực tế", badge: "badge-tt" },
};
window.addQ = function (ch, list) {
  list.forEach((item, idx) => {
    window.QUESTIONS.push({
      id: `c${ch}_${idx + 1}`,
      ch,
      t: item.t,
      tp: item.tp,
      q: item.q,
      o: item.o,
      e: item.e,
    });
  });
};
