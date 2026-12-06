// TÓM TẮT LÝ THUYẾT – dùng cho tab "Lý thuyết"
window.THEORY = {
  4: {
    title: "Các định luật thực nghiệm về chất khí",
    sections: [
      { h: "1. Khí lý tưởng & thông số trạng thái", items: [
        "Khí lý tưởng: thể tích riêng phân tử ≪ thể tích khối khí; phân tử chỉ tương tác khi va chạm.",
        "Thông số trạng thái: <b>P, V, T</b>. 1 atm = 1,013·10<sup>5</sup> N/m² = 760 mmHg.",
        "T(K) = t(°C) + 273; °F = 1,8·°C + 32.",
      ]},
      { h: "2. Các định luật thực nghiệm", items: [
        "<b>Boyle – Mariotte</b> (T = const): <span class='f'>PV = const</span>.",
        "<b>Gay – Lussac</b>: đẳng tích <span class='f'>P/T = const</span>; đẳng áp <span class='f'>V/T = const</span>.",
        "<b>Dalton</b>: <span class='f'>P = ΣP<sub>i</sub></span> (tổng áp suất riêng phần).",
        "<b>Phương trình trạng thái</b>: <span class='f'>PV = (m/µ)RT</span>, R = 8,31·10<sup>3</sup> J/(kmol·K).",
      ]},
      { h: "3. Thuyết động học phân tử", items: [
        "Chất cấu tạo gián đoạn; phân tử chuyển động hỗn loạn không ngừng (Brown); chuyển động càng mạnh T càng cao; bỏ qua kích thước & tương tác.",
        "Phương trình cơ bản: <span class='f'>P = (2/3)n<sub>0</sub>ε̄</span>, n<sub>0</sub> = N/V.",
        "<span class='f'>ε̄ = (3/2)kT</span>, k = R/N<sub>A</sub> = 1,38·10<sup>−23</sup> J/K, N<sub>A</sub> = 6,02·10<sup>26</sup> kmol<sup>−1</sup>.",
        "Hệ quả: <span class='f'>P = n<sub>0</sub>kT</span>; vận tốc căn quân phương <span class='f'>v<sub>rms</sub> = √(3RT/µ) = √(3kT/m)</span>.",
      ]},
      { h: "4. Bậc tự do – Nội năng", items: [
        "i = i<sub>tt</sub> + i<sub>q</sub> + i<sub>dđ</sub>: đơn nguyên tử i = 3; lưỡng nguyên tử i = 5; ≥ 3 nguyên tử không thẳng hàng i = 6.",
        "<b>Định luật phân bố đều năng lượng</b>: mỗi bậc tự do ứng với động năng trung bình <span class='f'>kT/2</span>.",
        "Nội năng khí lý tưởng: <span class='f'>U = (m/µ)(i/2)RT</span> – chỉ phụ thuộc nhiệt độ.",
      ]},
    ],
  },
  5: {
    title: "Các nguyên lý nhiệt động học",
    sections: [
      { h: "1. Nguyên lý I", items: [
        "<span class='f'>ΔU = A + Q</span>; A, Q > 0 khi hệ <b>nhận</b>, < 0 khi hệ <b>cho</b>.",
        "A, Q phụ thuộc quá trình; U là hàm trạng thái. Chu trình: ΔU = 0 ⇒ A = −Q.",
        "Công: <span class='f'>A = −∫PdV</span>; khí giãn A < 0, khí nén A > 0. Độ lớn = diện tích dưới đường P(V).",
        "Chu trình cùng chiều kim đồng hồ: động cơ (A < 0); ngược chiều: máy lạnh (A > 0).",
      ]},
      { h: "2. Nhiệt dung riêng", items: [
        "<span class='f'>C<sub>V</sub> = iR/2</span>, <span class='f'>C<sub>P</sub> = (i+2)R/2</span>, C<sub>P</sub> − C<sub>V</sub> = R.",
        "Hệ số Poisson <span class='f'>γ = C<sub>P</sub>/C<sub>V</sub> = (i+2)/i</span> (đơn nguyên tử 1,67; lưỡng nguyên tử 1,4).",
      ]},
      { h: "3. Các quá trình đặc biệt (n = m/µ)", items: [
        "<b>Đẳng tích</b>: A = 0; Q = ΔU = nC<sub>V</sub>ΔT.",
        "<b>Đẳng áp</b>: A = −PΔV = −nRΔT; Q = nC<sub>P</sub>ΔT; ΔU = nC<sub>V</sub>ΔT.",
        "<b>Đẳng nhiệt</b>: ΔU = 0; A = nRT ln(V<sub>1</sub>/V<sub>2</sub>); Q = −A. Nén: nhận công, tỏa nhiệt.",
        "<b>Đoạn nhiệt</b>: Q = 0; ΔU = A = nC<sub>V</sub>ΔT = (P<sub>2</sub>V<sub>2</sub> − P<sub>1</sub>V<sub>1</sub>)/(γ−1); <span class='f'>PV<sup>γ</sup> = const</span>, TV<sup>γ−1</sup> = const. Đường đoạn nhiệt dốc hơn đẳng nhiệt.",
      ]},
      { h: "4. Nguyên lý II – Máy nhiệt", items: [
        "<b>Kelvin</b>: không thể biến hoàn toàn nhiệt thành công (η = 1 không tồn tại).",
        "<b>Clausius</b>: nhiệt không tự truyền từ vật lạnh sang vật nóng (ε = ∞ không tồn tại).",
        "Động cơ: <span class='f'>η = A/Q<sub>1</sub> = 1 − Q<sub>2</sub>/Q<sub>1</sub></span>; máy lạnh: <span class='f'>ε = Q<sub>2</sub>/A = Q<sub>2</sub>/(Q<sub>1</sub> − Q<sub>2</sub>)</span>.",
        "<b>Chu trình Carnot</b>: 2 đẳng nhiệt + 2 đoạn nhiệt. <span class='f'>η<sub>C</sub> = 1 − T<sub>2</sub>/T<sub>1</sub></span>; <span class='f'>ε<sub>C</sub> = T<sub>2</sub>/(T<sub>1</sub> − T<sub>2</sub>)</span>.",
        "<b>Định lý Carnot</b>: mọi động cơ Carnot thuận nghịch cùng hai nguồn có cùng η, không phụ thuộc tác nhân & cách chế tạo; chu trình không thuận nghịch có η nhỏ hơn.",
      ]},
      { h: "5. Entropy", items: [
        "Hàm trạng thái, đo mức độ hỗn loạn, cộng được, đơn vị J/K. <span class='f'>ΔS = ∫dQ/T</span> (thuận nghịch).",
        "Hệ cô lập: <span class='f'>ΔS ≥ 0</span> (= thuận nghịch, > không thuận nghịch); entropy cực đại ở cân bằng.",
        "<span class='f'>S = k lnW</span> (Boltzmann). <b>Định lý Nernst</b>: T → 0 thì S → 0.",
        "Đẳng nhiệt: nR ln(V<sub>2</sub>/V<sub>1</sub>); đẳng tích: nC<sub>V</sub> ln(T<sub>2</sub>/T<sub>1</sub>); đẳng áp: nC<sub>P</sub> ln(T<sub>2</sub>/T<sub>1</sub>); đoạn nhiệt thuận nghịch: 0.",
      ]},
    ],
  },
  6: {
    title: "Trường tĩnh điện trong chân không",
    sections: [
      { h: "1. Cường độ điện trường", items: [
        "Điện tích điểm: <span class='f'>E⃗ = k(q/r²)e⃗<sub>r</sub></span>, k = 1/(4πε<sub>0</sub>) = 9·10<sup>9</sup>, ε<sub>0</sub> = 8,86·10<sup>−12</sup> C²/(N·m²). Trong điện môi giảm ε lần.",
        "Nguyên lý chồng chất: <span class='f'>E⃗ = ΣE⃗<sub>i</sub></span> hay ∫dE⃗; λ = dq/dl, σ = dq/dS, ρ = dq/dV.",
        "Thanh dài vô hạn: E = 2kλ/h; vòng tròn tại tâm: E = 0; mặt phẳng vô hạn: E = σ/(2ε<sub>0</sub>) (đều).",
        "Mặt cầu tích điện: E = 0 (trong), kq/r² (ngoài). Quả cầu tích điện khối: E = kqr/R³ (trong), kq/r² (ngoài).",
      ]},
      { h: "2. Đường sức – Định lý Gauss", items: [
        "Đường sức tiếp tuyến với E⃗, đi ra từ (+), vào (−), <b>không khép kín</b>, không cắt nhau.",
        "<span class='f'>D⃗ = ε<sub>0</sub>εE⃗</span> (C/m²) – khử gián đoạn tại mặt phân cách.",
        "Điện thông: <span class='f'>Φ<sub>E</sub> = ∫E⃗·dS⃗</span>; mặt kín: dS⃗ hướng ra ngoài.",
        "<b>Định lý Gauss</b>: <span class='f'>∮E⃗·dS⃗ = Σq<sub>trong</sub>/ε<sub>0</sub></span>; tổng quát <span class='f'>∮D⃗·dS⃗ = Σq</span>; vi phân <span class='f'>div D⃗ = ρ</span>.",
      ]},
      { h: "3. Điện thế", items: [
        "<span class='f'>V = kq/r</span> (gốc ở ∞); hệ điện tích: V = ΣV<sub>i</sub> (cộng đại số).",
        "Mặt đẳng thế: không cắt nhau; điện tích điểm → mặt cầu đồng tâm.",
        "<span class='f'>E⃗ = −grad V</span>: E⃗ ⊥ mặt đẳng thế, hướng theo chiều V giảm. V<sub>M</sub> − V<sub>N</sub> = ∫<sub>M</sub><sup>N</sup>E⃗·dr⃗.",
        "Mật độ năng lượng: <span class='f'>w = ε<sub>0</sub>εE²/2 = ED/2</span>.",
      ]},
      { h: "4. Lực – Thế năng – Công", items: [
        "<span class='f'>F⃗ = qE⃗</span>; Coulomb: F = k|q<sub>1</sub>q<sub>2</sub>|/r², F⃗<sub>12</sub> = −F⃗<sub>21</sub>.",
        "Thế năng <span class='f'>W = qV</span>, hai điện tích: W = kq<sub>1</sub>q<sub>2</sub>/r; F⃗ = −grad W.",
        "<span class='f'>A<sub>MN</sub> = q(V<sub>M</sub> − V<sub>N</sub>) = W<sub>M</sub> − W<sub>N</sub></span>: không phụ thuộc đường đi ⇒ <b>trường thế</b>.",
        "<span class='f'>∮E⃗·dr⃗ = 0</span>, <span class='f'>rot E⃗ = 0</span> ⇒ trường không xoáy.",
        "Lưỡng cực: p⃗<sub>e</sub> = qd⃗ (−q → +q); trong E⃗ đều: hợp lực 0, M⃗ = p⃗<sub>e</sub> × E⃗; A = 2p<sub>e</sub>E sin²(α/2).",
      ]},
    ],
  },
  7: {
    title: "Điện trường trong vật dẫn – điện môi (giảm tải)",
    sections: [
      { h: "1. Vật dẫn cân bằng tĩnh điện", items: [
        "E⃗ = 0 bên trong; điện tích chỉ ở bề mặt; E⃗ ⊥ bề mặt; vật dẫn là vật đẳng thế.",
        "Ứng dụng: lồng Faraday (màn chắn tĩnh điện); điện tích tập trung ở mũi nhọn (cột thu lôi).",
        "Điện hưởng: một phần |q'| < |q|; toàn phần |q'| = |q|.",
      ]},
      { h: "2. Điện dung – Tụ điện", items: [
        "<span class='f'>C = Q/V</span>, phụ thuộc hình dạng, kích thước, môi trường. W = Q²/(2C).",
        "Song song: C = ΣC<sub>i</sub>; nối tiếp: 1/C = Σ1/C<sub>i</sub>. Tụ phẳng: <span class='f'>C = ε<sub>0</sub>εS/d</span>.",
      ]},
      { h: "3. Điện môi", items: [
        "Phân cực điện môi: xuất hiện điện tích liên kết trên mặt. P⃗<sub>e</sub> = χε<sub>0</sub>E⃗; σ' = P<sub>n</sub>.",
        "ε = 1 + χ; <span class='f'>E = E<sub>0</sub>/ε</span>; D⃗ = ε<sub>0</sub>E⃗ + P⃗<sub>e</sub> = ε<sub>0</sub>εE⃗.",
        "Mặt phân cách: E<sub>t</sub> và D<sub>n</sub> liên tục; E<sub>n</sub>, D<sub>t</sub> gián đoạn.",
      ]},
    ],
  },
  8: {
    title: "Trường tĩnh từ trong chân không",
    sections: [
      { h: "1. Dòng điện không đổi", items: [
        "i = dq/dt; <span class='f'>j⃗ = nqv⃗</span> (A/m²); I = ∫j⃗·dS⃗.",
        "Suất điện động: công của lực lạ dịch chuyển đơn vị điện tích dương một vòng mạch kín.",
        "Định luật Ohm vi phân: <span class='f'>j⃗ = σE⃗ = E⃗/ρ</span>.",
      ]},
      { h: "2. Từ trường – Biot–Savart–Laplace", items: [
        "Đường sức từ <b>khép kín</b> ⇒ từ trường xoáy.",
        "<span class='f'>dB⃗ = (µ<sub>0</sub>µ/4π)(Idl⃗ × r⃗)/r³</span>, µ<sub>0</sub> = 4π·10<sup>−7</sup> H/m; B⃗ = ΣB⃗<sub>i</sub>.",
        "<span class='f'>H⃗ = B⃗/(µ<sub>0</sub>µ)</span> (A/m); mômen từ <span class='f'>p⃗<sub>m</sub> = ISn⃗</span>.",
        "Dây thẳng: B = µ<sub>0</sub>µI(cosθ<sub>1</sub> − cosθ<sub>2</sub>)/(4πR); vô hạn: <span class='f'>B = µ<sub>0</sub>µI/(2πR)</span>.",
        "Tâm vòng tròn: <span class='f'>B = µ<sub>0</sub>µI/(2R)</span>; tâm cung α: µ<sub>0</sub>µIα/(4πR).",
        "Solenoid: <span class='f'>B = µ<sub>0</sub>µnI</span> (trong), 0 (ngoài). Toroid: B = µ<sub>0</sub>µNI/(2πr) (trong lõi), 0 (ngoài).",
        "Điện tích chuyển động: Idl⃗ ↔ qv⃗.",
      ]},
      { h: "3. Định lý Gauss & Ampère", items: [
        "Từ thông Φ = ∫B⃗·dS⃗ (Wb). <b>Gauss</b>: <span class='f'>∮B⃗·dS⃗ = 0</span>, div B⃗ = 0 – đường sức khép kín, không có đơn cực từ.",
        "<b>Ampère</b>: <span class='f'>∮H⃗·dl⃗ = ΣI<sub>i</sub></span> (dấu theo quy tắc bàn tay phải); <span class='f'>rot H⃗ = j⃗</span> – từ trường không phải trường thế.",
      ]},
      { h: "4. Lực từ", items: [
        "<b>Lực Ampère</b>: <span class='f'>dF⃗ = Idl⃗ × B⃗</span>, F = IlB sinα.",
        "Hai dòng song song: cùng chiều hút, ngược chiều đẩy; dF = µ<sub>0</sub>µI<sub>1</sub>I<sub>2</sub>dl/(2πr).",
        "Khung dây: <span class='f'>M⃗ = p⃗<sub>m</sub> × B⃗</span>; thế năng U = −p⃗<sub>m</sub>·B⃗; cân bằng bền khi p⃗<sub>m</sub> ↑↑ B⃗.",
        "Công lực từ: <span class='f'>A = IΔΦ</span>.",
        "<b>Lực Lorentz</b>: <span class='f'>F⃗ = qv⃗ × B⃗</span>, ⊥ v⃗ ⇒ công bằng 0. R = mv/(|q|B); T = 2πm/(|q|B) (không phụ thuộc v).",
        "v⃗ xiên góc α: quỹ đạo xoắn ốc, R = mv sinα/(|q|B), bước h = 2πmv cosα/(|q|B).",
        "<b>Hiệu ứng Hall</b>: <span class='f'>U<sub>H</sub> = R<sub>H</sub>jBd</span>, R<sub>H</sub> = 1/(n<sub>0</sub>e).",
      ]},
    ],
  },
};
