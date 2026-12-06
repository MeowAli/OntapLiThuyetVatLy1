// TÓM TẮT LÝ THUYẾT – dùng cho tab "Lý thuyết"
window.THEORY = {
  4: {
    title: "Các định luật thực nghiệm về chất khí",
    sections: [
      { h: "1. Khí lý tưởng & thông số trạng thái", items: [
        "Khí lý tưởng: thể tích riêng phân tử $\\ll$ thể tích khối khí; phân tử chỉ tương tác khi va chạm.",
        "Thông số trạng thái: <b>$P, V, T$</b>. $1\\text{ atm} = 1{,}013\\cdot 10^5\\text{ N/m}^2 = 760\\text{ mmHg}$.",
        "$T(\\text{K}) = t(^\\circ\\text{C}) + 273$; $^\\circ\\text{F} = 1{,}8\\cdot ^\\circ\\text{C} + 32$.",
      ]},
      { h: "2. Các định luật thực nghiệm", items: [
        "<b>Boyle – Mariotte</b> ($T = \\text{const}$): <span class='f'>$PV = \\text{const}$</span>.",
        "<b>Gay – Lussac</b>: đẳng tích <span class='f'>$\\frac{P}{T} = \\text{const}$</span>; đẳng áp <span class='f'>$\\frac{V}{T} = \\text{const}$</span>.",
        "<b>Dalton</b>: <span class='f'>$P = \\sum P_i$</span> (tổng áp suất riêng phần).",
        "<b>Phương trình trạng thái</b>: <span class='f'>$PV = \\frac{m}{\\mu}RT$</span>, $R = 8{,}31\\cdot 10^3\\text{ J/(kmol}\\cdot\\text{K)}$.",
      ]},
      { h: "3. Thuyết động học phân tử", items: [
        "Chất cấu tạo gián đoạn; phân tử chuyển động hỗn loạn không ngừng (Brown); chuyển động càng mạnh $T$ càng cao; bỏ qua kích thước & tương tác.",
        "Phương trình cơ bản: <span class='f'>$P = \\frac{2}{3}n_0\\bar{\\varepsilon}$</span>, $n_0 = \\frac{N}{V}$.",
        "<span class='f'>$\\bar{\\varepsilon} = \\frac{3}{2}kT$</span>, $k = \\frac{R}{N_A} = 1{,}38\\cdot 10^{-23}\\text{ J/K}$, $N_A = 6{,}02\\cdot 10^{26}\\text{ kmol}^{-1}$.",
        "Hệ quả: <span class='f'>$P = n_0 kT$</span>; vận tốc căn quân phương <span class='f'>$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{\\mu}} = \\sqrt{\\frac{3kT}{m}}$</span>.",
      ]},
      { h: "4. Bậc tự do – Nội năng", items: [
        "$i = i_{\\text{tt}} + i_{\\text{q}} + i_{\\text{dđ}}$: đơn nguyên tử $i = 3$; lưỡng nguyên tử $i = 5$; $\\ge 3$ nguyên tử không thẳng hàng $i = 6$.",
        "<b>Định luật phân bố đều năng lượng</b>: mỗi bậc tự do ứng với động năng trung bình <span class='f'>$\\frac{kT}{2}$</span>.",
        "Nội năng khí lý tưởng: <span class='f'>$U = \\frac{m}{\\mu}\\frac{i}{2}RT$</span> – chỉ phụ thuộc nhiệt độ.",
      ]},
    ],
  },
  5: {
    title: "Các nguyên lý nhiệt động học",
    sections: [
      { h: "1. Nguyên lý I", items: [
        "<span class='f'>$\\Delta U = A + Q$</span>; $A, Q > 0$ khi hệ <b>nhận</b>, $< 0$ khi hệ <b>cho</b>.",
        "$A, Q$ phụ thuộc quá trình; $U$ là hàm trạng thái. Chu trình: $\\Delta U = 0 \\Rightarrow A = -Q$.",
        "Công: <span class='f'>$A = -\\int P\\,dV$</span>; khí giãn $A < 0$, khí nén $A > 0$. Độ lớn = diện tích dưới đường $P(V)$.",
        "Chu trình cùng chiều kim đồng hồ: động cơ ($A < 0$); ngược chiều: máy lạnh ($A > 0$).",
      ]},
      { h: "2. Nhiệt dung riêng", items: [
        "<span class='f'>$C_V = \\frac{iR}{2}$</span>, <span class='f'>$C_P = \\frac{i+2}{2}R$</span>, $C_P - C_V = R$.",
        "Hệ số Poisson <span class='f'>$\\gamma = \\frac{C_P}{C_V} = \\frac{i+2}{i}$</span> (đơn nguyên tử $1{,}67$; lưỡng nguyên tử $1{,}4$).",
      ]},
      { h: "3. Các quá trình đặc biệt ($n = m/\\mu$)", items: [
        "<b>Đẳng tích</b>: $A = 0$; $Q = \\Delta U = nC_V\\Delta T$.",
        "<b>Đẳng áp</b>: $A = -P\\Delta V = -nR\\Delta T$; $Q = nC_P\\Delta T$; $\\Delta U = nC_V\\Delta T$.",
        "<b>Đẳng nhiệt</b>: $\\Delta U = 0$; $A = nRT\\ln\\frac{V_1}{V_2}$; $Q = -A$. Nén: nhận công, tỏa nhiệt.",
        "<b>Đoạn nhiệt</b>: $Q = 0$; $\\Delta U = A = nC_V\\Delta T = \\frac{P_2 V_2 - P_1 V_1}{\\gamma - 1}$; <span class='f'>$PV^\\gamma = \\text{const}$</span>, $TV^{\\gamma-1} = \\text{const}$. Đường đoạn nhiệt dốc hơn đẳng nhiệt.",
      ]},
      { h: "4. Nguyên lý II – Máy nhiệt", items: [
        "<b>Kelvin</b>: không thể biến hoàn toàn nhiệt thành công ($\\eta = 1$ không tồn tại).",
        "<b>Clausius</b>: nhiệt không tự truyền từ vật lạnh sang vật nóng ($\\varepsilon = \\infty$ không tồn tại).",
        "Động cơ: <span class='f'>$\\eta = \\frac{A}{Q_1} = 1 - \\frac{Q_2}{Q_1}$</span>; máy lạnh: <span class='f'>$\\varepsilon = \\frac{Q_2}{A} = \\frac{Q_2}{Q_1 - Q_2}$</span>.",
        "<b>Chu trình Carnot</b>: $2$ đẳng nhiệt + $2$ đoạn nhiệt. <span class='f'>$\\eta_C = 1 - \\frac{T_2}{T_1}$</span>; <span class='f'>$\\varepsilon_C = \\frac{T_2}{T_1 - T_2}$</span>.",
        "<b>Định lý Carnot</b>: mọi động cơ Carnot thuận nghịch cùng hai nguồn có cùng $\\eta$, không phụ thuộc tác nhân & cách chế tạo; chu trình không thuận nghịch có $\\eta$ nhỏ hơn.",
      ]},
      { h: "5. Entropy", items: [
        "Hàm trạng thái, đo mức độ hỗn loạn, cộng được, đơn vị $\\text{J/K}$. <span class='f'>$\\Delta S = \\int \\frac{dQ}{T}$</span> (thuận nghịch).",
        "Hệ cô lập: <span class='f'>$\\Delta S \\ge 0$</span> ($=$ thuận nghịch, $>$ không thuận nghịch); entropy cực đại ở cân bằng.",
        "<span class='f'>$S = k\\ln W$</span> (Boltzmann). <b>Định lý Nernst</b>: $T \\to 0$ thì $S \\to 0$.",
        "Đẳng nhiệt: $nR\\ln\\frac{V_2}{V_1}$; đẳng tích: $nC_V\\ln\\frac{T_2}{T_1}$; đẳng áp: $nC_P\\ln\\frac{T_2}{T_1}$; đoạn nhiệt thuận nghịch: $0$.",
      ]},
    ],
  },
  6: {
    title: "Trường tĩnh điện trong chân không",
    sections: [
      { h: "1. Cường độ điện trường", items: [
        "Điện tích điểm: <span class='f'>$\\vec{E} = k\\frac{q}{r^2}\\vec{e}_r$</span>, $k = \\frac{1}{4\\pi\\varepsilon_0} = 9\\cdot 10^9$, $\\varepsilon_0 = 8{,}86\\cdot 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$. Trong điện môi giảm $\\varepsilon$ lần.",
        "Nguyên lý chồng chất: <span class='f'>$\\vec{E} = \\sum \\vec{E}_i$</span> hay $\\int d\\vec{E}$; $\\lambda = \\frac{dq}{dl}$, $\\sigma = \\frac{dq}{dS}$, $\\rho = \\frac{dq}{dV}$.",
        "Thanh dài vô hạn: $E = \\frac{2k|\\lambda|}{h}$; vòng tròn tại tâm: $E = 0$; mặt phẳng vô hạn: $E = \\frac{|\\sigma|}{2\\varepsilon_0}$ (đều).",
        "Mặt cầu tích điện: $E = 0$ (trong), $\\frac{kq}{r^2}$ (ngoài). Quả cầu tích điện khối: $E = \\frac{kqr}{R^3}$ (trong), $\\frac{kq}{r^2}$ (ngoài).",
      ]},
      { h: "2. Đường sức – Định lý Gauss", items: [
        "Đường sức tiếp tuyến với $\\vec{E}$, đi ra từ $(+)$, vào $(-)$, <b>không khép kín</b>, không cắt nhau.",
        "<span class='f'>$\\vec{D} = \\varepsilon_0\\varepsilon\\vec{E}$</span> ($\\text{C/m}^2$) – khử gián đoạn tại mặt phân cách.",
        "Điện thông: <span class='f'>$\\Phi_E = \\int \\vec{E}\\cdot d\\vec{S}$</span>; mặt kín: $d\\vec{S}$ hướng ra ngoài.",
        "<b>Định lý Gauss</b>: <span class='f'>$\\oint \\vec{E}\\cdot d\\vec{S} = \\frac{\\sum q_{\\text{trong}}}{\\varepsilon_0}$</span>; tổng quát <span class='f'>$\\oint \\vec{D}\\cdot d\\vec{S} = \\sum q$</span>; vi phân <span class='f'>$\\text{div}\\,\\vec{D} = \\rho$</span>.",
      ]},
      { h: "3. Điện thế", items: [
        "<span class='f'>$V = \\frac{kq}{r}$</span> (gốc ở $\\infty$); hệ điện tích: $V = \\sum V_i$ (cộng đại số).",
        "Mặt đẳng thế: không cắt nhau; điện tích điểm $\\to$ mặt cầu đồng tâm.",
        "<span class='f'>$\\vec{E} = -\\text{grad}\\,V$</span>: $\\vec{E} \\perp$ mặt đẳng thế, hướng theo chiều $V$ giảm. $V_M - V_N = \\int_M^N \\vec{E}\\cdot d\\vec{r}$.",
        "Mật độ năng lượng: <span class='f'>$w = \\frac{1}{2}\\varepsilon_0\\varepsilon E^2 = \\frac{1}{2}ED$</span>.",
      ]},
      { h: "4. Lực – Thế năng – Công", items: [
        "<span class='f'>$\\vec{F} = q\\vec{E}$</span>; Coulomb: $F = \\frac{k|q_1 q_2|}{r^2}$, $\\vec{F}_{12} = -\\vec{F}_{21}$.",
        "Thế năng <span class='f'>$W = qV$</span>, hai điện tích: $W = \\frac{kq_1 q_2}{r}$; $\\vec{F} = -\\text{grad}\\,W$.",
        "<span class='f'>$A_{MN} = q(V_M - V_N) = W_M - W_N$</span>: không phụ thuộc đường đi $\\Rightarrow$ <b>trường thế</b>.",
        "<span class='f'>$\\oint \\vec{E}\\cdot d\\vec{r} = 0$</span>, <span class='f'>$\\text{rot}\\,\\vec{E} = 0$</span> $\\Rightarrow$ trường không xoáy.",
        "Lưỡng cực: $\\vec{p}_e = q\\vec{d}$ ($-q \\to +q$); trong $\\vec{E}$ đều: hợp lực $0$, $\\vec{M} = \\vec{p}_e \\times \\vec{E}$; $A = 2p_e E\\sin^2\\left(\\frac{\\alpha}{2}\\right)$.",
      ]},
    ],
  },
  7: {
    title: "Điện trường trong vật dẫn – điện môi (giảm tải)",
    sections: [
      { h: "1. Vật dẫn cân bằng tĩnh điện", items: [
        "$\\vec{E} = 0$ bên trong; điện tích chỉ ở bề mặt; $\\vec{E} \\perp$ bề mặt; vật dẫn là vật đẳng thế.",
        "Ứng dụng: lồng Faraday (màn chắn tĩnh điện); điện tích tập trung ở mũi nhọn (cột thu lôi).",
        "Điện hưởng: một phần $|q'| < |q|$; toàn phần $|q'| = |q|$.",
      ]},
      { h: "2. Điện dung – Tụ điện", items: [
        "<span class='f'>$C = \\frac{Q}{V}$</span>, phụ thuộc hình dạng, kích thước, môi trường. $W = \\frac{Q^2}{2C}$.",
        "Song song: $C = \\sum C_i$; nối tiếp: $\\frac{1}{C} = \\sum \\frac{1}{C_i}$. Tụ phẳng: <span class='f'>$C = \\frac{\\varepsilon_0\\varepsilon S}{d}$</span>.",
      ]},
      { h: "3. Điện môi", items: [
        "Phân cực điện môi: xuất hiện điện tích liên kết trên mặt. $\\vec{P}_e = \\chi\\varepsilon_0\\vec{E}$; $\\sigma' = P_n$.",
        "$\\varepsilon = 1 + \\chi$; <span class='f'>$E = \\frac{E_0}{\\varepsilon}$</span>; $\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P}_e = \\varepsilon_0\\varepsilon\\vec{E}$.",
        "Mặt phân cách: $E_t$ và $D_n$ liên tục; $E_n, D_t$ gián đoạn.",
      ]},
    ],
  },
  8: {
    title: "Trường tĩnh từ trong chân không",
    sections: [
      { h: "1. Dòng điện không đổi", items: [
        "$i = \\frac{dq}{dt}$; <span class='f'>$\\vec{j} = nq\\vec{v}$</span> ($\\text{A/m}^2$); $I = \\int \\vec{j}\\cdot d\\vec{S}$.",
        "Suất điện động: công của lực lạ dịch chuyển đơn vị điện tích dương một vòng mạch kín.",
        "Định luật Ohm vi phân: <span class='f'>$\\vec{j} = \\sigma\\vec{E} = \\frac{\\vec{E}}{\\rho}$</span>.",
      ]},
      { h: "2. Từ trường – Biot–Savart–Laplace", items: [
        "Đường sức từ <b>khép kín</b> $\\Rightarrow$ từ trường xoáy.",
        "<span class='f'>$d\\vec{B} = \\frac{\\mu_0\\mu}{4\\pi}\\frac{I\\,d\\vec{l} \\times \\vec{r}}{r^3}$</span>, $\\mu_0 = 4\\pi\\cdot 10^{-7}\\text{ H/m}$; $\\vec{B} = \\sum \\vec{B}_i$.",
        "<span class='f'>$\\vec{H} = \\frac{\\vec{B}}{\\mu_0\\mu}$</span> ($\\text{A/m}$); mômen từ <span class='f'>$\\vec{p}_m = IS\\vec{n}$</span>.",
        "Dây thẳng: $B = \\frac{\\mu_0\\mu I(\\cos\\theta_1 - \\cos\\theta_2)}{4\\pi R}$; vô hạn: <span class='f'>$B = \\frac{\\mu_0\\mu I}{2\\pi R}$</span>.",
        "Tâm vòng tròn: <span class='f'>$B = \\frac{\\mu_0\\mu I}{2R}$</span>; tâm cung $\\alpha$: $\\frac{\\mu_0\\mu I\\alpha}{4\\pi R}$.",
        "Solenoid: <span class='f'>$B = \\mu_0\\mu nI$</span> (trong), $0$ (ngoài). Toroid: $B = \\frac{\\mu_0\\mu NI}{2\\pi r}$ (trong lõi), $0$ (ngoài).",
        "Điện tích chuyển động: $I\\,d\\vec{l} \\leftrightarrow q\\vec{v}$.",
      ]},
      { h: "3. Định lý Gauss & Ampère", items: [
        "Từ thông $\\Phi = \\int \\vec{B}\\cdot d\\vec{S}$ ($\\text{Wb}$). <b>Gauss</b>: <span class='f'>$\\oint \\vec{B}\\cdot d\\vec{S} = 0$</span>, $\\text{div}\\,\\vec{B} = 0$ – đường sức khép kín, không có đơn cực từ.",
        "<b>Ampère</b>: <span class='f'>$\\oint \\vec{H}\\cdot d\\vec{l} = \\sum I_i$</span> (dấu theo quy tắc bàn tay phải); <span class='f'>$\\text{rot}\\,\\vec{H} = \\vec{j}$</span> – từ trường không phải trường thế.",
      ]},
      { h: "4. Lực từ", items: [
        "<b>Lực Ampère</b>: <span class='f'>$d\\vec{F} = I\\,d\\vec{l} \\times \\vec{B}$</span>, $F = IlB\\sin\\alpha$.",
        "Hai dòng song song: cùng chiều hút, ngược chiều đẩy; $dF = \\frac{\\mu_0\\mu I_1 I_2\\,dl}{2\\pi r}$.",
        "Khung dây: <span class='f'>$\\vec{M} = \\vec{p}_m \\times \\vec{B}$</span>; thế năng $U = -\\vec{p}_m\\cdot\\vec{B}$; cân bằng bền khi $\\vec{p}_m \\uparrow\\!\\uparrow \\vec{B}$.",
        "Công lực từ: <span class='f'>$A = I\\Delta\\Phi$</span>.",
        "<b>Lực Lorentz</b>: <span class='f'>$\\vec{F}_L = q\\vec{v} \\times \\vec{B}$</span>, $\\perp \\vec{v} \\Rightarrow$ công bằng $0$. $R = \\frac{mv}{|q|B}$; $T = \\frac{2\\pi m}{|q|B}$ (không phụ thuộc $v$).",
        "$\\vec{v}$ xiên góc $\\alpha$: quỹ đạo xoắn ốc, $R = \\frac{mv\\sin\\alpha}{|q|B}$, bước $h = \\frac{2\\pi mv\\cos\\alpha}{|q|B}$.",
        "<b>Hiệu ứng Hall</b>: <span class='f'>$U_H = R_H jBd$</span>, $R_H = \\frac{1}{n_0 e}$.",
      ]},
    ],
  },
};
