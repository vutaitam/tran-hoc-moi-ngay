const UNITS=[
{t:'Chào Python',s:'print, chuỗi, chú thích',c:'#3B4CCA',lessons:[
 {card:{h:'Lệnh print()',p:'print() hiển thị dữ liệu ra màn hình. Chữ (xâu ký tự) đặt trong dấu nháy "..." hoặc \'...\'; số thì không cần nháy.',code:`print("Xin chào!")\nprint('Python 3')\nprint(2026)`},qs:[
  {t:'mc',q:'Chương trình in ra gì?',code:`print("Hà Nội")`,o:['Hà Nội','"Hà Nội"','print Hà Nội','Báo lỗi'],a:0,w:'Dấu nháy chỉ báo cho Python biết đây là xâu ký tự. Bản thân dấu nháy không được in ra.'},
  {t:'fill',q:'Điền lệnh để in ra dòng chữ Xin chào',code:`___("Xin chào")`,bank:['print','input','say','echo'],a:['print'],w:'print là lệnh in ra màn hình. input dùng để nhập, còn say và echo không phải lệnh của Python.'},
  {t:'bug',q:'Chương trình bị lỗi. Chạm vào dòng sai.',lines:['print("Một")','print("Hai)','print("Ba")'],a:1,w:'Dòng 2 thiếu dấu nháy đóng, phải là print("Hai"). Mở nháy thì phải đóng nháy.'},
  {t:'mc',q:'Kết quả là gì?',code:`print(5 + 3)`,o:['8','5 + 3','"8"','53'],a:0,w:'Không có nháy nên 5 + 3 là phép tính. Python tính ra 8 rồi mới in.'},
  {t:'mc',q:'Còn chương trình này?',code:`print("5 + 3")`,o:['8','5 + 3','"5 + 3"','Báo lỗi'],a:1,w:'Có nháy nên "5 + 3" chỉ là chữ, Python in nguyên văn chứ không tính.'}]},
 {card:{h:'Nhiều giá trị và chú thích',p:'Trong print(), dấu phẩy ngăn cách các giá trị và tự chèn một dấu cách. Phần bắt đầu bằng # là chú thích: Python bỏ qua, chỉ để người đọc hiểu.',code:`# Dòng này Python bỏ qua\nprint("Tuổi:", 15)       # Tuổi: 15\nprint(1, 2, 3, sep="-")  # 1-2-3`},qs:[
  {t:'mc',q:'In ra gì?',code:`print("Tuổi:", 15)`,o:['Tuổi: 15','Tuổi:15','"Tuổi:", 15','Báo lỗi'],a:0,w:'Dấu phẩy trong print tự chèn một dấu cách giữa các giá trị.'},
  {t:'mc',q:'Chương trình in ra gì?',code:`# print("A")\nprint("B")  # print("C")`,o:['B','A B','B C','A B C'],a:0,w:'Mọi thứ sau dấu # là chú thích, Python bỏ qua. Chỉ còn print("B") được chạy.'},
  {t:'type',q:'Gõ chính xác kết quả in ra',code:`print("A", "B", "C")`,a:['A B C'],w:'Ba giá trị cách nhau bởi dấu phẩy nên được in cách nhau một dấu cách.'},
  {t:'fill',q:'Điền để in ra 1-2-3',code:`print(1, 2, 3, ___="-")`,bank:['sep','end','gap','join'],a:['sep'],w:'sep là ký tự ngăn cách giữa các giá trị. end là ký tự in ở cuối dòng.'},
  {t:'order',q:'Sắp xếp để in ra 3 dòng: Python, thật, vui',lines:['print("Python")','print("thật")','print("vui")'],w:'Python chạy lần lượt từ trên xuống dưới, mỗi print in một dòng.'}]}],
 boss:{q:'Viết chương trình in ra 3 dòng: tên em, lớp em, và một câu em thích (ví dụ: Python thật vui!).',crit:'In đúng 3 dòng bằng print; xâu đặt trong nháy đúng cú pháp. Nội dung tuỳ ý.',sol:`print("Minh")\nprint("Lớp 9A")\nprint("Python thật vui!")`}},

{t:'Biến và phép toán',s:'gán, đặt tên, + - * / // % **',c:'#0E8F9B',lessons:[
 {card:{h:'Biến là chiếc hộp có tên',p:'Dấu = là phép gán: tính vế phải rồi cất vào biến bên trái, không phải "bằng" như trong toán. Tên biến không bắt đầu bằng số, không có dấu cách, và phân biệt chữ hoa với chữ thường.',code:`tuoi = 15\nten = "Minh"\ntuoi = tuoi + 1\nprint(ten, tuoi)   # Minh 16`},qs:[
  {t:'mc',q:'In ra gì?',code:`x = 5\nx = x + 2\nprint(x)`,o:['7','5','x + 2','Báo lỗi'],a:0,w:'Vế phải x + 2 được tính trước (5 + 2 = 7), rồi kết quả được gán lại cho x.'},
  {t:'mc',q:'Tên biến nào hợp lệ?',o:['diem_toan','2diem','diem toan','class'],a:0,w:'Tên biến không bắt đầu bằng số, không chứa dấu cách và không trùng từ khoá của Python (class là từ khoá).'},
  {t:'fill',q:'Gán 10 cho biến a rồi in giá trị của a',code:`a ___ 10\nprint(___)`,bank:['=','==','a','"a"'],a:['=','a'],w:'Dùng = để gán. Muốn in giá trị của biến thì viết tên biến không có nháy; "a" sẽ in ra chữ a.'},
  {t:'type',q:'Gõ kết quả in ra',code:`a = 3\nb = a\na = 8\nprint(b)`,a:['3'],w:'b = a sao chép giá trị 3 vào b tại thời điểm đó. Đổi a sau này không làm b thay đổi.'},
  {t:'bug',q:'Chương trình báo lỗi. Dòng nào sai?',lines:['diem = 9','ten = "Lan"','print(Ten, diem)'],a:2,w:'Python phân biệt hoa thường: Ten khác ten, nên Ten chưa được định nghĩa.'}]},
 {card:{h:'Các phép toán',p:'/ chia ra số thực, // chia lấy phần nguyên, % chia lấy dư, ** luỹ thừa. Nhân chia làm trước, cộng trừ làm sau.',code:`print(7 / 2)    # 3.5\nprint(7 // 2)   # 3\nprint(7 % 2)    # 1\nprint(2 ** 3)   # 8`},qs:[
  {t:'mc',q:'Kết quả?',code:`print(17 // 5)`,o:['3','3.4','2','4'],a:0,w:'17 chia 5 được 3 dư 2. // lấy phần nguyên nên ra 3.'},
  {t:'mc',q:'Còn cái này?',code:`print(17 % 5)`,o:['2','3','3.4','12'],a:0,w:'% lấy phần dư: 17 = 5 × 3 + 2, nên ra 2.'},
  {t:'type',q:'Gõ kết quả',code:`print(2 + 3 * 4)`,a:['14'],w:'Nhân trước cộng sau: 3 × 4 = 12, rồi 2 + 12 = 14.'},
  {t:'mc',q:'In ra gì?',code:`print(8 / 4)`,o:['2.0','2','0.5','Báo lỗi'],a:0,w:'Phép / luôn cho kết quả số thực (float), kể cả khi chia hết.'},
  {t:'mc',q:'Biểu thức nào kiểm tra n là số chẵn?',o:['n % 2 == 0','n // 2 == 0','n / 2 == 0','n ** 2 == 0'],a:0,w:'Số chẵn chia 2 dư 0, nên dùng phép lấy dư %.'},
  {t:'order',q:'Sắp xếp để tính và in diện tích hình chữ nhật',lines:['dai = 8','rong = 5','dien_tich = dai * rong','print(dien_tich)'],swap:[[0,1]],w:'Phải có dai và rong trước khi tính, tính xong mới in.'}]}],
 boss:{q:'Cho a = 17 và b = 5. Viết chương trình in ra tổng, hiệu, tích, thương nguyên và số dư của a chia b, mỗi kết quả một dòng.',crit:'Gán a = 17, b = 5; in 5 kết quả a+b, a-b, a*b, a//b, a%b (22, 12, 85, 3, 2). Có thể kèm chữ mô tả.',sol:`a = 17\nb = 5\nprint("Tổng:", a + b)\nprint("Hiệu:", a - b)\nprint("Tích:", a * b)\nprint("Thương:", a // b)\nprint("Dư:", a % b)`}},

{t:'Nhập dữ liệu',s:'input, int, float, kiểu dữ liệu',c:'#E0592F',lessons:[
 {card:{h:'Nhập từ bàn phím',p:'input() luôn trả về xâu ký tự (str), kể cả khi người dùng gõ số. Muốn tính toán phải đổi kiểu bằng int() hoặc float().',code:`ten = input("Tên em là gì? ")\ntuoi = int(input("Em bao nhiêu tuổi? "))\nprint("Sang năm em", tuoi + 1, "tuổi")`},qs:[
  {t:'mc',q:'Người dùng gõ 5. Biến x có kiểu gì?',code:`x = input()`,o:['str (xâu)','int (số nguyên)','float (số thực)','bool'],a:0,w:'input() luôn trả về xâu. "5" khác với số 5.'},
  {t:'mc',q:'Người dùng gõ 5. Chương trình in ra gì?',code:`x = input()\nprint(x + x)`,o:['55','10','Báo lỗi','5 5'],a:0,w:'x là xâu "5". Cộng hai xâu là nối chúng lại: "5" + "5" = "55".'},
  {t:'fill',q:'Điền để n là số nguyên dùng được trong phép tính',code:`n = ___(input("Nhập n: "))`,bank:['int','str','text','len'],a:['int'],w:'int() đổi xâu "12" thành số nguyên 12.'},
  {t:'mc',q:'Kết quả?',code:`print(int("12") + 3)`,o:['15','123','Báo lỗi','"15"'],a:0,w:'int("12") thành số 12, cộng 3 được 15.'},
  {t:'bug',q:'Chạy sẽ báo lỗi TypeError. Dòng nào cần sửa?',lines:['a = input("Nhập a: ")','b = 10','print(a + b)'],a:0,w:'a là xâu nên không cộng được với số 10. Sửa dòng 1 thành a = int(input("Nhập a: ")).'}]},
 {card:{h:'Bốn kiểu dữ liệu cơ bản',p:'int là số nguyên, float là số thực, str là xâu, bool là True/False. type() cho biết kiểu. Muốn nối số vào xâu bằng dấu + thì đổi số sang xâu bằng str().',code:`print(type(3))      # <class 'int'>\nprint(type(3.0))    # <class 'float'>\nprint("Điểm: " + str(9))`},qs:[
  {t:'mc',q:'True thuộc kiểu dữ liệu nào?',o:['bool','str','int','float'],a:0,w:'True và False là hai giá trị của kiểu bool (logic).'},
  {t:'mc',q:'Chuyện gì xảy ra?',code:`print("Điểm: " + 9)`,o:['Báo lỗi','Điểm: 9','Điểm: + 9','9'],a:0,w:'Không cộng xâu với số được. Sửa thành "Điểm: " + str(9), hoặc dùng dấu phẩy: print("Điểm:", 9).'},
  {t:'type',q:'Gõ kết quả',code:`print(float(7))`,a:['7.0'],w:'float() đổi 7 thành số thực 7.0.'},
  {t:'mc',q:'Kết quả?',code:`print(int(3.9))`,o:['3','4','3.9','Báo lỗi'],a:0,w:'int() cắt bỏ phần thập phân chứ không làm tròn. Muốn làm tròn thì dùng round().'},
  {t:'order',q:'Sắp xếp: nhập hai số nguyên rồi in tổng',lines:['a = int(input())','b = int(input())','tong = a + b','print(tong)'],swap:[[0,1]],w:'Nhập xong mới tính, tính xong mới in.'}]}],
 boss:{q:'Viết chương trình nhập bán kính r (số thực) rồi in ra diện tích hình tròn, lấy pi = 3.14.',crit:'Dùng float(input()) (int cũng tạm chấp nhận nhưng nên góp ý); tính 3.14 * r * r hoặc 3.14 * r ** 2; in kết quả.',sol:`r = float(input("Nhập bán kính: "))\ns = 3.14 * r * r\nprint("Diện tích:", s)`}},

{t:'Rẽ nhánh',s:'if, elif, else, and, or',c:'#7C4DDB',lessons:[
 {card:{h:'Câu lệnh if',p:'if điều kiện: nếu đúng thì làm khối lệnh thụt vào 4 dấu cách. else: dành cho trường hợp còn lại. So sánh: == bằng, != khác, <, >, <=, >=.',code:`diem = 8\nif diem >= 5:\n    print("Đạt")\nelse:\n    print("Chưa đạt")`},qs:[
  {t:'mc',q:'In ra gì?',code:`x = 3\nif x > 5:\n    print("Lớn")\nelse:\n    print("Nhỏ")`,o:['Nhỏ','Lớn','Lớn Nhỏ','Không in gì'],a:0,w:'3 > 5 sai nên Python bỏ khối if và chạy khối else.'},
  {t:'fill',q:'Điền để kiểm tra n là số chẵn',code:`if n % 2 ___ 0:\n    print("Số chẵn")`,bank:['==','=','!=','==='],a:['=='],w:'So sánh bằng dùng ==. Một dấu = là phép gán, không dùng trong điều kiện.'},
  {t:'bug',q:'Dòng nào sai cú pháp?',lines:['tuoi = 16','if tuoi >= 18','    print("Người lớn")'],a:1,w:'Cuối dòng if phải có dấu hai chấm: if tuoi >= 18:'},
  {t:'bug',q:'Chương trình báo IndentationError. Dòng nào sai?',lines:['x = 10','if x > 5:','print("Lớn hơn 5")'],a:2,w:'Lệnh bên trong if phải thụt vào 4 dấu cách. Thụt lề là cách Python biết lệnh nào thuộc khối nào.'},
  {t:'mc',q:'Kết quả?',code:`print(5 != 3)`,o:['True','False','5 != 3','Báo lỗi'],a:0,w:'!= nghĩa là "khác". 5 khác 3 là đúng nên ra True.'}]},
 {card:{h:'elif và kết hợp điều kiện',p:'elif kiểm tra thêm điều kiện khi các điều kiện trên đều sai. Python chạy nhánh đúng đầu tiên rồi bỏ qua phần còn lại. and: cả hai đúng; or: ít nhất một đúng; not: đảo ngược.',code:`diem = 7.5\nif diem >= 8:\n    print("Giỏi")\nelif diem >= 6.5:\n    print("Khá")\nelse:\n    print("Cần cố gắng")`},qs:[
  {t:'mc',q:'Với diem = 9, chương trình in ra gì?',code:`if diem >= 8:\n    print("Giỏi")\nelif diem >= 6.5:\n    print("Khá")`,o:['Giỏi','Giỏi và Khá','Khá','Không in gì'],a:0,w:'9 ≥ 8 đúng nên in "Giỏi" rồi bỏ qua elif, dù 9 ≥ 6.5 cũng đúng.'},
  {t:'mc',q:'Kết quả?',code:`x = 7\nprint(x > 5 and x < 10)`,o:['True','False','7','Báo lỗi'],a:0,w:'7 > 5 đúng và 7 < 10 đúng, nên and cho True.'},
  {t:'mc',q:'Kết quả?',code:`print(not (3 > 2) or 1 == 1)`,o:['True','False','Báo lỗi','None'],a:0,w:'not (3 > 2) là False; 1 == 1 là True; False or True cho True.'},
  {t:'type',q:'Gõ kết quả',code:`x = 10\nif x % 3 == 0:\n    print("Fizz")\nelif x % 5 == 0:\n    print("Buzz")\nelse:\n    print(x)`,a:['Buzz'],w:'10 không chia hết cho 3 nhưng chia hết cho 5, nên chạy nhánh elif.'},
  {t:'order',q:'Sắp xếp để in Số dương, Số âm hoặc Số 0',lines:['n = int(input())','if n > 0:','    print("Số dương")','elif n < 0:','    print("Số âm")','else:','    print("Số 0")'],w:'if đứng đầu, elif ở giữa, else cuối cùng; mỗi print thụt vào dưới điều kiện của nó.'}]}],
 boss:{q:'Nhập một năm. In "Nhuận" nếu là năm nhuận (chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100), ngược lại in "Không nhuận".',crit:'Nhập int; điều kiện tương đương (n % 400 == 0) or (n % 4 == 0 and n % 100 != 0); 2000 nhuận, 1900 không, 2024 nhuận, 2026 không.',sol:`n = int(input("Nhập năm: "))\nif n % 400 == 0 or (n % 4 == 0 and n % 100 != 0):\n    print("Nhuận")\nelse:\n    print("Không nhuận")`}},

{t:'Vòng lặp for',s:'range, biến tích luỹ, duyệt xâu',c:'#2B72D6',lessons:[
 {card:{h:'for và range()',p:'for i in range(n) lặp n lần, i chạy từ 0 đến n − 1. range(a, b) chạy từ a đến b − 1, không lấy b. range(a, b, k) nhảy mỗi bước k.',code:`for i in range(3):\n    print("Lần", i)\n# Lần 0\n# Lần 1\n# Lần 2`},qs:[
  {t:'mc',q:'Chương trình in ra bao nhiêu dòng?',code:`for i in range(4):\n    print(i)`,o:['4','3','5','0'],a:0,w:'range(4) gồm 0, 1, 2, 3: bốn giá trị, bốn dòng.'},
  {t:'mc',q:'In ra gì?',code:`for i in range(2, 6):\n    print(i, end=" ")`,o:['2 3 4 5','2 3 4 5 6','3 4 5 6','2 6'],a:0,w:'range(2, 6) dừng trước 6. end=" " giúp in trên cùng một dòng.'},
  {t:'type',q:'Gõ kết quả',code:`for i in range(1, 10, 3):\n    print(i, end=" ")`,a:['1 4 7'],w:'Bắt đầu từ 1, mỗi bước cộng 3: 1, 4, 7. Tới 10 thì dừng.'},
  {t:'fill',q:'Điền để in các số từ 1 đến 5',code:`for i in range(___, ___):\n    print(i)`,bank:['1','5','6','0'],a:['1','6'],w:'range dừng trước số thứ hai, nên muốn tới 5 phải viết range(1, 6).'},
  {t:'bug',q:'Muốn in từ 1 đến 10 nhưng thiếu số 10. Dòng nào sai?',lines:['for i in range(1, 10):','    print(i)'],a:0,w:'range(1, 10) chỉ tới 9. Sửa thành range(1, 11).'}]},
 {card:{h:'Biến tích luỹ',p:'Tạo biến bằng 0 trước vòng lặp, mỗi vòng cộng thêm vào. tong += i là cách viết tắt của tong = tong + i. Lệnh thụt vào nằm trong vòng lặp; lệnh không thụt chạy sau khi lặp xong.',code:`tong = 0\nfor i in range(1, 6):\n    tong += i\nprint(tong)   # 15`},qs:[
  {t:'mc',q:'In ra gì?',code:`tong = 0\nfor i in range(1, 4):\n    tong += i\nprint(tong)`,o:['6','10','3','0'],a:0,w:'1 + 2 + 3 = 6. print không thụt vào nên chỉ chạy một lần, sau vòng lặp.'},
  {t:'mc',q:'Chương trình in ra gì?',code:`s = 0\nfor i in range(3):\n    s += 2\n    print(s)`,o:['2, 4, 6 (ba dòng)','6','0, 2, 4 (ba dòng)','2'],a:0,w:'print thụt vào nên nằm trong vòng lặp, in ra sau mỗi lần cộng.'},
  {t:'order',q:'Sắp xếp để tính 1 × 2 × 3 × 4 × 5',lines:['gt = 1','for i in range(1, 6):','    gt *= i','print(gt)'],w:'Tích phải bắt đầu từ 1, không phải 0. Nhân trong vòng lặp, in sau vòng lặp.'},
  {t:'type',q:'Gõ kết quả',code:`dem = 0\nfor i in range(1, 21):\n    if i % 5 == 0:\n        dem += 1\nprint(dem)`,a:['4'],w:'Từ 1 đến 20 có 5, 10, 15, 20 chia hết cho 5, tức 4 số.'},
  {t:'fill',q:'Điền để đếm số chữ a trong "banana"',code:`dem = 0\nfor ch in "banana":\n    if ch ___ "a":\n        dem += 1\nprint(dem)`,bank:['==','=','+=','!='],a:['=='],w:'for duyệt được từng ký tự của xâu. So sánh bằng dùng ==.'}]}],
 boss:{q:'Nhập số nguyên n, tính và in ra tổng các số lẻ từ 1 đến n.',crit:'Nhập int; cộng dồn các số lẻ trong đoạn [1, n] (range(1, n+1, 2) hoặc kiểm tra i % 2); n = 10 cho 25, n = 7 cho 16.',sol:`n = int(input("Nhập n: "))\ntong = 0\nfor i in range(1, n + 1, 2):\n    tong += i\nprint(tong)`}},

{t:'Vòng lặp while',s:'while, break, tách chữ số',c:'#C93D72',lessons:[
 {card:{h:'while: lặp khi còn đúng',p:'while điều kiện: lặp chừng nào điều kiện còn đúng. Dùng khi không biết trước số lần lặp. Nhớ thay đổi biến bên trong, nếu không sẽ lặp vô hạn. break thoát vòng lặp ngay lập tức.',code:`n = 1\nwhile n <= 3:\n    print(n)\n    n += 1`},qs:[
  {t:'mc',q:'In ra gì?',code:`x = 10\nwhile x > 0:\n    x -= 3\nprint(x)`,o:['-2','1','0','-3'],a:0,w:'x đi từ 10 xuống 7, 4, 1, rồi -2. Khi x = -2 thì x > 0 sai, vòng lặp dừng.'},
  {t:'bug',q:'Vòng lặp chạy mãi không dừng. Dòng nào gây ra?',lines:['i = 0','while i < 5:','    print(i)','    i -= 1'],a:3,w:'i giảm dần nên i < 5 luôn đúng. Phải là i += 1.'},
  {t:'mc',q:'Khi nào nên dùng while thay cho for?',o:['Khi không biết trước số lần lặp','Khi muốn lặp đúng 10 lần','Khi duyệt từng chữ trong xâu','Không bao giờ'],a:0,w:'for hợp khi biết trước số lần hoặc duyệt một dãy; while hợp khi lặp cho đến lúc một điều kiện xảy ra.'},
  {t:'type',q:'Gõ kết quả',code:`dem = 0\nn = 100\nwhile n > 1:\n    n //= 2\n    dem += 1\nprint(dem)`,a:['6'],w:'n đi từ 100 xuống 50, 25, 12, 6, 3, 1: chia 6 lần.'},
  {t:'fill',q:'Điền để thoát vòng lặp khi nhập đúng mật khẩu',code:`while True:\n    mk = input("Mật khẩu: ")\n    if mk == "python":\n        ___\nprint("Đúng rồi!")`,bank:['break','continue','stop','exit'],a:['break'],w:'break thoát khỏi vòng lặp. continue chỉ bỏ qua phần còn lại của lượt hiện tại.'}]},
 {card:{h:'Tách chữ số',p:'n % 10 lấy chữ số cuối, n // 10 bỏ chữ số cuối. Lặp đến khi n bằng 0 là đã duyệt hết các chữ số.',code:`n = 2026\ntong = 0\nwhile n > 0:\n    tong += n % 10\n    n //= 10\nprint(tong)   # 10`},qs:[
  {t:'mc',q:'Kết quả?',code:`print(1234 % 10)`,o:['4','1','123','1234'],a:0,w:'Chia cho 10 thì phần dư chính là chữ số hàng đơn vị.'},
  {t:'mc',q:'Kết quả?',code:`print(1234 // 10)`,o:['123','4','123.4','12'],a:0,w:'// 10 bỏ đi chữ số cuối cùng.'},
  {t:'type',q:'Gõ kết quả',code:`n = 345\ntong = 0\nwhile n > 0:\n    tong += n % 10\n    n //= 10\nprint(tong)`,a:['12'],w:'3 + 4 + 5 = 12.'},
  {t:'order',q:'Sắp xếp để đếm số chữ số của n',lines:['n = int(input())','dem = 0','while n > 0:','    n //= 10','    dem += 1','print(dem)'],swap:[[0,1],[3,4]],w:'Mỗi lần bỏ một chữ số thì đếm thêm 1, cho đến khi n về 0.'},
  {t:'mc',q:'In ra gì?',code:`for i in range(5):\n    if i == 2:\n        continue\n    print(i, end=" ")`,o:['0 1 3 4','0 1','0 1 2 3 4','2'],a:0,w:'continue bỏ qua phần còn lại của lượt i = 2 rồi lặp tiếp, nên chỉ thiếu số 2.'}]}],
 boss:{q:'Trò đoán số: gán sẵn bi_mat = 37. Cho người chơi nhập số liên tục; in "Lớn quá" hoặc "Nhỏ quá", đến khi đoán đúng thì in "Chính xác!" và kết thúc.',crit:'Dùng vòng lặp while (while True + break, hoặc while đoán != bi_mat); nhập int mỗi lượt; so sánh đúng chiều; in "Chính xác!" khi đúng rồi dừng.',sol:`bi_mat = 37\nwhile True:\n    x = int(input("Đoán: "))\n    if x > bi_mat:\n        print("Lớn quá")\n    elif x < bi_mat:\n        print("Nhỏ quá")\n    else:\n        print("Chính xác!")\n        break`}},

{t:'Danh sách',s:'list, chỉ số, append, sum, max',c:'#C4820A',lessons:[
 {card:{h:'Danh sách (list)',p:'list chứa nhiều giá trị trong cặp ngoặc vuông. Chỉ số bắt đầu từ 0; chỉ số -1 là phần tử cuối. len() cho số phần tử, append() thêm vào cuối.',code:`diem = [8, 9, 7]\nprint(diem[0])     # 8\ndiem.append(10)\nprint(len(diem))   # 4`},qs:[
  {t:'mc',q:'In ra gì?',code:`a = [5, 3, 9]\nprint(a[1])`,o:['3','5','9','Báo lỗi'],a:0,w:'Chỉ số bắt đầu từ 0: a[0] là 5, a[1] là 3.'},
  {t:'mc',q:'In ra gì?',code:`a = [5, 3, 9]\nprint(a[-1])`,o:['9','5','Báo lỗi','3'],a:0,w:'Chỉ số âm đếm từ cuối: a[-1] là phần tử cuối cùng.'},
  {t:'mc',q:'Chuyện gì xảy ra?',code:`a = [1, 2, 3]\nprint(a[3])`,o:['Báo lỗi IndexError','3','None','0'],a:0,w:'Danh sách 3 phần tử chỉ có chỉ số 0, 1, 2. a[3] vượt quá giới hạn.'},
  {t:'fill',q:'Điền để thêm 7 vào cuối danh sách',code:`ds = [1, 2]\nds.___(7)`,bank:['append','add','push','insert'],a:['append'],w:'append thêm vào cuối. insert cũng có nhưng cần thêm vị trí: insert(vị_trí, giá_trị).'},
  {t:'type',q:'Gõ kết quả',code:`a = [4, 1, 6]\na.append(2)\nprint(len(a))`,a:['4'],w:'Ban đầu có 3 phần tử, thêm 1 thành 4.'}]},
 {card:{h:'Duyệt và xử lý list',p:'for x in ds duyệt từng phần tử. sum(), max(), min() cho tổng, lớn nhất, nhỏ nhất. ds.sort() sắp xếp tăng dần ngay trên danh sách.',code:`ds = [7, 2, 9]\nfor x in ds:\n    print(x * 2)\nprint(sum(ds), max(ds))   # 18 9\nds.sort()                 # [2, 7, 9]`},qs:[
  {t:'type',q:'Gõ kết quả',code:`print(sum([1, 2, 3, 4]))`,a:['10'],w:'1 + 2 + 3 + 4 = 10.'},
  {t:'mc',q:'In ra gì?',code:`a = [3, 1, 2]\na.sort()\nprint(a)`,o:['[1, 2, 3]','[3, 2, 1]','[3, 1, 2]','None'],a:0,w:'sort() sắp xếp tăng dần và thay đổi trực tiếp danh sách a.'},
  {t:'mc',q:'Đoạn code này in ra số mấy?',code:`ds = [4, 7, 1, 9]\nlon = ds[0]\nfor x in ds:\n    if x > lon:\n        lon = x\nprint(lon)`,o:['9','4','1','7'],a:0,w:'Đây là cách tự tìm số lớn nhất: gặp số nào lớn hơn thì cập nhật lon.'},
  {t:'bug',q:'Muốn in tổng các phần tử nhưng lại ra 6. Dòng nào sai?',lines:['ds = [2, 4, 6]','tong = 0','for x in ds:','    tong = x','print(tong)'],a:3,w:'tong = x ghi đè ở mỗi vòng nên chỉ còn phần tử cuối. Phải là tong += x.'},
  {t:'order',q:'Sắp xếp để in các số chẵn trong danh sách',lines:['ds = [3, 8, 5, 6]','for x in ds:','    if x % 2 == 0:','        print(x)'],w:'Duyệt từng x, kiểm tra chẵn rồi in; mỗi tầng thụt thêm 4 dấu cách.'}]}],
 boss:{q:'Cho ds = [8, 6.5, 9, 7, 10]. In ra điểm trung bình, điểm cao nhất, và số bài đạt từ 8 trở lên.',crit:'Trung bình = sum/len = 8.1; cao nhất 10; số bài >= 8 là 3. Dùng hàm có sẵn hay vòng lặp đều được.',sol:`ds = [8, 6.5, 9, 7, 10]\nprint("Trung bình:", sum(ds) / len(ds))\nprint("Cao nhất:", max(ds))\ndem = 0\nfor x in ds:\n    if x >= 8:\n        dem += 1\nprint("Từ 8 trở lên:", dem)`}},

{t:'Hàm',s:'def, tham số, return',c:'#12895C',lessons:[
 {card:{h:'Tự tạo hàm',p:'def đặt tên cho một khối lệnh để dùng lại nhiều lần. Giá trị trong ngoặc là tham số. return trả kết quả về chỗ gọi hàm.',code:`def binh_phuong(x):\n    return x * x\n\nprint(binh_phuong(4))   # 16`},qs:[
  {t:'mc',q:'In ra gì?',code:`def cong(a, b):\n    return a + b\n\nprint(cong(2, 5))`,o:['7','25','a + b','Báo lỗi'],a:0,w:'a nhận 2, b nhận 5, hàm trả về 2 + 5 = 7.'},
  {t:'fill',q:'Điền từ khoá để tạo hàm',code:`___ chao(ten):\n    print("Chào", ten)`,bank:['def','function','func','define'],a:['def'],w:'Trong Python, định nghĩa hàm luôn bắt đầu bằng def.'},
  {t:'mc',q:'In ra gì?',code:`def f(x):\n    print(x * 2)\n\ny = f(3)\nprint(y)`,o:['6 rồi None (hai dòng)','6','6 rồi 6 (hai dòng)','Báo lỗi'],a:0,w:'f in ra 6 nhưng không return gì, nên y nhận giá trị None.'},
  {t:'bug',q:'Gọi hàm lại in ra None. Dòng nào cần sửa?',lines:['def tinh_tong(a, b):','    tong = a + b','print(tinh_tong(1, 2))'],a:1,w:'Hàm tính xong nhưng không trả về. Sửa dòng 2 thành return a + b (hoặc thêm return tong).'},
  {t:'type',q:'Gõ kết quả',code:`def lon_hon(a, b):\n    if a > b:\n        return a\n    return b\n\nprint(lon_hon(3, 8))`,a:['8'],w:'3 > 8 sai nên bỏ qua return a, chạy tới return b.'}]},
 {card:{h:'Hàm trả về True/False',p:'Hàm có thể trả về bool để dùng ngay trong if. Biến tạo trong hàm chỉ tồn tại bên trong hàm. Tham số có thể có giá trị mặc định.',code:`def la_chan(n):\n    return n % 2 == 0\n\nfor i in range(1, 5):\n    if la_chan(i):\n        print(i)   # 2, 4`},qs:[
  {t:'mc',q:'In ra gì?',code:`def la_chan(n):\n    return n % 2 == 0\n\nprint(la_chan(7))`,o:['False','True','1','None'],a:0,w:'7 % 2 = 1, mà 1 == 0 sai, nên ra False.'},
  {t:'order',q:'Sắp xếp hàm tính diện tích tam giác rồi gọi nó',lines:['def dien_tich(day, cao):','    s = day * cao / 2','    return s','print(dien_tich(6, 4))'],w:'Định nghĩa hàm trước, thân hàm thụt vào, lệnh gọi hàm đặt sau cùng và không thụt.'},
  {t:'type',q:'Gõ kết quả',code:`def dien_tich(day, cao):\n    return day * cao / 2\n\nprint(dien_tich(6, 4))`,a:['12.0'],w:'6 × 4 / 2 = 12.0. Có phép / nên kết quả là số thực.'},
  {t:'mc',q:'Chuyện gì xảy ra?',code:`def f():\n    x = 5\n\nf()\nprint(x)`,o:['Báo lỗi NameError','5','None','0'],a:0,w:'x là biến cục bộ, chỉ sống trong hàm f. Ra ngoài thì x không tồn tại.'},
  {t:'mc',q:'In ra gì?',code:`def chao(ten="bạn"):\n    print("Chào", ten)\n\nchao()`,o:['Chào bạn','Chào','Báo lỗi','Chào ten'],a:0,w:'Không truyền tham số thì ten lấy giá trị mặc định "bạn".'}]}],
 boss:{q:'Viết hàm la_nguyen_to(n) trả về True nếu n là số nguyên tố, ngược lại False. Dùng hàm đó in ra các số nguyên tố nhỏ hơn 30.',crit:'Hàm trả False khi n < 2; kiểm tra ước từ 2 (đến n-1 hoặc căn n); return đúng; in ra 2 3 5 7 11 13 17 19 23 29.',sol:`def la_nguyen_to(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nfor i in range(30):\n    if la_nguyen_to(i):\n        print(i, end=" ")`}}
];

const HOA=[
{t:'Tính chất của kim loại',s:'vật lí, với phi kim, acid, nước',c:'#C0562B',gl:'Fe',lessons:[
 {card:{h:'Kim loại có gì chung?',p:'Kim loại có ánh kim, dẫn điện, dẫn nhiệt và dẻo. Về hoá học, kim loại tác dụng với oxygen tạo oxide base, với chlorine tạo muối chloride, với sulfur tạo muối sulfide.',code:'3Fe + 2O2 →{t°} Fe3O4\n2Na + Cl2 →{t°} 2NaCl\nFe + S →{t°} FeS'},qs:[
  {t:'mc',q:'Kim loại nào dẫn điện tốt nhất?',o:['Ag (bạc)','Cu (đồng)','Al (nhôm)','Fe (sắt)'],a:0,w:'Bạc dẫn điện tốt nhất, rồi đến đồng, vàng, nhôm. Dây điện dùng đồng vì rẻ hơn bạc rất nhiều.'},
  {t:'mc',q:'Kim loại nào ở thể lỏng ở nhiệt độ thường?',o:['Hg (thuỷ ngân)','Na (sodium)','Pb (chì)','Sn (thiếc)'],a:0,w:'Thuỷ ngân là kim loại duy nhất ở thể lỏng ở nhiệt độ thường, từng được dùng trong nhiệt kế.'},
  {t:'fill',q:'Chọn sản phẩm đúng',code:'4Al + 3O2 →{t°} 2___',bank:['Al2O3','AlO','Al3O2','AlO3'],a:['Al2O3'],w:'Al hoá trị III, O hoá trị II nên oxide là Al2O3. Kiểm tra: 2Al2O3 có 4 Al và 6 O, khớp với vế trái.'},
  {t:'type',q:'Điền hệ số còn thiếu ở chỗ dấu ?',code:'?Na + Cl2 →{t°} 2NaCl',a:['2'],w:'Vế phải có 2 Na nên vế trái cần 2Na.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Kim loại có ánh kim','Kim loại dẫn điện và dẫn nhiệt','Mọi kim loại đều ở thể rắn ở nhiệt độ thường','Nhôm có tính dẻo, dát mỏng được'],a:2,w:'Thuỷ ngân (Hg) ở thể lỏng ở nhiệt độ thường, nên không phải mọi kim loại đều rắn.'}]},
 {card:{h:'Với acid, nước và muối',p:'Kim loại đứng trước H trong dãy hoạt động hoá học tác dụng với dung dịch HCl, H2SO4 loãng, giải phóng khí H2. Các kim loại K, Na, Ca, Ba tác dụng mạnh với nước ngay ở nhiệt độ thường.',code:'Zn + 2HCl → ZnCl2 + H2↑\n2Na + 2H2O → 2NaOH + H2↑'},qs:[
  {t:'mc',q:'Kim loại nào KHÔNG tác dụng với dung dịch HCl?',o:['Cu','Zn','Fe','Mg'],a:0,w:'Cu đứng sau H trong dãy hoạt động hoá học nên không đẩy được H ra khỏi acid.'},
  {t:'fill',q:'Chọn muối tạo thành',code:'Fe + 2HCl → ___ + H2↑',bank:['FeCl2','FeCl3','FeCl','Fe2Cl'],a:['FeCl2'],w:'Sắt tác dụng với HCl tạo muối iron(II) chloride FeCl2, không phải FeCl3.'},
  {t:'mc',q:'Thả mẩu Na vào nước, khí thoát ra là khí gì?',o:['H2','O2','Cl2','CO2'],a:0,w:'2Na + 2H2O → 2NaOH + H2↑. Khí thoát ra là hydrogen.'},
  {t:'type',q:'Điền hệ số còn thiếu ở chỗ dấu ?',code:'?Al + 6HCl → 2AlCl3 + 3H2↑',a:['2'],w:'Vế phải có 2AlCl3, tức 2 nguyên tử Al, nên vế trái cần 2Al.'},
  {t:'mc',q:'Nhỏ phenolphthalein vào dung dịch thu được sau khi cho Na vào nước. Dung dịch có màu gì?',o:['Hồng','Xanh','Không màu','Vàng'],a:0,w:'Dung dịch tạo thành là NaOH, một base, làm phenolphthalein chuyển hồng.'}]}],
 boss:{q:'Viết phương trình hoá học (ghi điều kiện nếu có) khi: (a) đốt dây sắt trong khí chlorine; (b) cho kẽm vào dung dịch sulfuric acid loãng.',crit:'(a) 2Fe + 3Cl2 →(t°) 2FeCl3 — sắt tác dụng chlorine tạo FeCl3; (b) Zn + H2SO4 → ZnSO4 + H2↑. Cân bằng đúng; chỉ số có thể viết bằng số thường.',sol:'(a) 2Fe + 3Cl2 →{t°} 2FeCl3\n(b) Zn + H2SO4 → ZnSO4 + H2↑'}},

{t:'Dãy hoạt động hoá học',s:'dãy hoạt động, tách kim loại, hợp kim',c:'#2E7FC1',gl:'K › Cu',lessons:[
 {card:{h:'Ai mạnh hơn ai?',p:'Dãy hoạt động: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au. Mẹo nhớ: Khi Nào Cần May Áo Giáp Sắt Phải Hỏi Cụ Bạc Vàng. Kim loại đứng trước (trừ K, Na, Ca, Ba) đẩy được kim loại đứng sau ra khỏi dung dịch muối.',code:'Fe + CuSO4 → FeSO4 + Cu'},qs:[
  {t:'order',q:'Sắp xếp theo mức độ hoạt động giảm dần',lines:['K','Mg','Zn','Fe','Cu','Ag'],w:'Theo dãy hoạt động: K > Mg > Zn > Fe > Cu > Ag.'},
  {t:'mc',q:'Phản ứng nào xảy ra được?',o:['Fe + CuSO4','Cu + FeSO4','Ag + CuSO4','Cu + ZnSO4'],a:0,w:'Chỉ kim loại mạnh hơn mới đẩy được kim loại yếu hơn ra khỏi muối. Fe đứng trước Cu nên đẩy được Cu.'},
  {t:'mc',q:'Ngâm đinh sắt sạch vào dung dịch CuSO4 một lúc. Hiện tượng là gì?',o:['Có lớp kim loại màu đỏ bám ngoài đinh, màu xanh của dung dịch nhạt dần','Đinh sắt tan hết, có nhiều khí thoát ra','Không có hiện tượng gì','Dung dịch chuyển sang màu hồng'],a:0,w:'Fe + CuSO4 → FeSO4 + Cu. Đồng đỏ bám lên đinh, CuSO4 (màu xanh) bị tiêu hao nên màu nhạt dần.'},
  {t:'fill',q:'Chọn chất còn thiếu',code:'Cu + 2AgNO3 → Cu(NO3)2 + 2___',bank:['Ag','Ag2','AgNO3','Cu'],a:['Ag'],w:'Cu đứng trước Ag nên đẩy Ag ra khỏi muối. Bạc sinh ra là đơn chất Ag.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Kim loại càng đứng trước trong dãy càng hoạt động mạnh','Cu đứng sau H nên không tác dụng với dung dịch HCl','Ag đẩy được Cu ra khỏi dung dịch CuSO4','Zn đứng trước Fe trong dãy hoạt động'],a:2,w:'Ag đứng sau Cu, yếu hơn Cu, nên không đẩy được Cu ra khỏi muối.'}]},
 {card:{h:'Tách kim loại và hợp kim',p:'Kim loại rất mạnh như Al được tách bằng điện phân nóng chảy. Kim loại trung bình như Fe, Zn, Pb được tách bằng chất khử C, CO, H2 ở nhiệt độ cao. Gang và thép là hợp kim của sắt với carbon; thép chứa ít carbon hơn gang (dưới 2%).',code:'Fe2O3 + 3CO →{t°} 2Fe + 3CO2\n2Al2O3 →{điện phân nóng chảy} 4Al + 3O2'},qs:[
  {t:'mc',q:'Trong công nghiệp, nhôm được sản xuất bằng cách nào?',o:['Điện phân nóng chảy Al2O3','Dùng CO khử Al2O3','Cho Fe vào dung dịch AlCl3','Đun nóng Al(OH)3'],a:0,w:'Nhôm hoạt động mạnh, CO không khử được Al2O3, nên phải điện phân nóng chảy.'},
  {t:'fill',q:'Chọn sản phẩm còn thiếu',code:'Fe2O3 + 3CO →{t°} 2Fe + 3___',bank:['CO2','CO','O2','C'],a:['CO2'],w:'CO lấy oxygen của Fe2O3 và trở thành CO2.'},
  {t:'mc',q:'Thép khác gang ở điểm nào?',o:['Chứa ít carbon hơn (dưới 2%)','Không chứa sắt','Chứa nhiều carbon hơn','Là kim loại nguyên chất'],a:0,w:'Gang chứa khoảng 2–5% carbon nên giòn; thép chứa dưới 2% carbon nên dẻo và bền hơn.'},
  {t:'mc',q:'Duralumin là hợp kim nhẹ, bền, dùng làm vỏ máy bay. Thành phần chính của nó là gì?',o:['Al','Fe','Cu','Zn'],a:0,w:'Duralumin chủ yếu là nhôm, có thêm một ít Cu, Mg, Mn.'},
  {t:'type',q:'Gõ công thức chất còn thiếu ở chỗ dấu ?',code:'CuO + H2 →{t°} ? + H2O',a:['Cu'],w:'H2 lấy oxygen của CuO tạo H2O và giải phóng đồng kim loại Cu.'}]}],
 boss:{q:'Có ba kim loại Fe, Cu, Ag và hai dung dịch CuSO4, AgNO3. Hãy mô tả thí nghiệm chứng minh thứ tự hoạt động Fe > Cu > Ag và viết các phương trình hoá học.',crit:'Cho Fe vào CuSO4 thấy đồng đỏ bám (Fe + CuSO4 → FeSO4 + Cu) nên Fe > Cu; cho Cu vào AgNO3 thấy bạc trắng bám (Cu + 2AgNO3 → Cu(NO3)2 + 2Ag) nên Cu > Ag; có kết luận.',sol:'Thí nghiệm 1: ngâm Fe trong dung dịch CuSO4, có đồng đỏ bám lên Fe.\nFe + CuSO4 → FeSO4 + Cu  ⇒ Fe mạnh hơn Cu\nThí nghiệm 2: ngâm Cu trong dung dịch AgNO3, có bạc trắng bám lên Cu.\nCu + 2AgNO3 → Cu(NO3)2 + 2Ag  ⇒ Cu mạnh hơn Ag\nKết luận: Fe > Cu > Ag'}},

{t:'Phi kim và vỏ Trái Đất',s:'phi kim, oxide acid, đá vôi, silicate',c:'#5B6B2E',gl:'S + O₂',lessons:[
 {card:{h:'Kim loại khác phi kim thế nào?',p:'Phi kim thường không dẫn điện (trừ than chì) và không có ánh kim. Kim loại tác dụng với oxygen tạo oxide base, phi kim tạo oxide acid. Kim loại có xu hướng nhường electron, phi kim có xu hướng nhận electron.',code:'S + O2 →{t°} SO2\nC + O2 →{t°} CO2\nH2 + Cl2 →{ánh sáng} 2HCl'},qs:[
  {t:'mc',q:'Oxide nào là oxide acid?',o:['SO2','Na2O','CaO','MgO'],a:0,w:'SO2 là oxide của phi kim sulfur, tan trong nước tạo acid. Ba chất còn lại là oxide base của kim loại.'},
  {t:'mc',q:'Phi kim nào dẫn điện được?',o:['Than chì (graphite)','Lưu huỳnh (sulfur)','Phosphorus đỏ','Iodine'],a:0,w:'Than chì là trường hợp đặc biệt: là phi kim nhưng dẫn điện, dùng làm điện cực.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Kim loại có xu hướng nhường electron','Phi kim có xu hướng nhận electron','Oxide của phi kim thường là oxide base','Phi kim thường không có ánh kim'],a:2,w:'Oxide của phi kim thường là oxide acid (như CO2, SO2, P2O5), không phải oxide base.'},
  {t:'fill',q:'Chọn sản phẩm đúng',code:'4P + 5O2 →{t°} 2___',bank:['P2O5','PO5','P5O2','PO'],a:['P2O5'],w:'Kiểm tra: 2P2O5 có 4 P và 10 O, khớp với 4P và 5O2 ở vế trái.'},
  {t:'mc',q:'CO2 tan trong nước tạo dung dịch làm quỳ tím chuyển sang màu gì?',o:['Đỏ nhạt','Xanh','Tím đậm hơn','Vàng'],a:0,w:'CO2 tan trong nước tạo carbonic acid (rất yếu), làm quỳ tím hơi ngả đỏ.'}]},
 {card:{h:'Tài nguyên từ vỏ Trái Đất',p:'Đá vôi có thành phần chính là CaCO3. Nung đá vôi được vôi sống CaO; vôi sống tác dụng với nước tạo vôi tôi Ca(OH)2. Công nghiệp silicate sản xuất gốm sứ, thuỷ tinh, xi măng.',code:'CaCO3 →{t°} CaO + CO2\nCaO + H2O → Ca(OH)2'},qs:[
  {t:'mc',q:'Thành phần chính của đá vôi là gì?',o:['CaCO3','CaO','Ca(OH)2','CaSO4'],a:0,w:'Đá vôi chủ yếu là calcium carbonate CaCO3.'},
  {t:'fill',q:'Chọn sản phẩm khi nung đá vôi',code:'CaCO3 →{t°} ___ + CO2',bank:['CaO','Ca','CaO2','Ca(OH)2'],a:['CaO'],w:'Nung CaCO3 thu được vôi sống CaO và khí CO2.'},
  {t:'mc',q:'Vôi tôi có công thức là gì?',o:['Ca(OH)2','CaO','CaCO3','CaCl2'],a:0,w:'Vôi sống CaO tác dụng với nước tạo vôi tôi Ca(OH)2.'},
  {t:'mc',q:'Sản phẩm nào KHÔNG thuộc công nghiệp silicate?',o:['Nhựa PE','Xi măng','Thuỷ tinh','Gốm sứ'],a:0,w:'Nhựa PE là polymer làm từ ethylene, không phải sản phẩm silicate.'},
  {t:'type',q:'Nguyên tố phổ biến nhất trong vỏ Trái Đất là gì? Gõ kí hiệu hoá học.',a:['O','oxygen'],w:'Oxygen chiếm gần một nửa khối lượng vỏ Trái Đất, tiếp theo là silicon.'}]}],
 boss:{q:'Nêu hai điểm khác nhau cơ bản về tính chất hoá học giữa kim loại và phi kim, mỗi điểm kèm một phương trình hoá học minh hoạ.',crit:'Hai trong các ý: kim loại tạo oxide base / phi kim tạo oxide acid (vd 2Mg + O2 → 2MgO, S + O2 → SO2); kim loại nhường electron / phi kim nhận electron; kim loại (trước H) tác dụng acid tạo H2 / phi kim tác dụng H2 tạo hợp chất khí (vd H2 + Cl2 → 2HCl). PTHH cân bằng đúng.',sol:'1) Với oxygen: kim loại tạo oxide base, phi kim tạo oxide acid.\n2Mg + O2 →{t°} 2MgO      S + O2 →{t°} SO2\n2) Với hydrogen/acid: phi kim tác dụng với H2 tạo hợp chất khí, còn kim loại đứng trước H tác dụng với acid giải phóng H2.\nH2 + Cl2 →{ánh sáng} 2HCl      Zn + 2HCl → ZnCl2 + H2↑'}},

{t:'Hydrocarbon',s:'chất hữu cơ, methane, ethylene, nhiên liệu',c:'#1D8F84',gl:'CH₄',lessons:[
 {card:{h:'Chất hữu cơ và methane',p:'Hợp chất hữu cơ là hợp chất của carbon (trừ CO, CO2, H2CO3, muối carbonate…). Trong hợp chất hữu cơ, C luôn hoá trị IV, H hoá trị I. Hydrocarbon chỉ gồm C và H. Methane CH4 là alkane, chỉ có liên kết đơn.',code:'CH4 + 2O2 →{t°} CO2 + 2H2O\nCH4 + Cl2 →{ánh sáng} CH3Cl + HCl'},qs:[
  {t:'mc',q:'Chất nào là hợp chất hữu cơ?',o:['C2H5OH','CO2','CaCO3','NaCl'],a:0,w:'CO2 và CaCO3 có carbon nhưng được xếp vào hợp chất vô cơ. C2H5OH là hợp chất hữu cơ.'},
  {t:'mc',q:'Trong hợp chất hữu cơ, carbon luôn có hoá trị mấy?',o:['IV','II','III','I'],a:0,w:'Carbon luôn hoá trị IV, tức mỗi nguyên tử C tạo đủ 4 liên kết.'},
  {t:'fill',q:'Điền hệ số để cân bằng',code:'CH4 + 2O2 →{t°} CO2 + ___H2O',bank:['2','1','3','4'],a:['2'],w:'CH4 có 4 H nên cần 2H2O. Kiểm tra O: vế phải 2 + 2 = 4, khớp với 2O2.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Hydrocarbon chỉ chứa hai nguyên tố C và H','Methane là thành phần chính của khí thiên nhiên','CO2 là hợp chất hữu cơ vì có chứa carbon','Trong phân tử methane chỉ có liên kết đơn'],a:2,w:'CO2 tuy chứa carbon nhưng là hợp chất vô cơ.'},
  {t:'mc',q:'Methane tác dụng với chlorine khi có ánh sáng. Đây là loại phản ứng gì?',o:['Phản ứng thế','Phản ứng cộng','Phản ứng trùng hợp','Phản ứng trung hoà'],a:0,w:'Một nguyên tử H trong CH4 bị thay bằng Cl: CH4 + Cl2 → CH3Cl + HCl, gọi là phản ứng thế.'}]},
 {card:{h:'Ethylene và liên kết đôi',p:'Ethylene C2H4 là alkene, trong phân tử có một liên kết đôi C=C. Liên kết đôi giúp ethylene tham gia phản ứng cộng (làm mất màu dung dịch bromine) và phản ứng trùng hợp tạo polyethylene (PE).',code:'C2H4 + Br2 → C2H4Br2\nnCH2=CH2 →{t°, p, xt} (–CH2–CH2–)n'},qs:[
  {t:'mc',q:'Khí nào làm mất màu dung dịch bromine?',o:['C2H4','CH4','CO2','C2H6'],a:0,w:'Ethylene có liên kết đôi nên cộng được bromine. Methane và ethane chỉ có liên kết đơn.'},
  {t:'mc',q:'Trong phân tử ethylene có gì?',o:['Một liên kết đôi C=C','Chỉ có liên kết đơn','Một liên kết ba','Hai liên kết đôi'],a:0,w:'CH2=CH2: hai nguyên tử C nối với nhau bằng một liên kết đôi.'},
  {t:'fill',q:'Chọn chất còn thiếu',code:'C2H4 + ___ → C2H4Br2',bank:['Br2','Br','HBr','2Br'],a:['Br2'],w:'Một phân tử Br2 cộng vào liên kết đôi, tạo C2H4Br2.'},
  {t:'mc',q:'Trùng hợp ethylene thu được chất gì?',o:['Polyethylene (PE)','PVC','Cao su','Tinh bột'],a:0,w:'Nhiều phân tử ethylene nối với nhau thành mạch dài polyethylene, dùng làm túi nylon, màng bọc.'},
  {t:'mc',q:'Nhiên liệu nào khi cháy ít gây ô nhiễm nhất?',o:['Hydrogen','Than đá','Dầu diesel','Củi'],a:0,w:'Hydrogen cháy chỉ tạo ra nước, không sinh CO2 hay khói bụi.'}]}],
 boss:{q:'Bằng phương pháp hoá học, hãy phân biệt hai bình khí mất nhãn chứa methane và ethylene. Viết phương trình hoá học.',crit:'Dẫn từng khí qua dung dịch bromine: khí làm mất màu là ethylene (C2H4 + Br2 → C2H4Br2), khí không làm mất màu là methane.',sol:'Dẫn lần lượt từng khí qua dung dịch bromine (màu da cam).\nKhí làm dung dịch mất màu là ethylene:\nC2H4 + Br2 → C2H4Br2\nKhí không làm mất màu là methane.'}},

{t:'Ethylic alcohol và acetic acid',s:'rượu, độ rượu, giấm, ester',c:'#B23A6A',gl:'–OH',lessons:[
 {card:{h:'Ethylic alcohol',p:'Ethylic alcohol C2H5OH có nhóm –OH, là chất lỏng tan vô hạn trong nước, cháy toả nhiều nhiệt, tác dụng với Na giải phóng H2. Độ rượu là số mL rượu nguyên chất có trong 100 mL hỗn hợp rượu với nước.',code:'C2H5OH + 3O2 →{t°} 2CO2 + 3H2O\n2C2H5OH + 2Na → 2C2H5ONa + H2↑'},qs:[
  {t:'mc',q:'Nhóm nguyên tử nào gây nên tính chất đặc trưng của ethylic alcohol?',o:['–OH','–COOH','–CH3','C=C'],a:0,w:'Nhóm –OH giúp rượu tác dụng với Na và tan tốt trong nước.'},
  {t:'type',q:'Rượu 40° nghĩa là trong 100 mL rượu có bao nhiêu mL ethylic alcohol nguyên chất?',a:['40'],w:'Độ rượu chính là số mL rượu nguyên chất trong 100 mL hỗn hợp.'},
  {t:'fill',q:'Điền hệ số để cân bằng',code:'C2H5OH + 3O2 →{t°} 2CO2 + ___H2O',bank:['3','2','4','6'],a:['3'],w:'C2H5OH có 6 H nên tạo 3H2O. Kiểm tra O: vế trái 1 + 6 = 7, vế phải 4 + 3 = 7.'},
  {t:'type',q:'Trong 500 mL rượu 12° có bao nhiêu mL ethylic alcohol nguyên chất?',a:['60'],w:'500 × 12 : 100 = 60 mL.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Ethylic alcohol tan vô hạn trong nước','Ethylic alcohol tác dụng với Na giải phóng khí H2','Ethylic alcohol làm quỳ tím hoá đỏ','Ethylic alcohol cháy được, toả nhiều nhiệt'],a:2,w:'Ethylic alcohol không phải acid nên không làm đổi màu quỳ tím.'}]},
 {card:{h:'Acetic acid',p:'Acetic acid CH3COOH có nhóm –COOH, là acid yếu: làm quỳ tím hoá đỏ, tác dụng với kim loại đứng trước H, với base, oxide base và muối carbonate. Giấm ăn là dung dịch acetic acid 2–5%. Acetic acid tác dụng với ethylic alcohol tạo ester ethyl acetate.',code:'2CH3COOH + Zn → (CH3COO)2Zn + H2↑\nCH3COOH + C2H5OH ⇌{H2SO4 đặc, t°} CH3COOC2H5 + H2O'},qs:[
  {t:'mc',q:'Giấm ăn là dung dịch acetic acid có nồng độ khoảng bao nhiêu?',o:['2–5%','40%','90%','0,1%'],a:0,w:'Giấm ăn là dung dịch acetic acid loãng, khoảng 2–5%.'},
  {t:'mc',q:'Chất nào tác dụng với đá vôi CaCO3 giải phóng khí CO2?',o:['CH3COOH','C2H5OH','CH4','C2H4'],a:0,w:'Acetic acid là acid nên tác dụng với muối carbonate, sủi bọt CO2.'},
  {t:'fill',q:'Chọn khí thoát ra',code:'2CH3COOH + Mg → (CH3COO)2Mg + ___↑',bank:['H2','O2','CO2','H2O'],a:['H2'],w:'Acid tác dụng với kim loại đứng trước H giải phóng khí hydrogen.'},
  {t:'mc',q:'Phản ứng ester hoá giữa acetic acid và ethylic alcohol tạo ra những chất nào?',o:['Ethyl acetate và nước','Ethylene và nước','Acetic acid và H2','Methane và CO2'],a:0,w:'CH3COOH + C2H5OH ⇌ CH3COOC2H5 + H2O. Ethyl acetate có mùi thơm.'},
  {t:'order',q:'Sắp xếp dãy chuyển hoá từ tinh bột đến giấm',lines:['Tinh bột','Glucose','Ethylic alcohol','Acetic acid'],w:'Tinh bột thuỷ phân thành glucose, glucose lên men thành rượu, rượu lên men giấm thành acetic acid.'}]}],
 boss:{q:'Viết phương trình hoá học (ghi điều kiện) thực hiện dãy chuyển hoá: C2H4 → C2H5OH → CH3COOH → CH3COOC2H5.',crit:'C2H4 + H2O →(acid, t°) C2H5OH; C2H5OH + O2 →(men giấm) CH3COOH + H2O; CH3COOH + C2H5OH ⇌(H2SO4 đặc, t°) CH3COOC2H5 + H2O. Cân bằng đúng, có điều kiện hợp lí.',sol:'C2H4 + H2O →{acid, t°} C2H5OH\nC2H5OH + O2 →{men giấm} CH3COOH + H2O\nCH3COOH + C2H5OH ⇌{H2SO4 đặc, t°} CH3COOC2H5 + H2O'}},

{t:'Chất béo, đường, protein',s:'lipid, glucose, tinh bột, protein, polymer',c:'#7A4FC2',gl:'C₆H₁₂O₆',lessons:[
 {card:{h:'Chất béo và đường',p:'Chất béo không tan trong nước, nhẹ hơn nước; đun với dung dịch kiềm tạo glycerol và xà phòng. Glucose C6H12O6 có trong quả chín, có phản ứng tráng bạc và lên men rượu. Saccharose C12H22O11 có trong mía, củ cải đường.',code:'C6H12O6 →{men rượu, 30–35 °C} 2C2H5OH + 2CO2'},qs:[
  {t:'mc',q:'Công thức phân tử của glucose là gì?',o:['C6H12O6','C12H22O11','(C6H10O5)n','C2H5OH'],a:0,w:'Glucose là C6H12O6; C12H22O11 là saccharose.'},
  {t:'mc',q:'Đường mía (saccharose) có công thức nào?',o:['C12H22O11','C6H12O6','CH3COOH','C2H4'],a:0,w:'Saccharose C12H22O11 có nhiều trong mía và củ cải đường.'},
  {t:'fill',q:'Chọn sản phẩm của phản ứng lên men',code:'C6H12O6 →{men rượu} 2C2H5OH + 2___',bank:['CO2','H2O','O2','CO'],a:['CO2'],w:'Lên men glucose tạo ethylic alcohol và khí CO2 (vì vậy bia, nước ngọt lên men có bọt).'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Chất béo không tan trong nước','Chất béo nhẹ hơn nước','Đun chất béo với dung dịch kiềm thu được xà phòng','Chất béo tan tốt trong nước lạnh'],a:3,w:'Chất béo không tan trong nước, kể cả nước lạnh hay nóng; dầu ăn luôn nổi lên trên.'},
  {t:'mc',q:'Phản ứng dùng để nhận biết glucose, tạo lớp bạc sáng bám lên ống nghiệm, gọi là gì?',o:['Phản ứng tráng bạc','Phản ứng ester hoá','Phản ứng trùng hợp','Phản ứng xà phòng hoá'],a:0,w:'Glucose khử được bạc trong dung dịch AgNO3/NH3, tạo lớp bạc sáng như gương.'}]},
 {card:{h:'Tinh bột, protein, polymer',p:'Tinh bột và cellulose có công thức chung (C6H10O5)n; tinh bột gặp iodine chuyển màu xanh tím. Protein do các amino acid tạo nên và đông tụ khi đun nóng. Polymer gồm nhựa (PE, PVC), cao su, tơ.',code:'(C6H10O5)n + nH2O →{acid, t°} nC6H12O6'},qs:[
  {t:'mc',q:'Nhỏ dung dịch iodine lên lát cắt củ khoai lang. Thấy màu gì?',o:['Xanh tím','Đỏ','Vàng','Không đổi màu'],a:0,w:'Khoai chứa nhiều tinh bột; tinh bột gặp iodine tạo màu xanh tím.'},
  {t:'mc',q:'Thành phần chính của bông và gỗ là gì?',o:['Cellulose','Tinh bột','Protein','Chất béo'],a:0,w:'Cellulose tạo nên thành tế bào thực vật, có nhiều trong bông, gỗ, tre.'},
  {t:'mc',q:'Đun nóng lòng trắng trứng. Hiện tượng là gì?',o:['Đông tụ lại','Tan hoàn toàn','Bốc cháy','Chuyển màu xanh'],a:0,w:'Protein trong lòng trắng trứng bị đông tụ khi đun nóng.'},
  {t:'mc',q:'Polymer nào thường dùng làm ống dẫn nước, vỏ dây điện?',o:['PVC','Tinh bột','Protein','Glucose'],a:0,w:'PVC bền, cách điện tốt, nên được dùng làm ống nước và vỏ dây điện.'},
  {t:'type',q:'Thuỷ phân hoàn toàn tinh bột thu được chất gì? Gõ công thức phân tử.',a:['C6H12O6','glucose'],w:'Tinh bột thuỷ phân hoàn toàn tạo glucose C6H12O6.'}]}],
 boss:{q:'Trình bày cách phân biệt ba dung dịch mất nhãn: glucose, saccharose và hồ tinh bột. Viết phương trình hoá học nếu có.',crit:'Dùng iodine nhận ra hồ tinh bột (xanh tím); dùng phản ứng tráng bạc (AgNO3 trong NH3, đun nhẹ) nhận ra glucose (có bạc sáng); còn lại là saccharose. PTHH tráng bạc dạng rút gọn C6H12O6 + Ag2O → C6H12O7 + 2Ag là đủ, không bắt buộc.',sol:'Lấy mỗi dung dịch một ít làm mẫu thử.\n1) Nhỏ iodine: mẫu chuyển xanh tím là hồ tinh bột.\n2) Hai mẫu còn lại cho tác dụng với AgNO3 trong NH3, đun nhẹ: mẫu tạo lớp bạc sáng là glucose.\nC6H12O6 + Ag2O →{NH3, t°} C6H12O7 + 2Ag\n3) Mẫu không có hiện tượng là saccharose.'}}
];

const PY_EXTRA=[
 {deep:1,card:{h:'Xâu ký tự nâng cao',p:'\\n trong xâu là ký tự xuống dòng. Xâu có nháy kép bên trong thì bao ngoài bằng nháy đơn. Dấu + nối hai xâu, dấu * lặp xâu. end="" giúp print không xuống dòng.',code:`print("Hà\\nNội")          # 2 dòng\nprint('Em nói "Chào!"')\nprint("ha" * 3)          # hahaha\nprint("A", end="")\nprint("B")               # AB`},qs:[
  {t:'mc',q:'In ra gì?',code:`print("ha" * 3)`,o:['hahaha','ha3','ha ha ha','Báo lỗi'],a:0,w:'Nhân xâu với số n là lặp xâu đó n lần, viết liền nhau.'},
  {t:'mc',q:'In ra gì?',code:`print("Py" + "thon")`,o:['Python','Py thon','Py+thon','Báo lỗi'],a:0,w:'Dấu + nối hai xâu liền nhau, không tự thêm dấu cách (khác với dấu phẩy trong print).'},
  {t:'type',q:'Gõ kết quả',code:`print("A", end="")\nprint("B")`,a:['AB'],w:'end="" thay ký tự xuống dòng bằng xâu rỗng, nên B được in ngay sau A.'},
  {t:'mc',q:'Lệnh nào in ra đúng dòng: Em nói "Chào!"',o:[`print('Em nói "Chào!"')`,`print("Em nói "Chào!"")`,`print(Em nói "Chào!")`,`print("Em nói 'Chào!'")`],a:0,w:'Bên trong có nháy kép thì bao ngoài bằng nháy đơn. Cách thứ hai làm Python tưởng xâu kết thúc sớm và báo lỗi.'},
  {t:'mc',q:'In ra gì?',code:`print("Một\\nHai")`,o:['Một và Hai nằm trên hai dòng','Một\\nHai','MộtHai','Báo lỗi'],a:0,w:'\\n là ký tự xuống dòng, nên chữ Hai được in ở dòng mới.'}]},
 {deep:1,card:{h:'Gán nhanh và thứ tự tính',p:'Gán nhiều biến một lúc: a, b = 3, 5. Hoán đổi: a, b = b, a. x += 2 nghĩa là x = x + 2 (tương tự -=, *=). Phép trong ngoặc làm trước. Chú ý: // làm tròn xuống, kể cả với số âm.',code:`a, b = 3, 5\na, b = b, a\nprint(a, b)        # 5 3\nx = 10\nx -= 4             # x = 6\nprint((2 + 3) * 4) # 20`},qs:[
  {t:'mc',q:'In ra gì?',code:`a, b = 1, 2\na, b = b, a\nprint(a)`,o:['2','1','12','Báo lỗi'],a:0,w:'a, b = b, a hoán đổi giá trị hai biến, nên a nhận 2.'},
  {t:'type',q:'Gõ kết quả',code:`x = 7\nx *= 3\nx -= 1\nprint(x)`,a:['20'],w:'x: 7 → 21 → 20.'},
  {t:'mc',q:'Kết quả?',code:`print(10 - 2 * 3)`,o:['4','24','6','2'],a:0,w:'Nhân trước: 2 × 3 = 6, rồi 10 − 6 = 4.'},
  {t:'mc',q:'Câu đố khó: kết quả là gì?',code:`print(-7 // 2)`,o:['-4','-3','-3.5','3'],a:0,w:'// làm tròn xuống (về phía âm), nên −3.5 thành −4 chứ không phải −3.'},
  {t:'order',q:'Sắp xếp để hoán đổi a và b bằng biến tạm',lines:['a = 1','b = 2','tam = a','a = b','b = tam','print(a, b)'],swap:[[0,1]],w:'Cất a vào tam trước, rồi mới ghi đè a bằng b, cuối cùng lấy tam gán cho b.'}]},
 {deep:1,card:{h:'Nhập nhiều số và in đẹp',p:'round(x, 2) làm tròn 2 chữ số thập phân. f-string chèn giá trị vào xâu: f"Tổng là {a + b}". Nhập hai số trên cùng một dòng: a, b = map(int, input().split()).',code:`a, b = map(int, input().split())   # gõ: 3 4\nprint(f"Tổng là {a + b}")          # Tổng là 7\nprint(round(2 / 3, 2))             # 0.67`},qs:[
  {t:'type',q:'Gõ kết quả',code:`print(round(3.14159, 2))`,a:['3.14'],w:'Làm tròn đến 2 chữ số sau dấu chấm.'},
  {t:'mc',q:'In ra gì?',code:`ten = "An"\ntuoi = 15\nprint(f"{ten} {tuoi + 1} tuổi")`,o:['An 16 tuổi','{ten} {tuoi + 1} tuổi','An 15 tuổi','Báo lỗi'],a:0,w:'Trong f-string, biểu thức trong ngoặc nhọn được tính rồi chèn vào xâu.'},
  {t:'fill',q:'Điền để nhập hai số nguyên trên cùng một dòng',code:`a, b = map(___, input().split())`,bank:['int','str','list','len'],a:['int'],w:'split() tách dòng thành các xâu, map(int, ...) đổi từng xâu sang số nguyên.'},
  {t:'mc',q:'Kết quả?',code:`x = "3.5"\nprint(float(x) * 2)`,o:['7.0','3.53.5','7','Báo lỗi'],a:0,w:'float("3.5") thành 3.5, nhân 2 được 7.0.'},
  {t:'mc',q:'Chuyện gì xảy ra?',code:`print(int("3.5"))`,o:['Báo lỗi ValueError','3','4','3.5'],a:0,w:'int() không đổi trực tiếp xâu số thực. Muốn vậy phải viết int(float("3.5")).'}]},
 {deep:1,card:{h:'Điều kiện nâng cao',p:'Python cho phép so sánh nối tiếp: 0 < x < 10. Toán tử in kiểm tra xâu con hoặc phần tử. if có thể lồng trong if; mỗi tầng thụt thêm 4 dấu cách.',code:`x = 7\nprint(0 < x < 10)        # True\nprint("an" in "banana")  # True\nif x > 5:\n    if x % 2 == 1:\n        print("Lẻ, lớn hơn 5")`},qs:[
  {t:'mc',q:'Kết quả?',code:`x = 5\nprint(1 < x < 10)`,o:['True','False','Báo lỗi','1'],a:0,w:'1 < 5 và 5 < 10 đều đúng.'},
  {t:'mc',q:'Kết quả?',code:`print("an" in "banana")`,o:['True','False','2','Báo lỗi'],a:0,w:'"an" xuất hiện trong "banana" nên in trả về True.'},
  {t:'type',q:'Gõ kết quả',code:`x = 8\nif x > 5:\n    if x % 2 == 0:\n        print("A")\n    else:\n        print("B")\nelse:\n    print("C")`,a:['A'],w:'8 > 5 đúng nên vào khối ngoài; 8 chẵn nên in A.'},
  {t:'bug',q:'Muốn in "Hợp lệ" khi tuổi từ 13 đến 18, nhưng tuổi 20 cũng in ra. Dòng nào sai?',lines:['tuoi = 20','if tuoi >= 13 or tuoi <= 18:','    print("Hợp lệ")'],a:1,w:'or chỉ cần một điều kiện đúng. Phải dùng and (hoặc 13 <= tuoi <= 18).'},
  {t:'mc',q:'Điều kiện nào đúng khi n là số có hai chữ số?',o:['10 <= n <= 99','n > 10 and n < 99','n >= 10 or n <= 99','n == 2'],a:0,w:'Số có hai chữ số đi từ 10 đến 99, lấy cả hai đầu mút.'}]},
 {deep:1,card:{h:'Đếm lùi và lặp lồng nhau',p:'range(5, 0, -1) đếm lùi 5, 4, 3, 2, 1. Vòng lặp lồng nhau: mỗi lần vòng ngoài lặp, vòng trong chạy hết từ đầu.',code:`for i in range(3, 0, -1):\n    print(i, end=" ")     # 3 2 1\nprint()\nfor i in range(2):\n    for j in range(3):\n        print("*", end="")\n    print()               # *** rồi ***`},qs:[
  {t:'type',q:'Gõ kết quả',code:`for i in range(10, 0, -3):\n    print(i, end=" ")`,a:['10 7 4 1'],w:'Bắt đầu 10, mỗi bước trừ 3: 10, 7, 4, 1. Tới 0 thì dừng (không lấy 0).'},
  {t:'mc',q:'In ra số mấy?',code:`dem = 0\nfor i in range(3):\n    for j in range(4):\n        dem += 1\nprint(dem)`,o:['12','7','4','3'],a:0,w:'Vòng ngoài 3 lần, mỗi lần vòng trong 4 lần: 3 × 4 = 12.'},
  {t:'mc',q:'Chương trình in ra gì?',code:`for i in range(1, 4):\n    print("*" * i)`,o:['*, **, *** (ba dòng)','***','* * *','1 2 3'],a:0,w:'Lần lượt in 1, 2, 3 dấu sao, mỗi lần một dòng: tạo thành tam giác.'},
  {t:'fill',q:'Điền để đếm ngược từ 5 về 1',code:`for i in range(5, ___, ___):\n    print(i)`,bank:['0','-1','1','6'],a:['0','-1'],w:'Bước -1 để đếm lùi; dừng trước 0 nên in tới 1.'},
  {t:'order',q:'Sắp xếp để tính 1² + 2² + 3² + 4² + 5²',lines:['s = 0','for i in range(1, 6):','    s += i * i','print(s)'],w:'Tích luỹ bình phương từng số trong vòng lặp, in sau khi lặp xong (kết quả 55).'}]},
 {deep:1,card:{h:'Thuật toán với while',p:'Thuật toán Euclid tìm ước chung lớn nhất: lặp a, b = b, a % b cho đến khi b bằng 0, khi đó a là UCLN. Đảo ngược số: lấy dần chữ số cuối ghép vào số mới.',code:`a, b = 12, 18\nwhile b != 0:\n    a, b = b, a % b\nprint(a)    # 6`},qs:[
  {t:'type',q:'Gõ kết quả',code:`a, b = 20, 8\nwhile b != 0:\n    a, b = b, a % b\nprint(a)`,a:['4'],w:'(20, 8) → (8, 4) → (4, 0). UCLN là 4.'},
  {t:'mc',q:'In ra số mấy?',code:`n = 1\ndem = 0\nwhile n < 100:\n    n *= 3\n    dem += 1\nprint(dem)`,o:['5','4','6','100'],a:0,w:'n: 1 → 3 → 9 → 27 → 81 → 243, nhân 5 lần.'},
  {t:'bug',q:'Muốn in 5 4 3 2 1 nhưng lại in 4 3 2 1 0. Dòng nào đặt sai chỗ?',lines:['n = 5','while n > 0:','    n -= 1','    print(n)'],a:2,w:'Giảm n trước khi in nên bị lệch một. Đổi chỗ dòng 3 và dòng 4: in trước rồi mới giảm.'},
  {t:'mc',q:'In ra gì?',code:`n = 123\ndao = 0\nwhile n > 0:\n    dao = dao * 10 + n % 10\n    n //= 10\nprint(dao)`,o:['321','123','6','0'],a:0,w:'Mỗi vòng lấy chữ số cuối của n ghép vào cuối dao: 3, 32, 321.'},
  {t:'fill',q:'Điền để bắt nhập lại cho đến khi được số dương',code:`x = int(input())\nwhile x ___ 0:\n    x = int(input("Nhập lại số dương: "))`,bank:['<=','>','==','>='],a:['<='],w:'Còn x ≤ 0 (chưa dương) thì phải nhập lại.'}]},
 {deep:1,card:{h:'Cắt lát và tìm kiếm',p:'a[1:3] lấy các phần tử chỉ số 1 đến 2 (không lấy 3). a[::-1] đảo ngược. x in ds kiểm tra có mặt. ds.count(x) đếm số lần xuất hiện. Xâu cũng cắt lát được như list.',code:`a = [10, 20, 30, 40]\nprint(a[1:3])        # [20, 30]\nprint(a[::-1])       # [40, 30, 20, 10]\nprint(20 in a)       # True\nprint("python"[:2])  # py`},qs:[
  {t:'mc',q:'In ra gì?',code:`a = [10, 20, 30, 40, 50]\nprint(a[1:3])`,o:['[20, 30]','[20, 30, 40]','[10, 20, 30]','[30]'],a:0,w:'Lấy từ chỉ số 1 đến trước chỉ số 3, tức chỉ số 1 và 2.'},
  {t:'mc',q:'In ra gì?',code:`print("python"[::-1])`,o:['nohtyp','python','p','Báo lỗi'],a:0,w:'[::-1] đi từ cuối về đầu, đảo ngược xâu.'},
  {t:'type',q:'Gõ kết quả',code:`a = [3, 1, 4, 1, 5]\nprint(a.count(1))`,a:['2'],w:'Số 1 xuất hiện hai lần trong danh sách.'},
  {t:'mc',q:'Kết quả?',code:`print(7 in [1, 7, 9])`,o:['True','False','1','Báo lỗi'],a:0,w:'7 có trong danh sách nên in trả về True.'},
  {t:'order',q:'Sắp xếp để đếm số dương trong danh sách',lines:['ds = [3, -1, 5, -2]','dem = 0','for x in ds:','    if x > 0:','        dem += 1','print(dem)'],swap:[[0,1]],w:'Duyệt từng phần tử, gặp số dương thì tăng biến đếm, cuối cùng in ra.'}]},
 {deep:1,card:{h:'Hàm làm việc với danh sách',p:'Hàm có thể nhận danh sách làm tham số và trả về nhiều giá trị: return a, b. Hàm có thể gọi hàm khác. Chú ý vị trí return: return trong vòng lặp sẽ kết thúc hàm ngay.',code:`def min_max(ds):\n    return min(ds), max(ds)\n\nnho, lon = min_max([4, 9, 2])\nprint(nho, lon)    # 2 9`},qs:[
  {t:'mc',q:'In ra gì?',code:`def min_max(ds):\n    return min(ds), max(ds)\n\nnho, lon = min_max([5, 1, 8])\nprint(nho, lon)`,o:['1 8','8 1','5 8','Báo lỗi'],a:0,w:'Hàm trả về hai giá trị theo thứ tự (min, max), được gán cho nho và lon.'},
  {t:'type',q:'Gõ kết quả',code:`def tong(ds):\n    s = 0\n    for x in ds:\n        s += x\n    return s\n\nprint(tong([2, 4, 6]))`,a:['12'],w:'2 + 4 + 6 = 12.'},
  {t:'mc',q:'In ra gì?',code:`def f(x):\n    return x + 1\n\ndef g(x):\n    return f(x) * 2\n\nprint(g(3))`,o:['8','7','6','4'],a:0,w:'g(3) gọi f(3) = 4, rồi nhân 2 được 8.'},
  {t:'bug',q:'Hàm đếm số chẵn nhưng luôn trả về 0 hoặc 1. Dòng nào sai?',lines:['def dem_chan(ds):','    dem = 0','    for x in ds:','        if x % 2 == 0:','            dem += 1','        return dem'],a:5,w:'return đang nằm trong vòng lặp nên hàm kết thúc ngay sau phần tử đầu. Phải lùi return ra ngang hàng với for.'},
  {t:'mc',q:'Vì sao nên chia chương trình thành các hàm?',o:['Dùng lại được nhiều lần, dễ đọc, dễ sửa lỗi','Để chương trình chạy chậm hơn','Vì không có hàm thì Python không chạy','Để có nhiều dòng code hơn'],a:0,w:'Hàm giúp chia nhỏ bài toán; sửa một chỗ là mọi nơi gọi hàm đều được sửa.'}]}
];
UNITS.forEach((u,i)=>{ if(PY_EXTRA[i]) u.lessons.push(PY_EXTRA[i]); });

const HOA_EXTRA=[
 {deep:1,card:{h:'Tính theo phương trình',p:'Số mol n = m : M. Tỉ lệ số mol các chất bằng tỉ lệ hệ số trong phương trình. Ở điều kiện chuẩn (25 °C, 1 bar), 1 mol khí chiếm 24,79 L.',code:'Zn + 2HCl → ZnCl2 + H2↑\n1 mol Zn → 1 mol H2'},qs:[
  {t:'type',q:'Tính số mol của 13 g Zn (Zn = 65).',a:['0,2','0.2'],w:'n = 13 : 65 = 0,2 mol.'},
  {t:'mc',q:'Cho 0,2 mol Zn tác dụng hết với dung dịch HCl. Thu được bao nhiêu mol H2?',o:['0,2 mol','0,4 mol','0,1 mol','0,8 mol'],a:0,w:'Hệ số của Zn và H2 đều là 1, nên số mol H2 bằng số mol Zn.'},
  {t:'type',q:'Thể tích của 0,2 mol H2 ở điều kiện chuẩn là bao nhiêu lít?',a:['4,958','4.958','4,96','4.96'],w:'V = 0,2 × 24,79 = 4,958 L.'},
  {t:'mc',q:'2Na + 2H2O → 2NaOH + H2. Cho 0,4 mol Na phản ứng hết thì thu được bao nhiêu mol H2?',o:['0,2 mol','0,4 mol','0,8 mol','0,1 mol'],a:0,w:'Tỉ lệ Na : H2 = 2 : 1, nên số mol H2 bằng một nửa số mol Na.'},
  {t:'mc',q:'Khối lượng mol của Fe2O3 là bao nhiêu (Fe = 56, O = 16)?',o:['160 g/mol','72 g/mol','88 g/mol','232 g/mol'],a:0,w:'2 × 56 + 3 × 16 = 160 g/mol.'}]},
 {deep:1,card:{h:'Kim loại trong đời sống',p:'Chọn kim loại theo tính chất: đồng dẫn điện tốt làm dây điện, nhôm nhẹ làm vỏ máy bay, vàng bền và đẹp làm trang sức. Sắt dễ bị gỉ trong không khí ẩm; có thể chống gỉ bằng sơn, mạ, bôi dầu mỡ hoặc dùng thép không gỉ. Tái chế kim loại giúp tiết kiệm tài nguyên.',code:'Fe, Cu + HCl dư → chỉ Fe tan'},qs:[
  {t:'mc',q:'Kim loại nào thường làm lõi dây dẫn điện trong nhà?',o:['Cu','Fe','Pb','Hg'],a:0,w:'Đồng dẫn điện rất tốt, dễ kéo sợi và giá hợp lí.'},
  {t:'mc',q:'Vì sao vàng được dùng làm trang sức?',o:['Bền, không bị gỉ trong không khí và có ánh kim đẹp','Vì giá rẻ','Vì dẫn điện kém','Vì là kim loại nhẹ nhất'],a:0,w:'Vàng rất kém hoạt động (cuối dãy hoạt động) nên giữ được vẻ sáng đẹp lâu dài.'},
  {t:'mc',q:'Cách nào giúp chống gỉ cho đồ dùng bằng sắt?',o:['Sơn, mạ hoặc bôi dầu mỡ','Ngâm trong nước muối','Để nơi ẩm ướt','Thường xuyên làm ướt'],a:0,w:'Lớp sơn, lớp mạ hay dầu mỡ ngăn sắt tiếp xúc với không khí ẩm.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Thép không gỉ (inox) là hợp kim của sắt','Tái chế kim loại giúp tiết kiệm tài nguyên','Nhôm nặng nên không dùng làm vỏ máy bay','Đồng được dùng làm dây điện vì dẫn điện tốt'],a:2,w:'Nhôm và hợp kim nhôm nhẹ, bền nên được dùng nhiều trong ngành hàng không.'},
  {t:'mc',q:'Cho hỗn hợp bột Fe và Cu vào dung dịch HCl dư. Sau phản ứng, chất rắn còn lại là gì?',o:['Cu','Fe','Cả Fe và Cu','Không còn chất rắn'],a:0,w:'Fe đứng trước H nên tan trong HCl; Cu đứng sau H nên không tan.'}]},
 {deep:1,card:{h:'Carbon và Trái Đất nóng lên',p:'Than đá, dầu mỏ, khí thiên nhiên là nhiên liệu hoá thạch, không tái tạo. Đốt chúng thải CO2, làm tăng hiệu ứng nhà kính và Trái Đất nóng lên. Trong chu trình carbon, cây xanh hấp thụ CO2 qua quang hợp; hô hấp và đốt cháy thải CO2 trở lại.',code:'C + O2 →{t°} CO2\nCO2 + H2O →{ánh sáng, diệp lục} chất hữu cơ + O2'},qs:[
  {t:'mc',q:'Khí nào là nguyên nhân chính gây hiệu ứng nhà kính?',o:['CO2','O2','N2','H2'],a:0,w:'CO2 giữ nhiệt trong khí quyển; lượng CO2 tăng làm Trái Đất nóng lên.'},
  {t:'mc',q:'Quá trình nào lấy CO2 ra khỏi không khí?',o:['Quang hợp của cây xanh','Đốt than','Hô hấp của động vật','Núi lửa phun trào'],a:0,w:'Cây xanh dùng CO2 và nước để tạo chất hữu cơ, giải phóng O2.'},
  {t:'mc',q:'Chất đốt nào KHÔNG phải nhiên liệu hoá thạch?',o:['Gỗ củi','Than đá','Dầu mỏ','Khí thiên nhiên'],a:0,w:'Gỗ củi đến từ cây hiện nay, có thể tái tạo; nhiên liệu hoá thạch hình thành qua hàng triệu năm.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Nhiên liệu hoá thạch là nguồn năng lượng không tái tạo','Đốt nhiên liệu hoá thạch làm tăng CO2 trong khí quyển','Trồng rừng làm tăng lượng CO2 trong không khí','Trái Đất nóng lên làm băng tan, nước biển dâng'],a:2,w:'Trồng rừng giúp giảm CO2 vì cây hấp thụ CO2 khi quang hợp.'},
  {t:'mc',q:'Biện pháp nào giúp giảm phát thải CO2?',o:['Dùng năng lượng mặt trời, năng lượng gió','Đốt rơm rạ ngoài đồng','Chặt phá rừng','Dùng thêm nhiều than đá'],a:0,w:'Năng lượng mặt trời, gió không đốt nhiên liệu nên không thải CO2 khi vận hành.'}]},
 {deep:1,card:{h:'Alkane, alkene và dầu mỏ',p:'Alkane có công thức chung CₙH₂ₙ₊₂, chỉ có liên kết đơn. Alkene có công thức chung CₙH₂ₙ, có một liên kết đôi C=C. Dầu mỏ là hỗn hợp nhiều hydrocarbon, được chưng cất phân đoạn thành xăng, dầu hoả, dầu diesel… Khí thiên nhiên chủ yếu là methane.',code:'C3H8 (propane) — alkane\nC3H6 (propene) — alkene'},qs:[
  {t:'mc',q:'Công thức chung của alkane là gì?',o:['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙHₙ'],a:0,w:'Ví dụ CH4 (n = 1), C2H6 (n = 2) đều có số H bằng 2n + 2.'},
  {t:'mc',q:'Chất nào là alkene?',o:['C3H6','C3H8','CH4','C2H6'],a:0,w:'C3H6 có dạng CₙH₂ₙ với n = 3. Ba chất còn lại là alkane.'},
  {t:'mc',q:'Thành phần chính của khí thiên nhiên là gì?',o:['Methane','Ethylene','Hydrogen','Oxygen'],a:0,w:'Khí thiên nhiên chứa chủ yếu methane CH4.'},
  {t:'mc',q:'Người ta tách dầu mỏ thành xăng, dầu hoả, diesel bằng cách nào?',o:['Chưng cất phân đoạn','Điện phân','Lọc qua giấy lọc','Lên men'],a:0,w:'Các thành phần trong dầu mỏ sôi ở nhiệt độ khác nhau nên tách được bằng chưng cất phân đoạn.'},
  {t:'type',q:'Đốt cháy hoàn toàn 1 mol CH4 cần bao nhiêu mol O2?',code:'CH4 + 2O2 →{t°} CO2 + 2H2O',a:['2'],w:'Theo phương trình, tỉ lệ CH4 : O2 = 1 : 2.'}]},
 {deep:1,card:{h:'Phân biệt và vận dụng',p:'Quỳ tím giúp phân biệt acid (hoá đỏ) với rượu (không đổi màu). Độ rượu = thể tích rượu nguyên chất : thể tích dung dịch × 100. Ethyl acetate dùng làm dung môi, tạo hương. Rượu bia gây hại cho gan, thần kinh và là nguyên nhân của nhiều tai nạn.',code:'Độ rượu = V(rượu) : V(dung dịch) × 100'},qs:[
  {t:'mc',q:'Dùng chất nào để phân biệt ethylic alcohol và acetic acid?',o:['Quỳ tím','Nước','Dung dịch bromine','Khí oxygen'],a:0,w:'Acetic acid làm quỳ tím hoá đỏ; ethylic alcohol không làm đổi màu quỳ.'},
  {t:'type',q:'Hoà tan 30 mL ethylic alcohol vào nước được 150 mL dung dịch. Dung dịch có độ rượu bao nhiêu?',a:['20','20°'],w:'30 : 150 × 100 = 20°.'},
  {t:'mc',q:'Ethyl acetate thường được dùng làm gì?',o:['Dung môi, chất tạo hương','Nhiên liệu tên lửa','Phân bón','Thuốc trừ sâu'],a:0,w:'Ethyl acetate có mùi thơm, hoà tan được nhiều chất hữu cơ.'},
  {t:'mc',q:'Lạm dụng rượu bia gây tác hại gì?',o:['Hại gan, thần kinh, dễ gây tai nạn giao thông','Giúp thông minh hơn','Giúp tăng chiều cao','Không ảnh hưởng gì'],a:0,w:'Ethylic alcohol gây tổn thương gan, ức chế thần kinh, làm giảm khả năng phản xạ.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Acetic acid là acid yếu','Giấm có thể làm sạch cặn đá vôi trong ấm','Cả ethylic alcohol và acetic acid đều tác dụng với Na giải phóng H2','Ethylic alcohol tác dụng với CaCO3 giải phóng CO2'],a:3,w:'Chỉ acid mới tác dụng với muối carbonate. Ethylic alcohol không phải acid.'}]},
 {deep:1,card:{h:'Hoá học quanh bữa ăn',p:'Gạo, ngô, khoai giàu tinh bột, nguồn năng lượng chính của cơ thể. Thịt, cá, trứng giàu protein; protein khi cháy có mùi khét như tóc cháy (dùng để nhận biết tơ tằm, len). Túi nilon PE rất khó phân huỷ, cần hạn chế sử dụng.',code:'M(C6H12O6) = 6 × 12 + 12 × 1 + 6 × 16'},qs:[
  {t:'mc',q:'Gạo, ngô, khoai cung cấp chủ yếu chất gì?',o:['Tinh bột','Cellulose','Chất béo','Protein'],a:0,w:'Tinh bột là chất dinh dưỡng chính trong các loại lương thực.'},
  {t:'mc',q:'Vì sao nên hạn chế dùng túi nilon (PE)?',o:['Khó phân huỷ, gây ô nhiễm môi trường lâu dài','Vì quá đắt','Vì dễ tan trong nước','Vì độc khi chạm tay'],a:0,w:'PE cần hàng trăm năm mới phân huỷ, tích tụ trong đất và đại dương.'},
  {t:'mc',q:'Đốt một sợi len, thấy có mùi gì đặc trưng?',o:['Mùi khét như tóc cháy','Mùi thơm hoa quả','Mùi giấm','Không có mùi'],a:0,w:'Len và tơ tằm là protein; protein cháy có mùi khét đặc trưng.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Glucose có nhiều trong quả nho chín','Cellulose là thành phần chính của bông','Tinh bột tan tốt trong nước lạnh','Protein có nhiều trong thịt, cá, trứng'],a:2,w:'Tinh bột không tan trong nước lạnh; trong nước nóng nó tạo thành hồ tinh bột.'},
  {t:'type',q:'Tính khối lượng mol của glucose C6H12O6 (C = 12, H = 1, O = 16).',a:['180'],w:'6 × 12 + 12 × 1 + 6 × 16 = 180 g/mol.'}]}
];
HOA.forEach((u,i)=>{ if(HOA_EXTRA[i]) u.lessons.push(HOA_EXTRA[i]); });

/* ===== Python: luyện chuyên đề (mở sẵn) ===== */
(()=>{
const M=(q,o,w,code)=>({t:'mc',q,o,a:0,w,...(code?{code}:{})});
const Bg=(q,lines,a,w)=>({t:'bug',q,lines,a,w});
const O=(q,lines,w,swap)=>({t:'order',q,lines,w,...(swap?{swap}:{})});
const F=(q,code,bank,a,w)=>({t:'fill',q,code,bank,a,w});
const Y=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const L=(h,p,qs,o={})=>({card:{h,p,...(o.code?{code:o.code}:{}),...(o.k?{k:o.k}:{})},qs,...(o.deep?{deep:1}:{})});
UNITS.push(
{free:1,t:'Chuyên đề: thuật toán cơ bản',s:'tổng, đếm, max – min, số học, sắp xếp',c:'#2B72D6',gl:'algo',lessons:[
 L('Tổng, đếm, trung bình','Mẫu tích luỹ: khởi tạo biến (tong = 0, dem = 0) trước vòng lặp; trong vòng lặp cộng dồn hoặc đếm khi thoả điều kiện; in sau vòng lặp. Trung bình = tổng / số lượng.',[
  Y('Gõ kết quả',['20'],'2 + 4 + 6 + 8 = 20.',`tong = 0\nfor x in [2, 4, 6, 8]:\n    tong += x\nprint(tong)`),
  Y('Gõ kết quả',['3'],'Các số chia hết cho 3: 3, 6, 9.',`dem = 0\nfor i in range(1, 11):\n    if i % 3 == 0:\n        dem += 1\nprint(dem)`),
  M('In ra gì?',['7.5','7','8','30'],'Tổng 30, có 4 phần tử: 30 / 4 = 7.5.',`ds = [6, 9, 7, 8]\nprint(sum(ds) / len(ds))`),
  O('Sắp xếp để đếm số chẵn trong danh sách',['ds = [3, 8, 2, 7, 4]','dem = 0','for x in ds:','    if x % 2 == 0:','        dem += 1','print(dem)'],'Khởi tạo, duyệt, kiểm tra điều kiện, đếm, in.',[[0,1]]),
  Bg('Muốn tính tổng 1 + 2 + … + 10 nhưng kết quả sai. Dòng nào sai?',['tong = 0','for i in range(1, 10):','    tong += i','print(tong)'],1,'range(1, 10) dừng ở 9. Phải là range(1, 11).')]),
 L('Tìm lớn nhất, nhỏ nhất và vị trí','Gán giá trị đầu tiên làm "ứng viên", duyệt các phần tử còn lại, gặp phần tử tốt hơn thì cập nhật. Muốn biết vị trí, duyệt bằng chỉ số i.',[
  Y('Gõ kết quả',['2'],'Nhỏ nhất là 2.',`ds = [5, 2, 9, 4]\nnho = ds[0]\nfor x in ds:\n    if x < nho:\n        nho = x\nprint(nho)`),
  Y('Gõ kết quả (vị trí của số lớn nhất)',['2'],'Số lớn nhất 9 ở chỉ số 2.',`ds = [5, 2, 9, 4]\nvt = 0\nfor i in range(len(ds)):\n    if ds[i] > ds[vt]:\n        vt = i\nprint(vt)`),
  M('In ra gì?',['9 2','2 9','9 4','5 2'],'max và min có sẵn trong Python.',`ds = [5, 2, 9, 4]\nprint(max(ds), min(ds))`),
  Bg('Muốn tìm số lớn nhất nhưng với ds = [-3, -8, -1] lại in ra 0. Dòng nào sai?',['ds = [-3, -8, -1]','lon = 0','for x in ds:','    if x > lon:','        lon = x','print(lon)'],1,'Khởi tạo lon = 0 sai khi mọi số đều âm. Hãy dùng lon = ds[0].'),
  M('In ra gì?',['1','0','3','2'],'ds.index(x) trả về vị trí đầu tiên của x.',`ds = [4, 7, 7, 1]\nprint(ds.index(7))`)]),
 L('Số học: ước, số nguyên tố, UCLN','Ước của n: các số i (1 ≤ i ≤ n) mà n % i == 0. Số nguyên tố: lớn hơn 1, chỉ có hai ước là 1 và chính nó; chỉ cần thử ước từ 2 đến căn bậc hai của n. UCLN dùng thuật toán Euclid; BCNN = a × b // UCLN.',[
  Y('Gõ kết quả',['1 2 3 6'],'Các ước của 6.',`n = 6\nfor i in range(1, n + 1):\n    if n % i == 0:\n        print(i, end=" ")`),
  M('Với n = 9, đoạn code in ra gì?',['False','True','3','9'],'9 chia hết cho 3 nên không phải số nguyên tố.',`n = 9\nnt = n > 1\nfor i in range(2, int(n ** 0.5) + 1):\n    if n % i == 0:\n        nt = False\nprint(nt)`),
  Y('Gõ kết quả',['6'],'UCLN(12, 18) = 6.',`import math\nprint(math.gcd(12, 18))`),
  Y('Gõ kết quả (BCNN)',['36'],'12 × 18 // 6 = 36.',`a, b = 12, 18\nimport math\nprint(a * b // math.gcd(a, b))`),
  M('Vì sao chỉ cần thử ước đến căn bậc hai của n?',['Nếu n có ước lớn hơn căn n thì cũng có ước tương ứng nhỏ hơn căn n','Vì căn n luôn là số nguyên tố','Để code ngắn hơn','Vì Python bắt buộc'],'Ước đi theo cặp i × (n // i) = n.')],{deep:1}),
 L('Sắp xếp và tìm kiếm','sorted(ds) trả về danh sách mới đã sắp xếp; ds.sort() sắp xếp tại chỗ; reverse=True để giảm dần. Tìm kiếm tuần tự: duyệt từng phần tử, gặp thì dừng (break). Sắp xếp nổi bọt: đổi chỗ hai phần tử kề nhau nếu sai thứ tự, lặp đến khi xong.',[
  M('In ra gì?',['[9, 5, 2]','[2, 5, 9]','[5, 2, 9]','None'],'reverse=True: giảm dần.',`print(sorted([5, 2, 9], reverse=True))`),
  M('In ra gì?',['[3, 1, 2] [1, 2, 3]','[1, 2, 3] [1, 2, 3]','[3, 1, 2] [3, 1, 2]','None [1, 2, 3]'],'sorted không thay đổi danh sách gốc.',`a = [3, 1, 2]\nb = sorted(a)\nprint(a, b)`),
  Y('Gõ kết quả',['co'],'Gặp 7 thì in "co" và dừng.',`ds = [4, 7, 1]\nfor x in ds:\n    if x == 7:\n        print("co")\n        break`),
  O('Sắp xếp một lượt đổi chỗ của sắp xếp nổi bọt',['for i in range(len(ds) - 1):','    if ds[i] > ds[i + 1]:','        ds[i], ds[i + 1] = ds[i + 1], ds[i]'],'Mỗi lượt đẩy phần tử lớn nhất về cuối.'),
  M('Sau một lượt nổi bọt trên [4, 3, 1], danh sách thành gì?',['[3, 1, 4]','[1, 3, 4]','[4, 1, 3]','[3, 4, 1]'],'(4,3) đổi → [3,4,1]; (4,1) đổi → [3,1,4].')],{k:'Luyện đề'})]},
{free:1,t:'Chuyên đề: xâu ký tự',s:'chỉ số, cắt lát, phương thức, bài toán xâu',c:'#C93D72',gl:'"abc"',lessons:[
 L('Chỉ số và cắt lát','Xâu giống danh sách ký tự: s[0] là ký tự đầu, s[-1] là ký tự cuối, len(s) là độ dài, s[a:b] cắt từ a đến trước b, s[::-1] đảo ngược. Xâu không sửa trực tiếp được (s[0] = "x" báo lỗi).',[
  M('In ra gì?',['P n','P o','y n','Báo lỗi'],'s[0] = "P", s[-1] = "n".',`s = "Python"\nprint(s[0], s[-1])`),
  Y('Gõ kết quả',['6'],'"Python" có 6 ký tự.',`print(len("Python"))`),
  Y('Gõ kết quả',['yth'],'Từ chỉ số 1 đến trước 4.',`s = "Python"\nprint(s[1:4])`),
  M('Chuyện gì xảy ra?',['Báo lỗi TypeError','In ra "Jython"','In ra "J"','Không có gì'],'Xâu là bất biến; muốn đổi phải tạo xâu mới: "J" + s[1:].',`s = "Python"\ns[0] = "J"`),
  Y('Gõ kết quả',['olleh'],'Đảo ngược xâu.',`print("hello"[::-1])`)]),
 L('Các phương thức xâu','upper(), lower(): đổi hoa – thường. strip(): bỏ dấu cách hai đầu. split(): tách thành danh sách từ. " ".join(ds): ghép lại. replace(a, b): thay thế. count(x): đếm. Toán tử in: kiểm tra xâu con.',[
  Y('Gõ kết quả',['HA NOI'],'upper() đổi toàn bộ thành chữ hoa.',`print("ha noi".upper())`),
  M('In ra gì?',["['toi', 'hoc', 'python']","toi hoc python","['toi hoc python']","3"],'split() tách theo dấu cách.',`print("toi hoc python".split())`),
  Y('Gõ kết quả',['a-b-c'],'join ghép các phần tử bằng xâu "-".',`print("-".join(["a", "b", "c"]))`),
  Y('Gõ kết quả',['3'],'"banana" có 3 chữ a.',`print("banana".count("a"))`),
  M('In ra gì?',['meo meo','cho cho','meo cho','Báo lỗi'],'replace thay mọi "cho" bằng "meo".',`print("cho cho".replace("cho", "meo"))`)]),
 L('Bài toán xâu','Các bài kinh điển: đếm nguyên âm, đếm từ, kiểm tra xâu đối xứng (palindrome), chuẩn hoá họ tên (viết hoa chữ cái đầu mỗi từ).',[
  Y('Gõ kết quả',['2'],'Các nguyên âm: o, i.',`s = "lop chin"\ndem = 0\nfor c in s:\n    if c in "aeiou":\n        dem += 1\nprint(dem)`),
  Y('Gõ kết quả',['4'],'split() tách được 4 từ.',`print(len("em yeu ha noi".split()))`),
  M('Với s = "level", in ra gì?',['True','False','level','Báo lỗi'],'Xâu đối xứng: đọc xuôi và ngược như nhau.',`s = "level"\nprint(s == s[::-1])`),
  Y('Gõ kết quả',['Nguyen Van An'],'title() viết hoa chữ cái đầu mỗi từ; strip() bỏ dấu cách thừa hai đầu.',`print("  nguyen van an ".strip().title())`),
  O('Sắp xếp chương trình đếm số từ trong câu nhập vào',['s = input()','tu = s.split()','print(len(tu))'],'Nhập, tách, đếm.')],{k:'Luyện đề'})]}
);
})();

/* ===== Hoá học: luyện chuyên đề (mở sẵn) ===== */
(()=>{
const M=(q,o,w,code)=>({t:'mc',q,o,a:0,w,...(code?{code}:{})});
const Bg=(q,lines,a,w)=>({t:'bug',q,lines,a,w});
const O=(q,lines,w)=>({t:'order',q,lines,w});
const F=(q,code,bank,a,w)=>({t:'fill',q,code,bank,a,w});
const Y=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const Bal=(r,p,a,w,o={})=>({t:'bal',q:o.q||'Cân bằng phương trình hoá học',r,p,a,w,...(o.cond?{cond:o.cond}:{}),...(o.rev?{rev:1}:{})});
const L=(h,p,qs,o={})=>({card:{h,p,...(o.code?{code:o.code}:{}),...(o.k?{k:o.k}:{})},qs,...(o.deep?{deep:1}:{})});

HOA.push(
{free:1,t:'Cân bằng PTHH: nền tảng',s:'hệ số, hoá trị, đếm nguyên tử, chẵn – lẻ, nhóm nguyên tử',c:'#1D8F84',gl:'aA + bB',lessons:[
 L('Vì sao phải cân bằng?','Định luật bảo toàn khối lượng: trong phản ứng, nguyên tử không mất đi cũng không sinh ra, chỉ liên kết giữa chúng thay đổi. Vì vậy số nguyên tử mỗi nguyên tố ở hai vế phải bằng nhau. Cân bằng là chọn hệ số đặt trước công thức. Ba quy tắc vàng: chỉ thay hệ số, KHÔNG sửa chỉ số; hệ số là số nguyên dương nhỏ nhất (tối giản); hệ số 1 không viết.',[
  M('Trong "3H2O", số 3 là gì?',['Hệ số (số phân tử H2O)','Chỉ số','Hoá trị','Số mol O'],'Số đứng trước công thức là hệ số; số nhỏ đứng sau kí hiệu là chỉ số.'),
  M('"3H2O" chứa bao nhiêu nguyên tử H?',['6','5','3','2'],'Hệ số × chỉ số = 3 × 2 = 6.'),
  Y('"2Al2(SO4)3" chứa bao nhiêu nguyên tử O? Gõ số.',['24'],'2 × 3 × 4 = 24. Chỉ số ngoài ngoặc nhân với mọi nguyên tử trong ngoặc.'),
  Bg('Cân bằng H2 + O2 → H2O. Chạm vào cách làm SAI',['Đặt hệ số: 2H2 + O2 → 2H2O','Sửa thành H2 + O2 → H2O2 cho đủ O','Đếm nguyên tử H và O ở hai vế trước khi chọn hệ số','Kiểm tra lại hệ số đã tối giản chưa'],1,'Sửa chỉ số biến H2O thành chất khác (H2O2). Chỉ được thay hệ số.'),
  M('4Fe + 6Cl2 → 4FeCl3 đã đủ nguyên tử hai vế nhưng vẫn chưa đạt. Vì sao?',['Hệ số chưa tối giản (chia hết cho 2 → 2, 3, 2)','Sai công thức FeCl3','Thiếu điều kiện','Fe không phản ứng với Cl2'],'Hệ số phải là bộ số nguyên nhỏ nhất.'),
  M('Vì sao phải cân bằng phương trình hoá học?',['Để tuân theo định luật bảo toàn khối lượng','Để phương trình đẹp hơn','Để phản ứng xảy ra nhanh hơn','Để tạo thêm sản phẩm'],'Số nguyên tử mỗi nguyên tố được bảo toàn.')],{code:'2H2 + O2 →{t°} 2H2O\n(2 đứng trước: hệ số · 2 đứng sau H: chỉ số)'}),
 L('Viết đúng công thức trước khi cân bằng','Cân bằng chỉ có nghĩa khi công thức đúng. Hoá trị thường gặp: I – H, Na, K, Ag, Cl (trong muối chloride), nhóm OH, NO3; II – O, Mg, Ca, Ba, Zn, Cu, nhóm SO4, CO3; III – Al, nhóm PO4; Fe có hoá trị II hoặc III. Quy tắc: tích hoá trị × chỉ số của hai thành phần bằng nhau; mẹo "chéo hoá trị" rồi rút gọn.',[
  M('Công thức của aluminium oxide là gì?',['Al2O3','AlO','Al3O2','AlO3'],'Al(III), O(II): chéo hoá trị → Al2O3.'),
  M('Công thức của calcium phosphate là gì?',['Ca3(PO4)2','CaPO4','Ca2(PO4)3','Ca(PO4)2'],'Ca(II), PO4(III): chéo → Ca3(PO4)2.'),
  F('Hoàn thành công thức iron(III) hydroxide','Fe(___)3',['OH','O','H2O','O2'],['OH'],'Fe(III) kết hợp với 3 nhóm OH(I).'),
  M('Công thức của sodium sulfate là gì?',['Na2SO4','NaSO4','Na(SO4)2','Na3SO4'],'Na(I), SO4(II) → Na2SO4.'),
  Bg('Chạm vào công thức SAI',['NaCl','CaCl2','AlCl2','FeCl3'],2,'Al hoá trị III nên phải là AlCl3.')],{code:'Al(III) + SO4(II) → Al2(SO4)3\nFe(III) + O(II) → Fe2O3'}),
 L('Phương pháp đếm nguyên tử','Cách làm: (1) viết sơ đồ đúng công thức; (2) đếm nguyên tử từng nguyên tố hai vế; (3) bắt đầu từ nguyên tố có trong ít chất nhất hoặc chất có nhiều nguyên tử nhất, để H và O sau cùng; (4) đặt hệ số rồi đếm lại; (5) kiểm tra tối giản. Bảng đếm bên dưới phương trình sẽ báo nguyên tố nào đã cân.',[
  Bal(['H2','Cl2'],['HCl'],[1,1,2],'Vế phải cần 2 nguyên tử H và 2 Cl → 2HCl.',{cond:'ánh sáng'}),
  Bal(['Mg','O2'],['MgO'],[2,1,2],'O: 2 bên trái → 2MgO → cần 2Mg.',{cond:'t°'}),
  Bal(['Zn','HCl'],['ZnCl2','H2'],[1,2,1,1],'ZnCl2 có 2 Cl → 2HCl; H tự cân bằng với H2.'),
  Bal(['Na','Cl2'],['NaCl'],[2,1,2],'Cl2 có 2 Cl → 2NaCl → 2Na.',{cond:'t°'}),
  O('Sắp xếp các bước cân bằng theo phương pháp đếm nguyên tử',['Viết sơ đồ phản ứng với công thức đúng','Đếm số nguyên tử mỗi nguyên tố ở hai vế','Đặt hệ số, bắt đầu từ nguyên tố khó, để H và O sau','Đếm lại toàn bộ, kiểm tra hệ số tối giản'],'Bước cuối cùng luôn là kiểm tra lại.')]),
 L('Phương pháp chẵn – lẻ','Khi một nguyên tố có số nguyên tử lẻ ở vế này nhưng chẵn ở vế kia (hay gặp với O2, H2, Cl2), hãy đặt hệ số 2 trước chất chứa số lẻ để làm chẵn, rồi cân bằng tiếp. Ví dụ Al + O2 → Al2O3: O lẻ (3) ở vế phải → 2Al2O3 (6 O) → 3O2 → 4Al.',[
  M('Cân bằng Al + O2 → Al2O3, bước đầu tiên theo phương pháp chẵn – lẻ là gì?',['Đặt 2 trước Al2O3 để số O thành chẵn','Đặt 2 trước Al','Sửa O2 thành O3','Đặt 3 trước Al'],'Làm chẵn số O ở vế phải trước.'),
  Bal(['Al','O2'],['Al2O3'],[4,3,2],'2Al2O3 có 6 O → 3O2; có 4 Al → 4Al.',{cond:'t°'}),
  Bal(['P','O2'],['P2O5'],[4,5,2],'O lẻ (5) → 2P2O5 (10 O) → 5O2 → 4P.',{cond:'t°'}),
  Bal(['Na','H2O'],['NaOH','H2'],[2,2,2,1],'H2 có 2 H, NaOH + H2O… đặt 2NaOH, 2H2O, 2Na rồi kiểm tra H: 4 = 2 + 2.'),
  Bal(['Fe','Cl2'],['FeCl3'],[2,3,2],'Cl lẻ (3) → 2FeCl3 (6 Cl) → 3Cl2 → 2Fe.',{cond:'t°'}),
  Bal(['KClO3'],['KCl','O2'],[2,2,3],'O lẻ (3) ở KClO3 → 2KClO3 (6 O) → 3O2, rồi 2KCl.',{cond:'t°, MnO2'})],{code:'Al + O2 → Al2O3\nO: 2 (chẵn)  |  3 (lẻ) → đặt 2Al2O3'}),
 L('Cân bằng theo nhóm nguyên tử','Trong phản ứng trao đổi, thế, các nhóm như SO4, NO3, PO4, CO3, OH thường giữ nguyên. Hãy coi cả nhóm như một "khối" và đếm theo khối, sẽ nhanh và ít nhầm hơn đếm từng nguyên tử O.',[
  M('Trong BaCl2 + Na2SO4 → BaSO4 + NaCl, nhóm nào giữ nguyên?',['SO4','Cl2','Na2','BaCl'],'Nhóm SO4 chuyển nguyên vẹn từ Na2SO4 sang BaSO4.'),
  Bal(['Al','H2SO4'],['Al2(SO4)3','H2'],[2,3,1,3],'3 nhóm SO4 → 3H2SO4 → 6 H → 3H2; 2 Al → 2Al.'),
  Bal(['NaOH','H2SO4'],['Na2SO4','H2O'],[2,1,1,2],'2Na → 2NaOH; 2 nhóm OH + 2 H của acid tạo 2H2O.'),
  Bal(['Fe2(SO4)3','NaOH'],['Fe(OH)3','Na2SO4'],[1,6,2,3],'3 SO4 → 3Na2SO4 → 6NaOH → 6 OH → 2Fe(OH)3.'),
  Bal(['Ca(OH)2','H3PO4'],['Ca3(PO4)2','H2O'],[3,2,1,6],'3 Ca → 3Ca(OH)2; 2 PO4 → 2H3PO4; 6 OH + 6 H → 6H2O.'),
  Bal(['Cu','AgNO3'],['Cu(NO3)2','Ag'],[1,2,1,2],'2 nhóm NO3 → 2AgNO3 → 2Ag.')],{code:'Al + H2SO4 → Al2(SO4)3 + H2\nđếm theo khối: SO4 trái 1 | phải 3 → 3H2SO4'})]},

{free:1,t:'Cân bằng PTHH: các loại phản ứng',s:'kim loại, acid, base, muối, đốt cháy, nhiệt phân',c:'#2E7FC1',gl:'→',lessons:[
 L('Kim loại, phi kim với oxygen','Phản ứng hoá hợp với O2 và Cl2: thường dùng phương pháp chẵn – lẻ. Nhớ sản phẩm đặc biệt: sắt cháy trong oxygen tạo Fe3O4; sắt tác dụng với chlorine tạo FeCl3.',[
  M('Sắt cháy trong oxygen tạo ra chất nào?',['Fe3O4','FeO','Fe2O3','FeO2'],'Fe3O4 (oxide sắt từ).'),
  Bal(['Fe','O2'],['Fe3O4'],[3,2,1],'Fe3O4 có 3 Fe, 4 O → 3Fe, 2O2.',{cond:'t°'}),
  Bal(['Al','Cl2'],['AlCl3'],[2,3,2],'Cl lẻ (3) → 2AlCl3 → 3Cl2 → 2Al.',{cond:'t°'}),
  Bal(['Na','O2'],['Na2O'],[4,1,2],'O: 2 → 2Na2O → 4Na.',{cond:'t°'}),
  Bal(['Cu','O2'],['CuO'],[2,1,2],'O: 2 → 2CuO → 2Cu.',{cond:'t°'}),
  Bal(['C','O2'],['CO'],[2,1,2],'Khi thiếu oxygen, carbon cháy tạo CO: O2 có 2 O → 2CO → 2C.',{cond:'t°'})]),
 L('Acid với kim loại, oxide, base','Kim loại + acid → muối + H2. Oxide base + acid → muối + nước. Base + acid → muối + nước (trung hoà): mỗi H của acid gặp một OH của base tạo một H2O.',[
  Bal(['Fe','HCl'],['FeCl2','H2'],[1,2,1,1],'FeCl2 có 2 Cl → 2HCl.'),
  Bal(['Al','HCl'],['AlCl3','H2'],[2,6,2,3],'H lẻ chẵn: AlCl3 có 3 Cl → nếu 2AlCl3 thì 6HCl → 3H2 → 2Al.'),
  Bal(['Fe2O3','HCl'],['FeCl3','H2O'],[1,6,2,3],'2 Fe → 2FeCl3 → 6 Cl → 6HCl → 6 H → 3H2O; O: 3 = 3.'),
  Bal(['Ba(OH)2','H2SO4'],['BaSO4','H2O'],[1,1,1,2],'2 OH + 2 H → 2H2O.'),
  Bal(['Al(OH)3','HCl'],['AlCl3','H2O'],[1,3,1,3],'3 OH cần 3 HCl, tạo 3H2O.'),
  Bal(['Fe3O4','HCl'],['FeCl2','FeCl3','H2O'],[1,8,1,2,4],'Fe3O4 = FeO.Fe2O3 → 1FeCl2 + 2FeCl3; Cl: 2 + 6 = 8 → 8HCl; 8 H → 4H2O; O: 4 = 4.',{q:'Thử thách: cân bằng phương trình'})]),
 L('Muối với acid, base, muối','Phản ứng trao đổi: các thành phần đổi chỗ cho nhau. Đếm theo nhóm (CO3, SO4, NO3, OH) và theo kim loại trước, H và O sau. Muối carbonate + acid tạo CO2 và H2O.',[
  Bal(['CaCO3','HCl'],['CaCl2','CO2','H2O'],[1,2,1,1,1],'CaCl2 có 2 Cl → 2HCl → 2 H → H2O.'),
  Bal(['Na2CO3','HCl'],['NaCl','CO2','H2O'],[1,2,2,1,1],'2 Na → 2NaCl → 2HCl.'),
  Bal(['CuSO4','NaOH'],['Cu(OH)2','Na2SO4'],[1,2,1,1],'Cu(OH)2 có 2 OH → 2NaOH.'),
  Bal(['FeCl3','NaOH'],['Fe(OH)3','NaCl'],[1,3,1,3],'Fe(OH)3 có 3 OH → 3NaOH → 3NaCl.'),
  Bal(['AgNO3','NaCl'],['AgCl','NaNO3'],[1,1,1,1],'Mọi hệ số đều bằng 1 (đã cân bằng sẵn).'),
  Bal(['BaCl2','Na2SO4'],['BaSO4','NaCl'],[1,1,1,2],'2 Na, 2 Cl → 2NaCl.')]),
 L('Đốt cháy chất hữu cơ','CxHy + O2 → CO2 + H2O. Thứ tự: cân C trước, rồi H, cuối cùng O (vì O2 chỉ có O). Nếu O2 cần hệ số lẻ hoặc phân số, nhân đôi toàn bộ. Công thức nhanh: 1 phân tử CxHy cần (x + y/4) O2; 1 phân tử CxHyOz cần (x + y/4 − z/2) O2.',[
  Bal(['CH4','O2'],['CO2','H2O'],[1,2,1,2],'C: 1CO2; H: 4 → 2H2O; O: 2 + 2 = 4 → 2O2.',{cond:'t°'}),
  Bal(['C2H4','O2'],['CO2','H2O'],[1,3,2,2],'C: 2CO2; H: 4 → 2H2O; O: 4 + 2 = 6 → 3O2.',{cond:'t°'}),
  Bal(['C2H2','O2'],['CO2','H2O'],[2,5,4,2],'C2H2 + 5/2 O2 → 2CO2 + H2O, nhân 2 cả phương trình.',{cond:'t°'}),
  Bal(['C3H8','O2'],['CO2','H2O'],[1,5,3,4],'x + y/4 = 3 + 2 = 5 O2.',{cond:'t°'}),
  Bal(['C2H5OH','O2'],['CO2','H2O'],[1,3,2,3],'C2H6O: x + y/4 − z/2 = 2 + 1,5 − 0,5 = 3 O2.',{cond:'t°'}),
  Bal(['C4H10','O2'],['CO2','H2O'],[2,13,8,10],'4 + 10/4 = 6,5 O2 → nhân 2: 2C4H10 + 13O2.',{cond:'t°'})],{code:'CxHy + (x + y/4)O2 → xCO2 + (y/2)H2O'}),
 L('Nhiệt phân, điện phân, lên men, phản ứng của acid hữu cơ','Phản ứng phân huỷ một chất thành nhiều chất: cân bằng từ chất phân huỷ. Ghi đúng điều kiện trên mũi tên: t° (nhiệt độ), điện phân nóng chảy, men rượu, xúc tác.',[
  Bal(['Al2O3'],['Al','O2'],[2,4,3],'O lẻ (3) → 2Al2O3 (6 O) → 3O2, 4Al.',{cond:'điện phân nóng chảy'}),
  Bal(['C6H12O6'],['C2H5OH','CO2'],[1,2,2],'6 C chia cho 2C2H5OH (4 C) + 2CO2 (2 C).',{cond:'men rượu'}),
  Bal(['KMnO4'],['K2MnO4','MnO2','O2'],[2,1,1,1],'K2MnO4 có 2 K → 2KMnO4; Mn: 2 = 1 + 1; O: 8 = 4 + 2 + 2.',{cond:'t°'}),
  Bal(['Fe(OH)3'],['Fe2O3','H2O'],[2,1,3],'Fe2O3 có 2 Fe → 2Fe(OH)3 → 6 H → 3H2O.',{cond:'t°'}),
  Bal(['NaHCO3'],['Na2CO3','CO2','H2O'],[2,1,1,1],'Na2CO3 có 2 Na → 2NaHCO3.',{cond:'t°'}),
  Bal(['CH3COOH','Na'],['CH3COONa','H2'],[2,2,2,1],'H2 có 2 H → 2 nhóm –COOH nhường H → 2CH3COOH, 2Na.')])]},

{free:1,t:'Cân bằng PTHH: nâng cao',s:'đại số, hệ số phân số, thăng bằng electron',c:'#7A4FC2',gl:'e⁻',lessons:[
 L('Phương pháp đại số','Dùng khi đoán hệ số khó. Đặt hệ số là a, b, c, d…; với mỗi nguyên tố lập một phương trình (số nguyên tử vế trái = vế phải); cho một ẩn bằng 1, giải hệ, rồi nhân để được số nguyên tối giản.',[
  M('Với aFe3O4 + bHCl → cFeCl2 + dFeCl3 + eH2O, phương trình "3a = c + d" bảo toàn nguyên tố nào?',['Fe','O','H','Cl'],'Mỗi Fe3O4 có 3 Fe; vế phải Fe nằm trong FeCl2 và FeCl3.'),
  Y('Bảo toàn O: 4a = e. Chọn a = 1 thì e bằng bao nhiêu?',['4'],'4 × 1 = e.'),
  Y('Bảo toàn H: b = 2e. Với e = 4 thì b bằng bao nhiêu?',['8'],'b = 2 × 4 = 8.'),
  Bal(['Fe3O4','HCl'],['FeCl2','FeCl3','H2O'],[1,8,1,2,4],'Giải tiếp: c + d = 3, 2c + 3d = 8 → c = 1, d = 2.'),
  M('Ưu điểm của phương pháp đại số là gì?',['Áp dụng được cho phương trình phức tạp khi không đoán được hệ số','Không cần biết công thức','Nhanh nhất với mọi phương trình','Không cần kiểm tra lại'],'Với phương trình đơn giản, đếm nguyên tử vẫn nhanh hơn.')],{code:'aFe3O4 + bHCl → cFeCl2 + dFeCl3 + eH2O\nFe: 3a = c + d   O: 4a = e\nH: b = 2e        Cl: b = 2c + 3d'}),
 L('Hệ số phân số rồi nhân lên','Mẹo nhanh cho phản ứng đốt cháy: cho phép đặt hệ số phân số trước O2 (ví dụ 7/2), cân bằng xong thì nhân toàn bộ với mẫu số để được số nguyên.',[
  Y('Đốt 1 phân tử C2H2 cần bao nhiêu phân tử O2 (viết dạng phân số)?',['5/2','2,5','2.5'],'C2H2 + 5/2 O2 → 2CO2 + H2O.'),
  Bal(['C2H6','O2'],['CO2','H2O'],[2,7,4,6],'C2H6 + 7/2 O2 → 2CO2 + 3H2O, nhân 2.',{cond:'t°'}),
  Bal(['C6H6','O2'],['CO2','H2O'],[2,15,12,6],'C6H6 + 15/2 O2 → 6CO2 + 3H2O, nhân 2.',{cond:'t°'}),
  Bal(['CH3COOH','O2'],['CO2','H2O'],[1,2,2,2],'C2H4O2: 2 + 1 − 1 = 2 O2.',{cond:'t°'}),
  M('Sau khi có C2H6 + 7/2 O2 → 2CO2 + 3H2O, cần làm gì?',['Nhân tất cả hệ số với 2','Bỏ phân số đi','Làm tròn 7/2 thành 4','Chia tất cả cho 2'],'Được 2C2H6 + 7O2 → 4CO2 + 6H2O.')],{code:'C2H6 + 7/2 O2 → 2CO2 + 3H2O\n×2 → 2C2H6 + 7O2 → 4CO2 + 6H2O'}),
 L('Thăng bằng electron (chuẩn bị lớp 10)','Với phản ứng oxi hoá – khử: (1) xác định số oxi hoá thay đổi; (2) viết quá trình nhường và nhận electron; (3) nhân hệ số để số e nhường = số e nhận; (4) đặt hệ số vào phương trình, cân bằng các nguyên tố còn lại, H và O sau cùng.',[
  M('Trong Cu + HNO3 → Cu(NO3)2 + NO + H2O, mỗi nguyên tử Cu nhường bao nhiêu electron?',['2','1','3','5'],'Cu⁰ → Cu⁺² + 2e.',),
  M('N⁺⁵ (trong HNO3) chuyển thành N⁺² (trong NO) nhận bao nhiêu electron?',['3','2','5','1'],'Từ +5 xuống +2: nhận 3e.'),
  M('Để số e nhường bằng số e nhận, tỉ lệ Cu : NO là bao nhiêu?',['3 : 2','2 : 3','1 : 1','1 : 2'],'3 × 2e = 2 × 3e = 6e.'),
  Bal(['Cu','HNO3'],['Cu(NO3)2','NO','H2O'],[3,8,3,2,4],'3Cu, 2NO; N: 6 (trong muối) + 2 = 8HNO3; H: 8 → 4H2O.',{q:'Cân bằng (HNO3 loãng)'}),
  Bal(['Cu','H2SO4'],['CuSO4','SO2','H2O'],[1,2,1,1,2],'Cu nhường 2e, S⁺⁶ → S⁺⁴ nhận 2e → tỉ lệ 1 : 1; S: 1 + 1 = 2H2SO4.',{q:'Cân bằng (H2SO4 đặc, nóng)'}),
  Bal(['MnO2','HCl'],['MnCl2','Cl2','H2O'],[1,4,1,1,2],'Mn⁺⁴ → Mn⁺² nhận 2e; 2Cl⁻ → Cl2 nhường 2e; Cl: 2 + 2 = 4HCl.',{q:'Cân bằng (điều chế chlorine)',cond:'t°'})],{code:'Cu⁰ → Cu⁺² + 2e   | × 3\nN⁺⁵ + 3e → N⁺²   | × 2\n3Cu + 8HNO3 → 3Cu(NO3)2 + 2NO + 4H2O',deep:1}),
 L('Luyện thăng bằng electron','Nhớ kiểm tra lại cả phần nguyên tố không đổi số oxi hoá (ví dụ N trong muối nitrate, S trong muối sulfate) khi tính tổng hệ số của acid.',[
  Bal(['Fe','H2SO4'],['Fe2(SO4)3','SO2','H2O'],[2,6,1,3,6],'2Fe nhường 6e, 3S nhận 6e; S: 3 (muối) + 3 (SO2) = 6H2SO4.',{q:'Cân bằng (H2SO4 đặc, nóng)'}),
  Bal(['Al','HNO3'],['Al(NO3)3','NO','H2O'],[1,4,1,1,2],'Al nhường 3e, N⁺⁵ → N⁺² nhận 3e: tỉ lệ 1 : 1; N: 3 + 1 = 4.',{q:'Cân bằng (HNO3 loãng)'}),
  Bal(['Cu','HNO3'],['Cu(NO3)2','NO2','H2O'],[1,4,1,2,2],'Cu nhường 2e, mỗi N⁺⁵ → N⁺⁴ nhận 1e → 2NO2; N: 2 + 2 = 4.',{q:'Cân bằng (HNO3 đặc)'}),
  Bal(['Mg','HNO3'],['Mg(NO3)2','N2O','H2O'],[4,10,4,1,5],'4Mg nhường 8e; 2N⁺⁵ → N2O (N⁺¹) nhận 8e; N: 8 + 2 = 10.',{q:'Thử thách: cân bằng'}),
  Bal(['KMnO4','HCl'],['KCl','MnCl2','Cl2','H2O'],[2,16,2,2,5,8],'2Mn nhận 10e, 10Cl⁻ → 5Cl2 nhường 10e; Cl: 2 + 4 + 10 = 16.',{q:'Thử thách: cân bằng'})],{deep:1,k:'Luyện đề'}),
 L('Kiểm tra, sửa lỗi và tổng hợp','Thói quen tốt: cân xong luôn đếm lại từng nguyên tố, kiểm tra hệ số tối giản, công thức đúng và điều kiện phản ứng.',[
  Bg('Chạm vào phương trình CHƯA cân bằng',['2Mg + O2 → 2MgO','Fe + 2HCl → FeCl2 + H2','Al + 3HCl → AlCl3 + H2','CH4 + 2O2 → CO2 + 2H2O'],2,'H: 3 bên trái, 2 bên phải. Đúng là 2Al + 6HCl → 2AlCl3 + 3H2.'),
  Bg('Chạm vào cách sửa SAI cho Na + O2 → Na2O',['4Na + O2 → 2Na2O','Na + O2 → NaO2','Đếm O: 2 bên trái nên cần 2Na2O','Đếm lại Na: 4 = 4'],1,'Đổi Na2O thành NaO2 là sửa chỉ số, tạo ra công thức khác.'),
  Bal(['Fe2O3','CO'],['Fe','CO2'],[1,3,2,3],'Mỗi CO lấy 1 O: 3 O của Fe2O3 cần 3CO → 3CO2, 2Fe.',{cond:'t°'}),
  Bal(['Fe(OH)2','O2','H2O'],['Fe(OH)3'],[4,1,2,4],'Fe: 4 → 4Fe(OH)3 (12 H, 12 O); 4Fe(OH)2 có 8 H, 8 O → thêm 2H2O (4 H, 2 O) và O2 (2 O).',{q:'Thử thách: cân bằng'}),
  Bal(['C2H5OH','Na'],['C2H5ONa','H2'],[2,2,2,1],'H2 cần 2 H của nhóm –OH → 2C2H5OH, 2Na.'),
  M('2H2O phân huỷ thành 2H2 + O2. Một bạn viết 4H2O → 4H2 + 2O2. Nhận xét nào đúng?',['Đúng số nguyên tử nhưng chưa tối giản','Hoàn toàn đúng','Sai vì thiếu O','Sai công thức'],'Chia tất cả cho 2.')],{k:'Luyện đề'})]},

{free:1,t:'Tính theo phương trình hoá học',s:'mol, khối lượng, thể tích khí, nồng độ',c:'#C4820A',gl:'n = m/M',lessons:[
 L('Mol và khối lượng mol','n = m : M (mol); m = n × M. Khối lượng mol M bằng tổng nguyên tử khối trong công thức (g/mol). Nguyên tử khối hay dùng: H = 1, C = 12, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35,5, Ca = 40, Fe = 56, Cu = 64, Zn = 65.',[
  M('Khối lượng mol của H2SO4 là bao nhiêu?',['98 g/mol','96 g/mol','49 g/mol','100 g/mol'],'2 + 32 + 64 = 98.'),
  Y('Tính số mol của 5,6 g Fe.',['0,1','0.1'],'5,6 : 56 = 0,1 mol.'),
  M('Khối lượng của 0,5 mol NaOH là bao nhiêu?',['20 g','40 g','10 g','80 g'],'M(NaOH) = 40 → 0,5 × 40 = 20 g.'),
  Y('Khối lượng mol của Al2(SO4)3 là bao nhiêu?',['342'],'2 × 27 + 3 × (32 + 64) = 54 + 288 = 342.'),
  M('Khối lượng mol của CaCO3 là bao nhiêu?',['100 g/mol','84 g/mol','56 g/mol','106 g/mol'],'40 + 12 + 48 = 100.')]),
 L('Tính theo phương trình','Bốn bước: (1) viết và cân bằng phương trình; (2) đổi dữ kiện đề cho ra số mol; (3) theo tỉ lệ hệ số suy ra số mol chất cần tìm; (4) đổi ra khối lượng hoặc thể tích (khí ở đkc: V = n × 24,79 L).',[
  O('Sắp xếp các bước giải bài toán tính theo phương trình',['Viết và cân bằng phương trình hoá học','Đổi dữ kiện đề cho ra số mol','Dựa vào tỉ lệ hệ số tìm số mol chất cần tính','Đổi số mol ra khối lượng hoặc thể tích'],'Cân bằng sai thì mọi bước sau đều sai.'),
  Y('Cho 6,5 g Zn tác dụng hết với HCl. Số mol H2 thu được là bao nhiêu?',['0,1','0.1'],'n(Zn) = 6,5 : 65 = 0,1; tỉ lệ Zn : H2 = 1 : 1.','Zn + 2HCl → ZnCl2 + H2'),
  Y('Thể tích H2 (đkc) ở câu trên là bao nhiêu lít?',['2,479','2.479','2,48','2.48'],'0,1 × 24,79 = 2,479 L.'),
  Y('Khối lượng ZnCl2 tạo thành là bao nhiêu gam? (Zn = 65, Cl = 35,5)',['13,6','13.6'],'M(ZnCl2) = 136 → 0,1 × 136 = 13,6 g.'),
  M('Nung 10 g CaCO3 (phân huỷ hoàn toàn). Khối lượng CaO thu được là bao nhiêu?',['5,6 g','4,4 g','10 g','5 g'],'n(CaCO3) = 0,1 → n(CaO) = 0,1 → 0,1 × 56 = 5,6 g.','CaCO3 →{t°} CaO + CO2')]),
 L('Nồng độ dung dịch','Nồng độ phần trăm: C% = m(chất tan) : m(dung dịch) × 100%. Nồng độ mol: CM = n : V (V tính bằng lít). m(dung dịch) = m(chất tan) + m(dung môi).',[
  Y('Hoà tan 20 g NaCl vào nước được 200 g dung dịch. Tính C% (chỉ gõ số).',['10'],'20 : 200 × 100 = 10%.'),
  Y('0,2 mol NaOH trong 0,5 L dung dịch. Tính CM (chỉ gõ số).',['0,4','0.4'],'0,2 : 0,5 = 0,4 M.'),
  M('Trong 100 g dung dịch NaOH 8% có bao nhiêu gam NaOH?',['8 g','92 g','0,08 g','80 g'],'100 × 8% = 8 g.'),
  Y('Cần bao nhiêu mL dung dịch HCl 1 M để có 0,1 mol HCl?',['100'],'V = 0,1 : 1 = 0,1 L = 100 mL.'),
  M('Hoà tan 10 g đường vào 40 g nước. Nồng độ phần trăm là bao nhiêu?',['20%','25%','10%','40%'],'m(dd) = 10 + 40 = 50 g → 10 : 50 × 100 = 20%.')],{k:'Luyện đề'})]}
);
})();

const VAN=[
{t:'Truyện truyền kì',s:'Chuyện người con gái Nam Xương',c:'#9C4A2F',gl:'Nam Xương',lessons:[
 {card:{h:'Truyện truyền kì là gì?',p:'Truyện truyền kì là thể loại văn xuôi tự sự thời trung đại, viết bằng chữ Hán, kết hợp yếu tố hiện thực với yếu tố kì ảo (thần tiên, cõi âm, giấc mộng…). Qua đó, tác giả phản ánh hiện thực và gửi gắm tư tưởng. Tiêu biểu là Truyền kì mạn lục của Nguyễn Dữ (thế kỉ XVI), gồm 20 truyện.'},qs:[
  {t:'mc',q:'Truyền kì mạn lục được viết bằng chữ gì?',o:['Chữ Hán','Chữ Nôm','Chữ Quốc ngữ','Chữ Phạn'],a:0,w:'Truyện truyền kì thời trung đại được viết bằng chữ Hán.'},
  {t:'mc',q:'Đặc trưng nổi bật của truyện truyền kì là gì?',o:['Kết hợp yếu tố hiện thực với yếu tố kì ảo','Chỉ kể những chuyện có thật','Được viết bằng thơ lục bát','Luôn kết thúc có hậu'],a:0,w:'Yếu tố kì ảo đan xen với hiện thực là dấu hiệu nhận biết quan trọng nhất.'},
  {t:'mc',q:'Ai là tác giả của “Chuyện người con gái Nam Xương”?',o:['Nguyễn Dữ','Nguyễn Du','Ngô Thì Chí','Nguyễn Trãi'],a:0,w:'Đây là một truyện trong Truyền kì mạn lục của Nguyễn Dữ. Đừng nhầm với Nguyễn Du (tác giả Truyện Kiều).'},
  {t:'fill',q:'Hoàn thành nghĩa nhan đề',code:'“Truyền kì mạn lục” nghĩa là ghi chép tản mạn những chuyện ___ được lưu truyền.',bank:['kì lạ','lịch sử','cười','cổ tích'],a:['kì lạ'],w:'“Truyền kì”: truyền lại chuyện kì lạ; “mạn lục”: ghi chép tản mạn.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Truyện truyền kì thuộc văn xuôi tự sự trung đại','Yếu tố kì ảo giúp tác giả gửi gắm ước mơ về công lí','Truyện truyền kì hoàn toàn không phản ánh hiện thực xã hội','Truyền kì mạn lục gồm 20 truyện'],a:2,w:'Truyện truyền kì vẫn phản ánh hiện thực, yếu tố kì ảo chỉ là cách thể hiện.'}]},
 {card:{h:'Vũ Nương và nỗi oan',p:'Vũ Nương thuỳ mị, nết na, hiếu thảo với mẹ chồng, thuỷ chung với chồng. Trương Sinh đa nghi, ít học, nghe lời con nhỏ về “cái bóng” mà nghi oan vợ. Vũ Nương gieo mình xuống sông Hoàng Giang; được Linh Phi cứu, sống dưới thuỷ cung. Cuối truyện, nàng hiện về giữa dòng sông rồi biến mất.'},qs:[
  {t:'order',q:'Sắp xếp các sự việc theo đúng trình tự truyện',lines:['Vũ Nương lấy Trương Sinh','Trương Sinh đi lính, Vũ Nương ở nhà nuôi con, chăm mẹ chồng','Trương Sinh trở về, nghe lời con nhỏ, nghi oan vợ','Vũ Nương gieo mình xuống sông Hoàng Giang','Phan Lang gặp Vũ Nương dưới thuỷ cung','Vũ Nương hiện về giữa dòng sông rồi biến mất'],w:'Truyện đi từ hạnh phúc, chia li, nỗi oan, cái chết đến phần kì ảo ở thuỷ cung.'},
  {t:'mc',q:'Chi tiết “cái bóng” có vai trò gì trong truyện?',o:['Vừa là đầu mối gây nên nỗi oan, vừa là chi tiết giải oan cho Vũ Nương','Chỉ để tả cảnh đêm khuya','Thể hiện sự giàu có của gia đình','Là phép thuật của Linh Phi'],a:0,w:'Trò đùa chỉ bóng của Vũ Nương làm Trương Sinh nghi oan; về sau cũng chính cái bóng giúp chàng hiểu ra sự thật.'},
  {t:'mc',q:'Nguyên nhân sâu xa dẫn đến bi kịch của Vũ Nương là gì?',o:['Xã hội nam quyền bất công và chiến tranh phong kiến','Vũ Nương có lỗi thật','Mẹ chồng khắt khe','Phan Lang mách lẻo'],a:0,w:'Trương Sinh có quyền gia trưởng, đối xử hồ đồ với vợ; chiến tranh lại khiến vợ chồng xa cách.'},
  {t:'mc',q:'Tính cách nổi bật của Trương Sinh là gì?',o:['Đa nghi, hay ghen, ít học','Hiền lành, độ lượng','Học rộng, điềm tĩnh','Dũng cảm, mưu trí'],a:0,w:'Tính đa nghi cộng với tâm trạng không vui khi trở về khiến Trương Sinh dễ tin lời con trẻ.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Vũ Nương là người con dâu hiếu thảo','Trương Sinh nghi oan vợ vì nghe lời đứa con nhỏ','Vũ Nương bỏ nhà đi theo Phan Lang','Vũ Nương được Linh Phi cứu sống dưới thuỷ cung'],a:2,w:'Phan Lang chỉ là người cùng làng gặp lại Vũ Nương dưới thuỷ cung.'}]},
 {deep:1,card:{h:'Đào sâu: ý nghĩa và giá trị',p:'Phần kết kì ảo vừa thể hiện ước mơ về lẽ công bằng (người tốt được minh oan), vừa giữ tính bi kịch: Vũ Nương không thể trở về trần gian. Giá trị hiện thực: tố cáo xã hội phong kiến bất công. Giá trị nhân đạo: ngợi ca vẻ đẹp và cảm thông với số phận người phụ nữ. Truyện dựa trên truyện cổ tích “Vợ chàng Trương”.'},qs:[
  {t:'mc',q:'Vì sao Vũ Nương hiện về nhưng không trở lại trần gian?',o:['Cho thấy xã hội bất công không có chỗ cho người phụ nữ đức hạnh; bi kịch vẫn không thể hàn gắn','Vì nàng không còn thương chồng con','Vì Linh Phi không cho phép','Vì tác giả muốn truyện có kết thúc vui'],a:0,w:'Chi tiết này làm tăng ý nghĩa phê phán: dù được minh oan, hạnh phúc đã mất thì không lấy lại được.'},
  {t:'mc',q:'Yếu tố kì ảo trong truyện KHÔNG có tác dụng nào?',o:['Làm câu chuyện hoàn toàn xa rời hiện thực','Tạo sức hấp dẫn cho truyện','Hoàn thiện vẻ đẹp của nhân vật Vũ Nương','Thể hiện ước mơ về lẽ công bằng'],a:0,w:'Các chi tiết kì ảo vẫn gắn với địa danh, nhân vật cụ thể nên không làm truyện xa rời hiện thực.'},
  {t:'mc',q:'Lời nguyện của Vũ Nương trước khi gieo mình xuống sông thể hiện điều gì?',o:['Mong được chứng minh sự trong sạch, thuỷ chung','Trách móc mẹ chồng','Từ biệt Phan Lang','Cầu xin được giàu sang'],a:0,w:'Hành động tự vẫn kèm lời nguyện là cách nàng khẳng định phẩm giá của mình.'},
  {t:'fill',q:'Điền tên hai giá trị của tác phẩm',code:'Giá trị ___ : tố cáo xã hội phong kiến bất công. Giá trị ___ : ngợi ca và cảm thông với người phụ nữ.',bank:['hiện thực','nhân đạo','nghệ thuật','lịch sử'],a:['hiện thực','nhân đạo'],w:'Đây là hai giá trị cần nêu được khi phân tích một tác phẩm văn học trung đại.'},
  {t:'mc',q:'Nguyễn Dữ dựa vào truyện dân gian nào để viết truyện này?',o:['Vợ chàng Trương','Sự tích Hòn Vọng Phu','Tấm Cám','Thạch Sanh'],a:0,w:'Nguyễn Dữ dựa trên cổ tích “Vợ chàng Trương” nhưng thêm nhiều chi tiết, nhất là phần kì ảo ở thuỷ cung.'}]}],
 boss:{q:'Viết đoạn văn (khoảng 150–200 chữ) phân tích ý nghĩa của chi tiết “cái bóng” trong “Chuyện người con gái Nam Xương”.',crit:'Có câu chủ đề rõ ràng; nêu được: cái bóng xuất phát từ tình thương con, nhớ chồng của Vũ Nương; là nguyên nhân trực tiếp gây nỗi oan; cũng là chi tiết giải oan khi Trương Sinh hiểu ra; ý nghĩa: tố cáo sự đa nghi, gia trưởng và xã hội nam quyền, làm câu chuyện bất ngờ, hấp dẫn. Diễn đạt mạch lạc, đúng chính tả, độ dài phù hợp.',sol:'Dàn ý gợi ý (em tự viết thành đoạn):\n– Câu chủ đề: “cái bóng” là chi tiết nghệ thuật đặc sắc, giữ vai trò then chốt của truyện.\n– Nguồn gốc: trò đùa của Vũ Nương vì thương con, mong con có cha bên cạnh.\n– Thắt nút: bé Đản tưởng là người thật, Trương Sinh đa nghi nên nghi oan vợ.\n– Mở nút: khi cái bóng xuất hiện lại, Trương Sinh mới hiểu ra thì đã muộn.\n– Ý nghĩa: tố cáo sự hồ đồ, gia trưởng; làm truyện kịch tính, bất ngờ.\n– Câu kết: khái quát giá trị của chi tiết.'}},

{t:'Thơ song thất lục bát',s:'Chinh phụ ngâm và biện pháp tu từ',c:'#2F6E8F',gl:'7 7 6 8',lessons:[
 {card:{h:'Thể song thất lục bát',p:'Mỗi khổ gồm 4 câu: hai câu bảy chữ (song thất), tiếp đến một câu sáu chữ và một câu tám chữ (lục bát). Câu bảy chữ thường ngắt nhịp 3/4; cặp lục bát thường ngắt nhịp chẵn. Thể thơ có cả vần trắc và vần bằng, vừa vần chân vừa vần lưng, rất hợp để diễn tả tâm trạng triền miên.'},qs:[
  {t:'mc',q:'Một khổ thơ song thất lục bát có mấy câu?',o:['4 câu','2 câu','6 câu','8 câu'],a:0,w:'7 – 7 – 6 – 8: bốn câu tạo thành một khổ.'},
  {t:'fill',q:'Hoàn thành cấu trúc khổ thơ',code:'Hai câu ___ chữ, tiếp theo là một câu ___ chữ và một câu tám chữ.',bank:['7','6','5','8'],a:['7','6'],w:'Song thất (hai câu bảy) rồi lục bát (sáu – tám).'},
  {t:'mc',q:'Câu bảy chữ trong thể song thất lục bát thường ngắt nhịp thế nào?',o:['3/4','4/3','2/2/3','2/5'],a:0,w:'Nhịp 3/4 của câu thất khác với nhịp 4/3 thường gặp trong thơ Đường luật.'},
  {t:'mc',q:'Nguyên tác chữ Hán của “Chinh phụ ngâm” là của ai?',o:['Đặng Trần Côn','Đoàn Thị Điểm','Nguyễn Du','Hồ Xuân Hương'],a:0,w:'Đặng Trần Côn viết bằng chữ Hán; bản diễn Nôm nổi tiếng tương truyền của Đoàn Thị Điểm.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Song thất lục bát là thể thơ dân tộc','Thể thơ này vừa có vần chân vừa có vần lưng','Mỗi khổ song thất lục bát gồm 4 câu','Thể song thất lục bát chỉ dùng vần bằng'],a:3,w:'Thể thơ này phối hợp cả vần trắc (ở cặp câu bảy) và vần bằng.'}]},
 {card:{h:'Nỗi niềm người chinh phụ',p:'Người chinh phụ có chồng ra trận, ở nhà cô đơn, ngóng tin, chỉ có ngọn đèn làm bạn. Tác giả dùng bút pháp tả cảnh ngụ tình: mượn cảnh để nói tâm trạng. Tác phẩm cảm thông với khát khao hạnh phúc lứa đôi và gián tiếp lên án chiến tranh phong kiến.',code:'Đèn có biết dường bằng chẳng biết,\nLòng thiếp riêng bi thiết mà thôi.\n(Chinh phụ ngâm)'},qs:[
  {t:'mc',q:'Hai câu thơ trong thẻ bí kíp cho thấy điều gì?',o:['Người chinh phụ cô đơn, chỉ có ngọn đèn làm bạn mà đèn cũng không thấu nỗi lòng','Người chinh phụ vui vẻ bên ngọn đèn','Người chinh phụ trách móc chồng','Ngọn đèn là quà chồng tặng'],a:0,w:'Hỏi đèn rồi tự trả lời “chẳng biết”: nỗi buồn chỉ một mình mình mang, không ai sẻ chia.'},
  {t:'mc',q:'Bút pháp “tả cảnh ngụ tình” nghĩa là gì?',o:['Mượn cảnh vật để gửi gắm tâm trạng','Tả cảnh thật chi tiết, không có cảm xúc','Kể sự việc theo trình tự thời gian','Dùng thật nhiều từ Hán Việt'],a:0,w:'Cảnh không chỉ là cảnh: mỗi hình ảnh đều nhuốm tâm trạng nhân vật.'},
  {t:'mc',q:'Tác phẩm gián tiếp lên án điều gì?',o:['Chiến tranh phong kiến gây chia lìa đôi lứa','Thói xấu của người chinh phụ','Cảnh nghèo đói','Thiên tai lũ lụt'],a:0,w:'Nỗi đau của người chinh phụ bắt nguồn từ cảnh chồng phải ra trận.'},
  {t:'type',q:'Chữ cuối câu bảy thứ hai vần với chữ cuối câu mấy chữ? Gõ số.',a:['6','sáu','câu lục','lục'],w:'Chữ cuối câu thất thứ hai (vần bằng) vần với chữ cuối câu sáu (câu lục).'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Người chinh phụ mong ngóng tin chồng','Nỗi nhớ của người chinh phụ trải dài theo thời gian và không gian','Người chinh phụ hạnh phúc vì chồng đi xa lập công','Bản diễn Nôm tương truyền của Đoàn Thị Điểm'],a:2,w:'Người chinh phụ đau khổ, cô đơn; khao khát đoàn tụ chứ không vui vì công danh.'}]},
 {deep:1,card:{h:'Đào sâu: biện pháp tu từ',p:'Ẩn dụ: gọi tên sự vật này bằng tên sự vật khác có nét tương đồng. Hoán dụ: gọi tên bằng sự vật có quan hệ gần gũi (bộ phận – toàn thể, nơi chốn – con người…). Nhân hoá: gán cho vật đặc điểm của người. Điệp ngữ: lặp từ ngữ để nhấn mạnh. Câu hỏi tu từ: hỏi không cần trả lời, để bộc lộ cảm xúc.',code:'Thuyền về có nhớ bến chăng,\nBến thì một dạ khăng khăng đợi thuyền.\n(Ca dao)'},qs:[
  {t:'mc',q:'Trong câu ca dao ở thẻ bí kíp, “thuyền” và “bến” là biện pháp gì?',o:['Ẩn dụ','Hoán dụ','Nói quá','Liệt kê'],a:0,w:'“Thuyền” chỉ người con trai hay đi xa, “bến” chỉ người con gái chung thuỷ chờ đợi: dựa trên nét tương đồng.'},
  {t:'mc',q:'“Cả làng kéo nhau đi xem hội.” Từ “làng” dùng biện pháp gì?',o:['Hoán dụ','Ẩn dụ','So sánh','Điệp ngữ'],a:0,w:'“Làng” chỉ người dân trong làng: lấy nơi chốn để gọi con người sống ở đó.'},
  {t:'mc',q:'Câu hỏi tu từ là gì?',o:['Câu hỏi không nhằm lấy câu trả lời mà để bộc lộ cảm xúc, nhấn mạnh','Câu hỏi để hỏi thông tin','Câu hỏi luôn kết thúc bằng dấu chấm than','Câu hỏi chỉ dùng trong văn nghị luận'],a:0,w:'Ví dụ “Đèn có biết…?” — người chinh phụ không chờ đèn trả lời.'},
  {t:'fill',q:'Điền tên biện pháp tu từ',code:'Trăm năm trong cõi người ta,\nChữ tài chữ mệnh khéo là ghét nhau.\nViệc lặp lại từ “chữ” là biện pháp ___.',bank:['điệp ngữ','so sánh','nói giảm','liệt kê'],a:['điệp ngữ'],w:'Lặp “chữ” nhấn mạnh hai khái niệm tài và mệnh. (Còn “ghét nhau” là nhân hoá.)'},
  {t:'mc',q:'“Trâu ơi ta bảo trâu này” (ca dao) dùng biện pháp gì?',o:['Nhân hoá','Hoán dụ','Nói quá','Liệt kê'],a:0,w:'Trò chuyện với con trâu như với người là một cách nhân hoá.'}]}],
 boss:{q:'Viết đoạn văn (khoảng 150–200 chữ) trình bày cảm nhận của em về nỗi cô đơn của người chinh phụ qua hai câu “Đèn có biết dường bằng chẳng biết, / Lòng thiếp riêng bi thiết mà thôi.” Trong đoạn có dùng ít nhất một câu hỏi tu từ và ghi rõ ở cuối đoạn.',crit:'Có câu chủ đề; nêu được: hình ảnh ngọn đèn làm bạn trong đêm khuya, câu hỏi “đèn có biết” và tự trả lời “chẳng biết” cho thấy không ai thấu hiểu; từ “riêng”, “bi thiết” nhấn mạnh nỗi buồn một mình; liên hệ cảm thông và thái độ với chiến tranh. Có một câu hỏi tu từ đúng và chỉ ra được. Diễn đạt mạch lạc, đúng chính tả.',sol:'Dàn ý gợi ý (em tự viết thành đoạn):\n– Câu chủ đề: hai câu thơ khắc hoạ sâu sắc nỗi cô đơn của người chinh phụ.\n– Hình ảnh ngọn đèn: người bạn duy nhất trong đêm dài.\n– Cách hỏi rồi tự trả lời: không ai, không vật gì thấu hiểu nỗi lòng.\n– Từ ngữ “riêng”, “bi thiết”: nỗi buồn chỉ một mình gánh chịu.\n– Liên hệ: cảm thông, nhận ra nỗi đau do chiến tranh gây ra.\n– Gợi ý câu hỏi tu từ: một câu hỏi bày tỏ cảm xúc của em, không cần trả lời.'}},

{t:'Truyện Kiều',s:'Nguyễn Du và nghệ thuật truyện thơ Nôm',c:'#7A3E8E',gl:'3254 câu',lessons:[
 {card:{h:'Nguyễn Du và Truyện Kiều',p:'Nguyễn Du (1765–1820) là đại thi hào dân tộc. Truyện Kiều, tên chữ Hán là Đoạn trường tân thanh, là truyện thơ Nôm viết bằng thể lục bát, gồm 3254 câu. Cốt truyện dựa trên Kim Vân Kiều truyện của Thanh Tâm Tài Nhân (Trung Quốc), nhưng Nguyễn Du sáng tạo rất lớn về nghệ thuật. Truyện gồm ba phần: gặp gỡ và đính ước, gia biến và lưu lạc, đoàn tụ.'},qs:[
  {t:'mc',q:'Truyện Kiều được viết bằng thể thơ nào?',o:['Lục bát','Song thất lục bát','Thất ngôn bát cú','Thơ tự do'],a:0,w:'Truyện Kiều là truyện thơ Nôm viết bằng thể lục bát, thể thơ dân tộc.'},
  {t:'type',q:'Truyện Kiều gồm bao nhiêu câu thơ? Gõ số.',a:['3254','3.254'],w:'Truyện Kiều gồm 3254 câu thơ lục bát.'},
  {t:'mc',q:'Tên chữ Hán của Truyện Kiều là gì?',o:['Đoạn trường tân thanh','Truyền kì mạn lục','Chinh phụ ngâm','Hoàng Lê nhất thống chí'],a:0,w:'“Đoạn trường tân thanh” nghĩa là tiếng kêu mới về nỗi đau đứt ruột.'},
  {t:'mc',q:'Nguyễn Du dựa vào cốt truyện của tác phẩm nào?',o:['Kim Vân Kiều truyện của Thanh Tâm Tài Nhân','Tam quốc diễn nghĩa','Liêu trai chí dị','Truyền kì mạn lục'],a:0,w:'Nguyễn Du mượn cốt truyện nhưng sáng tạo lại bằng nghệ thuật kể chuyện và miêu tả tâm lí bậc thầy.'},
  {t:'order',q:'Sắp xếp ba phần của Truyện Kiều',lines:['Gặp gỡ và đính ước','Gia biến và lưu lạc','Đoàn tụ'],w:'Kiều gặp Kim Trọng, gia đình gặp nạn nên Kiều lưu lạc mười lăm năm, cuối cùng đoàn tụ.'}]},
 {card:{h:'Nghệ thuật tả người',p:'Nguyễn Du dùng bút pháp ước lệ tượng trưng: lấy vẻ đẹp thiên nhiên làm chuẩn mực để tả người. Vẻ đẹp Thuý Vân khiến thiên nhiên “thua”, “nhường”, báo hiệu cuộc đời êm ả. Vẻ đẹp Thuý Kiều khiến thiên nhiên “ghen”, “hờn”, báo hiệu số phận truân chuyên. Tả Vân trước làm nền để tôn vẻ đẹp của Kiều.',code:'Hoa cười ngọc thốt đoan trang,\nMây thua nước tóc tuyết nhường màu da.\n…\nLàn thu thuỷ nét xuân sơn,\nHoa ghen thua thắm liễu hờn kém xanh.'},qs:[
  {t:'mc',q:'“Mây thua nước tóc tuyết nhường màu da” dùng bút pháp gì?',o:['Ước lệ tượng trưng','Tả thực','Trào phúng','Liệt kê'],a:0,w:'Lấy mây, tuyết làm chuẩn để nói tóc, da: đó là bút pháp ước lệ của văn học trung đại.'},
  {t:'mc',q:'Vì sao chân dung Thuý Kiều báo hiệu một số phận truân chuyên?',o:['Vẻ đẹp của Kiều khiến thiên nhiên phải “ghen”, “hờn”','Vì Kiều không đẹp bằng Vân','Vì Kiều hay buồn','Vì nhà Kiều nghèo'],a:0,w:'Thiên nhiên đố kị với vẻ đẹp ấy, gợi quan niệm “hồng nhan bạc mệnh”.'},
  {t:'fill',q:'Điền nghĩa của hình ảnh ước lệ',code:'“Làn thu thuỷ” (nước mùa thu) tả ___; “nét xuân sơn” (núi mùa xuân) tả ___.',bank:['đôi mắt','lông mày','mái tóc','làn da'],a:['đôi mắt','lông mày'],w:'Mắt trong như nước mùa thu, lông mày thanh như dáng núi mùa xuân.'},
  {t:'mc',q:'Hai câu “Trăm năm trong cõi người ta, / Chữ tài chữ mệnh khéo là ghét nhau” nói về quan niệm nào?',o:['Tài năng và số mệnh thường đối nghịch nhau','Có tài thì giàu sang','Số mệnh do mình quyết định','Người tài luôn hạnh phúc'],a:0,w:'Đây là quan niệm “tài mệnh tương đố” mở đầu Truyện Kiều.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Thuý Vân có vẻ đẹp đoan trang, phúc hậu','Thuý Kiều vừa sắc sảo về trí tuệ vừa tài hoa','Nguyễn Du tả Thuý Vân trước để đề cao Vân hơn Kiều','Bút pháp ước lệ lấy thiên nhiên làm chuẩn mực cho cái đẹp'],a:2,w:'Tả Vân trước là thủ pháp đòn bẩy, làm nền để vẻ đẹp của Kiều nổi bật hơn.'}]},
 {deep:1,card:{h:'Đào sâu: tả cảnh ngụ tình',p:'Ở lầu Ngưng Bích, Kiều nhớ Kim Trọng trước rồi nhớ cha mẹ. Tám câu cuối đoạn dùng điệp ngữ “Buồn trông” mở đầu mỗi cặp câu; cảnh được nhìn qua tâm trạng Kiều, đi từ xa đến gần, màu sắc từ nhạt đến đậm, âm thanh từ tĩnh đến động, nỗi buồn tăng dần đến lo sợ.',code:'Buồn trông cửa bể chiều hôm,\nThuyền ai thấp thoáng cánh buồm xa xa?\n…\nBuồn trông gió cuốn mặt duềnh,\nẦm ầm tiếng sóng kêu quanh ghế ngồi.'},qs:[
  {t:'mc',q:'Điệp ngữ “Buồn trông” trong tám câu cuối có tác dụng gì?',o:['Diễn tả nỗi buồn trùng điệp, tăng dần','Liệt kê các cảnh đẹp','Thể hiện niềm vui','Giới thiệu nhân vật mới'],a:0,w:'Mỗi lần “buồn trông” là một lớp buồn mới, như những đợt sóng lòng dâng lên.'},
  {t:'mc',q:'Hai câu “Buồn trông gió cuốn mặt duềnh, / Ầm ầm tiếng sóng kêu quanh ghế ngồi” gợi tâm trạng gì?',o:['Lo sợ, hãi hùng trước những tai hoạ sắp ập đến','Thanh thản, bình yên','Hạnh phúc, mãn nguyện','Hăng hái, phấn chấn'],a:0,w:'Âm thanh dữ dội, gió sóng vây quanh: dự cảm về giông tố cuộc đời Kiều.'},
  {t:'mc',q:'Ở lầu Ngưng Bích, Kiều nhớ ai trước?',o:['Kim Trọng','Cha mẹ','Thuý Vân','Từ Hải'],a:0,w:'Kiều đã bán mình chuộc cha, phần nào làm tròn chữ hiếu, nên nỗi day dứt về mối tình với Kim Trọng hiện lên trước.'},
  {t:'fill',q:'Hoàn thành nhận xét',code:'Biện pháp ___ là mượn cảnh để nói tình; ở lầu Ngưng Bích, cảnh được nhìn qua ___ của Kiều.',bank:['tả cảnh ngụ tình','tâm trạng','liệt kê','trang phục'],a:['tả cảnh ngụ tình','tâm trạng'],w:'“Người buồn cảnh có vui đâu bao giờ” — cũng là một câu trong Truyện Kiều.'},
  {t:'order',q:'Sắp xếp các cảnh theo đúng thứ tự trong tám câu cuối',lines:['Cửa bể chiều hôm, cánh buồm xa xa','Ngọn nước mới sa, hoa trôi man mác','Nội cỏ rầu rầu, chân mây mặt đất một màu xanh xanh','Gió cuốn mặt duềnh, tiếng sóng ầm ầm'],w:'Thứ tự cảnh cũng là thứ tự nỗi buồn tăng dần, từ man mác đến hãi hùng.'}]}],
 boss:{q:'Viết đoạn văn (khoảng 150–200 chữ) phân tích tác dụng của điệp ngữ “Buồn trông” trong tám câu cuối đoạn Kiều ở lầu Ngưng Bích.',crit:'Có câu chủ đề; chỉ ra điệp ngữ lặp bốn lần mở đầu các cặp câu; phân tích được ít nhất hai cảnh và tâm trạng tương ứng; thấy được nỗi buồn tăng dần, nhịp điệu như sóng lòng; có trích dẫn thơ đúng cách; nhận xét về nghệ thuật tả cảnh ngụ tình. Diễn đạt mạch lạc, đúng chính tả.',sol:'Dàn ý gợi ý (em tự viết thành đoạn):\n– Câu chủ đề: điệp ngữ “Buồn trông” là nét đặc sắc của tám câu thơ.\n– Nhận diện: lặp bốn lần, mở đầu mỗi cặp lục bát.\n– Tác dụng 1: tạo nhịp điệu trầm buồn, như những đợt sóng lòng.\n– Tác dụng 2: nối các bức tranh cảnh, mỗi cảnh một nỗi buồn (cánh buồm, hoa trôi, nội cỏ, gió sóng).\n– Tác dụng 3: nỗi buồn tăng dần, kết ở nỗi lo sợ.\n– Câu kết: khẳng định tài tả cảnh ngụ tình của Nguyễn Du.'}},

{t:'Truyện lịch sử',s:'Hoàng Lê nhất thống chí – hồi thứ mười bốn',c:'#8A6A1F',gl:'1789',lessons:[
 {card:{h:'Truyện lịch sử',p:'Truyện lịch sử dựa trên sự kiện và nhân vật lịch sử có thật, có hư cấu nghệ thuật. Hoàng Lê nhất thống chí là tiểu thuyết chương hồi viết bằng chữ Hán của nhóm Ngô gia văn phái (chủ yếu Ngô Thì Chí, Ngô Thì Du). Hồi thứ mười bốn kể việc vua Quang Trung đại phá quân Thanh vào mùa xuân năm 1789.'},qs:[
  {t:'mc',q:'Tác giả của Hoàng Lê nhất thống chí là ai?',o:['Ngô gia văn phái','Nguyễn Dữ','Lê Hữu Trác','Phạm Đình Hổ'],a:0,w:'Ngô gia văn phái là nhóm tác giả dòng họ Ngô Thì ở làng Tả Thanh Oai (nay thuộc Hà Nội).'},
  {t:'mc',q:'Hoàng Lê nhất thống chí thuộc thể loại nào?',o:['Tiểu thuyết chương hồi','Truyện truyền kì','Thơ song thất lục bát','Truyện thơ Nôm'],a:0,w:'Tác phẩm chia thành nhiều hồi, mỗi hồi kể trọn một phần câu chuyện.'},
  {t:'mc',q:'Hồi thứ mười bốn kể sự kiện nào?',o:['Quang Trung đại phá quân Thanh','Lê Lợi khởi nghĩa Lam Sơn','Trần Hưng Đạo đánh quân Nguyên','Ngô Quyền đánh quân Nam Hán'],a:0,w:'Hồi 14 tái hiện chiến thắng thần tốc của Quang Trung mùa xuân Kỉ Dậu.'},
  {t:'type',q:'Quang Trung đại phá quân Thanh vào mùa xuân năm nào? Gõ số.',a:['1789'],w:'Mùa xuân Kỉ Dậu 1789.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Truyện lịch sử dựa trên sự kiện và nhân vật có thật','Truyện lịch sử có thể có hư cấu nghệ thuật','Hoàng Lê nhất thống chí được viết bằng chữ Nôm','Tác phẩm được viết theo lối chương hồi'],a:2,w:'Tác phẩm được viết bằng chữ Hán.'}]},
 {card:{h:'Người anh hùng Quang Trung',p:'Quang Trung hành động mạnh mẽ, quyết đoán: lên ngôi rồi lập tức xuất quân. Ông sáng suốt trong phân tích tình hình và dùng người, có tầm nhìn xa khi tính sẵn kế hoà hiếu sau chiến thắng. Cuộc hành quân thần tốc, vừa đi vừa đánh; ông vào Thăng Long sớm hơn ngày đã hẹn. Trái lại, quân Thanh và vua tôi Lê Chiêu Thống tháo chạy thảm hại.'},qs:[
  {t:'mc',q:'Việc Quang Trung hẹn ngày mồng 7 Tết sẽ vào Thăng Long mở tiệc thể hiện điều gì?',o:['Sự tự tin và tầm nhìn chiến lược','Sự chủ quan, coi thường địch','Tính ham chơi','Nỗi sợ hãi'],a:0,w:'Lời hẹn dựa trên sự tính toán kĩ lưỡng, và thực tế ông còn vào thành sớm hơn.'},
  {t:'mc',q:'Vì sao nhóm tác giả trung thành với nhà Lê vẫn viết chân thực về chiến công của Quang Trung?',o:['Vì tôn trọng sự thật lịch sử và có ý thức dân tộc','Vì được Quang Trung trả công','Vì ghét nhà Lê','Vì muốn viết truyện kì ảo'],a:0,w:'Đây là điểm đáng quý của tác phẩm: sự thật và lòng tự hào dân tộc vượt lên trên lập trường phe phái.'},
  {t:'mc',q:'Tác giả miêu tả Tôn Sĩ Nghị (tướng nhà Thanh) với thái độ gì?',o:['Châm biếm sự kiêu căng, hèn nhát','Ca ngợi tài cầm quân','Khâm phục','Trung lập, không bộc lộ'],a:0,w:'Viên tướng kiêu ngạo lúc đầu, đến khi thua thì hoảng sợ bỏ chạy.'},
  {t:'fill',q:'Điền từ phù hợp',code:'Cuộc hành quân của Quang Trung diễn ra ___ : vừa đi vừa đánh, vào Thăng Long sớm hơn dự định.',bank:['thần tốc','chậm chạp','rụt rè','lén lút'],a:['thần tốc'],w:'“Thần tốc”: nhanh như thần, nét nổi bật nhất của chiến dịch.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Quang Trung lên ngôi hoàng đế trước khi ra Bắc','Quang Trung trực tiếp cầm quân, xông pha trận mạc','Quân Thanh chống trả quyết liệt rồi rút lui trong trật tự','Quang Trung vào Thăng Long sớm hơn ngày đã hẹn'],a:2,w:'Quân Thanh tan rã, tháo chạy hỗn loạn, giẫm đạp lên nhau.'}]},
 {deep:1,card:{h:'Đào sâu: nghệ thuật kể và từ Hán Việt',p:'Hồi 14 kể theo ngôi thứ ba, nhịp nhanh, chú trọng sự kiện. Thủ pháp tương phản đặt khí thế của quân Tây Sơn cạnh cảnh tháo chạy của quân Thanh và vua tôi Lê Chiêu Thống. Truyện lịch sử dùng nhiều từ Hán Việt; hiểu nghĩa từng yếu tố giúp hiểu nghĩa cả từ.'},qs:[
  {t:'mc',q:'Đặt chiến thắng của quân Tây Sơn cạnh cảnh tháo chạy của quân Thanh là thủ pháp gì?',o:['Tương phản','Điệp ngữ','Nhân hoá','Nói giảm'],a:0,w:'Tương phản làm nổi bật tầm vóc người anh hùng và sự thảm bại của kẻ xâm lược.'},
  {t:'mc',q:'Từ Hán Việt “thần tốc” nghĩa là gì?',o:['Nhanh như thần','Chậm rãi','Thần bí','Thần thánh hoá'],a:0,w:'“Thần”: thần; “tốc”: nhanh.'},
  {t:'mc',q:'Từ Hán Việt “hoà hiếu” nghĩa là gì?',o:['Giữ quan hệ hoà bình, thân thiện','Đánh nhau','Hoà vốn','Hiếu thảo'],a:0,w:'Sau chiến thắng, Quang Trung tính kế giữ hoà hiếu với nhà Thanh để tránh chiến tranh kéo dài.'},
  {t:'mc',q:'Lời kể trong hồi thứ mười bốn chủ yếu theo ngôi nào?',o:['Ngôi thứ ba','Ngôi thứ nhất','Ngôi thứ hai','Không có người kể'],a:0,w:'Người kể đứng ngoài câu chuyện, kể khách quan về các sự kiện.'},
  {t:'fill',q:'Điền nghĩa của yếu tố Hán Việt',code:'Trong từ “quốc gia”, “quốc” nghĩa là ___, “gia” nghĩa là ___.',bank:['nước','nhà','người','đất'],a:['nước','nhà'],w:'“Quốc gia”: nước nhà. Cùng yếu tố “quốc”: quốc kì, quốc ca, ái quốc.'}]}],
 boss:{q:'Viết đoạn văn (khoảng 150–200 chữ) về hình ảnh người anh hùng Quang Trung – Nguyễn Huệ qua hồi thứ mười bốn của Hoàng Lê nhất thống chí.',crit:'Có câu chủ đề; nêu ít nhất hai phẩm chất (quyết đoán, sáng suốt, có tầm nhìn xa, tài dụng binh, lẫm liệt) kèm sự việc làm dẫn chứng (được kể lại bằng lời của em); nhận xét nghệ thuật (tương phản, nhịp kể nhanh) hoặc thái độ của tác giả; diễn đạt mạch lạc, đúng chính tả.',sol:'Dàn ý gợi ý (em tự viết thành đoạn):\n– Câu chủ đề: Quang Trung hiện lên là người anh hùng dân tộc có tầm vóc lớn.\n– Quyết đoán: lên ngôi, lập tức xuất quân ra Bắc.\n– Sáng suốt, có tầm nhìn: hẹn ngày vào Thăng Long, tính trước kế hoà hiếu.\n– Tài dụng binh: hành quân thần tốc, vừa đi vừa đánh.\n– Lẫm liệt: trực tiếp chỉ huy trận đánh.\n– Nghệ thuật: tương phản với quân Thanh; nhóm tác giả vẫn viết chân thực.\n– Câu kết: niềm tự hào về người anh hùng.'}},

{t:'Thực hành tiếng Việt',s:'điển cố, chơi chữ, nói quá, lời dẫn',c:'#2E7D5B',gl:'“…”',lessons:[
 {card:{h:'Điển tích, điển cố và từ Hán Việt',p:'Điển cố là câu chuyện, sự việc trong sách xưa được dẫn lại ngắn gọn để gợi ý nghĩa sâu xa, ví dụ “Tái ông thất mã” (ông lão ở biên ải mất ngựa: trong rủi có may). Từ Hán Việt là từ gốc Hán đọc theo âm Việt, thường mang sắc thái trang trọng.'},qs:[
  {t:'mc',q:'Điển cố là gì?',o:['Sự việc hoặc câu chữ trong sách xưa được dẫn ngắn gọn để gợi ý nghĩa sâu xa','Từ mượn tiếng Anh','Một loại từ láy','Một câu ca dao'],a:0,w:'Chỉ vài chữ nhưng gợi cả một câu chuyện, nên điển cố rất hàm súc.'},
  {t:'mc',q:'“Tái ông thất mã” khuyên ta điều gì?',o:['Trong rủi có may, đừng vội buồn vui','Phải giữ ngựa thật cẩn thận','Không nên nuôi ngựa','Già thì nên nghỉ ngơi'],a:0,w:'Ông lão mất ngựa, ngựa lại dẫn ngựa tốt về; con trai cưỡi ngựa gãy chân nhưng nhờ vậy thoát cảnh đi lính.'},
  {t:'mc',q:'“Nước đổ đầu vịt” là gì?',o:['Thành ngữ chỉ việc nói mãi mà không có tác dụng','Một điển cố Trung Hoa','Một câu đố','Tục ngữ về thời tiết'],a:0,w:'Nước đổ lên lông vịt thì trôi tuột đi, giống lời nói không vào tai người nghe.'},
  {t:'fill',q:'Điền nghĩa của yếu tố Hán Việt',code:'Trong từ “thiên nhiên”, “thiên” nghĩa là ___.',bank:['trời','nghìn','nghiêng','đường'],a:['trời'],w:'“Thiên” có nhiều nghĩa (trời, nghìn…); trong “thiên nhiên”, “thiên” là trời.'},
  {t:'mc',q:'Từ nào là từ Hán Việt?',o:['Giang sơn','Sông núi','Đất nước','Làng xóm'],a:0,w:'“Giang” là sông, “sơn” là núi: giang sơn là cách nói Hán Việt của sông núi.'}]},
 {card:{h:'Chơi chữ, nói quá, nói giảm',p:'Chơi chữ lợi dụng đặc sắc về âm, về nghĩa của từ để tạo sự dí dỏm (đồng âm, gần âm, nói lái…). Nói quá phóng đại mức độ để nhấn mạnh. Nói giảm nói tránh diễn đạt tế nhị để tránh gây đau buồn, ghê sợ hoặc thô tục.',code:'Bà già đi chợ Cầu Đông,\nBói xem một quẻ lấy chồng lợi chăng?\nThầy bói xem quẻ nói rằng:\nLợi thì có lợi nhưng răng không còn.\n(Ca dao)'},qs:[
  {t:'mc',q:'Trong câu ca dao ở thẻ bí kíp, từ “lợi” được dùng để làm gì?',o:['Chơi chữ đồng âm: “lợi” là có lợi và “lợi” là nướu răng','So sánh','Nhân hoá','Liệt kê'],a:0,w:'Thầy bói “trả lời” đúng một chữ nhưng hiểu theo nghĩa khác, tạo tiếng cười hóm hỉnh.'},
  {t:'mc',q:'“Ông ấy đã về với tổ tiên.” Câu này dùng biện pháp gì?',o:['Nói giảm nói tránh','Nói quá','Chơi chữ','Hoán dụ'],a:0,w:'Thay cho từ “chết” để giảm cảm giác đau buồn.'},
  {t:'mc',q:'“Lỗ mũi mười tám gánh lông” (ca dao). Cụm “mười tám gánh lông” là biện pháp gì?',o:['Nói quá','Nói giảm','Ẩn dụ','Điệp ngữ'],a:0,w:'Phóng đại đến mức phi lí để gây cười.'},
  {t:'bug',q:'Chạm vào câu KHÔNG dùng biện pháp nói quá',lines:['Đen như cột nhà cháy','Ngáy như sấm','Nó học bài suốt hai tiếng','Dời non lấp biển'],a:2,w:'“Học bài suốt hai tiếng” chỉ kể sự thật, không phóng đại.'},
  {t:'mc',q:'Nói giảm nói tránh có tác dụng gì?',o:['Tránh gây cảm giác đau buồn, ghê sợ, thô tục; thể hiện sự tế nhị','Phóng đại sự việc','Gây cười','Liệt kê sự việc'],a:0,w:'Ví dụ nói “bạn ấy học chưa tốt lắm” thay cho “bạn ấy học kém”.'}]},
 {deep:1,card:{h:'Đào sâu: lời dẫn và câu đúng',p:'Dẫn trực tiếp: giữ nguyên lời, đặt trong dấu ngoặc kép, thường sau dấu hai chấm. Dẫn gián tiếp: thuật lại có điều chỉnh, không dùng ngoặc kép, có thể thêm “rằng”, “là”. Lỗi câu hay gặp: thiếu chủ ngữ vì mở đầu bằng “Qua…”, “Với…” rồi viết tiếp vị ngữ.',code:'Trực tiếp: Mẹ dặn: “Con nhớ học bài nhé.”\nGián tiếp: Mẹ dặn tôi nhớ học bài.'},qs:[
  {t:'mc',q:'Mẹ bảo: “Con nhớ học bài nhé.” Đây là cách dẫn nào?',o:['Dẫn trực tiếp','Dẫn gián tiếp','Không phải lời dẫn','Vừa trực tiếp vừa gián tiếp'],a:0,w:'Lời được giữ nguyên, đặt trong ngoặc kép sau dấu hai chấm.'},
  {t:'mc',q:'Câu nào chuyển đúng câu trên sang lời dẫn gián tiếp?',o:['Mẹ bảo tôi nhớ học bài.','Mẹ bảo: “Tôi nhớ học bài.”','Mẹ bảo “con nhớ học bài nhé”.','Mẹ: con nhớ học bài.'],a:0,w:'Bỏ ngoặc kép, đổi “con” thành “tôi”, bỏ từ cảm thán “nhé”.'},
  {t:'fill',q:'Điền tên dấu câu',code:'Lời dẫn trực tiếp được đặt trong dấu ___ và thường đứng sau dấu ___.',bank:['ngoặc kép','hai chấm','chấm phẩy','ngoặc đơn'],a:['ngoặc kép','hai chấm'],w:'Hai chấm báo hiệu lời dẫn, ngoặc kép đánh dấu phần lời được giữ nguyên.'},
  {t:'bug',q:'Chạm vào câu mắc lỗi ngữ pháp',lines:['Qua bài thơ cho thấy tình yêu quê hương của tác giả.','Bài thơ cho thấy tình yêu quê hương của tác giả.','Qua bài thơ, tác giả thể hiện tình yêu quê hương.','Em rất thích bài thơ này.'],a:0,w:'“Qua bài thơ” là trạng ngữ, nên câu thiếu chủ ngữ. Sửa bằng cách bỏ “Qua” hoặc thêm chủ ngữ “tác giả”.'},
  {t:'order',q:'Sắp xếp thành đoạn văn mạch lạc',lines:['Vũ Nương là người phụ nữ đức hạnh.','Ở nhà, nàng hết lòng chăm sóc mẹ chồng và nuôi con nhỏ.','Khi mẹ chồng mất, nàng lo ma chay chu đáo như với cha mẹ đẻ.','Thế nhưng, người phụ nữ ấy lại phải chịu nỗi oan khuất.'],w:'Câu chủ đề đứng đầu, các câu tiếp theo đi theo thời gian, từ “Thế nhưng” chuyển ý ở cuối.'}]}],
 boss:{q:'Viết đoạn văn (khoảng 150 chữ) về tình cảm gia đình, trong đó có dùng một lời dẫn trực tiếp và một phép nói giảm nói tránh. Ghi rõ hai chỗ đó ở cuối đoạn.',crit:'Đúng chủ đề tình cảm gia đình, có câu chủ đề; có một lời dẫn trực tiếp đúng hình thức (dấu hai chấm, ngoặc kép, giữ nguyên lời); có một phép nói giảm nói tránh đúng; chỉ ra đúng hai chỗ; diễn đạt mạch lạc, đúng chính tả.',sol:'Gợi ý (em tự viết thành đoạn):\n– Câu chủ đề: gia đình là nơi yêu thương, che chở mỗi người.\n– Một kỉ niệm cụ thể với ông bà, cha mẹ.\n– Lời dẫn trực tiếp: một câu nói của người thân, đặt sau dấu hai chấm, trong ngoặc kép.\n– Nói giảm nói tránh: cách nói tế nhị về điều buồn (ví dụ người thân đã khuất, hoặc một lỗi lầm của em).\n– Câu kết: điều em muốn làm cho gia đình.'}},

{t:'Viết văn nghị luận',s:'đoạn văn, luận điểm, nghị luận văn học, liên kết',c:'#3B4CCA',gl:'Luận điểm',lessons:[
 {card:{h:'Đoạn văn và bài nghị luận',p:'Bài nghị luận gồm luận đề, các luận điểm, lí lẽ và bằng chứng. Đoạn văn có câu chủ đề. Đoạn diễn dịch: câu chủ đề đứng đầu. Đoạn quy nạp: câu chủ đề đứng cuối. Đoạn tổng – phân – hợp: câu chủ đề ở đầu và được khẳng định lại ở cuối.'},qs:[
  {t:'mc',q:'Đoạn văn có câu chủ đề đứng đầu là đoạn gì?',o:['Diễn dịch','Quy nạp','Song song','Tổng – phân – hợp'],a:0,w:'Diễn dịch đi từ ý khái quát đến các ý cụ thể.'},
  {t:'mc',q:'“Bằng chứng” trong bài nghị luận là gì?',o:['Dẫn chứng cụ thể (sự việc, số liệu, câu thơ…) làm sáng tỏ lí lẽ','Ý kiến cá nhân không cần chứng minh','Câu mở bài','Lời kêu gọi'],a:0,w:'Lí lẽ cần bằng chứng để thuyết phục người đọc.'},
  {t:'order',q:'Sắp xếp bố cục bài nghị luận về một vấn đề cần giải quyết',lines:['Giới thiệu vấn đề cần giải quyết','Nêu thực trạng và nguyên nhân','Đề xuất giải pháp, kèm lí lẽ và bằng chứng','Khẳng định lại vấn đề, liên hệ bản thân'],w:'Mở bài nêu vấn đề, thân bài phân tích và đề xuất, kết bài khẳng định.'},
  {t:'bug',q:'Chạm vào lí lẽ KHÔNG phù hợp với luận điểm “Đọc sách giúp mở rộng hiểu biết”',lines:['Sách lưu giữ tri thức của nhân loại qua nhiều thế hệ','Đọc sách giúp ta biết về những vùng đất chưa từng đến','Sách giấy nặng nên khó mang theo','Qua sách, ta hiểu thêm về con người và lịch sử'],a:2,w:'Lí lẽ này không làm sáng tỏ luận điểm, thậm chí đi ngược hướng.'},
  {t:'fill',q:'Điền kiểu đoạn văn',code:'Đoạn văn ___ có câu chủ đề nằm ở cuối, khái quát các ý đã trình bày.',bank:['quy nạp','diễn dịch','song song','móc xích'],a:['quy nạp'],w:'Quy nạp đi từ các ý cụ thể đến kết luận khái quát.'}]},
 {card:{h:'Nghị luận văn học',p:'Khi phân tích tác phẩm, cần kết hợp nội dung với nghệ thuật, có dẫn chứng từ văn bản và nhận xét, đánh giá. Trích dẫn thơ đặt trong ngoặc kép; hai câu thơ viết liền thì ngăn bằng dấu gạch chéo. Tránh kể lại tác phẩm, tránh nhận xét chung chung.'},qs:[
  {t:'mc',q:'Khi phân tích một đoạn thơ, việc nào nên làm?',o:['Kết hợp phân tích nội dung với nghệ thuật, có dẫn chứng câu thơ','Chỉ chép lại đoạn thơ','Chỉ kể tiểu sử tác giả','Chỉ nêu cảm xúc chung chung'],a:0,w:'Nội dung và nghệ thuật đi cùng nhau: chỉ ra từ ngữ, hình ảnh, biện pháp và tác dụng của chúng.'},
  {t:'mc',q:'Câu nào phù hợp làm câu chủ đề cho đoạn văn phân tích nhân vật Vũ Nương?',o:['Vũ Nương là hình ảnh tiêu biểu cho người phụ nữ đức hạnh mà bất hạnh trong xã hội phong kiến.','Truyện có rất nhiều nhân vật.','Nguyễn Dữ sống ở thế kỉ XVI.','Em rất thích đọc truyện.'],a:0,w:'Câu chủ đề phải nêu được ý khái quát của cả đoạn.'},
  {t:'bug',q:'Chạm vào câu mắc lỗi diễn đạt',lines:['Thuý Kiều là người con gái tài sắc vẹn toàn.','Nguyễn Du đã khắc hoạ thành công chân dung chị em Thuý Kiều.','Qua đoạn trích cho ta thấy vẻ đẹp của hai chị em.','Bút pháp ước lệ làm nổi bật vẻ đẹp nhân vật.'],a:2,w:'Câu thiếu chủ ngữ vì “Qua đoạn trích” chỉ là trạng ngữ.'},
  {t:'mc',q:'Trích hai câu thơ lục bát trong đoạn văn, cách nào đúng?',o:['Đặt trong ngoặc kép, ngăn hai câu bằng dấu gạch chéo (/)','Viết liền, không ngoặc kép','Viết hoa toàn bộ','Bỏ bớt chữ cho gọn'],a:0,w:'Trích dẫn phải chính xác và tách bạch với lời của người viết.'},
  {t:'order',q:'Sắp xếp các bước viết đoạn văn nghị luận văn học',lines:['Đọc kĩ đề, xác định vấn đề cần phân tích','Tìm ý và lập dàn ý ngắn','Viết câu chủ đề rồi triển khai lí lẽ, dẫn chứng','Viết câu kết, đọc lại và sửa lỗi'],w:'Lập dàn ý trước giúp đoạn văn không lạc đề và đủ ý.'}]},
 {deep:1,card:{h:'Đào sâu: liên kết và lập luận',p:'Các phép liên kết câu: lặp (lặp từ ngữ), thế (dùng từ ngữ thay thế), nối (dùng từ nối như nhưng, vì vậy, tuy nhiên), đồng nghĩa và liên tưởng. Lập luận chặt chẽ cần lí lẽ đúng, bằng chứng đủ; tránh vơ đũa cả nắm hay kết luận vội vàng.'},qs:[
  {t:'mc',q:'“Vũ Nương bị chồng nghi oan. Nàng gieo mình xuống sông.” Từ “Nàng” thể hiện phép liên kết nào?',o:['Phép thế','Phép lặp','Phép nối','Phép đối'],a:0,w:'“Nàng” thay cho “Vũ Nương” ở câu trước.'},
  {t:'mc',q:'Từ “Tuy nhiên” ở đầu câu thể hiện phép liên kết nào?',o:['Phép nối','Phép lặp','Phép thế','Phép liên tưởng'],a:0,w:'Từ nối chỉ quan hệ đối lập giữa hai câu.'},
  {t:'fill',q:'Điền để có phép thế',code:'Sách là người bạn lớn. ___ giúp ta trưởng thành mỗi ngày.',bank:['Người bạn ấy','Tuy nhiên','Vì vậy','Hôm qua'],a:['Người bạn ấy'],w:'“Người bạn ấy” thay cho “sách” ở câu trước.'},
  {t:'bug',q:'Đoạn văn bàn về lợi ích của thể thao. Chạm vào câu làm đoạn mất mạch lạc',lines:['Chơi thể thao giúp cơ thể khoẻ mạnh.','Thể thao còn rèn luyện tinh thần kỉ luật.','Bóng đá là môn thể thao vua.','Vì vậy, mỗi học sinh nên dành thời gian tập luyện.'],a:2,w:'Câu này không nói về lợi ích, làm lạc khỏi chủ đề của đoạn.'},
  {t:'mc',q:'Lập luận “Ai cũng dùng điện thoại nên điện thoại chắc chắn là tốt” mắc lỗi gì?',o:['Kết luận vội vàng, lí lẽ không đủ sức thuyết phục','Thiếu dấu câu','Dùng sai từ Hán Việt','Không có lỗi'],a:0,w:'Nhiều người làm một việc không chứng minh được việc đó là tốt.'}]}],
 boss:{q:'Viết đoạn văn nghị luận xã hội (khoảng 200 chữ) trả lời câu hỏi: Học sinh nên làm gì để sử dụng mạng xã hội một cách lành mạnh?',crit:'Có câu chủ đề nêu rõ quan điểm; đưa ít nhất hai giải pháp cụ thể kèm lí lẽ (quản lí thời gian, chọn lọc thông tin, bảo vệ thông tin cá nhân, ứng xử văn minh…); có bằng chứng hoặc ví dụ thực tế; có phép liên kết hợp lí; câu kết liên hệ bản thân; diễn đạt mạch lạc, đúng chính tả.',sol:'Dàn ý gợi ý (em tự viết thành đoạn):\n– Câu chủ đề: mạng xã hội có ích nếu dùng đúng cách.\n– Giải pháp 1: đặt giới hạn thời gian, không dùng khi học và trước giờ ngủ.\n– Giải pháp 2: chọn lọc thông tin, kiểm tra nguồn trước khi tin và chia sẻ.\n– Giải pháp 3: giữ thông tin cá nhân, ứng xử lịch sự trên mạng.\n– Ví dụ thực tế ngắn gọn.\n– Câu kết: liên hệ việc em sẽ làm.'}}
];

VAN.push(
{t:'Thực hành tiếng Việt (SGK)',s:'Hán Việt, điệp thanh – điệp vần, câu rút gọn – câu đặc biệt',c:'#3E7A6B',gl:'Hán Việt',lessons:[
 {card:{h:'Yếu tố Hán Việt dễ nhầm lẫn',p:'Nhiều yếu tố Hán Việt đọc giống nhau nhưng nghĩa khác nhau. Muốn hiểu đúng phải đặt vào từ cụ thể: "thiên" là trời (thiên nhiên), là nghìn (thiên niên kỉ), là lệch về một bên (thiên vị); "gia" là nhà (gia đình), là thêm (gia tăng); "tử" là con (phụ tử), là chết (tử trận).'},qs:[
  {t:'mc',q:'Yếu tố "tử" trong "tử trận" nghĩa là gì?',o:['Chết','Con','Cha','Chữ'],a:0,w:'"Tử trận": chết ngoài mặt trận. Còn "tử" trong "phụ tử" nghĩa là con.'},
  {t:'mc',q:'Yếu tố "gia" trong "gia tăng" nghĩa là gì?',o:['Thêm','Nhà','Già','Gia đình'],a:0,w:'"Gia tăng": thêm lên. "Gia" trong "gia đình" mới là nhà.'},
  {t:'mc',q:'Yếu tố "thiên" trong "thiên niên kỉ" nghĩa là gì?',o:['Nghìn','Trời','Lệch về một bên','Dời đi'],a:0,w:'Thiên niên kỉ là khoảng thời gian một nghìn năm.'},
  {t:'bug',q:'Chạm vào câu dùng SAI từ',lines:['Ngôi nhà được xây trên một nền móng vững chắc.','Bác sĩ khuyên bệnh nhân bồi dưỡng sức khỏe.','Lễ hội thu hút rất đông du khách.','Anh ấy rất bàng quang trước khó khăn của bạn.'],a:3,w:'Phải viết "bàng quan" (đứng ngoài, thờ ơ). "Bàng quang" là một bộ phận cơ thể.'},
  {t:'fill',q:'Điền nghĩa của yếu tố "tham"',code:'"Tham" trong "tham gia" nghĩa là ___, còn trong "tham lam" nghĩa là ham muốn quá mức.',bank:['dự vào','ham muốn','xem xét','nhiều'],a:['dự vào'],w:'"Tham gia", "tham dự", "tham chiến": dự vào. Đây là hai yếu tố đồng âm khác nghĩa.'}]},
 {card:{h:'Điệp thanh và điệp vần',p:'Điệp thanh là lặp lại các thanh cùng loại (cùng bằng hoặc cùng trắc) để tạo nhạc điệu, gợi cảm xúc. Thanh bằng gồm thanh ngang và thanh huyền; thanh trắc gồm sắc, hỏi, ngã, nặng. Chuỗi thanh bằng gợi sự êm ả, dàn trải; chuỗi thanh trắc gợi sự mạnh mẽ, trắc trở. Điệp vần là lặp lại những âm tiết có vần giống nhau, tạo âm hưởng trùng điệp.',code:'Sông xanh trôi êm đềm mênh mông   (toàn thanh bằng)\nSấm sét giật rạch nát cả đất   (toàn thanh trắc)'},qs:[
  {t:'mc',q:'Điệp thanh là gì?',o:['Lặp lại các thanh cùng loại (bằng hoặc trắc)','Lặp lại một từ ngữ','Đảo trật tự từ trong câu','Gọi tên sự vật bằng tên sự vật khác'],a:0,w:'Điệp thanh dựa vào thanh điệu, khác điệp ngữ (lặp từ).'},
  {t:'mc',q:'Dòng "Sông xanh trôi êm đềm mênh mông" dùng toàn thanh bằng. Âm hưởng ấy gợi cảm giác gì?',o:['Êm ả, dàn trải','Dữ dội, gấp gáp','Đứt quãng, trắc trở','Vui nhộn, tinh nghịch'],a:0,w:'Thanh bằng ngân dài, nhẹ nên gợi sự êm đềm, mênh mang.'},
  {t:'mc',q:'Một dòng thơ toàn thanh trắc thường gợi điều gì?',o:['Sự mạnh mẽ, dữ dội hoặc trắc trở','Sự êm đềm','Sự nhẹ nhàng, thư thái','Sự chậm rãi, mơ màng'],a:0,w:'Thanh trắc ngắn, gắt, tạo cảm giác va đập.'},
  {t:'fill',q:'Hoàn thành khái niệm',code:'Thanh bằng gồm thanh ngang và thanh ___.',bank:['huyền','sắc','nặng','ngã'],a:['huyền'],w:'Sắc, hỏi, ngã, nặng là thanh trắc.'},
  {t:'mc',q:'Điệp vần có tác dụng gì?',o:['Tạo âm hưởng trùng điệp, tăng nhạc tính cho câu thơ','Làm câu ngắn hơn','Thay thế cho chủ ngữ','Chỉ thời gian, nơi chốn'],a:0,w:'Các vần lặp lại vang vọng nhau, làm lời thơ ngân nga, dễ nhớ.'}]},
 {deep:1,card:{h:'Câu rút gọn và câu đặc biệt',p:'Câu rút gọn lược bớt một số thành phần, có thể khôi phục dựa vào ngữ cảnh; giúp câu gọn, tránh lặp, hoặc ngụ ý hành động là của chung mọi người. Câu đặc biệt không cấu tạo theo mô hình chủ ngữ – vị ngữ, không khôi phục được; dùng để nêu thời gian, nơi chốn, liệt kê sự tồn tại, bộc lộ cảm xúc, gọi đáp.',code:'Rút gọn: – Bao giờ cậu về quê? – Ngày mai.\nĐặc biệt: Một đêm mùa xuân. / Trời ơi!'},qs:[
  {t:'mc',q:'"Học ăn, học nói, học gói, học mở." (tục ngữ) là kiểu câu gì?',o:['Câu rút gọn, lược chủ ngữ để nói chung cho mọi người','Câu đặc biệt','Câu bị động','Câu cảm thán'],a:0,w:'Có thể khôi phục: "Chúng ta cần học ăn, học nói…". Lược chủ ngữ để thành lời khuyên chung.'},
  {t:'mc',q:'"Một đêm mùa xuân." là kiểu câu gì và dùng để làm gì?',o:['Câu đặc biệt, nêu thời gian','Câu rút gọn, tránh lặp','Câu ghép, nêu nguyên nhân','Câu cầu khiến'],a:0,w:'Câu không có cấu trúc C–V và không khôi phục được; nó xác định thời gian cho sự việc.'},
  {t:'mc',q:'– Bao giờ cậu về quê? – Ngày mai. Câu "Ngày mai." là gì?',o:['Câu rút gọn','Câu đặc biệt','Câu ghép','Câu phủ định'],a:0,w:'Khôi phục được: "Ngày mai tớ về quê." Vì khôi phục được nên là câu rút gọn.'},
  {t:'mc',q:'"Trời ơi!" là kiểu câu gì?',o:['Câu đặc biệt bộc lộ cảm xúc','Câu rút gọn lược vị ngữ','Câu trần thuật','Câu bị động'],a:0,w:'Câu đặc biệt có thể dùng để bộc lộ cảm xúc hoặc gọi đáp.'},
  {t:'mc',q:'Điểm khác cốt lõi giữa câu rút gọn và câu đặc biệt là gì?',o:['Câu rút gọn khôi phục được thành phần bị lược; câu đặc biệt không cấu tạo theo mô hình C–V','Câu đặc biệt luôn dài hơn','Câu rút gọn luôn có dấu chấm than','Hai loại câu giống hệt nhau'],a:0,w:'Hãy thử khôi phục: khôi phục được là rút gọn, không khôi phục được là đặc biệt.'}]}]},
{t:'Câu ghép, câu bị động, tên viết tắt',s:'câu đơn – câu ghép, chủ động – bị động, tổ chức quốc tế',c:'#4B5FB0',gl:'C–V, C–V',lessons:[
 {card:{h:'Lựa chọn câu đơn, câu ghép',p:'Câu đơn có một cụm C–V nòng cốt; câu ghép có từ hai cụm C–V trở lên. Câu ghép đẳng lập có các vế ngang hàng; câu ghép chính phụ có vế chính, vế phụ, thường nối bằng cặp quan hệ từ: vì… nên (nguyên nhân – kết quả), nếu… thì (điều kiện – kết quả), tuy… nhưng (tương phản), càng… càng (tăng tiến). Ý đơn giản dùng câu đơn; nhiều ý có quan hệ chặt chẽ dùng câu ghép.',code:'Vì trời mưa nên đường trơn.\nTuy nhà xa, Lan vẫn đi học đúng giờ.'},qs:[
  {t:'mc',q:'"Vì trời mưa nên đường trơn." là câu ghép có quan hệ gì?',o:['Nguyên nhân – kết quả','Tương phản','Tăng tiến','Điều kiện – kết quả'],a:0,w:'Cặp "vì… nên" chỉ nguyên nhân – kết quả.'},
  {t:'fill',q:'Điền cặp từ để có quan hệ điều kiện – kết quả',code:'___ em chăm học ___ em sẽ tiến bộ.',bank:['Nếu','thì','Tuy','nhưng'],a:['Nếu','thì'],w:'"Nếu… thì" diễn tả điều kiện – kết quả.'},
  {t:'mc',q:'"Tuy nhà xa, Lan vẫn đi học đúng giờ." thể hiện quan hệ gì?',o:['Tương phản','Nguyên nhân – kết quả','Tăng tiến','Đồng thời'],a:0,w:'"Tuy… (vẫn/nhưng)" chỉ quan hệ tương phản.'},
  {t:'mc',q:'Câu ghép đẳng lập là câu thế nào?',o:['Các vế có quan hệ bình đẳng, ngang hàng','Có một vế chính và một vế phụ','Chỉ có một cụm C–V','Không có vị ngữ'],a:0,w:'Ví dụ: "Tôi đi học, mẹ tôi đi làm." Hai vế ngang hàng.'},
  {t:'mc',q:'Muốn diễn đạt nhiều ý có quan hệ chặt chẽ với nhau, nên chọn kiểu câu nào?',o:['Câu ghép','Câu đặc biệt','Câu rút gọn','Thán từ'],a:0,w:'Câu ghép cho thấy rõ quan hệ giữa các ý nhờ phương tiện nối.'}]},
 {card:{h:'Câu chủ động và câu bị động',p:'Câu chủ động có chủ ngữ chỉ người, vật thực hiện hành động. Câu bị động có chủ ngữ chỉ người, vật chịu tác động (thường có "bị", "được"). Chỉ gọi là câu bị động khi đổi được thành câu chủ động tương ứng. Dùng câu bị động để nhấn mạnh đối tượng chịu tác động hoặc để liên kết các câu trong đoạn.',code:'Chủ động: Người dân xây lại ngôi đền.\nBị động: Ngôi đền được người dân xây lại.'},qs:[
  {t:'mc',q:'"Ngôi đền được người dân xây lại." là câu gì?',o:['Câu bị động','Câu chủ động','Câu đặc biệt','Câu rút gọn'],a:0,w:'Chủ ngữ "ngôi đền" chịu tác động của hành động xây.'},
  {t:'mc',q:'Chuyển "Mẹ khen em." thành câu bị động:',o:['Em được mẹ khen.','Mẹ được em khen.','Em khen mẹ.','Được khen mẹ em.'],a:0,w:'Đưa đối tượng chịu tác động (em) lên làm chủ ngữ, thêm "được".'},
  {t:'mc',q:'Câu nào KHÔNG phải câu bị động?',o:['Em được điểm mười.','Bạn Nam được thầy khen.','Cây bị gió quật đổ.','Ngôi nhà được xây từ năm 2010.'],a:0,w:'"Được" ở đây nghĩa là nhận, đạt; không có câu chủ động tương ứng. Không phải câu nào có "bị/được" cũng là bị động.'},
  {t:'mc',q:'Vì sao người viết chọn câu bị động?',o:['Để nhấn mạnh đối tượng chịu tác động hoặc liên kết với câu trước','Để bộc lộ cảm xúc','Để đặt câu hỏi','Để ra lệnh'],a:0,w:'Ví dụ khi cả đoạn đang nói về ngôi đền, câu bị động giữ "ngôi đền" làm chủ ngữ cho mạch lạc.'},
  {t:'type',q:'Chuyển "Gió quật đổ cây." thành câu bị động bắt đầu bằng "Cây".',a:['Cây bị gió quật đổ','Cây đã bị gió quật đổ'],w:'Cây bị gió quật đổ.'}]},
 {card:{h:'Tên viết tắt các tổ chức quốc tế',p:'Tên các tổ chức quốc tế thường viết tắt theo tiếng nước ngoài: UN (Liên hợp quốc), WHO (Tổ chức Y tế Thế giới), UNESCO (Tổ chức Giáo dục, Khoa học và Văn hóa của Liên hợp quốc), UNICEF (Quỹ Nhi đồng Liên hợp quốc), WTO (Tổ chức Thương mại Thế giới), ASEAN (Hiệp hội các quốc gia Đông Nam Á). Lần đầu nhắc đến trong văn bản nên ghi tên đầy đủ, kèm tên viết tắt trong ngoặc đơn.'},qs:[
  {t:'mc',q:'WHO là tên viết tắt của tổ chức nào?',o:['Tổ chức Y tế Thế giới','Tổ chức Thương mại Thế giới','Quỹ Nhi đồng Liên hợp quốc','Hiệp hội các quốc gia Đông Nam Á'],a:0,w:'WHO: World Health Organization.'},
  {t:'mc',q:'Tổ chức nào công nhận các di sản văn hóa thế giới?',o:['UNESCO','WTO','WHO','ASEAN'],a:0,w:'UNESCO phụ trách giáo dục, khoa học, văn hóa, trong đó có di sản thế giới.'},
  {t:'mc',q:'UNICEF hoạt động vì đối tượng nào?',o:['Trẻ em','Người cao tuổi','Doanh nghiệp','Quân đội'],a:0,w:'UNICEF là Quỹ Nhi đồng Liên hợp quốc.'},
  {t:'mc',q:'ASEAN là gì?',o:['Hiệp hội các quốc gia Đông Nam Á','Liên minh châu Âu','Tổ chức Thương mại Thế giới','Quỹ Tiền tệ Quốc tế'],a:0,w:'Việt Nam là thành viên ASEAN từ năm 1995.'},
  {t:'mc',q:'Lần đầu nhắc đến một tổ chức quốc tế trong bài viết, nên viết thế nào?',o:['Ghi tên đầy đủ, kèm tên viết tắt trong ngoặc đơn','Chỉ ghi tên viết tắt','Chỉ ghi tên tiếng Anh','Viết tắt bằng chữ thường'],a:0,w:'Ví dụ: Tổ chức Y tế Thế giới (WHO). Những lần sau có thể dùng WHO.'}]}]},
{t:'Các văn bản khác trong SGK',s:'Dế chọi, Lục Vân Tiên, Tự tình, Rô-mê-ô và Giu-li-ét…',c:'#8B5A2B',gl:'SGK',lessons:[
 {card:{h:'Truyện và truyện thơ',p:'Dế chọi của Bồ Tùng Linh (Liêu trai chí dị, Trung Quốc) là truyện truyền kì phê phán thói ham chơi của vua chúa và sự hà khắc của quan lại. Truyện Lục Vân Tiên của Nguyễn Đình Chiểu là truyện thơ Nôm lục bát đề cao đạo lí làm người, tinh thần nghĩa hiệp. Đoạn Kim – Kiều gặp gỡ kể cuộc gặp đầu tiên của Kim Trọng với chị em Thúy Kiều trong tiết Thanh minh.',code:'Nhớ câu kiến nghĩa bất vi,\nLàm người thế ấy cũng phi anh hùng.\n(Truyện Lục Vân Tiên)'},qs:[
  {t:'mc',q:'Ai là tác giả của truyện "Dế chọi"?',o:['Bồ Tùng Linh','Nguyễn Dữ','La Quán Trung','Lỗ Tấn'],a:0,w:'Bồ Tùng Linh, tác giả Liêu trai chí dị.'},
  {t:'mc',q:'"Dế chọi" phê phán điều gì?',o:['Thói ham chơi của vua chúa và sự nhũng nhiễu của quan lại khiến dân khổ','Thói lười biếng của trẻ em','Nguy cơ chiến tranh hạt nhân','Ô nhiễm môi trường'],a:0,w:'Chỉ vì vua thích chọi dế mà quan lại ép dân nộp dế, gây ra bao đau khổ.'},
  {t:'mc',q:'Ai là tác giả Truyện Lục Vân Tiên?',o:['Nguyễn Đình Chiểu','Nguyễn Du','Nguyễn Trãi','Hồ Xuân Hương'],a:0,w:'Nguyễn Đình Chiểu (1822–1888), nhà thơ yêu nước Nam Bộ.'},
  {t:'mc',q:'Hai câu thơ trong thẻ bí kíp thể hiện quan niệm gì?',o:['Thấy việc nghĩa mà không làm thì không phải người anh hùng','Anh hùng phải giàu có','Nên tránh xa việc của người khác','Làm việc nghĩa để được trả ơn'],a:0,w:'"Kiến nghĩa bất vi": thấy việc nghĩa mà không làm. Lục Vân Tiên giúp người không cần báo đáp.'},
  {t:'mc',q:'Kim Trọng gặp chị em Thúy Kiều vào dịp nào?',o:['Tiết Thanh minh, sau khi viếng mộ Đạm Tiên','Tết Nguyên đán','Hội Lim','Rằm tháng Tám'],a:0,w:'Ba chị em đi chơi xuân trong tiết Thanh minh thì gặp Kim Trọng.'}]},
 {card:{h:'Thơ, kịch, nghị luận',p:'Tự tình (bài 2) của Hồ Xuân Hương là thơ Nôm thất ngôn bát cú Đường luật. Bài thơ Lý Bạch tiễn Mạnh Hạo Nhiên ở lầu Hoàng Hạc là thơ thất ngôn tứ tuyệt. Rô-mê-ô và Giu-li-ét của Sếch-xpia là bi kịch. Đấu tranh cho một thế giới hòa bình của G. G. Mác-két là văn bản nghị luận cảnh báo nguy cơ chiến tranh hạt nhân.',code:'Đêm khuya văng vẳng trống canh dồn,\nTrơ cái hồng nhan với nước non.\n(Hồ Xuân Hương)'},qs:[
  {t:'mc',q:'"Tự tình (bài 2)" được viết theo thể thơ nào?',o:['Thất ngôn bát cú Đường luật','Lục bát','Song thất lục bát','Thơ tự do'],a:0,w:'8 câu, mỗi câu 7 chữ, theo luật thơ Đường, viết bằng chữ Nôm.'},
  {t:'mc',q:'"Rô-mê-ô và Giu-li-ét" thuộc thể loại nào?',o:['Bi kịch','Hài kịch','Truyện truyền kì','Thơ trào phúng'],a:0,w:'Tác phẩm kết thúc bằng cái chết của đôi tình nhân, gây xúc động mạnh.'},
  {t:'mc',q:'"Đấu tranh cho một thế giới hòa bình" do ai viết và bàn về điều gì?',o:['G. G. Mác-két, cảnh báo nguy cơ chiến tranh hạt nhân','Lý Bạch, tiễn biệt bạn','Nguyễn Du, số phận người phụ nữ','Sếch-xpia, tình yêu tuổi trẻ'],a:0,w:'Tác giả dùng nhiều số liệu, so sánh để cho thấy sự tốn kém và hiểm họa của vũ khí hạt nhân.'},
  {t:'mc',q:'Bài thơ Lý Bạch tiễn Mạnh Hạo Nhiên ở lầu Hoàng Hạc thuộc thể nào?',o:['Thất ngôn tứ tuyệt','Thất ngôn bát cú','Lục bát','Thơ tự do'],a:0,w:'4 câu, mỗi câu 7 chữ.'},
  {t:'mc',q:'Bài "Giải mã những bí mật" (học kì 2) học thể loại truyện nào?',o:['Truyện trinh thám','Truyện cười','Truyện cổ tích','Truyện thơ Nôm'],a:0,w:'Các văn bản như Ba chàng sinh viên của Conan Doyle là truyện trinh thám.'}]}]}
);

/* ===== Ôn thi vào 10 — Ngữ văn: hệ thống lí thuyết + luyện tập ===== */
const hbT=(head,rows)=>`<div class="hb-tw"><table class="hb-t"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const hbFlow=steps=>`<div class="hb-flow">${steps.map((s,i)=>`<div class="hb-step"><span class="n">${i+1}</span><div><b>${s[0]}</b>${s[1]?`<p>${s[1]}</p>`:''}</div></div>`).join('')}</div>`;
const hbBox=(t,b,cls='')=>`<div class="hb-box ${cls}"><b>${t}</b><p>${b}</p></div>`;
const hbCards=items=>`<div class="hb-cards">${items.map(([n,d,e,u])=>`<div class="hb-c"><b>${n}</b><p>${d}</p>${e?`<div class="ex">${e}</div>`:''}${u?`<div class="use">→ ${u}</div>`:''}</div>`).join('')}</div>`;
const hbTree=(root,branches)=>`<div class="hb-tree"><div class="root">${root}</div><div class="br">${branches.map(([b,leaves])=>`<div class="tnode"><div class="lbl">${b}</div>${leaves.map(l=>`<div class="leaf">${l}</div>`).join('')}</div>`).join('')}</div></div>`;
function hbLucBat(){
  const L=[['Mẹ','ngồi','vá','áo','bên','thềm'],['Đường','kim','nối','những','ngày','êm','tháng','dài'],['Con','đi','xa','vẫn','nhớ','hoài'],['Bàn','tay','mẹ','ấm','như','ngoài','nắng','xuân']];
  const mark={'0-5':'ra','1-5':'ra','1-7':'rb','2-5':'rb','3-5':'rb'}, tone={1:'B',3:'T',5:'B',7:'B'};
  return `<div class="hb-lb">${L.map((row,r)=>`<div class="row">${row.map((w,i)=>`<div class="syl ${mark[r+'-'+i]||''}"><span>${w}</span><i>${tone[i]||''}</i></div>`).join('')}</div>`).join('')}</div>
  <p class="hb-cap"><span class="dot ra"></span>"thềm" vần "êm" · <span class="dot rb"></span>"dài" vần "hoài", "hoài" vần "ngoài". Hàng chữ nhỏ: tiếng 2 – 4 – 6 (– 8) theo luật Bằng – Trắc – Bằng (– Bằng).</p>`;
}
function hbSTLB(){
  const rows=[[7,{6:'ra'}],[7,{4:'ra',6:'rb'}],[6,{5:'rb'}],[8,{5:'rb'}]];
  return `<div class="hb-lb">${rows.map(([n,m],r)=>`<div class="row">${Array.from({length:n},(_,i)=>`<div class="syl ${m[i]||''}"><span>${i+1}</span></div>`).join('')}<em>${['Thất','Thất','Lục','Bát'][r]}</em></div>`).join('')}</div>
  <p class="hb-cap"><span class="dot ra"></span>Chữ 7 câu thất đầu (trắc) vần chữ 5 câu thất sau · <span class="dot rb"></span>chữ 7 câu thất sau (bằng) vần chữ 6 câu lục, chữ 6 câu lục vần chữ 6 câu bát.</p>`;
}
function hbDuong(){
  const parts=[['Đề','1','2','Mở ý, nêu vấn đề'],['Thực','3','4','Triển khai ý · <b>đối</b>'],['Luận','5','6','Mở rộng, bàn luận · <b>đối</b>'],['Kết','7','8','Khép lại, thâu tóm ý']];
  return `<div class="hb-duong">${parts.map(p=>`<div class="pt"><div class="nm">${p[0]}</div><div class="ln"><span>Câu ${p[1]}</span><span>Câu ${p[2]}</span></div><div class="ds">${p[3]}</div></div>`).join('')}</div>
  <p class="hb-cap">Vần bằng ở cuối câu 1, 2, 4, 6, 8. Niêm: 1–8, 2–3, 4–5, 6–7. Nhịp thường 4/3.</p>`;
}
function hbParas(){
  const P=(n,cells,d)=>`<div class="hb-para"><div class="bar">${cells.map(c=>`<i class="${c}"></i>`).join('')}</div><b>${n}</b><p>${d}</p></div>`;
  return `<div class="hb-paras">${P('Diễn dịch',['cd','','','',''],'Câu chủ đề đứng đầu, các câu sau triển khai.')}${P('Quy nạp',['','','','','cd'],'Các ý cụ thể trước, câu chủ đề chốt ở cuối.')}${P('Tổng – phân – hợp',['cd','','','','cd'],'Nêu ở đầu, khẳng định lại ở cuối.')}${P('Song song',['eq','eq','eq','eq','eq'],'Không có câu chủ đề, các câu ngang hàng.')}</div>`;
}
function hbSentence(){
  return `<div class="hb-sent"><span class="tn">Trạng ngữ</span><span class="cm">,</span><span class="cn">Chủ ngữ</span><span class="sl">//</span><span class="vn">Vị ngữ</span></div>
  <div class="hb-sent ex"><span class="tn">Mùa xuân</span><span class="cm">,</span><span class="cn">cây cối</span><span class="sl">//</span><span class="vn">đâm chồi nảy lộc</span></div>
  <div class="hb-chips"><span>Tình thái: chắc chắn, có lẽ, hình như</span><span>Cảm thán: ôi, chao ôi, trời ơi</span><span>Phụ chú: giữa 2 dấu gạch ngang, phẩy, ngoặc đơn</span><span>Gọi – đáp: này, ơi, vâng, dạ</span></div>
  <p class="hb-cap">Bốn thành phần biệt lập không tham gia diễn đạt nghĩa sự việc của câu: bỏ đi thì nghĩa sự việc không đổi.</p>`;
}
function hbPyramid(){
  return `<div class="hb-pyr"><div class="t3"><b>Vận dụng</b>bài học, thông điệp, đồng ý không, em sẽ làm gì</div><div class="t2"><b>Thông hiểu</b>chủ đề, ý nghĩa chi tiết, tác dụng ngôi kể, tác dụng biện pháp tu từ</div><div class="t1"><b>Nhận biết</b>thể loại, ngôi kể, nhân vật chính, tình huống, đề tài, lời người kể – lời nhân vật</div></div>`;
}

const HANDBOOK=[
 {id:'tu',part:'Tiếng Việt',t:'Từ và nghĩa của từ',body:()=>
  hbTree('Từ (theo cấu tạo)',[['Từ đơn',['một tiếng: nhà, cây, vui']],['Từ ghép',['đẳng lập: quần áo, bàn ghế','chính phụ: bà ngoại, xe đạp']],['Từ láy',['toàn bộ: xinh xinh, xanh xanh','bộ phận: lung linh, lúng túng']]])+
  hbT(['Theo nghĩa','Đặc điểm','Ví dụ'],[['Đa nghĩa','một từ có nhiều nghĩa liên quan (nghĩa gốc, nghĩa chuyển)','xuân: mùa xuân / tuổi xuân'],['Đồng âm','âm giống nhau, nghĩa khác xa','kiến bò / thịt bò'],['Đồng nghĩa','nghĩa giống hoặc gần nhau','chết – hi sinh – từ trần'],['Trái nghĩa','nghĩa trái ngược','xấu – đẹp, gần – xa'],['Tượng hình, tượng thanh','gợi dáng vẻ / mô phỏng âm thanh','lom khom / róc rách']])+
  hbBox('Phát triển nghĩa của từ','Theo phương thức ẩn dụ (xuân → tuổi xuân) hoặc hoán dụ (tay → tay vợt: người giỏi một môn). Ngoài ra có thể tạo từ mới hoặc mượn từ nước ngoài, nhất là tiếng Hán.')+
  hbT(['Nguồn gốc / phạm vi','Ghi nhớ'],[['Thuần Việt','do người Việt tạo ra'],['Từ mượn','Hán Việt (sứ giả, giáo viên), Ấn – Âu (ra-đi-ô, mít tinh); Hán Việt tạo sắc thái trang trọng, cổ kính'],['Toàn dân / địa phương','từ địa phương phản ánh nét riêng vùng miền: má, ba (Nam Bộ)'],['Biệt ngữ xã hội / thuật ngữ','dùng trong một nhóm người / khái niệm khoa học: ẩn dụ, ba-zơ']])+
  hbT(['Từ loại','Vai trò','Ví dụ'],[['Danh từ','người, vật, khái niệm','làng, phong cách'],['Động từ','hành động, trạng thái','đi, chạy, định'],['Tính từ','đặc điểm, tính chất','xanh, đẹp'],['Số từ','số lượng, thứ tự','hai, thứ ba'],['Phó từ','đi kèm DT, ĐT, TT','đã, đang, rất, chưa'],['Đại từ','trỏ hoặc hỏi','tôi, nó, ai, sao'],['Kết từ','nối, chỉ quan hệ','của, bằng, vì… nên'],['Trợ từ','nhấn mạnh, tỏ thái độ','chính, ngay, nhé, à'],['Thán từ','bộc lộ cảm xúc, gọi đáp','ôi, trời ơi, này']])},
 {id:'cumtu',part:'Tiếng Việt',t:'Cụm từ, thành ngữ, điển tích',body:()=>
  hbT(['Loại','Cấu tạo','Ví dụ'],[['Cụm danh từ','phần trước + DT trung tâm + phần sau','tất cả các em học sinh chăm ngoan ấy'],['Cụm động từ','phụ trước + ĐT + phụ sau','đang tìm chiếc áo mới mua'],['Cụm tính từ','phụ trước + TT + phụ sau','vẫn trẻ như một thanh niên']])+
  hbBox('Thành ngữ ≠ tục ngữ','Thành ngữ là cụm từ cố định, chưa thành câu (lên thác xuống ghềnh). Tục ngữ là một câu hoàn chỉnh, đúc kết kinh nghiệm (Đêm tháng năm chưa nằm đã sáng).')+
  hbBox('Điển tích, điển cố','Chỉ vài chữ nhưng gợi cả một câu chuyện, câu thơ trong sách xưa (thường từ văn học Trung Hoa hoặc văn học cổ trong nước). Tác dụng: lời văn hàm súc, uyên bác, trang nhã, tránh nói thẳng điều thô tục.')},
 {id:'cau',part:'Tiếng Việt',t:'Thành phần câu và các kiểu câu',body:()=>
  hbSentence()+
  hbT(['Theo cấu tạo','Nhận diện'],[['Câu đơn','một cụm C–V nòng cốt'],['Câu ghép','từ hai cụm C–V trở lên; đẳng lập (ngang hàng) hoặc chính phụ (vì… nên, nếu… thì, tuy… nhưng, càng… càng)'],['Câu rút gọn','lược thành phần, khôi phục được theo ngữ cảnh'],['Câu đặc biệt','không theo mô hình C–V; nêu thời gian, nơi chốn, liệt kê, bộc lộ cảm xúc, gọi đáp']])+
  hbT(['Theo mục đích','Dấu hiệu'],[['Nghi vấn','ai, gì, sao, không, chưa…; dấu chấm hỏi; có thể dùng để khẳng định, phủ định, bộc lộ cảm xúc'],['Cầu khiến','hãy, đừng, chớ…; ra lệnh, yêu cầu, khuyên bảo'],['Cảm thán','ôi, chao ôi, biết bao, làm sao…; bộc lộ cảm xúc'],['Trần thuật','kể, nhận xét, thông báo; dấu chấm']])+
  hbT(['Theo ý nghĩa','Ghi nhớ'],[['Phủ định','không, chưa, đâu có…; phủ định miêu tả hoặc bác bỏ'],['Khẳng định','không có từ phủ định; phủ định hai lần ("không thể không") là khẳng định mạnh'],['Chủ động / bị động','bị động khi chủ ngữ chịu tác động và đổi được thành câu chủ động tương ứng; không phải câu nào có "bị/được" cũng là bị động']])},
 {id:'tutu',part:'Tiếng Việt',t:'Biện pháp tu từ',body:()=>
  hbBox('Công thức trả lời tác dụng','Bước 1: gọi tên biện pháp và chỉ rõ từ ngữ thể hiện. Bước 2: nêu tác dụng — về hình thức (gợi hình, gợi cảm, sinh động, tạo nhịp điệu…), về nội dung (nhấn mạnh, làm rõ điều gì), về tình cảm (bộc lộ thái độ, cảm xúc của người viết).','key')+
  hbCards([
   ['So sánh','đối chiếu hai sự vật có nét giống nhau','Thân em như ớt trên cây (ca dao)','gợi hình, gợi cảm'],
   ['Nhân hóa','gọi, tả, trò chuyện với vật như với người (3 kiểu)','Trâu ơi ta bảo trâu này (ca dao)','vật gần gũi, mang tình người'],
   ['Ẩn dụ','gọi tên bằng sự vật khác có nét tương đồng; 4 kiểu: hình thức, cách thức, phẩm chất, chuyển đổi cảm giác','Thuyền về có nhớ bến chăng (ca dao)','hàm súc, kín đáo'],
   ['Hoán dụ','gọi tên bằng sự vật gần gũi; 4 kiểu: bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật, cụ thể – trừu tượng','Cả làng thức dậy đi xem hội','nhấn vào nét tiêu biểu'],
   ['Nói quá','phóng đại mức độ','Lỗ mũi mười tám gánh lông (ca dao)','nhấn mạnh, gây ấn tượng, gây cười'],
   ['Nói giảm nói tránh','diễn đạt tế nhị, uyển chuyển','Ông đã về với tổ tiên','tránh đau buồn, lịch sự'],
   ['Điệp ngữ','lặp từ ngữ; cách quãng, nối tiếp, chuyển tiếp (vòng)','Buồn trông… / Buồn trông… (Truyện Kiều)','nhấn mạnh, tạo nhịp, liên kết'],
   ['Điệp thanh, điệp vần','lặp thanh cùng loại / lặp vần','Sông xanh trôi êm đềm mênh mông','tăng nhạc tính'],
   ['Liệt kê','sắp xếp hàng loạt từ, cụm từ cùng loại','Học ăn, học nói, học gói, học mở','diễn tả đầy đủ, nhấn mạnh'],
   ['Chơi chữ','đồng âm, gần âm, điệp âm, nói lái, trái nghĩa…','Lợi thì có lợi nhưng răng không còn (ca dao)','dí dỏm, bất ngờ'],
   ['Đảo ngữ','đưa vị ngữ, phụ ngữ lên trước','Lom khom dưới núi tiều vài chú (Bà Huyện Thanh Quan)','nhấn mạnh hình ảnh, cảm xúc'],
   ['Đối lập, đối xứng','đặt hình ảnh trái ngược / cân xứng cạnh nhau','Bên lở… bên bồi (ca dao)','làm nổi bật, tạo cân đối'],
   ['Câu hỏi tu từ','hỏi không cần trả lời','Đèn có biết dường bằng chẳng biết (Chinh phụ ngâm)','khẳng định, phủ định, bộc lộ cảm xúc'],
   ['Tăng cấp','chi tiết sau mạnh hơn chi tiết trước','khóc nức nở, khóc nấc lên, khóc như người ta thổ','làm rõ mức độ, cao trào']])},
 {id:'vb',part:'Tiếng Việt',t:'Dẫn, hàm ý, dấu câu, liên kết, đoạn văn',body:()=>
  hbT(['Cách dẫn','Đặc điểm'],[['Trực tiếp','nhắc nguyên văn; sau dấu hai chấm, trong ngoặc kép'],['Gián tiếp','thuật lại có điều chỉnh; không dùng ngoặc kép; có thể thêm "rằng", "là"']])+
  hbBox('Nghĩa tường minh – hàm ý','Tường minh: nói thẳng bằng từ ngữ ("Không, mình không đi được"). Hàm ý: không nói thẳng nhưng suy ra được ("Mình bận ôn thi" → hàm ý từ chối).')+
  hbT(['Dấu câu','Công dụng chính'],[['Chấm phẩy ;','ranh giới các vế câu ghép phức tạp, các bộ phận liệt kê phức tạp'],['Ba chấm …','liệt kê chưa hết, lời ngập ngừng, chuẩn bị cho ý bất ngờ'],['Hai chấm :','báo hiệu lời nói, lời giải thích'],['Ngoặc đơn ( )','đánh dấu phần chú thích'],['Ngoặc kép " "','lời dẫn trực tiếp, từ ngữ dùng với nghĩa đặc biệt'],['Gạch ngang –','lời thoại, ngăn cách phần chú thích']])+
  hbT(['Phép liên kết','Cách làm'],[['Lặp','lặp từ ngữ chủ đề ở câu sau'],['Thế','dùng đại từ hoặc từ tương đương thay thế (Nguyễn Du → tác giả)'],['Nối','dùng từ nối ở đầu câu: nhưng, vì vậy, tóm lại'],['Đồng nghĩa, trái nghĩa, liên tưởng','từ ngữ cùng trường nghĩa (tác phẩm – nghệ sĩ)']])+
  hbParas()+
  hbBox('Cước chú','Chú thích đặt ở chân trang hoặc cuối văn bản để giải thích từ khó hoặc ghi nguồn; gặp nhiều trong văn bản thông tin, nghị luận, văn học cổ.')},
 {id:'tho',part:'Thể loại',t:'Các thể thơ',body:()=>
  `<h4 class="hb-h">Lục bát</h4>`+hbLucBat()+
  `<h4 class="hb-h">Song thất lục bát</h4>`+hbSTLB()+
  hbT(['Thể thơ','Số chữ','Nhịp thường gặp'],[['Bốn chữ','4','2/2'],['Năm chữ','5','2/3, 3/2'],['Sáu chữ','6','2/2/2, 3/3'],['Bảy chữ','7','4/3'],['Tám chữ','8','linh hoạt: 3/5, 4/4, 3/2/3'],['Lục bát','6 – 8','chẵn: 2/2/2, 2/4, 4/4']])+
  `<h4 class="hb-h">Thất ngôn bát cú Đường luật</h4>`+hbDuong()+
  hbBox('Tứ tuyệt','4 câu, mỗi câu 5 hoặc 7 chữ; bố cục khởi – thừa – chuyển – hợp; vần bằng ở cuối câu 1, 2, 4.')+
  hbBox('Thơ trào phúng','Dùng tiếng cười để phê phán cái xấu: chơi chữ, khẩu ngữ, phóng đại, tương phản; lúc châm biếm nhẹ nhàng, lúc đả kích sâu cay.')+
  hbBox('Thơ tự do','Không quy định số tiếng, số dòng, vần linh hoạt; nhịp điệu do cảm xúc chi phối.')+
  hbT(['Yếu tố cần nắm','Hiểu ngắn gọn'],[['Nhân vật trữ tình','người trực tiếp bộc lộ cảm xúc trong bài thơ'],['Cảm hứng chủ đạo','cảm xúc bao trùm, xuyên suốt bài thơ'],['Mạch cảm xúc','diễn biến cảm xúc theo một trình tự'],['Vần','vần chân (cuối dòng), vần lưng (giữa dòng); vần liền, vần cách'],['Kết cấu, bố cục','cách tổ chức các khổ, các phần để bộc lộ cảm xúc']])},
 {id:'truyen',part:'Thể loại',t:'Truyện: ngôi kể, nhân vật, tình huống',body:()=>
  hbT(['Ngôi kể','Dấu hiệu','Tác dụng'],[['Thứ nhất','người kể xưng "tôi", tham gia câu chuyện','chân thực, dễ bộc lộ suy nghĩ, cảm xúc'],['Thứ ba','người kể giấu mình, gọi nhân vật bằng tên','khách quan; kể linh hoạt, bao quát nhiều sự việc, nhân vật']])+
  hbT(['Khái niệm','Cách xác định'],[['Lời người kể','không có gạch ngang đầu dòng hay ngoặc kép; dẫn dắt, tả, bình luận'],['Lời nhân vật','sau gạch ngang (đối thoại) hoặc trong ngoặc kép (độc thoại); thể hiện tính cách'],['Tình huống truyện','hoàn cảnh đặc biệt làm nảy sinh câu chuyện, bộc lộ tính cách, chủ đề'],['Đề tài','phạm vi đời sống được phản ánh (gia đình, chiến tranh…)'],['Chủ đề','vấn đề chính, thông điệp tác giả gửi gắm']])},
 {id:'doc',part:'Đọc hiểu',t:'Các dạng câu hỏi đọc hiểu',body:()=>
  hbPyramid()+
  hbT(['Dạng câu hỏi','Cách trả lời gọn'],[['Ngôi kể','gọi đúng ngôi + dấu hiệu (xưng "tôi" / giấu mình)'],['Tác dụng ngôi kể','nêu 2 tác dụng của ngôi đó, gắn với văn bản'],['Tình huống truyện','tóm tắt tình huống trong 1 câu: ai, gặp chuyện gì'],['Ý nghĩa chi tiết','vị trí chi tiết → làm rõ nhân vật → thể hiện chủ đề → ấn tượng với người đọc'],['Tác dụng biện pháp tu từ','gọi tên + chỉ rõ → tác dụng hình thức → nội dung → tình cảm'],['Bài học, thông điệp','nêu nội dung → bài học nhận thức → bài học hành động (2–3 việc cụ thể)'],['Đồng ý không, vì sao','nêu rõ quan điểm → ít nhất 2–3 lí do → kết luận']])+
  hbBox('Mẹo','Chép đúng từ ngữ trong ngữ liệu khi được hỏi "tìm chi tiết"; câu hỏi vận dụng cần lí lẽ ngắn gọn, đúng trọng tâm.','key')},
 {id:'nlvh',part:'Viết',t:'Đoạn văn nghị luận văn học',body:()=>
  hbFlow([['Mở đoạn','Giới thiệu tác giả, tác phẩm, đoạn trích; nêu nhận xét khái quát về nội dung. Bám sát yêu cầu đề.'],['Giới thiệu chung','Thơ: nhân vật trữ tình, đối tượng biểu cảm, cảm xúc chủ đạo. Truyện: nhân vật, tình huống.'],['Phân tích nội dung','Theo bố cục: trích dẫn từ ngữ, hình ảnh nổi bật → phân tích biện pháp nghệ thuật → chốt cảm xúc, ý nghĩa từng phần.'],['Đánh giá nghệ thuật','Thể thơ, hình ảnh, ngôn ngữ, biện pháp tu từ, giọng điệu — chỉ ra cái hay đã góp phần thể hiện nội dung.'],['Kết đoạn','Khẳng định chủ đề, tư tưởng; có thể liên hệ, nêu cảm nghĩ.']])+
  hbBox('Trích thơ đúng cách','Đặt trong ngoặc kép; hai dòng viết liền thì ngăn bằng dấu gạch chéo (/). Tránh kể lại tác phẩm, tránh nhận xét chung chung.')},
 {id:'nlxh',part:'Viết',t:'Bài văn nghị luận xã hội',body:()=>
  `<h4 class="hb-h">Dạng 1 · Nghị luận về một vấn đề</h4>`+hbFlow([['Mở bài','Giới thiệu vấn đề, nêu ý kiến đánh giá chung.'],['Giải thích','Giải thích từ ngữ, khái niệm → nghĩa của cả vấn đề.'],['Bàn luận','Biểu hiện / thực trạng → nguyên nhân (chủ quan, khách quan) → ích lợi hoặc hậu quả với cá nhân, gia đình, xã hội (có dẫn chứng).'],['Phản đề, mở rộng','Phản bác ý kiến trái chiều; phân biệt với khái niệm dễ nhầm.'],['Bài học','Nhận thức + hành động.'],['Kết bài','Khẳng định lại vấn đề, lời nhắn gửi, liên hệ bản thân.']])+
  `<h4 class="hb-h">Dạng 2 · Lựa chọn giữa hai ý kiến</h4>`+hbFlow([['Giải thích từng ý kiến','và kết luận mối quan hệ: bổ sung cho nhau hay đối lập.'],['Nêu quan điểm lựa chọn','chọn một hoặc dung hòa cả hai.'],['Chứng minh lựa chọn','ích lợi nếu làm theo ý kiến đã chọn, hậu quả nếu làm theo ý còn lại (với cá nhân, gia đình, xã hội; ít nhất 2 dẫn chứng).'],['Mở rộng và biện pháp','trường hợp nào ý kiến kia cũng đúng; cách thực hiện.']])+
  `<h4 class="hb-h">Dạng 3 · Vấn đề cần giải quyết (giải pháp)</h4>`+hbFlow([['Nêu vấn đề','và khẳng định tầm quan trọng của việc giải quyết.'],['Phân tích vấn đề','ích lợi nếu giải quyết, thực trạng, nguyên nhân, hậu quả nếu không giải quyết.'],['Phản biện','ý kiến trái chiều, khái niệm dễ nhầm.'],['Giải pháp (trọng tâm)','ít nhất 3 giải pháp cho các đối tượng: bản thân, gia đình – nhà trường, xã hội. Mỗi giải pháp: vì sao cần, thực hiện thế nào, dẫn chứng, hiệu quả.'],['Kết bài','khẳng định ý kiến, lời khuyên, bài học cho bản thân.']])}
];

const ON10=[
{t:'Từ và nghĩa của từ',s:'cấu tạo, nghĩa, nguồn gốc, từ loại',c:'#3B4CCA',gl:'Từ',hb:'tu',lessons:[
 {card:{h:'Từ: cấu tạo và nghĩa',p:'Theo cấu tạo: từ đơn (một tiếng), từ ghép (đẳng lập, chính phụ), từ láy (toàn bộ, bộ phận). Theo nghĩa: từ đa nghĩa (nghĩa gốc – nghĩa chuyển), đồng âm, đồng nghĩa, trái nghĩa; từ tượng hình, tượng thanh.'},qs:[
  {t:'mc',q:'"Quần áo" là loại từ gì theo cấu tạo?',o:['Từ ghép đẳng lập','Từ ghép chính phụ','Từ láy','Từ đơn'],a:0,w:'Hai tiếng "quần" và "áo" ngang hàng, đều có nghĩa.'},
  {t:'mc',q:'"Lung linh" là từ gì?',o:['Từ láy bộ phận','Từ láy toàn bộ','Từ ghép chính phụ','Từ đơn'],a:0,w:'Hai tiếng lặp lại phụ âm đầu "l", phần vần khác nhau.'},
  {t:'mc',q:'"Kiến bò đĩa thịt bò." Hai từ "bò" có quan hệ gì?',o:['Đồng âm','Đa nghĩa','Đồng nghĩa','Trái nghĩa'],a:0,w:'Âm giống nhau nhưng nghĩa không liên quan: một là động từ, một là danh từ.'},
  {t:'mc',q:'"Tuổi xuân" — từ "xuân" được dùng theo nghĩa nào?',o:['Nghĩa chuyển (theo phương thức ẩn dụ)','Nghĩa gốc','Nghĩa đồng âm','Nghĩa trái ngược'],a:0,w:'Từ mùa đầu năm đầy sức sống, chuyển sang chỉ tuổi trẻ.'},
  {t:'mc',q:'Từ nào là từ tượng thanh?',o:['Róc rách','Lom khom','Lênh khênh','Vời vợi'],a:0,w:'Róc rách mô phỏng âm thanh của nước chảy. Ba từ còn lại gợi hình dáng.'}]},
 {deep:1,card:{h:'Đào sâu: nguồn gốc, phạm vi, từ loại',p:'Từ mượn gồm từ Hán Việt và từ gốc Ấn – Âu. Theo phạm vi: từ toàn dân, từ địa phương, biệt ngữ xã hội, thuật ngữ. Chín từ loại: danh từ, động từ, tính từ, số từ, phó từ, đại từ, kết từ, trợ từ, thán từ.'},qs:[
  {t:'mc',q:'"Má, ba" (để gọi mẹ, cha) thuộc loại từ nào theo phạm vi sử dụng?',o:['Từ địa phương','Thuật ngữ','Biệt ngữ xã hội','Từ Hán Việt'],a:0,w:'Đây là cách gọi phổ biến ở Nam Bộ.'},
  {t:'mc',q:'"Ẩn dụ", "ba-zơ", "phân số" thuộc loại từ nào?',o:['Thuật ngữ','Từ địa phương','Thán từ','Từ láy'],a:0,w:'Thuật ngữ biểu thị khái niệm khoa học, dùng trong văn bản chuyên ngành.'},
  {t:'mc',q:'Trong câu "Ngay tôi cũng không biết.", từ "ngay" là từ loại gì?',o:['Trợ từ','Phó từ','Kết từ','Thán từ'],a:0,w:'"Ngay" nhấn mạnh từ ngữ đứng sau nó, là trợ từ.'},
  {t:'mc',q:'Trong "Nó đến trường bằng xe đạp.", từ "bằng" là gì?',o:['Kết từ (quan hệ từ)','Tính từ','Đại từ','Số từ'],a:0,w:'"Bằng" nối và chỉ quan hệ phương tiện.'},
  {t:'mc',q:'Vì sao văn bản trang trọng hay dùng từ Hán Việt?',o:['Tạo sắc thái trang trọng, cổ kính, tránh thô tục','Để câu ngắn hơn','Vì từ thuần Việt không có nghĩa','Để người đọc khó hiểu'],a:0,w:'Ví dụ "phu nhân" trang trọng hơn "vợ", "từ trần" tế nhị hơn "chết".'}]}]},
{t:'Câu',s:'thành phần câu, kiểu câu, chủ động – bị động',c:'#0E8F9B',gl:'C // V',hb:'cau',lessons:[
 {card:{h:'Thành phần câu',p:'Thành phần chính: chủ ngữ, vị ngữ. Thành phần phụ: trạng ngữ (thời gian, nơi chốn, nguyên nhân, mục đích…). Thành phần biệt lập: tình thái, cảm thán, phụ chú, gọi – đáp; không tham gia diễn đạt nghĩa sự việc của câu.',code:'Mùa xuân, cây cối // đâm chồi nảy lộc.'},qs:[
  {t:'mc',q:'Trong câu ở thẻ bí kíp, "Mùa xuân" là thành phần gì?',o:['Trạng ngữ chỉ thời gian','Chủ ngữ','Vị ngữ','Thành phần phụ chú'],a:0,w:'Nó đứng đầu câu, cho biết sự việc diễn ra khi nào.'},
  {t:'mc',q:'"Có lẽ trời sắp mưa." "Có lẽ" là thành phần gì?',o:['Tình thái','Cảm thán','Gọi – đáp','Phụ chú'],a:0,w:'Thể hiện cách nhìn, mức độ tin cậy của người nói.'},
  {t:'mc',q:'"Lan — bạn thân của tôi — học rất giỏi." Phần giữa hai dấu gạch ngang là gì?',o:['Thành phần phụ chú','Thành phần tình thái','Trạng ngữ','Vị ngữ'],a:0,w:'Phụ chú bổ sung thông tin, thường đặt giữa hai dấu gạch ngang, phẩy hoặc trong ngoặc đơn.'},
  {t:'mc',q:'"Anh Mên ơi, anh Mên!" chứa thành phần biệt lập nào?',o:['Gọi – đáp','Tình thái','Cảm thán','Phụ chú'],a:0,w:'Dùng để gọi, tạo lập quan hệ giao tiếp.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Bỏ thành phần biệt lập đi thì nghĩa sự việc của câu không đổi','Trạng ngữ có thể đứng đầu, giữa hoặc cuối câu','Chủ ngữ thường trả lời câu hỏi Ai? Cái gì? Con gì?','Thành phần cảm thán dùng để hỏi thông tin'],a:3,w:'Thành phần cảm thán bộc lộ tâm lí (vui, buồn, mừng…), không dùng để hỏi.'}]},
 {deep:1,card:{h:'Đào sâu: các kiểu câu',p:'Theo mục đích: nghi vấn, cầu khiến, cảm thán, trần thuật. Câu nghi vấn còn dùng để khẳng định, phủ định, bộc lộ cảm xúc. Theo ý nghĩa: khẳng định, phủ định; phủ định hai lần là khẳng định mạnh. Câu chủ động – bị động.'},qs:[
  {t:'mc',q:'"Hãy giữ gìn sự trong sáng của tiếng Việt!" là câu gì?',o:['Câu cầu khiến','Câu nghi vấn','Câu cảm thán','Câu trần thuật'],a:0,w:'Có từ "hãy", dùng để khuyên bảo, yêu cầu.'},
  {t:'mc',q:'"Chao ôi, cảnh hoàng hôn đẹp làm sao!" là câu gì?',o:['Câu cảm thán','Câu cầu khiến','Câu nghi vấn','Câu phủ định'],a:0,w:'Có "chao ôi", "làm sao", bộc lộ cảm xúc trực tiếp.'},
  {t:'mc',q:'"Tôi không thể không nhớ về ngôi trường cũ." là câu gì?',o:['Câu khẳng định (phủ định hai lần)','Câu phủ định bác bỏ','Câu phủ định miêu tả','Câu nghi vấn'],a:0,w:'"Không thể không" nhấn mạnh ý khẳng định: chắc chắn nhớ.'},
  {t:'mc',q:'"Làm sao có thể rời mẹ mà đi được?" Câu hỏi này dùng để làm gì?',o:['Phủ định (không thể rời mẹ)','Hỏi thông tin','Ra lệnh','Chào hỏi'],a:0,w:'Câu nghi vấn dùng với mục đích phủ định, thể hiện cảm xúc.'},
  {t:'mc',q:'Câu nào là câu bị động?',o:['Bức tranh được em treo ở phòng khách.','Em treo bức tranh ở phòng khách.','Em được điểm tốt.','Bức tranh rất đẹp.'],a:0,w:'Chủ ngữ "bức tranh" chịu tác động và đổi được thành câu chủ động tương ứng.'}]}]},
{t:'Biện pháp tu từ',s:'16 biện pháp và cách nêu tác dụng',c:'#C93D72',gl:'Tu từ',hb:'tutu',lessons:[
 {card:{h:'So sánh, nhân hóa, ẩn dụ, hoán dụ',p:'Ẩn dụ dựa trên nét tương đồng (4 kiểu: hình thức, cách thức, phẩm chất, chuyển đổi cảm giác). Hoán dụ dựa trên quan hệ gần gũi (4 kiểu: bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật, cụ thể – trừu tượng). Nhân hóa có 3 kiểu: gọi vật bằng từ gọi người, tả vật bằng từ tả người, trò chuyện với vật như với người.'},qs:[
  {t:'mc',q:'"Ông mặt trời" là kiểu nhân hóa nào?',o:['Dùng từ vốn gọi người để gọi vật','Dùng từ chỉ hoạt động của người cho vật','Trò chuyện với vật như với người','Không phải nhân hóa'],a:0,w:'"Ông" là từ dùng để gọi người.'},
  {t:'mc',q:'"Nắng giòn tan" — nắng vốn cảm bằng mắt nay cảm như bằng vị giác. Đây là gì?',o:['Ẩn dụ chuyển đổi cảm giác','Hoán dụ','So sánh','Nói quá'],a:0,w:'Chuyển cảm nhận từ giác quan này sang giác quan khác.'},
  {t:'mc',q:'"Áo nâu liền với áo xanh" — "áo nâu" chỉ người nông dân. Đây là biện pháp gì?',o:['Hoán dụ (dấu hiệu – sự vật)','Ẩn dụ phẩm chất','So sánh','Nhân hóa'],a:0,w:'Lấy trang phục đặc trưng để gọi người mặc nó.'},
  {t:'mc',q:'"Cả lớp vỗ tay hoan hô." "Lớp" là hoán dụ kiểu nào?',o:['Vật chứa – vật bị chứa','Bộ phận – toàn thể','Cụ thể – trừu tượng','Dấu hiệu – sự vật'],a:0,w:'"Lớp" (nơi chứa) chỉ học sinh trong lớp.'},
  {t:'mc',q:'Điểm khác cơ bản giữa ẩn dụ và hoán dụ là gì?',o:['Ẩn dụ dựa trên nét tương đồng, hoán dụ dựa trên quan hệ gần gũi','Ẩn dụ luôn có từ "như"','Hoán dụ chỉ dùng trong văn xuôi','Không có khác biệt'],a:0,w:'Hỏi: hai sự vật giống nhau (ẩn dụ) hay đi liền với nhau (hoán dụ)?'}]},
 {deep:1,card:{h:'Đào sâu: điệp, đảo, đối, tăng cấp',p:'Điệp ngữ có 3 kiểu: cách quãng, nối tiếp, chuyển tiếp (vòng). Đảo ngữ đưa vị ngữ hay phụ ngữ lên trước để nhấn mạnh. Đối lập, đối xứng làm nổi bật hoặc tạo cân đối. Tăng cấp đưa chi tiết sau mạnh hơn chi tiết trước. Cách trả lời tác dụng: gọi tên + chỉ rõ → hình thức → nội dung → tình cảm.',code:'Lom khom dưới núi tiều vài chú\n(Bà Huyện Thanh Quan)'},qs:[
  {t:'mc',q:'Câu thơ của Bà Huyện Thanh Quan trong thẻ bí kíp dùng biện pháp gì?',o:['Đảo ngữ','Điệp ngữ','Liệt kê','Chơi chữ'],a:0,w:'Từ láy "lom khom" được đưa lên đầu câu để nhấn mạnh dáng vẻ nhỏ bé, vất vả.'},
  {t:'mc',q:'"Một đèo, một đèo, lại một đèo" (Hồ Xuân Hương) dùng kiểu điệp ngữ nào?',o:['Điệp ngữ nối tiếp','Điệp ngữ cách quãng','Điệp ngữ chuyển tiếp','Không có điệp ngữ'],a:0,w:'Các từ ngữ lặp lại liền nhau, gợi sự trùng điệp của núi đèo.'},
  {t:'mc',q:'"Bên lở thì đục, bên bồi thì trong" (ca dao) dùng biện pháp gì nổi bật?',o:['Đối lập','So sánh','Hoán dụ','Nói giảm'],a:0,w:'Lở – bồi, đục – trong đặt cạnh nhau làm nổi bật cả hai.'},
  {t:'order',q:'Sắp xếp các bước trả lời câu hỏi tác dụng của biện pháp tu từ',lines:['Gọi tên biện pháp và chỉ rõ từ ngữ thể hiện','Nêu tác dụng về hình thức: gợi hình, gợi cảm, tạo nhịp điệu…','Nêu tác dụng về nội dung: nhấn mạnh, làm rõ điều gì','Nêu tác dụng về tình cảm: thái độ, cảm xúc của người viết'],w:'Đi từ nhận diện đến hiệu quả, từ hình thức đến nội dung và tình cảm.'},
  {t:'mc',q:'"Dì khóc nức nở, khóc nấc lên, khóc như người ta thổ" là biện pháp gì?',o:['Tăng cấp (tăng tiến)','Nói giảm','Đảo ngữ','Chơi chữ'],a:0,w:'Mức độ khóc tăng dần, cho thấy nỗi đau dâng lên đến cao trào.'}]}]},
{t:'Văn bản và liên kết',s:'dẫn, hàm ý, dấu câu, liên kết, kiểu đoạn',c:'#D9930B',gl:'Đoạn văn',hb:'vb',lessons:[
 {card:{h:'Dẫn, hàm ý, dấu câu',p:'Dẫn trực tiếp: nguyên văn, sau dấu hai chấm, trong ngoặc kép. Dẫn gián tiếp: thuật lại, không ngoặc kép. Nghĩa tường minh nói thẳng; hàm ý suy ra từ ngữ cảnh. Dấu chấm phẩy ngăn các vế câu ghép phức tạp hoặc bộ phận liệt kê phức tạp.'},qs:[
  {t:'mc',q:'"Nguyễn Du từng viết rằng người buồn thì cảnh chẳng bao giờ vui." Đây là cách dẫn nào?',o:['Dẫn gián tiếp','Dẫn trực tiếp','Không phải lời dẫn','Vừa trực tiếp vừa gián tiếp'],a:0,w:'Không có ngoặc kép, có từ "rằng", lời được thuật lại.'},
  {t:'mc',q:'– Mai đi xem phim với tớ nhé? – Mình bận ôn thi. Câu trả lời mang hàm ý gì?',o:['Từ chối','Đồng ý','Hỏi lại','Khen ngợi'],a:0,w:'Không nói thẳng "không đi", nhưng người nghe hiểu là từ chối.'},
  {t:'mc',q:'Dấu ba chấm KHÔNG có công dụng nào?',o:['Đánh dấu lời dẫn trực tiếp','Thể hiện liệt kê chưa hết','Thể hiện lời nói ngập ngừng','Chuẩn bị cho một ý bất ngờ, hài hước'],a:0,w:'Lời dẫn trực tiếp được đánh dấu bằng ngoặc kép.'},
  {t:'mc',q:'Dấu ngoặc đơn dùng để làm gì?',o:['Đánh dấu phần chú thích','Kết thúc câu hỏi','Đánh dấu lời thoại','Ngăn các vế câu ghép'],a:0,w:'Ví dụ: Nguyễn Du (1765–1820).'},
  {t:'fill',q:'Điền tên dấu câu',code:'Dấu ___ đánh dấu ranh giới giữa các vế của một câu ghép phức tạp.',bank:['chấm phẩy','chấm than','ngoặc đơn','hai chấm'],a:['chấm phẩy'],w:'Chấm phẩy cũng ngăn các bộ phận trong phép liệt kê phức tạp.'}]},
 {deep:1,card:{h:'Đào sâu: liên kết và kiểu đoạn',p:'Liên kết nội dung: các câu cùng hướng về chủ đề, sắp xếp hợp lí. Liên kết hình thức: phép lặp, thế, nối, đồng nghĩa – trái nghĩa – liên tưởng. Bốn kiểu đoạn: diễn dịch, quy nạp, tổng – phân – hợp, song song.'},qs:[
  {t:'mc',q:'"Nguyễn Du là đại thi hào. Tác giả để lại kiệt tác Truyện Kiều." "Tác giả" thể hiện phép liên kết nào?',o:['Phép thế','Phép lặp','Phép nối','Phép liên tưởng'],a:0,w:'"Tác giả" thay cho "Nguyễn Du".'},
  {t:'mc',q:'"Tác phẩm… Nhưng nghệ sĩ…" Cặp "tác phẩm – nghệ sĩ" liên kết bằng phép gì?',o:['Liên tưởng','Thế','Nối','Lặp'],a:0,w:'Hai từ thuộc cùng một trường liên tưởng (nghệ thuật).'},
  {t:'mc',q:'Đoạn văn không có câu chủ đề, các câu ngang hàng cùng làm rõ một nội dung là đoạn gì?',o:['Song song','Diễn dịch','Quy nạp','Tổng – phân – hợp'],a:0,w:'Còn gọi là đoạn song hành.'},
  {t:'mc',q:'Đoạn văn có câu chủ đề ở cả đầu và cuối là đoạn gì?',o:['Tổng – phân – hợp','Diễn dịch','Quy nạp','Song song'],a:0,w:'Nêu khái quát ở đầu, cụ thể ở giữa, khẳng định lại ở cuối.'},
  {t:'mc',q:'Cước chú là gì?',o:['Chú thích ở chân trang hoặc cuối văn bản để giải thích từ khó hoặc ghi nguồn','Câu kết của đoạn văn','Tên tác giả','Lời đề tặng'],a:0,w:'Gặp nhiều trong văn bản thông tin, nghị luận và văn học cổ được in lại.'}]}]},
{t:'Thể thơ',s:'lục bát, các thể thơ chữ, Đường luật, trào phúng',c:'#7C4DDB',gl:'6 – 8',hb:'tho',lessons:[
 {card:{h:'Lục bát và các thể thơ chữ',p:'Lục bát: tiếng cuối dòng 6 vần với tiếng thứ 6 dòng 8; tiếng cuối dòng 8 vần với tiếng cuối dòng 6 tiếp theo. Tiếng 2, 6, 8 thanh bằng, tiếng 4 thanh trắc; trong dòng 8, tiếng 6 và 8 khác dấu (huyền – ngang). Nhịp chẵn.',code:'Mẹ ngồi vá áo bên thềm\nĐường kim nối những ngày êm tháng dài\nCon đi xa vẫn nhớ hoài\nBàn tay mẹ ấm như ngoài nắng xuân'},qs:[
  {t:'mc',q:'Trong khổ thơ ở thẻ bí kíp, tiếng "thềm" vần với tiếng nào?',code:'Mẹ ngồi vá áo bên thềm\nĐường kim nối những ngày êm tháng dài',o:['êm','dài','kim','ngày'],a:0,w:'Tiếng cuối dòng 6 vần với tiếng thứ 6 của dòng 8: thềm – êm.'},
  {t:'mc',q:'Tiếng "dài" (cuối dòng 8) vần với tiếng nào?',code:'Đường kim nối những ngày êm tháng dài\nCon đi xa vẫn nhớ hoài',o:['hoài','xa','con','nhớ'],a:0,w:'Tiếng cuối dòng 8 vần với tiếng cuối dòng 6 tiếp theo: dài – hoài.'},
  {t:'mc',q:'Trong thơ lục bát, tiếng thứ 4 thường mang thanh gì?',o:['Thanh trắc','Thanh bằng','Thanh huyền','Không quy định'],a:0,w:'Luật: 2 bằng – 4 trắc – 6 bằng (– 8 bằng).'},
  {t:'mc',q:'Thơ bảy chữ thường ngắt nhịp thế nào?',o:['4/3','2/2','2/3','3/3'],a:0,w:'Thơ bốn chữ thường 2/2, năm chữ 2/3 hoặc 3/2.'},
  {t:'mc',q:'Nhân vật trữ tình trong khổ thơ ở thẻ bí kíp là ai?',o:['Người con','Người mẹ','Đường kim','Nắng xuân'],a:0,w:'Người con là người trực tiếp bộc lộ nỗi nhớ, tình yêu với mẹ.'}]},
 {deep:1,card:{h:'Đào sâu: Đường luật, trào phúng, tự do',p:'Thất ngôn bát cú: 8 câu, mỗi câu 7 chữ; bố cục đề – thực – luận – kết; hai câu thực và hai câu luận đối nhau; vần bằng ở câu 1, 2, 4, 6, 8; niêm 1–8, 2–3, 4–5, 6–7. Tứ tuyệt: 4 câu; khởi – thừa – chuyển – hợp. Thơ trào phúng dùng tiếng cười phê phán. Thơ tự do không quy định số tiếng, số dòng.'},qs:[
  {t:'order',q:'Sắp xếp bố cục bài thất ngôn bát cú',lines:['Đề','Thực','Luận','Kết'],w:'Mỗi phần gồm hai câu.'},
  {t:'mc',q:'Trong thất ngôn bát cú, những cặp câu nào bắt buộc đối nhau?',o:['Câu 3–4 và câu 5–6','Câu 1–2 và câu 7–8','Câu 1–8','Không cặp nào'],a:0,w:'Hai câu thực và hai câu luận phải đối về âm, về từ loại, về nghĩa.'},
  {t:'mc',q:'Bố cục thường gặp của thơ tứ tuyệt là gì?',o:['Khởi – thừa – chuyển – hợp','Đề – thực – luận – kết','Mở bài – thân bài – kết bài','Thất – thất – lục – bát'],a:0,w:'Bốn câu ứng với bốn bước mở – tiếp – chuyển – kết.'},
  {t:'mc',q:'Thơ trào phúng thường dùng thủ pháp nào?',o:['Chơi chữ, phóng đại, tương phản để gây cười và phê phán','Chỉ dùng từ Hán Việt trang trọng','Không bao giờ dùng khẩu ngữ','Chỉ viết về thiên nhiên'],a:0,w:'Tiếng cười trong thơ trào phúng nhằm phê phán cái xấu.'},
  {t:'bug',q:'Chạm vào phát biểu SAI',lines:['Thơ tự do không quy định số tiếng mỗi dòng','Vần chân là vần gieo ở cuối dòng thơ','Cảm hứng chủ đạo là cảm xúc bao trùm toàn bài','Thất ngôn bát cú gieo vần trắc ở cuối các câu chẵn'],a:3,w:'Thất ngôn bát cú gieo vần bằng ở cuối câu 1, 2, 4, 6, 8.'}]}]},
{t:'Đọc hiểu truyện',s:'nhận biết, thông hiểu, vận dụng',c:'#2B72D6',gl:'Đọc hiểu',hb:'doc',lessons:[
 {card:{h:'Câu hỏi nhận biết',p:'Đọc kĩ ngữ liệu rồi xác định: thể loại, ngôi kể, nhân vật chính, tình huống truyện, đề tài, lời người kể và lời nhân vật. Lời nhân vật thường đứng sau gạch ngang hoặc trong ngoặc kép.',code:'Chiều ấy mưa to. Minh đứng nép dưới mái hiên trường, tay ôm chiếc ô vàng mẹ mới mua. Bên kia đường, bà cụ bán rau co ro che thúng hàng bằng tấm ni lông rách. Minh nhìn chiếc ô, rồi nhìn bà. Cậu chạy sang, dúi chiếc ô vào tay bà: "Bà cầm lấy ạ, nhà cháu gần đây thôi!". Rồi cậu đội cặp chạy vào màn mưa. Về đến nhà, áo ướt sũng, Minh lí nhí kể lại, lòng thấp thỏm sợ mẹ mắng. Mẹ chỉ lặng lẽ lấy khăn lau tóc cho cậu, mắt ánh lên niềm vui.\n(Ngữ liệu luyện tập do app soạn)'},qs:[
  {t:'mc',q:'Ngữ liệu "Chiếc ô vàng" được kể theo ngôi nào?',o:['Ngôi thứ ba','Ngôi thứ nhất','Ngôi thứ hai','Không có người kể'],a:0,w:'Người kể giấu mình, gọi nhân vật bằng tên "Minh".'},
  {t:'mc',q:'Nhân vật chính của câu chuyện là ai?',o:['Minh','Bà cụ bán rau','Người mẹ','Người kể chuyện'],a:0,w:'Minh xuất hiện từ đầu đến cuối và mọi sự việc xoay quanh hành động của cậu.'},
  {t:'mc',q:'Tình huống truyện là gì?',o:['Trời mưa to, Minh có ô mới còn bà cụ bán rau không có gì che','Minh bị mẹ mắng vì làm mất ô','Minh đi học muộn','Bà cụ tặng Minh một bó rau'],a:0,w:'Tình huống buộc Minh phải lựa chọn, từ đó bộc lộ tính cách.'},
  {t:'mc',q:'Câu nào là lời nhân vật?',o:['"Bà cầm lấy ạ, nhà cháu gần đây thôi!"','Chiều ấy mưa to.','Minh nhìn chiếc ô, rồi nhìn bà.','Mẹ chỉ lặng lẽ lấy khăn lau tóc cho cậu.'],a:0,w:'Lời nói trực tiếp của Minh, đặt trong ngoặc kép sau dấu hai chấm.'},
  {t:'mc',q:'Đề tài của câu chuyện là gì?',o:['Lòng tốt, sự sẻ chia trong cuộc sống thường ngày','Chiến tranh','Thiên nhiên hoang dã','Khoa học viễn tưởng'],a:0,w:'Đề tài là phạm vi đời sống được phản ánh.'}]},
 {deep:1,card:{h:'Đào sâu: thông hiểu và vận dụng',p:'Ý nghĩa chi tiết: vị trí → làm rõ nhân vật → thể hiện chủ đề → ấn tượng với người đọc. Tác dụng ngôi thứ ba: khách quan, linh hoạt, bao quát. Câu hỏi bài học: nêu nội dung → bài học nhận thức → bài học hành động.',code:'Chiều ấy mưa to. Minh đứng nép dưới mái hiên trường, tay ôm chiếc ô vàng mẹ mới mua. Bên kia đường, bà cụ bán rau co ro che thúng hàng bằng tấm ni lông rách. Minh nhìn chiếc ô, rồi nhìn bà. Cậu chạy sang, dúi chiếc ô vào tay bà: "Bà cầm lấy ạ, nhà cháu gần đây thôi!". Rồi cậu đội cặp chạy vào màn mưa. Về đến nhà, áo ướt sũng, Minh lí nhí kể lại, lòng thấp thỏm sợ mẹ mắng. Mẹ chỉ lặng lẽ lấy khăn lau tóc cho cậu, mắt ánh lên niềm vui.'},qs:[
  {t:'mc',q:'Chi tiết "Minh nhìn chiếc ô, rồi nhìn bà" cho thấy điều gì?',o:['Minh đắn đo giữa món đồ mình quý và người đang cần giúp, nên việc tốt càng đáng trân trọng','Minh không thích chiếc ô','Minh muốn bán chiếc ô','Minh sợ bà cụ'],a:0,w:'Khoảnh khắc lựa chọn làm hành động cho đi trở nên chân thực và ý nghĩa hơn.'},
  {t:'mc',q:'Chi tiết người mẹ "mắt ánh lên niềm vui" có ý nghĩa gì?',o:['Mẹ tự hào vì con biết sẻ chia; khẳng định lòng tốt đáng được trân trọng','Mẹ vui vì con bị ướt','Mẹ không quan tâm chuyện chiếc ô','Mẹ sắp mắng con'],a:0,w:'Chi tiết kết tạo bất ngờ (Minh sợ bị mắng) và làm rõ chủ đề.'},
  {t:'mc',q:'Ngôi kể thứ ba có tác dụng gì trong ngữ liệu này?',o:['Kể khách quan, quan sát được cả Minh, bà cụ và người mẹ','Giúp nhân vật tự xưng "tôi"','Làm câu chuyện mất tính chân thực','Chỉ kể được suy nghĩ của bà cụ'],a:0,w:'Người kể đứng ngoài nên bao quát nhiều nhân vật, sự việc.'},
  {t:'mc',q:'Chủ đề của câu chuyện là gì?',o:['Ca ngợi lòng tốt, sự sẻ chia hồn nhiên và giá trị của việc nuôi dạy con biết yêu thương','Phê phán thói ích kỉ của bà cụ','Kể về một trận mưa lớn','Nói về việc mua sắm đồ dùng học tập'],a:0,w:'Chủ đề là vấn đề chính, thông điệp tác giả gửi gắm qua câu chuyện.'},
  {t:'order',q:'Sắp xếp các bước trả lời câu hỏi "Bài học em rút ra"',lines:['Nêu ngắn gọn nội dung chính của câu chuyện','Rút ra bài học nhận thức: hiểu được điều gì','Nêu bài học hành động: 2–3 việc cụ thể em sẽ làm','Đánh giá ý nghĩa của bài học với bản thân và cộng đồng'],w:'Đi từ nội dung đến nhận thức, rồi đến hành động cụ thể.'}]}]},
{t:'Viết đoạn văn nghị luận văn học',s:'khung đoạn văn phân tích thơ, truyện',c:'#12895C',gl:'NLVH',hb:'nlvh',lessons:[
 {card:{h:'Khung đoạn văn phân tích',p:'Mở đoạn: giới thiệu tác giả, tác phẩm, nhận xét chung. Thân đoạn: nhân vật trữ tình và cảm xúc chủ đạo → phân tích nội dung theo bố cục (trích dẫn, phân tích biện pháp, chốt ý) → đánh giá nghệ thuật. Kết đoạn: khẳng định chủ đề, cảm nghĩ.'},qs:[
  {t:'order',q:'Sắp xếp các phần của đoạn văn phân tích một đoạn thơ',lines:['Giới thiệu tác giả, tác phẩm, nhận xét khái quát','Giới thiệu nhân vật trữ tình và cảm xúc chủ đạo','Phân tích nội dung theo bố cục, kèm dẫn chứng','Đánh giá đặc sắc nghệ thuật','Khẳng định chủ đề, nêu cảm nghĩ'],w:'Đây là khung chung, có thể linh hoạt nhưng không được thiếu dẫn chứng và nhận xét.'},
  {t:'mc',q:'Lỗi nào thường làm đoạn văn phân tích bị mất điểm nhất?',o:['Kể lại nội dung, không phân tích từ ngữ, hình ảnh','Có câu chủ đề','Trích dẫn thơ trong ngoặc kép','Có câu kết'],a:0,w:'Phân tích là chỉ ra cái hay của từ ngữ, hình ảnh, biện pháp và tác dụng, không phải kể lại.'},
  {t:'mc',q:'Sau khi trích dẫn một hình ảnh thơ, bước tiếp theo nên làm gì?',o:['Phân tích biện pháp nghệ thuật và chốt cảm xúc, ý nghĩa','Chuyển ngay sang khổ khác','Chép thêm cả bài thơ','Kể tiểu sử tác giả'],a:0,w:'Trích dẫn – phân tích – chốt ý là nhịp ba bước của mỗi luận điểm nhỏ.'},
  {t:'mc',q:'Câu mở đoạn nào phù hợp nhất cho đề phân tích khổ thơ "Mẹ ngồi vá áo bên thềm…"?',o:['Khổ thơ lục bát giản dị đã khắc họa hình ảnh người mẹ tảo tần và nỗi nhớ thương sâu nặng của người con.','Ngày xưa em có một chiếc áo.','Thơ lục bát có rất nhiều bài.','Em rất thích thơ.'],a:0,w:'Câu mở đoạn cần nêu được đối tượng và nhận xét khái quát về nội dung.'},
  {t:'bug',q:'Chạm vào câu mắc lỗi diễn đạt',lines:['Hình ảnh "đường kim" gợi sự tảo tần của mẹ.','Qua khổ thơ cho thấy tình yêu của con dành cho mẹ.','Phép so sánh "ấm như ngoài nắng xuân" làm hình ảnh bàn tay mẹ thêm ấm áp.','Khổ thơ để lại nhiều xúc động cho người đọc.'],a:1,w:'"Qua khổ thơ" là trạng ngữ nên câu thiếu chủ ngữ. Sửa: "Khổ thơ cho thấy…".'}]}],
 boss:{q:'Viết đoạn văn (khoảng 150–200 chữ) phân tích khổ thơ lục bát sau:\nMẹ ngồi vá áo bên thềm / Đường kim nối những ngày êm tháng dài / Con đi xa vẫn nhớ hoài / Bàn tay mẹ ấm như ngoài nắng xuân.',crit:'Mở đoạn giới thiệu và nhận xét khái quát; xác định nhân vật trữ tình (người con) và cảm xúc chủ đạo (nhớ thương, biết ơn mẹ); phân tích được ít nhất 2 hình ảnh/biện pháp (hình ảnh mẹ vá áo, "đường kim nối những ngày", phép so sánh "ấm như… nắng xuân", thể lục bát nhịp nhàng); có trích dẫn đúng cách; kết đoạn khẳng định chủ đề; diễn đạt mạch lạc, đúng chính tả.',sol:'Dàn ý gợi ý (em tự viết thành đoạn):\n– Mở đoạn: khổ thơ lục bát giản dị khắc họa người mẹ tảo tần và tình con thương nhớ.\n– Nhân vật trữ tình: người con đi xa; cảm xúc chủ đạo: nhớ thương, biết ơn.\n– Hai câu đầu: hình ảnh mẹ vá áo bên thềm; "đường kim nối những ngày…" gợi thời gian và sự hi sinh lặng lẽ.\n– Hai câu sau: nỗi nhớ "hoài"; phép so sánh bàn tay mẹ với nắng xuân → ấm áp, che chở.\n– Nghệ thuật: thể lục bát, nhịp chẵn êm, hình ảnh đời thường.\n– Kết đoạn: khẳng định tình mẫu tử, liên hệ bản thân.'}},
{t:'Bài văn nghị luận xã hội',s:'3 dạng đề và cách lập dàn ý',c:'#E0592F',gl:'NLXH',hb:'nlxh',lessons:[
 {card:{h:'Dạng nghị luận về một vấn đề',p:'Mở bài nêu vấn đề. Thân bài: giải thích → bàn luận (biểu hiện, nguyên nhân, ích lợi hoặc tác hại với cá nhân – gia đình – xã hội, có dẫn chứng) → phản đề, mở rộng → bài học nhận thức và hành động. Kết bài khẳng định, liên hệ bản thân.'},qs:[
  {t:'order',q:'Sắp xếp các bước của phần thân bài (dạng một vấn đề)',lines:['Giải thích từ ngữ, khái niệm','Nêu biểu hiện của vấn đề','Phân tích nguyên nhân','Phân tích ích lợi hoặc tác hại','Phản đề, mở rộng vấn đề','Rút ra bài học nhận thức và hành động'],w:'Giải thích trước để hiểu đúng vấn đề, sau đó mới bàn luận.'},
  {t:'mc',q:'Khi phân tích ích lợi hay tác hại, nên xét trên những phương diện nào?',o:['Cá nhân, gia đình, xã hội','Chỉ bản thân em','Chỉ nhà trường','Chỉ thế giới'],a:0,w:'Ba tầng giúp lập luận toàn diện, có chiều sâu.'},
  {t:'mc',q:'Phần "phản đề" có nhiệm vụ gì?',o:['Phản bác ý kiến trái chiều, phân biệt với khái niệm dễ nhầm','Nhắc lại mở bài','Kể một câu chuyện cười','Liệt kê tên các nhà văn'],a:0,w:'Phản đề cho thấy người viết nhìn vấn đề nhiều chiều.'},
  {t:'mc',q:'Nguyên nhân "chủ quan" của một hiện tượng là gì?',o:['Nguyên nhân từ chính bản thân mỗi người','Nguyên nhân từ thời tiết','Nguyên nhân từ xã hội, nhà trường','Nguyên nhân không xác định'],a:0,w:'Nguyên nhân khách quan đến từ bên ngoài: gia đình, nhà trường, xã hội.'},
  {t:'bug',q:'Đề bàn về niềm vui tuổi học trò. Chạm vào dẫn chứng KHÔNG phù hợp',lines:['Niềm vui khi cùng bạn bè chuẩn bị một tiết mục văn nghệ cho lớp','Cảm giác hân hoan khi giải được một bài toán khó','Niềm hạnh phúc khi được thầy cô động viên sau giờ học','Giá xăng dầu tăng trong tháng vừa qua'],a:3,w:'Dẫn chứng phải gắn với vấn đề đang bàn.'}]},
 {deep:1,card:{h:'Đào sâu: dạng lựa chọn và dạng giải pháp',p:'Dạng lựa chọn hai ý kiến: giải thích từng ý kiến, chỉ ra mối quan hệ (bổ sung hay đối lập), nêu lựa chọn và chứng minh bằng ích lợi – hậu quả. Dạng giải pháp: giải pháp là trọng tâm; nêu ít nhất 3 giải pháp cho bản thân, gia đình – nhà trường, xã hội; mỗi giải pháp trả lời: vì sao cần, làm thế nào, dẫn chứng, hiệu quả.'},qs:[
  {t:'mc',q:'Trong dạng lựa chọn hai ý kiến, sau khi giải thích từng ý kiến cần làm gì?',o:['Kết luận về mối quan hệ giữa hai ý kiến (bổ sung hay đối lập)','Chọn ngay ý kiến dài hơn','Bỏ qua ý kiến thứ hai','Viết kết bài'],a:0,w:'Hiểu mối quan hệ mới lựa chọn được hợp lí: chọn một, hoặc dung hòa cả hai.'},
  {t:'mc',q:'Trong dạng nghị luận về vấn đề cần giải quyết, phần nào là trọng tâm?',o:['Các giải pháp','Mở bài','Giải thích từ ngữ','Kết bài'],a:0,w:'Cần viết kĩ, chiếm nhiều dung lượng nhất.'},
  {t:'order',q:'Sắp xếp cách trình bày một giải pháp',lines:['Vì sao cần thực hiện giải pháp này','Cách thực hiện cụ thể','Dẫn chứng thực tế','Hiệu quả nếu áp dụng'],w:'Mỗi giải pháp đủ bốn ý thì lập luận mới thuyết phục.'},
  {t:'mc',q:'Giải pháp nào là giải pháp cho "nhà trường" trong đề giảm áp lực học tập?',o:['Tổ chức thêm hoạt động ngoại khóa, câu lạc bộ, tư vấn tâm lí học đường','Em tự lập thời gian biểu hợp lí','Cha mẹ không so sánh con với người khác','Xã hội tổ chức các chiến dịch truyền thông'],a:0,w:'Phân đúng đối tượng giúp hệ thống giải pháp rõ ràng.'},
  {t:'mc',q:'Một đề yêu cầu: "Theo bạn, nên đồng tình với ý kiến nào?" thuộc dạng gì?',o:['Lựa chọn giữa hai ý kiến','Vấn đề cần giải quyết','Phân tích tác phẩm thơ','Thuyết minh'],a:0,w:'Từ khóa "nên đồng tình với ý kiến nào" cho biết đây là dạng lựa chọn.'}]}],
 boss:{q:'Lập dàn ý chi tiết (hoặc viết đoạn khoảng 200 chữ) cho đề: "Làm thế nào để học sinh luôn tìm thấy niềm vui trong những năm tháng học trò?" (dạng vấn đề cần giải quyết).',crit:'Xác định đúng dạng đề (giải pháp); có giải thích "niềm vui tuổi học trò"; nêu ngắn ý nghĩa và thực trạng, nguyên nhân; trọng tâm là ít nhất 3 giải pháp cho bản thân, gia đình – nhà trường, xã hội, mỗi giải pháp có lí giải và ví dụ; có bài học/liên hệ bản thân; trình bày mạch lạc.',sol:'Gợi ý khung (em tự điền ý của mình):\n– Mở bài: dẫn dắt, nêu vấn đề và tầm quan trọng.\n– Giải thích: niềm vui tuổi học trò là gì.\n– Ý nghĩa: vì sao cần niềm vui (tích cực học, gắn bó bạn bè…).\n– Thực trạng, nguyên nhân: áp lực điểm số, mạng xã hội, ít hoạt động trải nghiệm…\n– Giải pháp (trọng tâm): bản thân / gia đình – nhà trường / xã hội; mỗi giải pháp: vì sao – làm thế nào – ví dụ – hiệu quả.\n– Kết bài: khẳng định, việc em sẽ làm.'}}
];

/* ===== Mở rộng Ôn thi vào 10: thêm bài, ví dụ và đề tương tự ===== */
(()=>{
const M=(q,o,w,code)=>({t:'mc',q,o,a:0,w,...(code?{code}:{})});
const B=(q,lines,a,w)=>({t:'bug',q,lines,a,w});
const O=(q,lines,w)=>({t:'order',q,lines,w});
const F=(q,code,bank,a,w)=>({t:'fill',q,code,bank,a,w});
const Y=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const L=(h,p,qs,o={})=>({card:{h,p,...(o.code?{code:o.code}:{}),...(o.k?{k:o.k}:{})},qs,...(o.deep?{deep:1}:{})});
const W=(h,p,q,crit,sol)=>({write:1,card:{h,p,k:'Đề tương tự'},w:{q,crit,sol}});
const add=(i,arr)=>ON10[i].lessons.push(...arr);

const P2='Ông tôi có một chậu sứ nhỏ trồng cây si. Mỗi sáng, ông lặng lẽ tỉa từng chiếc lá úa. Có lần tôi hỏi: "Sao ông không để nó mọc tự do?". Ông cười: "Cây cũng như người, cháu ạ. Không uốn nắn thì khó thành dáng." Năm ấy ông ốm nặng. Chậu si khô dần vì không ai chăm. Tôi bắt đầu học cách tưới, cách tỉa, vụng về như ngày ông dạy tôi cầm bút. Khi ông khỏe lại, nhìn chậu cây xanh mướt, ông xoa đầu tôi, không nói gì. Tôi hiểu, mình vừa lớn thêm một chút.\n(Ngữ liệu do app soạn)';
const P3='Lan lỡ tay làm vỡ chiếc bình gốm mẹ quý nhất. Em vội gom mảnh vỡ giấu vào gầm tủ. Cả buổi chiều, Lan ngồi học mà chữ cứ nhảy múa trước mắt. Tối ấy, mẹ đi tìm chiếc bình khắp nhà. Bé Na, em gái Lan, khóc thút thít vì bị nghi là đã nghịch. Nhìn em, Lan đứng dậy, giọng run run: "Mẹ ơi, con làm vỡ ạ." Mẹ im lặng một lúc rồi ôm cả hai chị em vào lòng: "Bình vỡ thì mua được. Lòng trung thực của con mới là thứ mẹ quý nhất."\n(Ngữ liệu do app soạn)';
const P4='Mùa hè năm lớp tám, Hùng quyết tâm học bơi dù rất sợ nước. Buổi đầu tiên, cậu sặc nước đến đỏ cả mắt. Buổi thứ hai, cậu bám chặt thành bể, không dám buông tay. Thầy dạy bơi không giục, chỉ nói: "Nước không đáng sợ bằng việc em bỏ cuộc." Đến buổi thứ mười, Hùng tự bơi được hết chiều dài bể. Cậu ngoái lại nhìn mép bể bên kia, nơi mình từng run rẩy, và bật cười.\n(Ngữ liệu do app soạn)';
const P5='Chợ quê họp từ lúc trời còn mờ sương. Bà ngoại tôi gánh đôi quang thúng, bước chân thoăn thoắt trên con đường đất. Gánh hàng của bà chẳng có gì nhiều: mớ rau muống, chục trứng gà, vài bó hành. Vậy mà bao năm, gánh hàng ấy nuôi mẹ tôi khôn lớn, nuôi cả những ước mơ đầu tiên của tôi. Giờ bà đã già, đôi vai không còn gánh nổi. Nhưng mỗi khi đi qua chợ quê, tôi vẫn thấy bóng bà lẫn trong sương sớm.\n(Ngữ liệu do app soạn)';
const POEM='Phượng thắp đỏ sân trường\nVe ngân lời vấn vương\nBàn tay còn vẫy gọi\nMà đã nhớ con đường\nMai mỗi người một ngả\nNhớ nhau, nhớ nhau thương\n(Ngữ liệu do app soạn)';
const PARA='(1) Đọc sách giúp ta mở mang hiểu biết. (2) Sách đưa ta đến những vùng đất chưa từng đặt chân tới. (3) Sách còn giúp ta hiểu thêm về con người và lịch sử. (4) Vì vậy, mỗi người cần hình thành thói quen đọc sách mỗi ngày.';

/* 1. Từ */
add(0,[
 L('Nghĩa gốc – nghĩa chuyển, sắc thái nghĩa','Nghĩa gốc là nghĩa xuất hiện đầu tiên; nghĩa chuyển hình thành từ nghĩa gốc theo phương thức ẩn dụ hoặc hoán dụ. Khi chọn từ, cần để ý sắc thái: trang trọng, tế nhị, thân mật hay suồng sã.',[
  M('Từ "chân" nào được dùng theo nghĩa gốc?',['Bạn Lan bị đau chân.','Chiếc bàn bị gãy một chân.','Ngôi làng nằm dưới chân núi.','Mây trắng bay ở chân trời.'],'Nghĩa gốc của "chân" là bộ phận cơ thể người, động vật dùng để đi, đứng.'),
  M('"Anh ấy là tay vợt số một của tỉnh." Từ "tay" chuyển nghĩa theo phương thức nào?',['Hoán dụ','Ẩn dụ','Nói quá','So sánh'],'Lấy bộ phận (tay) để chỉ người giỏi một môn: quan hệ bộ phận – toàn thể.'),
  M('"Mùa xuân là Tết trồng cây / Làm cho đất nước càng ngày càng xuân." Chữ "xuân" thứ hai nghĩa là gì?',['Tươi đẹp, tràn đầy sức sống (nghĩa chuyển)','Mùa đầu tiên trong năm (nghĩa gốc)','Năm mới','Tuổi già'],'"Xuân" thứ nhất là nghĩa gốc (mùa xuân), "xuân" thứ hai là nghĩa chuyển.'),
  M('Điền từ phù hợp nhất: "Các chiến sĩ đã ___ vì Tổ quốc."',['hi sinh','chết','mất tích','tắt thở'],'"Hi sinh" mang sắc thái trân trọng, tôn kính.'),
  M('Trong "chiếc áo lành", từ "lành" trái nghĩa với từ nào?',['rách','dữ','độc','ốm'],'"Lành" là từ đa nghĩa: áo lành – rách, tính lành – dữ, nấm lành – độc.')]),
 L('Từ loại trong câu','Phó từ đi kèm động từ, tính từ (đã, đang, sẽ, rất, chưa…). Trợ từ nhấn mạnh, tỏ thái độ (chính, ngay, những…). Thán từ bộc lộ cảm xúc hoặc gọi đáp (ôi, trời ơi, này, ơi). Đại từ để trỏ hoặc hỏi (tôi, nó, ai, gì). Kết từ nối các bộ phận (của, bằng, vì… nên).',[
  M('"Em đã làm xong bài." Từ "đã" là từ loại gì?',['Phó từ chỉ thời gian','Trợ từ','Thán từ','Kết từ'],'"Đã" bổ sung ý nghĩa thời gian cho động từ "làm".'),
  M('"Nó ăn những ba bát cơm." Từ "những" là gì?',['Trợ từ, nhấn mạnh và tỏ ý đánh giá là nhiều','Số từ','Phó từ','Đại từ'],'Bỏ "những" câu vẫn đủ nghĩa sự việc; "những" thêm ý "nhiều quá".'),
  M('"Lan ơi, đi học thôi!" Từ "ơi" là gì?',['Thán từ gọi đáp','Trợ từ','Đại từ','Kết từ'],'Thán từ có hai nhóm: bộc lộ cảm xúc và gọi đáp.'),
  M('"Ai cũng yêu quê hương mình." Từ "ai" là gì?',['Đại từ','Danh từ','Phó từ','Thán từ'],'Ở đây "ai" là đại từ phiếm chỉ, chỉ mọi người.'),
  B('Chạm vào câu dùng SAI quan hệ từ',['Vì trời mưa nên trận đấu bị hoãn.','Tuy nhà nghèo nhưng Nam học rất giỏi.','Nếu em chăm chỉ thì em sẽ tiến bộ.','Vì bạn ấy học giỏi nhưng bạn ấy rất khiêm tốn.'],3,'"Vì… nhưng" không đi với nhau. Sửa: "Tuy bạn ấy học giỏi nhưng rất khiêm tốn."')]),
 L('Luyện đề: từ vựng tổng hợp','Dạng câu hỏi thường gặp: tìm từ láy, từ ghép trong đoạn; xác định từ Hán Việt, từ mượn; giải thích sắc thái nghĩa; nhận diện từ tượng hình, tượng thanh.',[
  Y('Đoạn sau có mấy từ láy? Gõ số.',['3','ba'],'Ba từ láy: lấp ló, vi vu, lả tả.','Trăng lấp ló sau rặng tre, gió thổi vi vu, lá rơi lả tả.'),
  M('Từ "vi vu" trong câu trên là từ gì?',['Từ tượng thanh','Từ tượng hình','Từ Hán Việt','Từ ghép chính phụ'],'"Vi vu" mô phỏng âm thanh của gió.','Trăng lấp ló sau rặng tre, gió thổi vi vu, lá rơi lả tả.'),
  M('"Giang sơn", "phụ nữ", "phu nhân" là những từ gì?',['Từ Hán Việt','Từ thuần Việt','Từ địa phương','Từ mượn Ấn – Âu'],'Đều có gốc Hán, đọc theo âm Việt.'),
  M('Vì sao trong lời chia buồn nên viết "Bà đã từ trần" thay vì "Bà chết rồi"?',['Tạo sắc thái trang trọng, tế nhị, tránh gây đau buồn','Vì ngắn hơn','Vì dễ viết hơn','Không có lí do'],'Đây cũng là cách nói giảm nói tránh.'),
  M('"Ra-đi-ô", "in-tơ-nét" là từ gì?',['Từ mượn gốc Ấn – Âu','Từ Hán Việt','Từ thuần Việt','Từ địa phương'],'Mượn từ các ngôn ngữ châu Âu, thường viết có gạch nối.')],{k:'Luyện đề'})
]);

/* 2. Câu */
add(1,[
 L('Câu ghép và phương tiện nối','Các vế câu ghép nối bằng quan hệ từ, cặp quan hệ từ, cặp phó từ hoặc dấu câu. Quan hệ thường gặp: nguyên nhân – kết quả, điều kiện – kết quả, tương phản, tăng tiến, đồng thời, nối tiếp.',[
  M('"Trời càng tối, gió càng lạnh." Quan hệ giữa các vế là gì?',['Tăng tiến','Tương phản','Nguyên nhân – kết quả','Đồng thời'],'Cặp "càng… càng" chỉ quan hệ tăng tiến.'),
  M('"Tôi đi học, mẹ tôi đi làm." là câu gì?',['Câu ghép đẳng lập','Câu ghép chính phụ','Câu đơn','Câu đặc biệt'],'Hai vế ngang hàng, nối bằng dấu phẩy.'),
  F('Điền quan hệ từ phù hợp','Mặc dù trời mưa to ___ chúng em vẫn đến trường đúng giờ.',['nhưng','nên','thì','vì'],['nhưng'],'"Mặc dù… nhưng" chỉ quan hệ tương phản.'),
  M('Câu nào là câu đơn?',['Sáng nay, trên con đường làng, đàn trâu thong thả về đồng.','Mưa tạnh, cầu vồng hiện ra.','Vì lười học nên Nam bị điểm kém.','Gió thổi, mây bay.'],'Câu đầu chỉ có một cụm C–V (đàn trâu // thong thả về đồng), phần trước là trạng ngữ.'),
  M('"Nam không chỉ học giỏi mà còn hát hay." thể hiện quan hệ gì?',['Tăng tiến','Tương phản','Điều kiện – kết quả','Nguyên nhân – kết quả'],'"Không chỉ… mà còn" bổ sung ý ở mức cao hơn.')]),
 L('Rút gọn, đặc biệt, bị động: luyện tập','Nhận diện bằng cách thử: khôi phục được thành phần → câu rút gọn; không có mô hình C–V → câu đặc biệt; chủ ngữ chịu tác động và đổi được thành câu chủ động → câu bị động.',[
  M('"Tiếng chim. Tiếng suối. Tiếng gió reo trên đồi." Các câu này là gì?',['Câu đặc biệt, liệt kê để thông báo sự tồn tại','Câu rút gọn','Câu ghép','Câu bị động'],'Không có cấu trúc C–V và không khôi phục được.'),
  M('– Cậu làm bài tập chưa? – Rồi. Câu "Rồi." là gì?',['Câu rút gọn','Câu đặc biệt','Câu cảm thán','Câu ghép'],'Khôi phục: "Tớ làm bài tập rồi."'),
  M('Trong hội thoại, câu rút gọn có tác dụng gì?',['Làm câu gọn, thông tin nhanh, tránh lặp từ ngữ đã có','Bộc lộ cảm xúc mạnh','Ra lệnh','Nêu thời gian, nơi chốn'],'Cần tránh rút gọn đến mức gây khó hiểu hoặc thiếu lễ phép.'),
  M('Chuyển "Ngôi trường được xây dựng từ năm 1960." sang câu chủ động:',['Người ta xây dựng ngôi trường từ năm 1960.','Ngôi trường xây dựng người ta từ năm 1960.','Năm 1960 được xây ngôi trường.','Ngôi trường là năm 1960.'],'Đưa chủ thể hành động (người ta) lên làm chủ ngữ.'),
  B('Chạm vào câu KHÔNG phải câu bị động',['Con mèo bị con chó đuổi.','Bạn Hà được cô giáo khen.','Chiếc cầu được xây xong năm ngoái.','Em bị đau bụng từ sáng.'],3,'"Bị" ở đây chỉ việc gặp điều không hay, không có câu chủ động tương ứng.')]),
 L('Luyện đề: câu','Đề thi hay hỏi: xác định thành phần biệt lập, kiểu câu theo mục đích, câu khẳng định – phủ định, và tác dụng của kiểu câu trong ngữ cảnh.',[
  M('"Chắc chắn, ngày mai trời sẽ nắng." "Chắc chắn" là thành phần gì?',['Tình thái','Cảm thán','Phụ chú','Gọi – đáp'],'Thể hiện độ tin cậy cao của người nói.'),
  M('"Ôi, quê hương tôi đẹp quá!" có thành phần biệt lập nào?',['Cảm thán ("Ôi")','Tình thái','Phụ chú','Gọi – đáp'],'Thành phần cảm thán bộc lộ tâm lí người nói.'),
  M('"Hà Nội – thủ đô của Việt Nam – là thành phố ngàn năm văn hiến." Phần giữa hai gạch ngang là gì?',['Phụ chú','Tình thái','Trạng ngữ','Vị ngữ'],'Bổ sung thông tin về Hà Nội.'),
  M('"Sao bạn không thử lại một lần nữa?" Câu này dùng để làm gì?',['Khuyên, đề nghị (mục đích cầu khiến)','Hỏi thông tin','Bộc lộ sự tức giận','Kể sự việc'],'Câu nghi vấn dùng với mục đích gián tiếp.'),
  Y('"Không ai không yêu quê hương mình." là câu khẳng định hay phủ định? Gõ đáp án.',['khẳng định','câu khẳng định'],'Phủ định hai lần ("không ai không") tạo ý khẳng định mạnh.')],{k:'Luyện đề'})
]);

/* 3. Biện pháp tu từ */
add(2,[
 L('Nhận diện trong ca dao, tục ngữ','Ca dao, tục ngữ là kho ví dụ quen thuộc của đề thi. Đọc kĩ để thấy hai sự vật được so sánh, ngầm so sánh (ẩn dụ) hay đi liền nhau (hoán dụ).',[
  M('"Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong nguồn chảy ra" dùng biện pháp gì?',['So sánh','Ẩn dụ','Hoán dụ','Nói giảm'],'Có từ so sánh "như": công cha – núi Thái Sơn, nghĩa mẹ – nước trong nguồn.'),
  M('"Gió đưa cây cải về trời / Rau răm ở lại chịu lời đắng cay" — "cây cải", "rau răm" là biện pháp gì?',['Ẩn dụ','Hoán dụ','So sánh','Liệt kê'],'Ngầm chỉ người ra đi và người ở lại chịu cay đắng.'),
  M('"Một cây làm chẳng nên non / Ba cây chụm lại nên hòn núi cao" khuyên điều gì bằng ẩn dụ?',['Đoàn kết tạo nên sức mạnh','Phải trồng nhiều cây','Núi cao rất đẹp','Mỗi người nên làm việc riêng'],'"Một cây", "ba cây" ngầm chỉ cá nhân và tập thể.'),
  M('"Ăn quả nhớ kẻ trồng cây" — "quả", "kẻ trồng cây" là gì?',['Ẩn dụ: thành quả và người tạo ra thành quả','Hoán dụ: bộ phận – toàn thể','So sánh','Nói quá'],'Tục ngữ nhắc lòng biết ơn.'),
  M('"Đứng bên ni đồng, ngó bên tê đồng, mênh mông bát ngát / Đứng bên tê đồng, ngó bên ni đồng, bát ngát mênh mông" nổi bật biện pháp nào?',['Điệp cấu trúc và đảo trật tự từ','Nói giảm','Hoán dụ','Câu hỏi tu từ'],'Lặp cấu trúc, đảo "mênh mông bát ngát" thành "bát ngát mênh mông" gợi cánh đồng rộng đến vô tận.')]),
 L('Nhận diện trong thơ trung đại','Thơ trung đại hay dùng đảo ngữ, đối, ẩn dụ ước lệ, nhân hóa, điệp vần, tả cảnh ngụ tình.',[
  M('"Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà" (Bà Huyện Thanh Quan) nổi bật biện pháp nào?',['Đảo ngữ và đối','Liệt kê','Nói quá','Câu hỏi tu từ'],'Từ láy đưa lên đầu câu, hai câu đối nhau, gợi cảnh thưa thớt, hoang vắng.'),
  M('"Hoa ghen thua thắm liễu hờn kém xanh" (Truyện Kiều) dùng biện pháp gì?',['Nhân hóa','Hoán dụ','Điệp ngữ','Liệt kê'],'Hoa biết "ghen", liễu biết "hờn" như con người.'),
  M('"Cảnh nào cảnh chẳng đeo sầu / Người buồn cảnh có vui đâu bao giờ" (Truyện Kiều) nói về nghệ thuật nào?',['Tả cảnh ngụ tình','Liệt kê','Đối lập','Nói giảm'],'Cảnh vật nhuốm màu tâm trạng con người.'),
  M('"Thân em vừa trắng lại vừa tròn / Bảy nổi ba chìm với nước non" (Hồ Xuân Hương) dùng biện pháp chính nào?',['Ẩn dụ (bánh trôi – người phụ nữ)','Hoán dụ','Điệp vần','Câu hỏi tu từ'],'Hình ảnh chiếc bánh trôi ngầm nói về vẻ đẹp và thân phận người phụ nữ.'),
  M('"Ao thu lạnh lẽo nước trong veo / Một chiếc thuyền câu bé tẻo teo" (Nguyễn Khuyến) có biện pháp gì?',['Điệp vần "eo"','Nói quá','Liệt kê','Đảo ngữ'],'Vần "eo" (veo, teo) gợi không gian thu nhỏ lại, tĩnh lặng, se lạnh.')],{deep:1}),
 L('Viết câu trả lời tác dụng','Câu trả lời đạt điểm tối đa gồm: gọi tên + chỉ rõ từ ngữ → tác dụng hình thức → tác dụng nội dung → thái độ, cảm xúc của tác giả. Thiếu một bước thường bị trừ điểm.',[
  M('Câu trả lời nào đầy đủ nhất cho tác dụng phép so sánh trong "Công cha như núi Thái Sơn"?',['Phép so sánh công cha với núi Thái Sơn làm lời ca dao giàu hình ảnh, gợi cảm; nhấn mạnh công ơn to lớn, vững chãi của cha; thể hiện lòng biết ơn, kính trọng của con cái.','Câu này có phép so sánh.','Núi Thái Sơn rất cao.','Làm câu văn hay hơn.'],'Đáp án đủ cả 4 bước.'),
  M('Câu trả lời "Điệp ngữ \'Buồn trông\' giúp câu thơ nhịp nhàng." còn thiếu gì?',['Tác dụng nội dung và cảm xúc','Tên biện pháp','Từ ngữ biểu hiện','Không thiếu gì'],'Cần thêm: nhấn mạnh nỗi buồn trùng điệp, tăng dần của Kiều; niềm cảm thương của tác giả.'),
  O('Sắp xếp các ý trả lời tác dụng nhân hóa trong "Hoa ghen thua thắm liễu hờn kém xanh"',['Biện pháp nhân hóa: "hoa ghen", "liễu hờn"','Làm câu thơ sinh động, gợi hình, gợi cảm','Nhấn mạnh vẻ đẹp vượt trội khiến thiên nhiên đố kị của Thúy Kiều','Dự báo số phận truân chuyên; thể hiện sự trân trọng, xót thương của tác giả'],'Nhận diện → hình thức → nội dung → cảm xúc.'),
  M('"Tác dụng về hình thức" thường gồm những ý nào?',['Tăng sức gợi hình, gợi cảm, tạo nhịp điệu, làm lời văn sinh động','Nêu chủ đề văn bản','Bộc lộ cảm xúc tác giả','Nêu bài học'],'Ba ý còn lại thuộc về nội dung và tình cảm.'),
  B('Chạm vào ý SAI khi trả lời tác dụng liệt kê "mớ rau muống, chục trứng gà, vài bó hành" (trong một bài viết về người bà bán hàng)',['Liệt kê những món hàng giản dị trong gánh của bà','Gợi sự nghèo khó, vất vả mà tần tảo của bà','Làm nổi bật sự hi sinh âm thầm của bà để nuôi con cháu','Cho thấy bà buôn bán rất giàu có'],3,'Các món hàng ít ỏi, giản dị, không gợi sự giàu có.')]),
 L('Luyện đề: nhận diện nhanh','Mẹo: có từ "như, là, bằng" → so sánh; vật hành động như người → nhân hóa; gọi tên bằng sự vật giống → ẩn dụ, gần gũi → hoán dụ; phóng đại → nói quá; tránh gây đau buồn → nói giảm.',[
  M('"Cánh đồng lúa chín vàng như tấm thảm khổng lồ." Biện pháp gì?',['So sánh','Nhân hóa','Hoán dụ','Nói giảm'],'Có từ so sánh "như".'),
  M('"Cả nhà nín thở chờ kết quả." "Cả nhà" là biện pháp gì?',['Hoán dụ (vật chứa – vật bị chứa)','Ẩn dụ','So sánh','Nói quá'],'"Nhà" chỉ những người trong gia đình.'),
  M('"Bạn ấy khóc như mưa như gió." Biện pháp nổi bật là gì?',['Nói quá','Nói giảm','Hoán dụ','Liệt kê'],'Phóng đại mức độ khóc để nhấn mạnh.'),
  M('"Cụ đã đi xa mãi mãi." Biện pháp gì?',['Nói giảm nói tránh','Nói quá','Ẩn dụ','Điệp ngữ'],'"Đi xa mãi mãi" thay cho "chết".'),
  M('"Trăng ơi, trăng có nhớ không?" Biện pháp nổi bật là gì?',['Nhân hóa (trò chuyện với vật như với người)','Hoán dụ','Liệt kê','Nói quá'],'Đồng thời là câu hỏi tu từ bộc lộ cảm xúc.')],{k:'Luyện đề'})
]);

/* 4. Văn bản và liên kết */
add(3,[
 L('Dẫn và hàm ý: luyện tập','Chuyển lời dẫn: bỏ dấu hai chấm và ngoặc kép, thay đổi đại từ, có thể thêm "rằng/là". Hàm ý: tự hỏi "người nói muốn ngầm nói điều gì?"',[
  M('Chuyển sang lời dẫn gián tiếp: Thầy nói: "Các em hãy chuẩn bị bài thật kĩ."',['Thầy dặn chúng em chuẩn bị bài thật kĩ.','Thầy dặn: "Chúng em chuẩn bị bài."','Thầy nói "các em hãy chuẩn bị bài thật kĩ".','Thầy: chuẩn bị bài.'],'Bỏ ngoặc kép, đổi "các em" thành "chúng em".'),
  M('Câu nào là lời dẫn trực tiếp đúng hình thức?',['Bác Hồ từng dạy: "Không có việc gì khó, chỉ sợ lòng không bền."','Bác Hồ từng dạy "không có việc gì khó, chỉ sợ lòng không bền".','Bác Hồ từng dạy: không có việc gì khó, chỉ sợ lòng không bền.','Bác Hồ từng dạy rằng: "không có việc gì khó".'],'Đủ dấu hai chấm, ngoặc kép, giữ nguyên văn và viết hoa chữ đầu.'),
  M('Mẹ hỏi: "Con học bài xong chưa?" Con đáp: "Con mới ăn cơm xong ạ." Câu trả lời hàm ý gì?',['Con chưa học bài','Con đã học xong bài','Con không thích học','Con thấy cơm ngon'],'Không nói thẳng nhưng ngầm cho biết chưa kịp học.'),
  M('Nói với người đang phơi quần áo: "Trời sắp mưa rồi đấy!" Câu này hàm ý gì?',['Nên cất quần áo vào','Trời hôm nay đẹp','Hãy ra ngoài chơi','Không có hàm ý'],'Hàm ý là phần suy ra được từ ngữ cảnh.'),
  M('Nghĩa tường minh là gì?',['Phần thông báo diễn đạt trực tiếp bằng từ ngữ trong câu','Phần nghĩa phải suy luận mới hiểu','Nghĩa của từ Hán Việt','Nghĩa chuyển của từ'],'Ngược với hàm ý.')]),
 L('Liên kết và kiểu đoạn: luyện tập','Xác định kiểu đoạn bằng vị trí câu chủ đề. Xác định phép liên kết bằng cách tìm từ ngữ ở câu sau gắn với câu trước.',[
  M('Đoạn văn trên thuộc kiểu nào?',['Tổng – phân – hợp','Diễn dịch','Quy nạp','Song song'],'Câu (1) nêu ý khái quát, câu (4) khái quát lại, ở giữa là các ý cụ thể.',PARA),
  M('Từ "Sách" lặp lại ở câu (2), (3) thể hiện phép liên kết nào?',['Phép lặp','Phép thế','Phép nối','Phép liên tưởng'],'Lặp từ ngữ biểu thị chủ đề.',PARA),
  M('"Vì vậy" ở câu (4) thể hiện phép liên kết nào?',['Phép nối','Phép lặp','Phép thế','Phép đồng nghĩa'],'Từ nối đầu câu chỉ quan hệ kết luận.',PARA),
  M('Đoạn sau thuộc kiểu nào?',['Quy nạp','Diễn dịch','Song song','Tổng – phân – hợp'],'Các ý cụ thể đi trước, câu chủ đề đứng cuối.','Mẹ dậy sớm nấu cơm. Mẹ đưa em đến trường. Tối về, mẹ lại kèm em học. Mẹ là người hi sinh thầm lặng nhất trong gia đình.'),
  F('Điền từ ngữ để có phép thế','Nguyễn Trãi là anh hùng dân tộc. ___ còn là danh nhân văn hóa thế giới.',['Ông','Tuy nhiên','Vì vậy','Hôm nay'],['Ông'],'"Ông" thay thế cho "Nguyễn Trãi".')]),
 L('Luyện đề: dấu câu','Đề thường hỏi công dụng của một dấu câu cụ thể trong đoạn trích. Hãy nêu đúng công dụng gắn với ngữ cảnh.',[
  M('Dấu ngoặc kép trong câu: Họ gọi anh là "người khổng lồ" vì anh rất thấp bé. dùng để làm gì?',['Đánh dấu từ ngữ dùng với hàm ý đặc biệt (mỉa mai)','Đánh dấu lời dẫn trực tiếp','Đánh dấu tên tác phẩm','Đánh dấu phần chú thích'],'Từ ngữ được dùng ngược nghĩa thông thường.'),
  M('Dấu chấm phẩy trong "Mùa xuân, cây cối đâm chồi; mùa hạ, phượng nở đỏ; mùa thu, lá vàng rơi." dùng để làm gì?',['Ngăn cách các vế của câu ghép phức tạp','Kết thúc câu','Đánh dấu lời thoại','Báo hiệu phần giải thích'],'Mỗi vế đã có dấu phẩy bên trong nên dùng chấm phẩy để phân ranh giới rõ hơn.'),
  M('Dấu gạch ngang trong "– Con chào mẹ ạ!" dùng để làm gì?',['Đánh dấu lời thoại','Nối các từ trong liên danh','Đánh dấu phần chú thích','Liệt kê'],'Gạch ngang đầu dòng báo hiệu lời nhân vật.'),
  M('Dấu hai chấm trong "Vườn nhà em có nhiều loại cây: cam, bưởi, nhãn, xoài." dùng để làm gì?',['Báo hiệu phần liệt kê, giải thích','Đánh dấu lời dẫn','Kết thúc câu','Ngăn các vế câu ghép'],'Phần sau giải thích cụ thể "nhiều loại cây".'),
  M('Dấu ba chấm trong: Bạn ấy ấp úng: "Tớ… tớ xin lỗi." dùng để làm gì?',['Thể hiện lời nói ngập ngừng, đứt quãng','Liệt kê chưa hết','Kết thúc câu hỏi','Đánh dấu chú thích'],'Gợi tâm trạng lúng túng, ngại ngùng.')],{k:'Luyện đề'})
]);

/* 5. Thể thơ */
add(4,[
 L('Lục bát, song thất lục bát: luyện tập','Đếm tiếng, tìm vần, kiểm tra luật bằng – trắc ngay trên câu thơ. Ca dao là ngữ liệu luyện tập rất tốt.',[
  M('Câu "Lá xanh bông trắng lại chen nhị vàng" (ca dao) — tiếng thứ 6 là tiếng nào?',['chen','lại','nhị','trắng'],'Lá(1) xanh(2) bông(3) trắng(4) lại(5) chen(6) nhị(7) vàng(8).'),
  M('Trong cặp lục bát "Trong đầm gì đẹp bằng sen / Lá xanh bông trắng lại chen nhị vàng", tiếng "sen" vần với tiếng nào?',['chen','vàng','xanh','trắng'],'Tiếng cuối dòng 6 vần với tiếng thứ 6 dòng 8.'),
  M('Hai tiếng "chen" và "vàng" (tiếng 6 và 8 của dòng bát) có đặc điểm gì?',['Đều thanh bằng nhưng khác dấu: ngang – huyền','Đều thanh trắc','Cùng thanh huyền','Không có quy định'],'Đúng luật lục bát.'),
  Y('Trong một khổ song thất lục bát, câu thứ ba có mấy tiếng? Gõ số.',['6','sáu'],'Thứ tự số tiếng: 7 – 7 – 6 – 8.'),
  M('Câu "Đèn có biết dường bằng chẳng biết" (Chinh phụ ngâm) ngắt nhịp thế nào?',['3/4','4/3','2/5','2/2/3'],'"Đèn có biết / dường bằng chẳng biết": nhịp 3/4 đặc trưng của câu thất.')]),
 L('Nhận diện thể thơ','Đếm số câu và số chữ mỗi câu trước, sau đó xem vần, nhịp, bố cục.',[
  M('Bài thơ 8 câu, mỗi câu 7 chữ, mở đầu "Bước tới Đèo Ngang bóng xế tà / Cỏ cây chen đá, lá chen hoa" thuộc thể nào?',['Thất ngôn bát cú Đường luật','Thất ngôn tứ tuyệt','Song thất lục bát','Thơ tự do'],'Qua Đèo Ngang của Bà Huyện Thanh Quan.'),
  M('Bài "Bánh trôi nước" (4 câu, mỗi câu 7 chữ) thuộc thể nào?',['Thất ngôn tứ tuyệt','Thất ngôn bát cú','Ngũ ngôn','Lục bát'],'Tứ tuyệt: bốn câu.'),
  M('Câu "Bước tới Đèo Ngang bóng xế tà" ngắt nhịp thế nào?',['4/3','3/4','2/5','2/2/3'],'"Bước tới Đèo Ngang / bóng xế tà".'),
  M('Khổ thơ mỗi dòng 5 tiếng, nhịp 2/3 hoặc 3/2 là thể thơ gì?',['Thơ năm chữ','Thơ bốn chữ','Thơ bảy chữ','Lục bát'],'Thơ năm chữ còn gọi là thơ ngũ ngôn hiện đại.'),
  B('Chạm vào phát biểu SAI về thơ tự do',['Không quy định số tiếng trong mỗi dòng','Số dòng mỗi khổ có thể khác nhau','Bắt buộc gieo vần ở tất cả các dòng','Nhịp điệu do cảm xúc chi phối'],2,'Thơ tự do có thể có vần hoặc không, gieo vần linh hoạt.')],{deep:1}),
 L('Đọc hiểu thơ','Câu hỏi đọc hiểu thơ thường gồm: thể thơ, vần – nhịp, nhân vật trữ tình, biện pháp tu từ và tác dụng, cảm xúc chủ đạo, thông điệp.',[
  M('Đoạn thơ trên viết theo thể thơ nào?',['Năm chữ','Bốn chữ','Lục bát','Thất ngôn tứ tuyệt'],'Mỗi dòng có 5 tiếng.',POEM),
  M('Các tiếng "trường – vương – đường – thương" cho thấy cách gieo vần nào?',['Vần chân, cùng vần "ương"','Vần lưng','Không có vần','Vần trắc'],'Vần gieo ở cuối dòng là vần chân.',POEM),
  M('Từ "thắp" trong "Phượng thắp đỏ sân trường" là biện pháp gì?',['Ẩn dụ (cách thức): hoa phượng nở rực như thắp lửa','So sánh','Hoán dụ','Nói giảm'],'Gợi màu đỏ rực rỡ, ấm nóng của mùa hè.',POEM),
  M('Điệp ngữ "Nhớ nhau, nhớ nhau thương" có tác dụng gì?',['Nhấn mạnh nỗi nhớ, sự lưu luyến khi phải chia xa, tạo nhịp ngân nga','Liệt kê các bạn trong lớp','Làm câu thơ dài hơn','Nêu thời gian chia tay'],'Lặp "nhớ nhau" như một lời thì thầm không dứt.',POEM),
  M('Cảm xúc chủ đạo của đoạn thơ là gì?',['Bâng khuâng, lưu luyến khi sắp chia tay tuổi học trò','Vui mừng vì được nghỉ hè','Giận dỗi bạn bè','Lo lắng vì bài kiểm tra'],'Nhân vật trữ tình là người học trò sắp chia xa mái trường.',POEM)],{k:'Luyện đề'})
]);

/* 6. Đọc hiểu truyện */
add(5,[
 L('Ngữ liệu 2: ngôi thứ nhất','Với ngôi thứ nhất, người kể xưng "tôi", vừa kể vừa bộc lộ trực tiếp suy nghĩ, cảm xúc.',[
  M('Đoạn trích được kể theo ngôi nào?',['Ngôi thứ nhất','Ngôi thứ ba','Ngôi thứ hai','Không có người kể'],'Người kể xưng "tôi", là người cháu.',P2),
  M('Ngôi kể này có tác dụng gì?',['Câu chuyện chân thực, dễ bộc lộ suy nghĩ, cảm xúc của người cháu','Giúp kể khách quan về mọi nhân vật','Làm câu chuyện mất tự nhiên','Chỉ để kể suy nghĩ của ông'],'Người đọc thấy rõ sự trưởng thành từ bên trong nhân vật "tôi".',P2),
  M('Câu nói của ông "Cây cũng như người… Không uốn nắn thì khó thành dáng" hàm ý gì?',['Con người cũng cần được rèn luyện, dạy dỗ mới trưởng thành','Cây si rất khó trồng','Ông không thích cây mọc tự do','Người phải uốn cây mỗi ngày'],'Lời ông nói về cây nhưng ngầm nói về đạo làm người.',P2),
  M('"vụng về như ngày ông dạy tôi cầm bút" dùng biện pháp gì?',['So sánh','Hoán dụ','Nói quá','Liệt kê'],'Gợi lại kỉ niệm, cho thấy vai trò của ông được đổi chiều: giờ cháu chăm sóc cây thay ông.',P2),
  M('Chi tiết "ông xoa đầu tôi, không nói gì" và câu "Tôi hiểu, mình vừa lớn thêm một chút" thể hiện điều gì?',['Tình yêu thương lặng lẽ của ông và sự trưởng thành của cháu khi biết sống có trách nhiệm','Ông giận cháu','Cháu muốn được khen','Chậu cây bị hỏng'],'Đây là chi tiết thể hiện chủ đề của câu chuyện.',P2)]),
 L('Ngữ liệu 3: tình huống và chi tiết','Tình huống truyện đặt nhân vật trước một lựa chọn. Cách nhân vật lựa chọn bộc lộ tính cách và chủ đề.',[
  M('Tình huống truyện là gì?',['Lan làm vỡ bình, giấu đi, khiến em gái bị nghi oan','Mẹ mua bình gốm mới','Lan được điểm cao','Bé Na làm vỡ bình'],'Tình huống buộc Lan phải đối diện với lương tâm.',P3),
  M('"chữ cứ nhảy múa trước mắt" cho thấy điều gì?',['Lan bồn chồn, áy náy, không thể tập trung (nhân hóa)','Lan học rất vui','Sách bị in lỗi','Lan bị đau mắt'],'Biện pháp nhân hóa diễn tả tâm trạng bất an.',P3),
  M('Điều gì khiến Lan đứng dậy nhận lỗi?',['Thương em bị nghi oan và lương tâm cắn rứt','Sợ mẹ phát hiện mảnh vỡ','Muốn được mẹ khen','Mẹ bắt Lan nhận'],'Chi tiết "Nhìn em, Lan đứng dậy" cho thấy nguyên nhân.',P3),
  M('Lời của mẹ cuối truyện thể hiện điều gì?',['Đề cao lòng trung thực hơn giá trị của đồ vật','Mẹ không quý chiếc bình','Mẹ trách Lan','Mẹ sẽ mua bình mới đắt hơn'],'Đây cũng là thông điệp của truyện.',P3),
  M('Thông điệp phù hợp nhất của câu chuyện là gì?',['Hãy trung thực và dũng cảm nhận lỗi, nhất là khi lỗi của mình làm người khác chịu oan','Đừng chơi gần đồ dễ vỡ','Em nhỏ hay nghịch','Nên giấu lỗi để khỏi bị mắng'],'Thông điệp gắn với nhân vật, tình huống và lời mẹ.',P3)],{deep:1}),
 L('Ngữ liệu 4: chi tiết và vận dụng','Câu hỏi vận dụng (đồng ý không, vì sao; em sẽ làm gì) cần quan điểm rõ ràng và 2–3 lí do thuyết phục.',[
  M('Các chi tiết "Buổi đầu tiên… Buổi thứ hai… Đến buổi thứ mười" cho thấy điều gì?',['Quá trình kiên trì từng bước vượt qua nỗi sợ của Hùng','Hùng bơi rất giỏi từ đầu','Thầy rất nghiêm khắc','Bể bơi rất sâu'],'Trình tự thời gian tăng tiến làm nổi bật sự bền bỉ.',P4),
  M('Lời thầy "Nước không đáng sợ bằng việc em bỏ cuộc" có ý nghĩa gì?',['Điều đáng sợ nhất không phải khó khăn mà là từ bỏ','Nước rất nguy hiểm','Không nên học bơi','Thầy muốn Hùng nghỉ học'],'Lời thầy là động lực giúp Hùng tiếp tục.',P4),
  M('Chi tiết Hùng "ngoái lại nhìn mép bể… và bật cười" thể hiện điều gì?',['Niềm vui, tự hào vì đã vượt qua chính mình','Hùng chế giễu bạn','Hùng muốn bỏ về','Hùng sợ hãi'],'"Nơi mình từng run rẩy" đối lập với tiếng cười hiện tại.',P4),
  M('Câu trả lời nào tốt nhất cho câu hỏi: "Em có đồng ý với lời thầy không? Vì sao?"',['Đồng ý. Vì nỗi sợ có thể vượt qua bằng luyện tập; bỏ cuộc khiến ta mất cơ hội trưởng thành; kiên trì giúp ta tự tin hơn.','Đồng ý vì thầy nói đúng.','Không đồng ý vì nước rất sâu.','Em thích bơi.'],'Quan điểm rõ + nhiều lí do cụ thể.',P4),
  M('Bài học hành động phù hợp nhất rút ra từ truyện là gì?',['Đặt mục tiêu nhỏ, luyện tập đều đặn mỗi ngày khi học một kĩ năng mới khó với mình','Tránh xa những việc mình sợ','Chờ người khác làm giúp','Chỉ học khi có thầy giục'],'Bài học hành động cần cụ thể, thực hiện được.',P4)]),
 L('Ngữ liệu 5: tổng hợp','Một đề đọc hiểu thường có 5–6 câu đủ ba mức. Làm lần lượt từ dễ đến khó, bám sát ngữ liệu.',[
  M('Đoạn trích được kể theo ngôi nào?',['Ngôi thứ nhất','Ngôi thứ ba','Ngôi thứ hai','Không xác định'],'Người kể xưng "tôi", là cháu của bà.',P5),
  M('Phép liệt kê "mớ rau muống, chục trứng gà, vài bó hành" có tác dụng gì?',['Gợi sự giản dị, ít ỏi của gánh hàng, qua đó thấy sự tần tảo của bà','Cho thấy bà rất giàu','Liệt kê món ăn ngon','Không có tác dụng'],'Gánh hàng nhỏ nhưng nuôi cả gia đình.',P5),
  M('Cụm từ "nuôi cả những ước mơ đầu tiên của tôi" cho thấy điều gì?',['Bà không chỉ nuôi lớn con cháu mà còn nâng đỡ ước mơ của cháu; thể hiện lòng biết ơn','Bà bán ước mơ','Cháu không có ước mơ','Bà muốn cháu đi chợ'],'Cách nói giàu sức gợi, mở rộng ý nghĩa của gánh hàng.',P5),
  M('Hình ảnh "thấy bóng bà lẫn trong sương sớm" ở cuối đoạn gợi điều gì?',['Nỗi nhớ thương, hình bóng bà khắc sâu trong tâm trí người cháu','Bà vẫn ra chợ mỗi ngày','Trời có nhiều sương','Cháu nhìn nhầm người'],'Hình ảnh vừa thực vừa ảo, chứa đựng tình cảm.',P5),
  M('Thông điệp của đoạn trích là gì?',['Biết ơn, trân trọng sự hi sinh thầm lặng của ông bà, cha mẹ','Nên đi chợ sớm','Gánh hàng rất nặng','Chợ quê rất đông'],'Thông điệp rút ra từ cảm xúc và chi tiết của văn bản.',P5)],{k:'Luyện đề'})
]);

/* 7. Đoạn văn NLVH */
add(6,[
 L('Mở đoạn và câu chủ đề','Câu chủ đề phải nêu được đối tượng phân tích và nhận xét khái quát về nội dung (và nghệ thuật nếu có thể). Tránh câu chung chung, lạc đề.',[
  M('Câu chủ đề nào phù hợp nhất cho đề phân tích hai câu đầu bài Tự tình (bài 2)?',['Hai câu thơ mở đầu bài Tự tình (bài 2) đã khắc họa nỗi cô đơn, chua xót của người phụ nữ trong đêm khuya cùng bản lĩnh không chịu khuất phục.','Hồ Xuân Hương là nhà thơ nữ.','Bài thơ có 8 câu.','Em rất thích bài thơ này.'],'Câu chủ đề nêu đối tượng + nội dung khái quát.'),
  M('Mở đoạn cần có những gì?',['Tác giả, tác phẩm, đối tượng phân tích và nhận xét khái quát','Tiểu sử tác giả thật chi tiết','Tóm tắt toàn bộ truyện','Chép lại cả bài thơ'],'Mở đoạn ngắn gọn, đi thẳng vào vấn đề.'),
  B('Đề: phân tích nhân vật Vũ Nương. Chạm vào câu lạc đề',['Nguyễn Dữ đã xây dựng thành công hình tượng Vũ Nương.','Vũ Nương là người phụ nữ đức hạnh mà bất hạnh.','Truyện Kiều là kiệt tác của Nguyễn Du.','Bi kịch của nàng tố cáo xã hội nam quyền bất công.'],2,'Câu này không nói về Vũ Nương.'),
  M('Trong đoạn văn diễn dịch phân tích thơ, câu chủ đề đặt ở đâu?',['Đầu đoạn','Cuối đoạn','Giữa đoạn','Không cần câu chủ đề'],'Đoạn quy nạp mới đặt câu chủ đề ở cuối.'),
  M('Đề "Viết đoạn văn ghi lại cảm nghĩ về bài thơ" khác đề "phân tích" ở điểm nào?',['Nhấn vào cảm xúc, suy nghĩ cá nhân nhưng vẫn cần dẫn chứng từ bài thơ','Không cần dẫn chứng','Chỉ cần kể lại bài thơ','Chỉ cần liệt kê biện pháp tu từ'],'Cảm nghĩ phải xuất phát từ văn bản, không viết lan man.')]),
 L('Phân tích hình ảnh và biện pháp','Mỗi ý phân tích gồm: trích dẫn → chỉ ra nghệ thuật → phân tích tác dụng → chốt ý nghĩa. Tránh lời khen chung chung.',[
  M('Câu phân tích nào tốt nhất cho câu thơ "Trơ cái hồng nhan với nước non" (Hồ Xuân Hương)?',['Từ "trơ" đảo lên đầu câu nhấn mạnh sự trơ trọi, tủi hổ mà cũng đầy thách thức của "hồng nhan" giữa "nước non" rộng lớn.','Câu thơ rất hay.','Câu thơ có 7 chữ.','Nước non là sông núi.'],'Có trích dẫn, chỉ nghệ thuật, phân tích ý nghĩa.'),
  M('Khi phân tích "văng vẳng trống canh dồn", cần làm rõ điều gì?',['Âm thanh từ xa vọng lại, nhịp dồn dập gợi thời gian trôi gấp và tâm trạng rối bời','Màu sắc của đêm','Mùi hương của hoa','Số chữ trong câu'],'Lấy động tả tĩnh, lấy âm thanh gợi tâm trạng.'),
  M('Nghệ thuật nổi bật cần nói đến khi phân tích "Ao thu lạnh lẽo nước trong veo / Một chiếc thuyền câu bé tẻo teo" là gì?',['Vần "eo" gợi không gian thu nhỏ hẹp, tĩnh lặng, se lạnh','Phép nói quá','Câu hỏi tu từ','Liệt kê'],'Âm "eo" khép lại, gợi cảm giác thu nhỏ dần.'),
  O('Sắp xếp các bước của một ý phân tích hoàn chỉnh',['Trích dẫn: "Cỏ non xanh tận chân trời"','Chỉ ra nghệ thuật: gam màu xanh non trải dài tới chân trời','Phân tích: gợi không gian mùa xuân khoáng đạt, tràn đầy sức sống','Chốt ý: thể hiện tâm hồn trẻ trung của con người khi du xuân'],'Trích – chỉ – phân tích – chốt.'),
  M('Câu nào là lời nhận xét chung chung, cần tránh?',['Câu thơ sử dụng nhiều biện pháp nghệ thuật đặc sắc, rất hay và ý nghĩa.','Phép so sánh làm hình ảnh bàn tay mẹ ấm áp như nắng xuân.','Điệp ngữ "Buồn trông" nhấn mạnh nỗi buồn tăng dần.','Từ láy "lom khom" gợi dáng người nhỏ bé, vất vả.'],'Không chỉ rõ biện pháp nào, hay ở đâu.')],{deep:1}),
 W('Phân tích hai câu thơ Tự tình (bài 2)','Gợi ý: thời gian "đêm khuya", âm thanh "văng vẳng trống canh dồn"; từ "trơ" đảo lên đầu câu; "cái hồng nhan" đặt cạnh "nước non". Xem sổ tay mục Đoạn văn nghị luận văn học.','Viết đoạn văn (khoảng 150–200 chữ) phân tích hai câu thơ mở đầu bài Tự tình (bài 2) của Hồ Xuân Hương:\nĐêm khuya văng vẳng trống canh dồn,\nTrơ cái hồng nhan với nước non.','Có câu chủ đề; phân tích thời gian, không gian đêm khuya và âm thanh trống canh dồn dập gợi thời gian trôi và tâm trạng rối bời; phân tích nghệ thuật đảo ngữ với từ "trơ", cụm "cái hồng nhan" đối lập "nước non" để thấy nỗi cô đơn, tủi hổ mà vẫn thách thức; trích dẫn đúng; kết đoạn khái quát; diễn đạt mạch lạc.','Dàn ý gợi ý:\n– Câu chủ đề: hai câu thơ khắc họa nỗi cô đơn, chua xót và bản lĩnh của người phụ nữ.\n– Câu 1: "đêm khuya", "văng vẳng", "dồn" → thời gian, âm thanh, tâm trạng rối bời.\n– Câu 2: đảo ngữ "trơ", "cái hồng nhan" trước "nước non" → trơ trọi, tủi hổ mà thách thức.\n– Nghệ thuật: thất ngôn bát cú chữ Nôm, từ ngữ táo bạo.\n– Kết đoạn: tiếng nói thân phận và khát vọng của người phụ nữ.'),
 L('Đoạn văn phân tích nhân vật truyện','Phân tích nhân vật qua: lời nói, hành động, tâm trạng, quan hệ với nhân vật khác, chi tiết miêu tả; sau đó đánh giá nghệ thuật xây dựng nhân vật.',[
  M('Phân tích nhân vật cần dựa vào những gì?',['Lời nói, hành động, tâm trạng, quan hệ với nhân vật khác, chi tiết miêu tả','Chỉ ngoại hình','Chỉ tên nhân vật','Ý kiến của bạn bè'],'Nhân vật hiện lên toàn diện qua nhiều phương diện.'),
  M('Luận điểm nào phù hợp khi phân tích Vũ Nương?',['Vũ Nương là người con dâu hiếu thảo, tận tình chăm sóc mẹ chồng','Vũ Nương là người ham giàu sang','Vũ Nương là nhân vật phản diện','Vũ Nương là vợ của Phan Lang'],'Bám sát văn bản Chuyện người con gái Nam Xương.'),
  M('Dẫn chứng nào phù hợp cho luận điểm "Vũ Nương thủy chung"?',['Khi chồng đi lính, nàng ở nhà một mình nuôi con, một lòng chờ chồng','Nàng gieo mình xuống sông','Nàng gặp Phan Lang dưới thủy cung','Trương Sinh nghi oan nàng'],'Dẫn chứng phải trực tiếp chứng minh cho luận điểm.'),
  M('Đánh giá nghệ thuật xây dựng nhân vật Vũ Nương nên nêu điều gì?',['Kết hợp hiện thực và kì ảo, khắc họa qua lời nói, hành động, đặt trong tình huống oan khuất','Nhân vật có tên đẹp','Truyện có nhiều nhân vật','Truyện viết rất dài'],'Đánh giá nghệ thuật làm đoạn văn sâu hơn.'),
  O('Sắp xếp bố cục đoạn văn phân tích nhân vật',['Giới thiệu nhân vật và nhận xét chung','Phân tích phẩm chất qua lời nói, hành động','Phân tích số phận, bi kịch của nhân vật','Đánh giá nghệ thuật xây dựng nhân vật','Khẳng định ý nghĩa của nhân vật'],'Từ phẩm chất đến số phận rồi đến đánh giá.')]),
 W('Phân tích nhân vật trong ngữ liệu','Gợi ý: Minh trong "Chiếc ô vàng" (khoá này, chặng Đọc hiểu truyện, bài 1). Chú ý chi tiết "Minh nhìn chiếc ô, rồi nhìn bà", lời nói của Minh, tâm trạng "thấp thỏm sợ mẹ mắng" và phản ứng của người mẹ.','Viết đoạn văn (khoảng 150–200 chữ) phân tích nhân vật Minh trong ngữ liệu "Chiếc ô vàng" (chặng Đọc hiểu truyện).','Có câu chủ đề nêu nét nổi bật của nhân vật; phân tích được ít nhất 2 chi tiết (sự đắn đo khi nhìn chiếc ô và bà cụ; hành động dúi ô và lời nói; tâm trạng thấp thỏm khi về nhà); thấy được lòng tốt hồn nhiên, biết sẻ chia; có nhận xét về cách kể chuyện; kết đoạn nêu ý nghĩa; diễn đạt mạch lạc.','Dàn ý gợi ý:\n– Câu chủ đề: Minh là cậu bé giàu lòng trắc ẩn, biết sẻ chia.\n– Chi tiết đắn đo: món đồ mới quý – người đang cần giúp.\n– Hành động, lời nói: dúi ô, nói dối nhẹ để bà yên tâm nhận.\n– Tâm trạng về nhà: thấp thỏm → hồn nhiên, chân thật.\n– Nghệ thuật: ngôi thứ ba, chi tiết chọn lọc, kết thúc bất ngờ.\n– Kết đoạn: bài học về lòng tốt.'),
 L('Lỗi thường gặp và cách sửa','Lỗi hay gặp: câu thiếu chủ ngữ, kể lại thay vì phân tích, trích thơ sai, lặp từ, thiếu câu kết.',[
  B('Chạm vào câu sai ngữ pháp',['Bằng nghệ thuật ẩn dụ, nhà thơ đã gửi gắm nỗi nhớ quê.','Qua đoạn thơ đã cho ta thấy tình yêu quê hương tha thiết.','Hình ảnh cánh cò gợi vẻ đẹp làng quê yên bình.','Đoạn thơ khép lại bằng một câu hỏi day dứt.'],1,'Câu thiếu chủ ngữ. Sửa: "Đoạn thơ đã cho ta thấy…".'),
  M('Cách trích hai câu thơ nào ĐÚNG?',['"Đêm khuya văng vẳng trống canh dồn / Trơ cái hồng nhan với nước non"','Đêm khuya văng vẳng trống canh dồn, trơ cái hồng nhan với nước non','"Đêm khuya văng vẳng trống canh / Trơ cái hồng nhan"','"đêm khuya văng vẳng trống canh dồn trơ cái hồng nhan với nước non"'],'Đủ ngoặc kép, đúng nguyên văn, ngăn dòng bằng gạch chéo.'),
  M('Câu nào là KỂ LẠI chứ chưa phải phân tích?',['Vũ Nương gieo mình xuống sông Hoàng Giang rồi được Linh Phi cứu.','Hành động gieo mình là lời khẳng định đau đớn về sự trong sạch của Vũ Nương.','Chi tiết cái bóng vừa thắt nút vừa mở nút câu chuyện.','Bi kịch của nàng tố cáo xã hội nam quyền.'],'Câu đầu chỉ thuật lại sự việc, chưa nêu ý nghĩa.'),
  M('Cách sửa lỗi lặp từ tốt nhất: "Bài thơ hay. Bài thơ thể hiện tình yêu. Bài thơ có nhiều biện pháp."',['Bài thơ không chỉ thể hiện tình yêu tha thiết mà còn hấp dẫn nhờ nhiều biện pháp nghệ thuật đặc sắc.','Bài thơ bài thơ bài thơ.','Thơ hay. Thơ yêu. Thơ biện pháp.','Bỏ hết các câu.'],'Gộp ý và dùng phép liên kết hợp lí.'),
  M('Đoạn văn thiếu câu kết sẽ thế nào?',['Thiếu sự khép lại, khái quát ý, đoạn văn bị hẫng','Hay hơn vì ngắn','Không ảnh hưởng gì','Được cộng điểm'],'Câu kết khẳng định lại chủ đề, có thể nêu cảm nghĩ.')],{k:'Luyện đề'}),
 W('Cảm nghĩ về câu ca dao','Gợi ý: đây là đề cảm nghĩ. Nêu ấn tượng chung, phân tích hai hình ảnh so sánh, nói cảm xúc và suy nghĩ của em về công ơn cha mẹ, liên hệ bản thân.','Viết đoạn văn (khoảng 150 chữ) ghi lại cảm nghĩ của em về câu ca dao:\nCông cha như núi Thái Sơn,\nNghĩa mẹ như nước trong nguồn chảy ra.','Đúng kiểu đoạn cảm nghĩ; có câu chủ đề; chỉ ra và cảm nhận hai hình ảnh so sánh (núi Thái Sơn – to lớn, vững chãi; nước trong nguồn – dạt dào, bất tận); bày tỏ cảm xúc chân thành; liên hệ bản thân hợp lí; diễn đạt mạch lạc.','Dàn ý gợi ý:\n– Câu chủ đề: câu ca dao chạm đến lòng biết ơn cha mẹ.\n– Hình ảnh núi Thái Sơn: công cha lớn lao, vững chãi.\n– Hình ảnh nước trong nguồn: tình mẹ dạt dào, không bao giờ cạn.\n– Cảm xúc của em; liên hệ một kỉ niệm.\n– Kết đoạn: việc em sẽ làm để đền đáp.')
]);

/* 8. NLXH: thêm 13 bài */
add(7,[
 L('Đề tương tự: tinh thần tự học','Đề: Suy nghĩ của em về tinh thần tự học của học sinh hiện nay. Dạng nghị luận về một vấn đề (tư tưởng tích cực).',[
  M('Cách giải thích "tự học" đúng nhất là gì?',['Chủ động tìm tòi, tiếp thu kiến thức, rèn kĩ năng mà không ỷ lại vào người khác','Học một mình, không hỏi ai','Học thật nhiều giờ mỗi ngày','Chỉ học trên mạng'],'Tự học là chủ động, không phải cô lập.'),
  B('Chạm vào biểu hiện KHÔNG phải tự học',['Tự lập kế hoạch ôn tập mỗi tối','Tìm thêm tài liệu để hiểu sâu bài học','Chép lời giải trên mạng để nộp bài','Tự đặt câu hỏi khi đọc sách'],2,'Chép lời giải là ỷ lại, ngược với tự học.'),
  M('Ý nghĩa của tự học với cá nhân là gì?',['Hiểu sâu, nhớ lâu, rèn tính chủ động và bản lĩnh','Được thầy cô khen','Không cần đến trường','Có nhiều thời gian chơi'],'Có thể mở rộng: với xã hội là tạo nguồn nhân lực chủ động, sáng tạo.'),
  M('Phản đề phù hợp cho đề này là gì?',['Phê phán lối học thụ động, ỷ lại; phân biệt tự học với học một mình không hỏi ai','Phê phán người đọc sách','Khen người học thêm nhiều','Không cần phản đề'],'Phản đề giúp bài viết nhiều chiều.'),
  M('Bài học hành động nào cụ thể nhất?',['Mỗi ngày dành 30 phút tự ôn bài và ghi lại câu hỏi để hỏi thầy cô','Em sẽ cố gắng hơn','Em sẽ học tốt','Em sẽ tự học'],'Bài học hành động cần việc làm cụ thể, đo được.')]),
 L('Đề tương tự: nghiện điện thoại','Đề: Hiện tượng học sinh nghiện điện thoại thông minh. Dạng nghị luận về một hiện tượng tiêu cực.',[
  M('Câu nào nêu thực trạng thuyết phục nhất?',['Nhiều học sinh dùng điện thoại hàng giờ mỗi ngày, thức khuya lướt mạng xã hội, sao nhãng học tập','Điện thoại rất đẹp','Ai cũng có điện thoại','Điện thoại có nhiều màu'],'Thực trạng cần cụ thể, có biểu hiện rõ.'),
  M('Nguyên nhân chủ quan là gì?',['Học sinh thiếu kĩ năng quản lí thời gian, thiếu tự chủ, tò mò','Nội dung trên mạng quá hấp dẫn','Cha mẹ bận rộn','Giá điện thoại rẻ'],'Ba đáp án còn lại là nguyên nhân khách quan.'),
  M('Nguyên nhân khách quan là gì?',['Các ứng dụng được thiết kế để giữ chân người dùng; cha mẹ ít thời gian bên con','Học sinh lười','Học sinh thiếu tự chủ','Học sinh thích thể hiện'],'Khách quan: từ bên ngoài bản thân.'),
  M('Hậu quả đối với gia đình là gì?',['Ít trò chuyện, khoảng cách giữa cha mẹ và con cái lớn dần','Điểm số giảm','Mắt bị cận','Xã hội mất nguồn nhân lực'],'Phân tích hậu quả theo ba tầng: cá nhân, gia đình, xã hội.'),
  O('Sắp xếp thân bài cho đề này',['Giải thích "nghiện điện thoại"','Nêu thực trạng, biểu hiện','Phân tích nguyên nhân','Phân tích hậu quả','Đề xuất giải pháp, rút ra bài học'],'Hiện tượng tiêu cực: thực trạng → nguyên nhân → hậu quả → giải pháp.')]),
 W('Đồng ý hay không với một ý kiến','Gợi ý: đây là câu hỏi "đồng ý không, vì sao". Nêu rõ quan điểm, giải thích, đưa ít nhất 3 lí do (với bản thân, gia đình, xã hội), có mặt trái (nếu thiếu tình yêu thương thì sao), kết bằng bài học.','Viết đoạn văn (khoảng 200 chữ) trả lời câu hỏi: Có ý kiến cho rằng "Tình yêu thương tạo sức mạnh, giúp con người vượt qua nỗi sợ hãi của bản thân." Em có đồng ý với ý kiến này không? Vì sao?','Nêu rõ quan điểm; giải thích ngắn ý kiến; ít nhất 2–3 lí do có lí lẽ (tình yêu thương tiếp thêm dũng khí, là chỗ dựa tinh thần, giúp con người dám hành động vì người khác); có dẫn chứng hoặc ví dụ; nêu mặt trái khi thiếu yêu thương; bài học nhận thức – hành động; diễn đạt mạch lạc.','Gợi ý khung:\n– Câu chủ đề: nêu quan điểm (đồng ý).\n– Giải thích: tình yêu thương, nỗi sợ hãi.\n– Lí do 1: tình yêu thương là nguồn sức mạnh tinh thần.\n– Lí do 2: vì người mình thương, ta dám vượt qua giới hạn (ví dụ).\n– Lí do 3: được yêu thương giúp ta tự tin, không cô độc.\n– Mặt trái: thiếu yêu thương dễ cô đơn, sợ hãi.\n– Bài học: trao và nhận yêu thương bằng hành động cụ thể.'),
 L('Đề tương tự: học thêm hay trải nghiệm','Đề: Ý kiến 1 cho rằng học sinh nên dành nhiều thời gian học thêm để thi tốt. Ý kiến 2 cho rằng nên dành thời gian cho các trải nghiệm sống. Em chọn ý kiến nào? Dạng lựa chọn.',[
  M('Mối quan hệ giữa hai ý kiến là gì?',['Thoạt nhìn đối lập nhưng thực chất có thể bổ sung cho nhau','Hoàn toàn giống nhau','Không liên quan','Ý kiến 2 là nguyên nhân của ý kiến 1'],'Xác định đúng quan hệ giúp lựa chọn hợp lí.'),
  M('Lựa chọn nào có sức thuyết phục cao nhất?',['Cân bằng: học tập để có nền tảng, trải nghiệm để có kĩ năng sống','Chỉ học thêm, bỏ hết hoạt động khác','Chỉ đi chơi, không cần học','Không chọn gì'],'Dung hòa cần lí giải rõ vì sao và làm thế nào.'),
  M('Hậu quả nếu chỉ chạy theo học thêm là gì?',['Áp lực, mệt mỏi, thiếu kĩ năng sống và trải nghiệm thực tế','Giỏi tất cả mọi thứ','Có nhiều bạn bè hơn','Không có hậu quả'],'Phân tích hậu quả của phía còn lại để củng cố lựa chọn.'),
  M('Mở rộng: khi nào ý kiến 1 cũng hợp lí?',['Giai đoạn ôn thi nước rút, cần tập trung củng cố kiến thức','Kì nghỉ hè dài','Khi đã quá tải','Không bao giờ'],'Mở rộng cho thấy cách nhìn linh hoạt.'),
  M('Câu mở bài nào phù hợp cho dạng đề này?',['Quanh việc học sinh nên dành thời gian cho học thêm hay trải nghiệm, có hai ý kiến khác nhau; theo em, điều quan trọng là biết cân bằng cả hai.','Học thêm rất tốn tiền.','Ngày xưa em đi chơi công viên.','Trải nghiệm là đi du lịch.'],'Nêu được hai ý kiến và quan điểm của mình.')]),
 W('Đề lựa chọn: tài năng hay nỗ lực','Gợi ý: giải thích hai ý kiến → mối quan hệ → nêu lựa chọn → chứng minh bằng ích lợi, hậu quả (cá nhân, gia đình, xã hội), ít nhất 2 dẫn chứng → mở rộng → biện pháp → kết bài.','Lập dàn ý chi tiết (hoặc viết đoạn khoảng 250 chữ) cho đề: Có ý kiến cho rằng thành công chủ yếu đến từ tài năng; ý kiến khác cho rằng thành công đến từ sự nỗ lực. Em đồng tình với ý kiến nào?','Đúng dạng lựa chọn; giải thích hai ý kiến; chỉ ra mối quan hệ; nêu lựa chọn rõ ràng (có thể dung hòa, nhấn mạnh nỗ lực); lập luận bằng ích lợi – hậu quả với dẫn chứng phù hợp; có mở rộng và biện pháp; bố cục 3 phần rõ ràng.','Gợi ý khung:\n– Mở bài: nêu hai ý kiến, quan điểm của em.\n– Giải thích: tài năng, nỗ lực, thành công.\n– Quan hệ: bổ sung, nhưng nỗ lực là yếu tố quyết định.\n– Chứng minh: tài năng không rèn luyện sẽ mai một; nỗ lực giúp phát huy và bù đắp (2 dẫn chứng).\n– Mở rộng: tài năng thiên bẩm là lợi thế cần trân trọng.\n– Biện pháp: kế hoạch rèn luyện của bản thân.\n– Kết bài: khẳng định, liên hệ.'),
 L('Đề tương tự: bạo lực học đường','Đề: Làm thế nào để đẩy lùi bạo lực học đường? Dạng nghị luận về vấn đề cần giải quyết.',[
  M('Giải thích "bạo lực học đường" đúng nhất là gì?',['Hành vi gây tổn hại thể chất, tinh thần giữa học sinh trong môi trường học đường: đánh nhau, lăng mạ, cô lập, bắt nạt qua mạng','Chỉ là đánh nhau ngoài trường','Tranh luận trong giờ học','Thi đua giữa các lớp'],'Bạo lực không chỉ là thể chất, còn có tinh thần và trên mạng.'),
  M('Giải pháp cho bản thân học sinh là gì?',['Kiềm chế, ứng xử văn minh, báo người lớn khi bị hoặc thấy bắt nạt','Tự trả đũa','Im lặng chịu đựng','Quay video đăng lên mạng'],'Giải pháp phải đúng đắn, an toàn, khả thi.'),
  M('Giải pháp cho nhà trường là gì?',['Có phòng tư vấn tâm lí, kênh báo cáo an toàn, nội quy rõ ràng','Đóng cửa trường','Cấm học sinh nói chuyện','Bỏ giờ ra chơi'],'Hệ thống giải pháp chia theo đối tượng.'),
  M('Giải pháp cho gia đình là gì?',['Quan tâm, lắng nghe, dạy con cách ứng xử và kiểm soát cảm xúc','Cho con thật nhiều tiền','Không hỏi chuyện ở trường','Đổi trường liên tục'],'Gia đình là nền tảng giáo dục đầu tiên.'),
  B('Chạm vào giải pháp KHÔNG khả thi, không phù hợp',['Đuổi học tất cả học sinh từng xô xát','Tổ chức chuyên đề kĩ năng giải quyết mâu thuẫn','Đặt hòm thư góp ý ẩn danh','Phụ huynh dành thời gian trò chuyện với con'],0,'Biện pháp cực đoan, không giáo dục, không giải quyết gốc rễ.')]),
 W('Đề giải pháp: rác thải nhựa','Gợi ý: trọng tâm là ít nhất 3 giải pháp cho bản thân, nhà trường, xã hội; mỗi giải pháp nêu vì sao, làm thế nào, dẫn chứng, hiệu quả.','Lập dàn ý chi tiết (hoặc viết đoạn khoảng 250 chữ) cho đề: Làm thế nào để giảm rác thải nhựa trong trường học?','Đúng dạng giải pháp; giải thích vấn đề, nêu ngắn thực trạng và tác hại; trọng tâm ít nhất 3 giải pháp cho các đối tượng khác nhau, mỗi giải pháp có lí giải, cách làm, ví dụ, hiệu quả; có phản biện hoặc mở rộng; kết bài liên hệ bản thân.','Gợi ý khung:\n– Mở bài: nêu vấn đề.\n– Thực trạng: chai nhựa, túi nilon, hộp xốp trong căng tin…\n– Tác hại: môi trường, sức khỏe.\n– Giải pháp bản thân: bình nước cá nhân, hộp cơm.\n– Giải pháp nhà trường: căng tin không dùng đồ nhựa một lần, phân loại rác.\n– Giải pháp xã hội: chính sách, sản phẩm thay thế.\n– Mỗi giải pháp: vì sao – làm thế nào – ví dụ – hiệu quả.\n– Kết bài: việc em làm ngay.'),
 L('Kĩ năng: chọn và dùng dẫn chứng','Dẫn chứng tốt: tiêu biểu, xác thực, phù hợp luận điểm, gần gũi; sau dẫn chứng phải có câu phân tích ngắn chỉ ra nó chứng minh điều gì.',[
  M('Dẫn chứng tốt cần đáp ứng điều gì?',['Tiêu biểu, xác thực, phù hợp luận điểm, có phân tích ngắn','Càng dài càng tốt','Càng lạ càng tốt','Không cần chính xác'],'Bốn tiêu chí giúp dẫn chứng thuyết phục.'),
  B('Luận điểm: "Kiên trì giúp con người thành công." Chạm vào dẫn chứng KHÔNG phù hợp',['Nhà phát minh thử nghiệm rất nhiều lần trước khi làm ra sản phẩm dùng được','Một bạn học sinh luyện viết mỗi ngày và đạt giải văn','Vận động viên khuyết tật tập luyện bền bỉ giành huy chương','Một người trúng xổ số nhờ may mắn'],3,'May mắn không chứng minh cho sự kiên trì.'),
  M('Sau khi nêu dẫn chứng, nên làm gì?',['Phân tích, liên hệ ngắn để chỉ ra dẫn chứng chứng minh điều gì','Chuyển ngay sang ý khác','Nêu thêm 5 dẫn chứng','Kết bài luôn'],'Dẫn chứng không có phân tích chỉ là liệt kê.'),
  M('Vì sao dẫn chứng gần gũi với học sinh thường thuyết phục?',['Chân thực, dễ đồng cảm, cho thấy vấn đề có thật trong đời sống người viết','Vì ngắn hơn','Vì không cần chính xác','Vì giáo viên thích'],'Kết hợp dẫn chứng gần gũi với dẫn chứng tiêu biểu là tốt nhất.'),
  M('Khi dùng số liệu làm dẫn chứng, cần lưu ý gì?',['Chính xác, có nguồn, không bịa đặt','Làm tròn tùy ý','Càng lớn càng thuyết phục','Không cần nguồn'],'Số liệu sai làm mất uy tín cả bài viết.')]),
 L('Kĩ năng: mở bài và kết bài','Mở bài trực tiếp nêu thẳng vấn đề; mở bài gián tiếp dẫn dắt từ câu chuyện, câu nói, thực tế. Kết bài khẳng định vấn đề, gửi thông điệp, liên hệ bản thân.',[
  M('Mở bài trực tiếp là gì?',['Nêu thẳng vấn đề cần bàn','Kể một câu chuyện dài','Trích một bài thơ','Đặt nhiều câu hỏi'],'Phù hợp khi thời gian làm bài ít.'),
  M('Mở bài gián tiếp là gì?',['Dẫn dắt từ câu chuyện, câu nói, thực tế rồi mới nêu vấn đề','Nêu ngay vấn đề','Viết kết luận trước','Không nêu vấn đề'],'Dẫn dắt cần ngắn, liên quan chặt chẽ.'),
  M('Kết bài cần có những gì?',['Khẳng định vấn đề, thông điệp, liên hệ bản thân','Nêu vấn đề mới','Kể chuyện cười','Chép lại mở bài'],'Kết bài ngắn gọn, có sức lan tỏa.'),
  B('Đề về lòng biết ơn. Chạm vào câu kết bài lạc đề',['Biết ơn là nền tảng của lối sống đẹp.','Mỗi chúng ta hãy biết nói lời cảm ơn mỗi ngày.','Em sẽ viết thư cảm ơn thầy cô nhân ngày 20/11.','Bóng đá là môn thể thao vua.'],3,'Kết bài phải khép lại đúng vấn đề.'),
  M('Lỗi thường gặp ở mở bài là gì?',['Dài dòng, lan man, không nêu được vấn đề','Quá ngắn gọn','Có nêu vấn đề','Đúng trọng tâm'],'Mở bài nên khoảng 3–5 câu.')],{deep:1}),
 L('Kĩ năng: phản đề và lập luận','Phản đề: phê phán biểu hiện trái chiều, phân biệt khái niệm dễ nhầm. Lập luận chặt chẽ: tránh khái quát vội vàng, dựa vào số đông, lí lẽ vòng vo.',[
  M('Phản đề phù hợp cho đề bàn về sự tự tin là gì?',['Phê phán sự tự ti và cả sự tự phụ; phân biệt tự tin với tự cao','Khen người tự cao','Phê phán người học giỏi','Không cần phản đề'],'Phân biệt khái niệm giúp hiểu đúng vấn đề.'),
  M('"Bạn A học giỏi nhưng ít nói, vậy người học giỏi đều ít nói." Lập luận mắc lỗi gì?',['Khái quát vội vàng từ một trường hợp','Thiếu dấu câu','Dùng từ Hán Việt','Không có lỗi'],'Một ví dụ không đủ để kết luận cho mọi người.'),
  M('"Mọi người đều dùng mạng xã hội, nên nó chắc chắn có lợi." Lập luận mắc lỗi gì?',['Dựa vào số đông thay cho lí lẽ','Lặp từ','Thiếu chủ ngữ','Không có lỗi'],'Nhiều người làm không chứng minh việc đó là đúng.'),
  M('Câu phân biệt khái niệm nào chính xác?',['Tiết kiệm là chi tiêu hợp lí; keo kiệt là bủn xỉn cả với những việc cần thiết.','Tiết kiệm và keo kiệt là một.','Tiết kiệm là không tiêu tiền.','Keo kiệt là đức tính tốt.'],'Phân biệt rõ ranh giới giữa hai khái niệm.'),
  M('Phản bác một ý kiến trái chiều hiệu quả cần gì?',['Thừa nhận phần hợp lí, rồi chỉ ra chỗ chưa đúng bằng lí lẽ và dẫn chứng','Chê bai người đưa ra ý kiến','Bỏ qua ý kiến đó','Nhắc lại ý kiến của mình'],'Lập luận công bằng thuyết phục hơn.')],{deep:1}),
 W('Đề tư tưởng tích cực: lòng biết ơn','Gợi ý: dạng một vấn đề tích cực. Giải thích → biểu hiện → ý nghĩa (cá nhân, gia đình, xã hội) → phản đề (vô ơn) → bài học.','Viết đoạn văn (khoảng 200 chữ) trình bày suy nghĩ của em về lòng biết ơn trong cuộc sống.','Có câu chủ đề; giải thích lòng biết ơn; nêu biểu hiện; ý nghĩa với cá nhân, gia đình, xã hội; có dẫn chứng; phản đề phê phán thói vô ơn; bài học hành động cụ thể; diễn đạt mạch lạc.','Gợi ý khung:\n– Câu chủ đề: biết ơn là phẩm chất đẹp.\n– Giải thích: ghi nhớ, trân trọng, đền đáp công ơn.\n– Biểu hiện: với cha mẹ, thầy cô, người đi trước.\n– Ý nghĩa: sống tử tế, gắn kết, xã hội nhân văn (dẫn chứng: truyền thống "uống nước nhớ nguồn").\n– Phản đề: thói vô ơn, coi mọi thứ là đương nhiên.\n– Bài học: lời cảm ơn, hành động cụ thể.'),
 W('Đề hiện tượng tiêu cực: thói vô cảm','Gợi ý: dạng hiện tượng tiêu cực. Giải thích → thực trạng (dẫn chứng) → nguyên nhân (chủ quan, khách quan) → hậu quả (cá nhân, gia đình, xã hội) → giải pháp, bài học.','Viết bài văn ngắn (khoảng 300 chữ) bàn về thói vô cảm trong xã hội hiện nay.','Đúng dạng hiện tượng tiêu cực; giải thích vô cảm; thực trạng có dẫn chứng; nguyên nhân hai phía; hậu quả ba tầng; giải pháp và bài học; bố cục 3 phần; diễn đạt mạch lạc, không bịa số liệu.','Gợi ý khung:\n– Mở bài: dẫn dắt, nêu vấn đề.\n– Giải thích: thờ ơ, dửng dưng trước nỗi đau, khó khăn của người khác.\n– Thực trạng: đứng xem, quay video thay vì giúp đỡ…\n– Nguyên nhân: lối sống ích kỉ; nhịp sống vội, sợ liên lụy.\n– Hậu quả: con người cô độc, xã hội lạnh lùng.\n– Giải pháp: giáo dục lòng trắc ẩn, lan tỏa việc tốt.\n– Kết bài: thông điệp, liên hệ bản thân.'),
 L('Luyện đề: nhận diện dạng đề','Đọc kĩ từ khóa: "suy nghĩ về…" (một vấn đề); "đồng tình với ý kiến nào" (lựa chọn); "làm thế nào để…", "giải pháp" (vấn đề cần giải quyết).',[
  M('"Suy nghĩ của em về lòng dũng cảm" thuộc dạng nào?',['Nghị luận về một vấn đề (tư tưởng, đạo lí)','Lựa chọn giữa hai ý kiến','Vấn đề cần giải quyết','Phân tích tác phẩm'],'Bàn về một phẩm chất tích cực.'),
  M('"Có ý kiến cho rằng sách giấy sẽ bị thay thế bởi sách điện tử; ý kiến khác cho rằng sách giấy vẫn có chỗ đứng. Em đồng tình với ý kiến nào?" thuộc dạng nào?',['Lựa chọn giữa hai ý kiến','Một vấn đề','Giải pháp','Thuyết minh'],'Từ khóa: hai ý kiến, đồng tình với ý kiến nào.'),
  M('"Làm thế nào để học sinh sử dụng thời gian hiệu quả?" thuộc dạng nào?',['Vấn đề cần giải quyết (giải pháp)','Một vấn đề','Lựa chọn','Phân tích thơ'],'Từ khóa "làm thế nào để".'),
  M('"Hiện tượng gian lận trong thi cử" thuộc dạng nào?',['Nghị luận về một hiện tượng tiêu cực','Lựa chọn','Phân tích truyện','Thuyết minh'],'Trọng tâm: thực trạng, nguyên nhân, hậu quả.'),
  M('Với dạng giải pháp, phần nào cần viết dài và kĩ nhất?',['Các giải pháp','Giải thích từ ngữ','Mở bài','Phản đề'],'Giải pháp là trọng tâm, nên viết ít nhất 3/4 trang giấy theo gợi ý ôn thi.')],{k:'Luyện đề'})
]);
})();

/* ===== Bộ sinh câu hỏi tự động (đáp án tính bằng máy) ===== */
const GEN=(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(p,q)=>{ if(q<0){p=-p;q=-q;} const g=gcd(p,q)||1; p/=g; q/=g; return q===1?String(p):p+'/'+q; };
const sg=n=>n<0?'−'+(-n):String(n);
const fm=t=>String(t).replace(/(^|[^\w])-(?=\d)/g,'$1−');
const poly=(a,b,c,v='x')=>{ const t=[]; const add=(k,p)=>{ if(!k) return; const abs=Math.abs(k), coef=(abs===1&&p)?'':abs; t.push((t.length?(k<0?' − ':' + '):(k<0?'−':''))+coef+p); }; add(a,v+'²'); add(b,v); add(c,''); return t.join('')||'0'; };
const term=(c,v,first)=>{ if(c===0) return ''; const a=Math.abs(c), s=c<0?(first?'−':' − '):(first?'':' + '); return s+(a===1&&v?'':a)+v; };
const lin=(a,b,v1='x',v2='y')=>(term(a,v1,true)+term(b,v2,false))||'0';
const mc=(q,correct,cands,w,code)=>{ const o=[fm(correct)]; for(const c of cands){ const s=fm(c); if(!o.includes(s)&&s!=='') o.push(s); if(o.length===4) break; }
  const ks=[1,-1,2,-2,3,-3,4,5,6,7]; for(const k of ks){ if(o.length===4) break; const s=fm(String(correct).replace(/-?\d+/,m=>String(+m+k))); if(!o.includes(s)) o.push(s); }
  return {t:'mc',q,o,a:0,w,...(code?{code}:{})}; };
const ty=(q,a,w,code)=>({t:'type',q,a:a.map(String),w,...(code?{code}:{})});
const tyM=(q,a,w,code)=>({t:'type',q,a:a.map(x=>fm(x)).concat(a.map(String)),w,...(code?{code}:{})});
const decs=x=>{ const s=String(x); return s.includes('.')?[s,s.replace('.',',')]:[s]; };
const G={
 /* ---- Toán ---- */
 sq_eval(){ if(Math.random()<.5){ const n=ri(2,19); return ty(`Tính √${n*n}`,[n],`√${n*n} = ${n} vì ${n}² = ${n*n} và ${n} ≥ 0.`); }
   const a=pk([2,3,5,6,7]), s=ri(2,5); return ty(`Tính √${a} · √${a*s*s}`,[a*s],`√${a} · √${a*s*s} = √${a*a*s*s} = ${a*s}.`); },
 sq_simp(){ const a=ri(2,7), b=pk([2,3,5,6,7]); return mc(`Rút gọn √${a*a*b}`,`${a}√${b}`,[`${a+1}√${b}`,`${b}√${a}`,`${a*b}`,`${a-1}√${b}`,`${a}√${b+2}`],`${a*a*b} = ${a}² · ${b} nên √${a*a*b} = ${a}√${b} (đưa thừa số ra ngoài dấu căn).`); },
 sq_ratio(){ const b=pk([2,3,5,6,7]), m=ri(1,4), k=b*m; const c=m===1?`√${b}`:`${m}√${b}`; return mc(`Trục căn thức ở mẫu: ${k}/√${b}`,c,[`${k}√${b}`,`${k}/${b}`,`${m+1}√${b}`,`√${k}`],`${k}/√${b} = ${k}√${b}/${b} = ${c}.`); },
 evalP(){ const s=ri(2,7); const ans=frac(s+1,s-1); return ty(`Cho P = (√x + 1)/(√x − 1) với x ≥ 0, x ≠ 1. Tính P khi x = ${s*s}. Gõ dạng số nguyên hoặc phân số tối giản (ví dụ 5/3).`,[ans],`√${s*s} = ${s} nên P = (${s} + 1)/(${s} − 1) = ${s+1}/${s-1}${ans!==(s+1)+'/'+(s-1)?' = '+ans:''}.`); },
 hpt(){ let a,b,d,e,x,y; do{ a=ri(1,4); b=pk([-3,-2,-1,1,2,3]); d=ri(1,4); e=pk([-3,-2,-1,1,2,3]); x=ri(-4,5); y=ri(-4,5); }while(a*e-b*d===0||x===y);
   const c=a*x+b*y, f=d*x+e*y; return mc('Nghiệm (x; y) của hệ phương trình là:',`(${x}; ${y})`,[`(${y}; ${x})`,`(${x+1}; ${y})`,`(${-x}; ${y})`,`(${x}; ${y-1})`,`(${x}; ${-y})`],fm(`Giải bằng phương pháp thế hoặc cộng đại số được x = ${x}, y = ${y}. Kiểm tra: thay vào hai phương trình đều đúng.`),`${lin(a,b)} = ${sg(c)}\n${lin(d,e)} = ${sg(f)}`); },
 sumdiff(){ const x=ri(20,90), y=ri(5,x-5); return ty(`Tổng hai số là ${x+y}, hiệu của chúng là ${x-y}. Tìm số lớn.`,[x],`Gọi hai số là a > b: a + b = ${x+y}, a − b = ${x-y} → 2a = ${2*x} → a = ${x}.`); },
 lin_eq(){ const a=pk([-5,-4,-3,-2,2,3,4,5]), x=ri(-8,8), b=ri(-10,10), c=a*x+b; return tyM(`Giải phương trình: ${poly(0,a,b)} = ${sg(c)}. Gõ giá trị của x.`,[x],fm(`${sg(a)}x = ${sg(c)} ${b<0?'+ '+(-b):'− '+b} = ${sg(c-b)} → x = ${x}.`)); },
 bpt(){ const a=pk([-4,-3,-2,2,3,4]); let x0; do{ x0=ri(-6,6); }while(x0===0); const b=ri(-9,9), c=a*x0+b; const s=pk(['>','<','≥','≤']); const flip={'>':'<','<':'>','≥':'≤','≤':'≥'}; const r= a<0?flip[s]:s;
   return mc(`Nghiệm của bất phương trình ${poly(0,a,b)} ${s} ${sg(c)} là:`,`x ${r} ${x0}`,[`x ${flip[r]} ${x0}`,`x ${r} ${-x0}`,`x ${flip[r]} ${-x0}`],fm(`Chuyển vế: ${sg(a)}x ${s} ${sg(c-b)}. Chia hai vế cho ${sg(a)}${a<0?' (số âm nên đổi chiều bất đẳng thức)':''}: x ${r} ${x0}.`)); },
 trig(){ const [p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[6,8,10]]); const k=pk(['sin','cos','tan']); const v={sin:frac(q,r),cos:frac(p,r),tan:frac(q,p)};
   return mc(`Tam giác ABC vuông tại A có AB = ${p}, AC = ${q}, BC = ${r}. Tính ${k} B.`,v[k],[v.sin,v.cos,v.tan,frac(p,q),frac(r,q)],`Với góc B: cạnh đối là AC, cạnh kề là AB, cạnh huyền là BC. ${k} B = ${k==='sin'?'AC/BC':k==='cos'?'AB/BC':'AC/AB'} = ${v[k]}.`); },
 pythag(){ const [p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,12,15],[6,8,10]]); return ty(`Tam giác vuông có hai cạnh góc vuông dài ${p} cm và ${q} cm. Tính cạnh huyền (cm).`,[r],`Theo định lí Pythagore: √(${p}² + ${q}²) = √${p*p+q*q} = ${r}.`); },
 altitude(){ const m=ri(1,3), n=ri(m+1,4), k=ri(1,3); const b1=k*m*m, c1=k*n*n; return ty(`Tam giác ABC vuông tại A, đường cao AH chia cạnh huyền thành BH = ${b1} cm và HC = ${c1} cm. Tính AH (cm).`,[k*m*n],`AH² = BH · HC = ${b1} · ${c1} = ${b1*c1} → AH = ${k*m*n}.`); },
 parab(){ const a=pk([-3,-2,-1,1,2,3]); let x; do{ x=ri(-3,3); }while(x===0); const y=a*x*x; return mc(`Điểm nào thuộc đồ thị hàm số y = ${a===1?'':a===-1?'−':a}x²?`,`(${x}; ${y})`,[`(${x}; ${-y})`,`(${x}; ${a*x})`,`(${x}; ${y+1})`,`(${y}; ${x})`],fm(`Thay x = ${x}: y = ${a}·(${x})² = ${y}.`)); },
 delta(){ const a=ri(1,3); let b,c; do{ b=ri(-8,8); c=ri(-6,6); }while(!b||!c); return ty(`Tính Δ của phương trình ${poly(a,b,c)} = 0`,[b*b-4*a*c],fm(`a = ${a}, b = ${b}, c = ${c}: Δ = b² − 4ac = ${b*b} − 4·${a}·(${c}) = ${b*b-4*a*c}.`)); },
 roots(){ let r1,r2; do{ r1=ri(-6,6); r2=ri(-6,6); }while(r1===r2); const S=r1+r2,P=r1*r2; const lo=Math.min(r1,r2), hi=Math.max(r1,r2);
   return mc(`Nghiệm của phương trình ${poly(1,-S,P)} = 0 là:`,`x = ${lo}; x = ${hi}`,[`x = ${-hi}; x = ${-lo}`,`x = ${lo}; x = ${-hi}`,`x = ${-lo}; x = ${hi}`,`x = ${lo+1}; x = ${hi+1}`],fm(`Tổng hai nghiệm bằng ${S}, tích bằng ${P} → hai nghiệm là ${lo} và ${hi} (kiểm tra bằng Δ hoặc nhẩm theo Viète).`)); },
 viete(){ let r1,r2; do{ r1=ri(-6,6); r2=ri(-6,6); }while(r1===r2); const a=ri(1,3), b=-a*(r1+r2), c=a*r1*r2; const ask=pk(['tổng','tích']); const v= ask==='tổng'?r1+r2:r1*r2;
   return tyM(`Phương trình ${poly(a,b,c)} = 0 có hai nghiệm x₁, x₂. Tính ${ask==='tổng'?'x₁ + x₂':'x₁ · x₂'}.`,[v],fm(`Theo Viète: x₁ + x₂ = −b/a = ${r1+r2}; x₁ · x₂ = c/a = ${r1*r2}.`)); },
 nham(){ const a=ri(1,4); let r; do{ r=ri(-6,6); }while(r===1||r===0); const c=a*r, b=-a*(1+r); return tyM(`Phương trình ${poly(a,b,c)} = 0 có a + b + c = 0. Ngoài nghiệm x = 1, nghiệm còn lại là bao nhiêu?`,[r],fm(`a + b + c = 0 nên x₁ = 1, x₂ = c/a = ${c}/${a} = ${r}.`)); },
 inscribed(){ if(Math.random()<.5){ const al=ri(15,85); return ty(`Góc nội tiếp BAC = ${al}° chắn cung BC. Tính góc ở tâm BOC (độ).`,[2*al],`Góc ở tâm bằng hai lần góc nội tiếp cùng chắn một cung: 2 · ${al} = ${2*al}°.`); }
   const be=2*ri(20,85); return ty(`Góc ở tâm AOB = ${be}°. Tính góc nội tiếp ACB chắn cung AB (C nằm trên cung lớn) (độ).`,[be/2],`Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung: ${be}/2 = ${be/2}°.`); },
 cyclic(){ const al=ri(50,130); return ty(`Tứ giác ABCD nội tiếp đường tròn có góc A = ${al}°. Tính góc C (độ).`,[180-al],`Tứ giác nội tiếp có tổng hai góc đối bằng 180°: 180 − ${al} = ${180-al}°.`); },
 arc(){ let n,k,R,l; do{ n=pk([30,45,60,90,120,150]); k=ri(1,3); R=180/gcd(180,n)*k; l=R*n/180; }while(l<2); return mc(`Tính độ dài cung n = ${n}° của đường tròn bán kính R = ${R} cm.`,`${l}π cm`,[`${l*2}π cm`,`${l+1}π cm`,`${R*R*n/360}π cm`,`${R}π cm`],`l = πRn/180 = π · ${R} · ${n}/180 = ${l}π cm.`); },
 circ_area(){ const R=ri(2,12); return mc(`Diện tích hình tròn bán kính ${R} cm là:`,`${R*R}π cm²`,[`${2*R}π cm²`,`${R*R*2}π cm²`,`${R}π cm²`,`${R*R+1}π cm²`],`S = πR² = ${R*R}π cm².`); },
 cylinder(){ const r=ri(2,6), h=ri(3,10); if(Math.random()<.5) return mc(`Hình trụ có bán kính đáy ${r} cm, chiều cao ${h} cm. Thể tích là:`,`${r*r*h}π cm³`,[`${2*r*h}π cm³`,`${r*h}π cm³`,`${r*r*h*2}π cm³`,`${r*r*h/3}π cm³`.replace(/\.\d+/,'')],`V = πr²h = π · ${r*r} · ${h} = ${r*r*h}π cm³.`);
   return mc(`Hình trụ có bán kính đáy ${r} cm, chiều cao ${h} cm. Diện tích xung quanh là:`,`${2*r*h}π cm²`,[`${r*h}π cm²`,`${r*r*h}π cm²`,`${2*r*h+2*r*r}π cm²`,`${4*r*h}π cm²`],`Sxq = 2πrh = 2π · ${r} · ${h} = ${2*r*h}π cm².`); },
 cone(){ const r=ri(2,6), h=3*ri(1,4); return mc(`Hình nón có bán kính đáy ${r} cm, chiều cao ${h} cm. Thể tích là:`,`${r*r*h/3}π cm³`,[`${r*r*h}π cm³`,`${r*h}π cm³`,`${2*r*h/3}π cm³`.replace(/\.\d+/,''),`${r*r*h/3+r}π cm³`],`V = (1/3)πr²h = (1/3) · π · ${r*r} · ${h} = ${r*r*h/3}π cm³.`); },
 sphere(){ const R=3*ri(1,3); if(Math.random()<.5) return mc(`Mặt cầu bán kính ${R} cm có diện tích là:`,`${4*R*R}π cm²`,[`${R*R}π cm²`,`${2*R*R}π cm²`,`${4*R*R*R/3}π cm²`,`${4*R}π cm²`],`S = 4πR² = 4π · ${R*R} = ${4*R*R}π cm².`);
   return mc(`Hình cầu bán kính ${R} cm có thể tích là:`,`${4*R*R*R/3}π cm³`,[`${4*R*R}π cm³`,`${R*R*R}π cm³`,`${4*R*R*R}π cm³`,`${2*R*R*R}π cm³`],`V = (4/3)πR³ = (4/3)π · ${R*R*R} = ${4*R*R*R/3}π cm³.`); },
 prob(){ const r=ri(2,9), b=ri(2,9); const ans=frac(r,r+b); return ty(`Hộp có ${r} bi đỏ và ${b} bi xanh cùng kích thước. Lấy ngẫu nhiên 1 viên. Xác suất lấy được bi đỏ là bao nhiêu? (Gõ phân số tối giản, ví dụ 2/5)`,[ans],`Có ${r+b} kết quả đồng khả năng, ${r} kết quả thuận lợi: P = ${r}/${r+b} = ${ans}.`); },
 die(){ const ev=pk([['mặt có số chấm chẵn',[2,4,6]],['mặt có số chấm là số nguyên tố',[2,3,5]],['mặt có số chấm chia hết cho 3',[3,6]],['mặt có số chấm lớn hơn 4',[5,6]],['mặt có số chấm nhỏ hơn 3',[1,2]]]);
   return mc(`Gieo một con xúc xắc cân đối. Xác suất xuất hiện ${ev[0]} là:`,frac(ev[1].length,6),[frac(ev[1].length+1,6),frac(1,6),frac(ev[1].length,5),frac(5,6)],`Các kết quả thuận lợi: ${ev[1].join(', ')} → P = ${ev[1].length}/6 = ${frac(ev[1].length,6)}.`); },
 relfreq(){ const n=pk([20,25,50]); let f; do{ f=ri(1,n-1); }while((f*100)%n); const p=f*100/n; return ty(`Khảo sát ${n} bạn, có ${f} bạn chọn câu trả lời A. Tần số tương đối của A là bao nhiêu phần trăm? (chỉ gõ số)`,[p,p+'%'],`f = ${f}/${n} · 100% = ${p}%.`); },
 /* ---- Python ---- */
 py_divmod(){ const a=ri(10,60), b=ri(2,9); return ty('Gõ kết quả',[`${Math.floor(a/b)} ${a%b}`],`${a} chia ${b} được ${Math.floor(a/b)} dư ${a%b}.`,`print(${a} // ${b}, ${a} % ${b})`); },
 py_range_sum(){ const a=ri(1,5), st=pk([1,2,3]), b=a+ri(4,10); let s=0; for(let i=a;i<b;i+=st) s+=i; return ty('Gõ kết quả',[s],`Các giá trị của i: ${Array.from({length:Math.ceil((b-a)/st)},(_,k)=>a+k*st).join(', ')} → tổng ${s}.`,`s = 0\nfor i in range(${a}, ${b}${st>1?', '+st:''}):\n    s += i\nprint(s)`); },
 py_list_index(){ const ds=Array.from({length:5},()=>ri(1,30)); const k=pk([0,1,2,3,4,-1,-2]); const v=ds[(k+5)%5]; return ty('Gõ kết quả',[v],`Chỉ số ${k} ứng với phần tử ${v}.`,`ds = [${ds.join(', ')}]\nprint(ds[${k}])`); },
 py_slice(){ const w=pk(['python','khoahoc','hanoi','laptrinh','thuattoan']); const i=ri(0,2), j=ri(i+2,Math.min(w.length,i+5)); return ty('Gõ kết quả',[w.slice(i,j)],`Lấy từ chỉ số ${i} đến trước ${j}.`,`s = "${w}"\nprint(s[${i}:${j}])`); },
 /* ---- Hoá ---- */
 mol(){ const sp=pk([['Fe',56],['Mg',24],['Al',27],['Zn',65],['Cu',64],['NaOH',40],['CaCO3',100],['H2SO4',98],['H2O',18],['CO2',44],['O2',32]]); const n=pk([0.1,0.2,0.25,0.5,1.5,2]); const m=+(n*sp[1]).toFixed(2);
   return ty(`Tính số mol của ${String(m).replace('.',',')} g ${sp[0]} (M = ${sp[1]}).`,decs(n),`n = m : M = ${String(m).replace('.',',')} : ${sp[1]} = ${String(n).replace('.',',')} mol.`); },
 bal_any(){ const pool=[]; (typeof HOA!=='undefined'?HOA:[]).forEach(u=>u.lessons.forEach(l=>(l.qs||[]).forEach(q=>{ if(q.t==='bal') pool.push(q); }))); return pool.length?{...pk(pool),q:'Biến thể: cân bằng phương trình'}:null; },
 /* ---- Tiếng Anh ---- */
 irr(){ const V=[['go','went','gone'],['write','wrote','written'],['take','took','taken'],['see','saw','seen'],['eat','ate','eaten'],['give','gave','given'],['speak','spoke','spoken'],['break','broke','broken'],['choose','chose','chosen'],['drive','drove','driven'],['begin','began','begun'],['drink','drank','drunk'],['swim','swam','swum'],['sing','sang','sung'],['buy','bought','bought'],['bring','brought','brought'],['think','thought','thought'],['teach','taught','taught'],['catch','caught','caught'],['build','built','built'],['send','sent','sent'],['leave','left','left'],['keep','kept','kept'],['meet','met','met'],['find','found','found'],['make','made','made'],['tell','told','told'],['sell','sold','sold'],['hold','held','held'],['stand','stood','stood'],['understand','understood','understood'],['know','knew','known'],['grow','grew','grown'],['throw','threw','thrown'],['fly','flew','flown'],['draw','drew','drawn'],['forget','forgot','forgotten'],['get','got','got'],['become','became','become'],['come','came','come'],['run','ran','run'],['cut','cut','cut'],['put','put','put'],['read','read','read'],['wear','wore','worn'],['steal','stole','stolen'],['hide','hid','hidden'],['ride','rode','ridden'],['rise','rose','risen'],['fall','fell','fallen']];
   const v=pk(V), k=pk([1,2]); return ty(`Gõ dạng ${k===1?'quá khứ (V2)':'quá khứ phân từ (V3)'} của động từ "${v[0]}".`,[v[k]].concat(v[0]==='get'&&k===2?['gotten']:[]),`${v[0]} – ${v[1]} – ${v[2]}.`); }
};
return G;
})();

/* gắn bộ sinh câu hỏi vào các bài sẵn có */
(()=>{
 const set=(u,l,g)=>{ if(u&&u.lessons[l]) u.lessons[l].gen=(u.lessons[l].gen||[]).concat(g); };
 set(UNITS[1],1,[['py_divmod',3]]); set(UNITS[4],0,[['py_range_sum',3]]); set(UNITS[4],2,[['py_range_sum',2]]); set(UNITS[6],0,[['py_list_index',3]]);
 const xau=UNITS.find(u=>u.t==='Chuyên đề: xâu ký tự'); set(xau,0,[['py_slice',3]]);
 HOA.filter(u=>u.free&&u.t.startsWith('Cân bằng PTHH')).forEach(u=>u.lessons.forEach((_,i)=>set(u,i,[['bal_any',2]])));
 const tinh=HOA.find(u=>u.t==='Tính theo phương trình hoá học'); set(tinh,0,[['mol',3]]);
})();


/* ===== Ôn tập học kì — KHTN 9: Giữa HK I (theo đề cương THCS Giảng Võ 2026–2027) ===== */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const nf=(x,d=2)=>{ const s=String(+(+x).toFixed(d)); return s.replace('.',','); };
const nv=(x,d=2)=>{ const c=nf(x,d); return [c,c.replace(',','.')]; };
const mc=(q,correct,cands,w,code)=>{ const o=[String(correct)]; for(const c of cands){ const s=String(c); if(!o.includes(s)) o.push(s); if(o.length===4) break; } let k=1; while(o.length<4){ o.push(String(correct).replace(/\d+/,m=>String(+m+k))); k++; } return {t:'mc',q,o,a:0,w,...(code?{code}:{})}; };
const ty=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const tf=(q,items,w,code)=>({t:'tf',q,items,w,...(code?{code}:{})});
const SER=['K','Na','Ca','Mg','Al','Zn','Fe','Pb','H','Cu','Ag','Au'], MET=SER.filter(x=>x!=='H'), ix=x=>SER.indexOf(x);
const TRAITS=[{L:'A',d:'hoa tím',r:'hoa trắng'},{L:'B',d:'thân cao',r:'thân thấp'},{L:'D',d:'hạt vàng',r:'hạt xanh'},{L:'R',d:'hạt trơn',r:'hạt nhăn'}];
const cross=(x,y)=>{ const c={}; for(const p of x) for(const q of y){ const g=[p,q].sort((m,n)=> (m===m.toUpperCase()?0:1)-(n===n.toUpperCase()?0:1)).join(''); c[g]=(c[g]||0)+1; } return c; };
const phen=(c,t)=>{ const dom=Object.entries(c).filter(([g])=>g[0]===t.L).reduce((s,[,v])=>s+v,0); return dom===4?`100% ${t.d}`:dom===0?`100% ${t.r}`:dom===3?`3 ${t.d} : 1 ${t.r}`:`1 ${t.d} : 1 ${t.r}`; };
Object.assign(GEN,{
 hk_cong(){ const F=ri(2,40)*10, s=pk([0.5,0.8,1.2,1.5,2,3,4,5,8,10]), A=F*s; const k=ri(0,2);
   if(k===0) return ty(`Một lực ${F} N làm vật dịch chuyển ${nf(s)} m theo hướng của lực. Tính công của lực (J).`,nv(A),`A = F.s = ${F} . ${nf(s)} = ${nf(A)} J.`);
   if(k===1) return ty(`Lực kéo ${F} N thực hiện công ${nf(A)} J. Vật dịch chuyển bao nhiêu mét theo hướng của lực?`,nv(s),`s = A : F = ${nf(A)} : ${F} = ${nf(s)} m.`);
   return ty(`Vật dịch chuyển ${nf(s)} m theo hướng của lực, công của lực là ${nf(A)} J. Tính độ lớn của lực (N).`,nv(F),`F = A : s = ${nf(A)} : ${nf(s)} = ${F} N.`); },
 hk_congsuat(){ const t=pk([5,8,10,12,15,20,25,30,40,60]), P=ri(2,60)*5, A=P*t; return ty(`Một người thực hiện công ${A} J trong ${t} s. Tính công suất (W).`,nv(P),`P = A : t = ${A} : ${t} = ${P} W.`); },
 hk_congsuat2(){ const P=pk([500,750,800,1000,1200,1500,2000]), m=pk([5,10,12,15,20,30]), A=P*m*60/1000; return ty(`Một máy có công suất ${P} W hoạt động liên tục trong ${m} phút. Công máy thực hiện là bao nhiêu kJ?`,nv(A),`Đổi ${m} phút = ${m*60} s. A = P.t = ${P} . ${m*60} = ${P*m*60} J = ${nf(A)} kJ.`); },
 hk_cong_tf(){ const h=pk([0.6,0.8,1,1.2,1.5]); let W1,W2,t1,t2,P1,P2; do{ W1=ri(8,30)*10; W2=ri(8,30)*10; t1=pk([4,5,6,8,10,12]); t2=pk([5,6,8,10,12,15]); P1=W1*h/t1; P2=W2*h/t2; }while(W1===W2||Math.abs(P1-P2)<0.5);
   const A1=W1*h, A2=W2*h, k=P1/P2, f=Math.random()<.5;
   return tf(`Hai người nâng đều thùng hàng lên độ cao ${nf(h)} m. Người thứ nhất nâng thùng nặng ${W1} N trong ${t1} s; người thứ hai nâng thùng nặng ${W2} N trong ${t2} s. Xác định đúng/sai:`,[
     {s:`Công người thứ nhất thực hiện là ${nf(f?A1:A1+10)} J.`,a:f},
     {s:`Người thứ nhất thực hiện công lớn hơn người thứ hai.`,a:A1>A2},
     {s:`Công suất của người thứ hai là ${nf(P2)} W.`,a:true},
     {s:`Công suất của người thứ nhất gấp ${nf(Math.random()<.5?k:k+0.5)} lần công suất của người thứ hai.`,a:null}],
     `A₁ = ${W1}.${nf(h)} = ${nf(A1)} J; A₂ = ${nf(A2)} J; P₁ = ${nf(P1)} W; P₂ = ${nf(P2)} W; P₁ : P₂ ≈ ${nf(k)}.`); },
 hk_kx_n(){ const [v,n]=pk([[200000,1.5],[240000,1.25],[250000,1.2],[150000,2],[225000,1.33]]);
   if(Math.random()<.5) return ty(`Tốc độ ánh sáng trong một môi trường là ${v.toLocaleString('vi-VN')} km/s, trong chân không là 300 000 km/s. Tính chiết suất tuyệt đối của môi trường (làm tròn 2 chữ số thập phân).`,nv(n),`n = c : v = 300 000 : ${v.toLocaleString('vi-VN')} ≈ ${nf(n)}.`);
   return ty(`Một môi trường có chiết suất ${nf(n)}. Tốc độ ánh sáng trong môi trường đó là bao nhiêu km/s? (c = 300 000 km/s, làm tròn đến hàng nghìn)`,[String(Math.round(300000/n/1000)*1000),String(Math.round(300000/n/1000)*1000).replace(/\B(?=(\d{3})+$)/g,' ')],`v = c : n = 300 000 : ${nf(n)} ≈ ${Math.round(300000/n/1000)*1000} km/s.`); },
 hk_kx_in(){ const [i,n,ns]=pk([[60,Math.sqrt(3),'√3'],[45,Math.SQRT2,'√2'],[30,Math.SQRT2,'√2'],[30,1.5,'1,5'],[40,1.5,'1,5'],[60,1.5,'1,5'],[45,1.5,'1,5'],[30,1.33,'1,33'],[50,1.33,'1,33']]);
   const r=Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI, ask=Math.random()<.6;
   const v=ask?r:90-r; return mc(`Tia sáng truyền từ không khí (n = 1) vào môi trường có chiết suất ${ns} với góc tới ${i}°. ${ask?'Góc khúc xạ':'Góc hợp bởi tia khúc xạ và mặt phân cách'} xấp xỉ bằng`,`${nf(v)}°`,[`${nf(ask?90-r:r)}°`,`${i}°`,`${90-i}°`,`${nf(v+5)}°`],`sin r = sin ${i}° : ${ns} → r ≈ ${nf(r)}°${ask?'':`; góc với mặt phân cách = 90° − r ≈ ${nf(90-r)}°`}. Ánh sáng đi vào môi trường chiết quang hơn nên r < i.`); },
 hk_kx_out(){ const [n,ns]=pk([[1.33,'1,33'],[1.5,'1,5']]); const i=pk(n===1.5?[20,25,30,35,40]:[20,25,30,35,40]); const r=Math.asin(Math.sin(i*Math.PI/180)*n)*180/Math.PI;
   return mc(`Tia sáng truyền từ môi trường có chiết suất ${ns} ra không khí với góc tới ${i}°. Góc khúc xạ xấp xỉ bằng`,`${nf(r)}°`,[`${nf(90-r)}°`,`${i}°`,`${nf(Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI)}°`,`${90-i}°`],`n₁ sin i = n₂ sin r → sin r = ${ns} . sin ${i}° → r ≈ ${nf(r)}°. Ra môi trường kém chiết quang hơn nên r > i.`); },
 hk_fe_cu(){ const dm=pk([0.08,0.16,0.4,0.8,1.6]); const m0=pk([5.6,8,10,11.2,14]); const m0b=Math.max(m0,7*dm+1); const mFe=7*dm;
   return ty(`Ngâm một đinh sắt nặng ${nf(m0b)} g vào dung dịch CuSO4. Sau phản ứng lấy đinh ra, rửa nhẹ, sấy khô, cân nặng ${nf(m0b+dm)} g. Tính khối lượng Fe đã phản ứng (g). (Fe = 56, Cu = 64, Cu sinh ra bám hết vào đinh)`,nv(mFe),`Fe + CuSO4 → FeSO4 + Cu. Cứ 1 mol Fe (56 g) tan thì có 1 mol Cu (64 g) bám vào: khối lượng tăng 8 g. Tăng ${nf(dm)} g → n(Fe) = ${nf(dm)} : 8 = ${nf(dm/8,3)} mol → m(Fe) = ${nf(mFe)} g.`); },
 hk_zn_ag(){ const n=pk([0.05,0.1,0.15,0.2]), mAg=pk([1.5,2,3.5,4.5,6.5]), mZn=65*n, tot=mZn+mAg, k=ri(0,2);
   const stem=`Cho ${nf(tot)} g hỗn hợp Zn và Ag vào 200 g dung dịch H2SO4 loãng vừa đủ, thu được ${nf(n*24.79,4)} lít khí H2 (đkc). (Zn = 65, H = 1, O = 16, S = 32)`;
   if(k===0) return ty(stem+' Tính phần trăm khối lượng Ag trong hỗn hợp (lấy 1 chữ số thập phân).',nv(100*mAg/tot,1),`Chỉ Zn phản ứng. n(Zn) = n(H2) = ${nf(n*24.79,4)} : 24,79 = ${nf(n)} mol → m(Zn) = ${nf(mZn)} g → m(Ag) = ${nf(mAg)} g → %Ag ≈ ${nf(100*mAg/tot,1)}%.`);
   if(k===1) return ty(stem+' Tính khối lượng muối ZnSO4 thu được (g).',nv(161*n),`n(ZnSO4) = n(H2) = ${nf(n)} mol; M(ZnSO4) = 161 → m = ${nf(161*n)} g.`);
   return ty(stem+' Tính nồng độ phần trăm của dung dịch H2SO4 đã dùng (lấy 1 chữ số thập phân).',nv(98*n/2,1),`n(H2SO4) = n(H2) = ${nf(n)} mol → m = ${nf(98*n)} g → C% = ${nf(98*n)} : 200 . 100% ≈ ${nf(98*n/2,1)}%.`); },
 hk_dhh_mc(){ if(Math.random()<.5){ const c=pk(['Mg','Al','Zn','Fe']); return mc('Kim loại nào sau đây tác dụng được với dung dịch HCl giải phóng khí hydrogen?',c,['Cu','Ag','Au'],`${c} đứng trước H trong dãy hoạt động hoá học; Cu, Ag, Au đứng sau H nên không phản ứng.`); }
   const c=pk(['Mg','Al','Zn','Fe']); return mc('Kim loại nào sau đây đẩy được Cu ra khỏi dung dịch CuSO4?',c,['Ag','Au','Na'],`${c} đứng trước Cu và không phải K, Na, Ca. Na tác dụng với nước trong dung dịch trước nên không đẩy được Cu.`); },
 hk_dhh_tf(){ const used=new Set(), items=[]; const pickM=f=>{ let m; do{ m=pk(MET); }while(!f(m)); return m; };
   const T=[()=>{ const x=pickM(m=>!used.has('h'+m)); used.add('h'+x); return {s:`${x} tác dụng được với dung dịch HCl, giải phóng khí hydrogen.`,a:ix(x)<ix('H')}; },
     ()=>{ const x=pickM(m=>!['Au'].includes(m)), y=pickM(m=>m!==x); return {s:`${x} đẩy được ${y} ra khỏi dung dịch muối của ${y}.`,a:!['K','Na','Ca'].includes(x)&&ix(x)<ix(y)}; },
     ()=>{ const x=pickM(m=>['K','Na','Ca','Fe','Cu','Ag','Mg'].includes(m)); return {s:`${x} tác dụng mạnh với nước ở nhiệt độ thường.`,a:['K','Na','Ca'].includes(x)}; },
     ()=>{ const x=pickM(()=>true), y=pickM(m=>m!==x); return {s:`Mức độ hoạt động hoá học của ${x} mạnh hơn ${y}.`,a:ix(x)<ix(y)}; }];
   [0,1,2,3].forEach(k=>items.push(T[k]())); return tf('Dựa vào dãy hoạt động hoá học, xác định đúng/sai:',items,'Dãy: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au. Trước H: tác dụng acid giải phóng H2. K, Na, Ca tác dụng với nước. Kim loại đứng trước (trừ K, Na, Ca) đẩy kim loại đứng sau ra khỏi dung dịch muối.'); },
 hk_men_short(){ const t=pk(TRAITS), L=t.L, l=L.toLowerCase(); const G=[L+L,L+l,l+l]; let x=pk(G), y=pk(G); if(G.indexOf(x)>G.indexOf(y)) [x,y]=[y,x]; const c=cross(x,y); const k=ri(0,2);
   if(k===0) return ty(`Phép lai P: ${x} × ${y} cho đời con có bao nhiêu loại kiểu gene?`,[String(Object.keys(c).length)],`Giao tử: ${x} → ${[...new Set(x)].join(', ')}; ${y} → ${[...new Set(y)].join(', ')}. Đời con: ${Object.entries(c).map(([g,v])=>`${v}/4 ${g}`).join(', ')}.`);
   if(k===1) return ty(`Phép lai P: ${x} × ${y}. Theo lí thuyết, kiểu gene ${L+L} ở đời con chiếm bao nhiêu phần trăm? (chỉ gõ số)`,[String((c[L+L]||0)*25)],`Đời con: ${Object.entries(c).map(([g,v])=>`${g} = ${v*25}%`).join('; ')}.`);
   const rec=(c[l+l]||0)*25; return ty(`${L}: ${t.d} trội hoàn toàn so với ${l}: ${t.r}. Phép lai P: ${x} × ${y}. Tỉ lệ cây ${t.r} ở đời con là bao nhiêu phần trăm? (chỉ gõ số)`,[String(rec)],`Chỉ kiểu gene ${l+l} cho kiểu hình ${t.r}: ${rec}%.`); },
 hk_men_tf(){ const t=pk(TRAITS), L=t.L, l=L.toLowerCase(); const G=[L+L,L+l,l+l]; let x,y; do{ x=pk(G); y=pk(G); }while(x===l+l&&y===l+l); if(G.indexOf(x)>G.indexOf(y)) [x,y]=[y,x];
   const c=cross(x,y), kinds=Object.keys(c).length, aa=(c[L+L]||0)*25, ph=phen(c,t), test=(x===l+l)!==(y===l+l);
   const f1=Math.random()<.5, f2=Math.random()<.5, f3=Math.random()<.5;
   const wrongPh= ph.startsWith('100%') ? `3 ${t.d} : 1 ${t.r}` : ph.startsWith('3') ? `1 ${t.d} : 1 ${t.r}` : `3 ${t.d} : 1 ${t.r}`;
   return tf(`${L} quy định ${t.d} trội hoàn toàn so với ${l} quy định ${t.r}. Cho phép lai P: ${x} × ${y}. Xác định đúng/sai:`,[
     {s:`Đời con có ${f1?kinds:kinds===1?2:kinds-1} loại kiểu gene.`,a:f1},
     {s:`Tỉ lệ kiểu hình ở đời con là ${f2?ph:wrongPh}.`,a:f2},
     {s:`Kiểu gene ${L+L} chiếm ${f3?aa:aa===50?25:aa+25}% ở đời con.`,a:f3},
     {s:'Đây là phép lai phân tích.',a:test}],
     `Đời con: ${Object.entries(c).map(([g,v])=>`${v}/4 ${g}`).join(', ')} → ${ph}. Lai phân tích là lai cơ thể mang tính trạng trội với cơ thể mang tính trạng lặn (${l+l}).`); }
});
/* fix the one item with a:null in hk_cong_tf */
const _ct=GEN.hk_cong_tf; GEN.hk_cong_tf=()=>{ const q=_ct(); const it=q.items[3]; const m=it.s.match(/gấp ([\d,]+) lần/); const P=q.w.match(/P₁ : P₂ ≈ ([\d,]+)/); it.a= !!(m&&P&&m[1]===P[1]); return q; };

const M=(q,o,w,code)=>({t:'mc',q,o,a:0,w,...(code?{code}:{})});
const Ty=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const TF=(q,items,w,code)=>({t:'tf',q,items:items.map(([s,a])=>({s,a})),w,...(code?{code}:{})});
const L=(h,p,qs,gen,o={})=>({card:{h,p,...(o.code?{code:o.code}:{}),...(o.k?{k:o.k}:{})},qs,gen:gen||[],...(o.deep?{deep:1}:{})});
const FC=(h,cards)=>({fc:cards.map(([f,b,tag])=>({f,b,...(tag?{tag}:{})})),card:{h,p:'Đọc mặt trước, tự trả lời trong đầu rồi lật thẻ. Nhớ rồi thì chọn "Nhớ rồi", chưa thì thẻ sẽ quay lại cuối lượt.',k:'Thẻ ghi nhớ'},qs:[]});

/* ---- Đề cương: câu hỏi lí thuyết + đáp án ---- */
const DC=[
 {t:'Bài 4 + Bài 5: Công và công suất – Khúc xạ ánh sáng',qa:[
  ['Công cơ học (công) là gì? Viết công thức tính công A của lực F không đổi làm vật dịch chuyển quãng đường s theo hướng của lực.','Công cơ học (gọi tắt là công) là số đo phần năng lượng được truyền từ vật này sang vật khác khi lực tác dụng làm vật dịch chuyển.\nCông thức: A = F.s\n• A: công (J)\n• F: lực tác dụng (N)\n• s: quãng đường dịch chuyển theo hướng của lực (m)\n1 J = 1 N.m; 1 kJ = 1000 J; 1 MJ = 10⁶ J.'],
  ['Công suất là gì? Viết công thức tính công suất.','Công suất là đại lượng đặc trưng cho tốc độ thực hiện công, có giá trị bằng công thực hiện được trong một đơn vị thời gian.\nCông thức: P = A/t\n• P: công suất (W)\n• A: công thực hiện (J)\n• t: thời gian thực hiện công (s)\n1 W = 1 J/s; 1 kW = 1000 W; 1 MW = 10⁶ W; 1 HP ≈ 746 W.'],
  ['Hiện tượng khúc xạ ánh sáng là gì? Trình bày định luật khúc xạ ánh sáng.','Khúc xạ ánh sáng là hiện tượng tia sáng bị gãy khúc (lệch khỏi phương truyền ban đầu) tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác.\nĐịnh luật khúc xạ:\n• Tia khúc xạ nằm trong mặt phẳng tới và ở bên kia pháp tuyến so với tia tới.\n• Với hai môi trường trong suốt nhất định, tỉ số sin i / sin r luôn không đổi: sin i / sin r = hằng số = n21.'],
  ['Nêu khái niệm chiết suất tỉ đối, chiết suất tuyệt đối của môi trường.','Chiết suất tỉ đối n21 của môi trường 2 (chứa tia khúc xạ) đối với môi trường 1 (chứa tia tới) là tỉ số không đổi: n21 = sin i / sin r = n2 / n1.\n• n21 > 1 → r < i: tia khúc xạ lệch lại gần pháp tuyến.\n• n21 < 1 → r > i: tia khúc xạ lệch xa pháp tuyến.\nChiết suất tuyệt đối (chiết suất) của một môi trường là chiết suất tỉ đối của môi trường đó đối với chân không: n = c/v, với c = 3.10⁸ m/s là tốc độ ánh sáng trong chân không, v là tốc độ ánh sáng trong môi trường. Chân không n = 1; không khí n ≈ 1.']]},
 {t:'Bài 19: Dãy hoạt động hoá học',qa:[
  ['Nêu dãy hoạt động hoá học.','K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au\nMẹo nhớ: "Khi Nào Cần May Áo Giáp Sắt Phải Hỏi Cửa Hàng Á Âu" (Giáp = Zn, Á = Ag bạc, Âu = Au vàng).'],
  ['Trình bày ý nghĩa của dãy hoạt động hoá học.','• Từ trái sang phải, mức độ hoạt động hoá học của kim loại giảm dần.\n• Kim loại hoạt động mạnh như K, Na, Ca… tác dụng với nước ở điều kiện thường, tạo base và giải phóng khí hydrogen.\n• Kim loại đứng trước H tác dụng với dung dịch acid (HCl, H2SO4 loãng…) giải phóng khí hydrogen.\n• Kim loại đứng trước (trừ K, Na, Ca…) đẩy được kim loại đứng sau ra khỏi dung dịch muối.']]},
 {t:'Bài 37: Các quy luật di truyền của Mendel',qa:[
  ['Phát biểu nội dung quy luật phân li. Mô tả thí nghiệm lai một cặp tính trạng của Mendel và giải thích kết quả.','Quy luật phân li: Mỗi tính trạng do một cặp nhân tố di truyền (cặp allele) quy định. Khi giảm phân hình thành giao tử, các allele trong cặp phân li đồng đều về các giao tử, nên mỗi giao tử chỉ chứa một allele của cặp.\nThí nghiệm: Mendel lai hai giống đậu hà lan thuần chủng khác nhau về một tính trạng, ví dụ hoa tím × hoa trắng → F1 100% hoa tím. Cho F1 tự thụ phấn → F2 có khoảng 3 hoa tím : 1 hoa trắng.\nGiải thích (A: tím trội; a: trắng):\nP: AA × aa → giao tử A và a → F1: Aa (tím)\nF1 × F1: Aa × Aa → mỗi bên cho 2 loại giao tử A, a tỉ lệ bằng nhau → F2: 1 AA : 2 Aa : 1 aa → 3 tím : 1 trắng.'],
  ['Trình bày cách tiến hành phép lai phân tích. Nêu vai trò của phép lai phân tích.','Lai phân tích: lai cơ thể mang tính trạng trội cần kiểm tra kiểu gene với cơ thể mang tính trạng lặn (aa).\n• Nếu đời con đồng tính (100% trội) → cơ thể cần kiểm tra có kiểu gene đồng hợp (AA).\n• Nếu đời con phân tính 1 trội : 1 lặn → cơ thể cần kiểm tra có kiểu gene dị hợp (Aa).\nVai trò: xác định kiểu gene của cơ thể mang tính trạng trội, từ đó kiểm tra độ thuần chủng của giống.']]}
];
window.HK_DC=DC;

const HK=[
{free:1,t:'Công và công suất',s:'Bài 4 · A = F.s · P = A/t',c:'#E0592F',gl:'A = F.s',lessons:[
 FC('Thẻ ghi nhớ: công và công suất',[
  [DC[0].qa[0][0],DC[0].qa[0][1],'Đề cương câu 1'],[DC[0].qa[1][0],DC[0].qa[1][1],'Đề cương câu 2'],
  ['Khi nào có công cơ học?','Khi có lực tác dụng lên vật và làm vật dịch chuyển theo hướng của lực. Lực tác dụng mà vật không dịch chuyển thì không có công (ví dụ: đẩy bức tường không nhúc nhích).'],
  ['Các đơn vị của công','J (jun); 1 kJ = 1000 J; 1 MJ = 10⁶ J. Ngoài ra: 1 cal = 4,186 J; 1 kcal = 4186 J; 1 BTU = 1055 J.'],
  ['Các đơn vị của công suất','W (oát); 1 kW = 1000 W; 1 MW = 10⁶ W; 1 GW = 10⁹ W; 1 HP (mã lực) ≈ 746 W; 1 BTU/h ≈ 0,293 W.'],
  ['Bóng đèn ghi 50 W nghĩa là gì?','Trong 1 giây, bóng đèn chuyển hoá 50 J điện năng thành các dạng năng lượng khác (quang năng, nhiệt năng).'],
  ['Bẫy hay gặp khi tính công suất','Đổi thời gian ra giây trước khi tính: 15 phút = 900 s. Công máy bơm 1000 W trong 15 phút: A = 1000 . 900 = 900 000 J = 900 kJ.']]),
 L('Trắc nghiệm nhiều lựa chọn','Nhớ hai công thức A = F.s và P = A/t. Luôn đổi đơn vị chuẩn: N, m, s, J, W.',[
  M('Trường hợp nào sau đây có công cơ học?',['Người công nhân đẩy xe goòng chuyển động trên đường ray','Học sinh ngồi đọc sách','Người lực sĩ đứng yên giữ quả tạ trên cao','Quả nặng treo đứng yên trên sợi dây'],'Chỉ có công khi lực làm vật dịch chuyển.'),
  M('Đơn vị nào là đơn vị của công?',['J','W','N','J/s'],'W và J/s là đơn vị của công suất; N là đơn vị lực.'),
  M('Kéo vật bằng lực 250 N đi được 6 m theo hướng của lực. Công của lực kéo là',['1500 J','256 J','41,7 J','1500 W'],'A = F.s = 250 . 6 = 1500 J.'),
  M('Một người thực hiện công 900 J trong 15 s. Công suất của người đó là',['60 W','13 500 W','885 W','6 W'],'P = A/t = 900 : 15 = 60 W.'),
  M('Một máy có công suất 1,5 kW hoạt động trong 10 phút. Công máy thực hiện là',['900 kJ','15 kJ','150 kJ','9000 kJ'],'1,5 kW = 1500 W; 10 phút = 600 s → A = 1500 . 600 = 900 000 J = 900 kJ.'),
  M('Công suất cho biết điều gì?',['Công thực hiện được trong một đơn vị thời gian','Lực tác dụng lên vật','Quãng đường vật đi được','Năng lượng của vật']),
  M('1 HP xấp xỉ bằng',['746 W','1000 W','4,186 W','1055 W'],'HP là mã lực.')].map(q=>({...q,w:q.w||'Xem lại định nghĩa công suất: P = A/t.'})),[['hk_cong',2],['hk_congsuat',1]]),
 L('Trắc nghiệm đúng/sai','Mỗi câu có 4 ý a, b, c, d. Tính từng đại lượng ra nháp trước rồi mới chọn Đ/S cho từng ý.',[
  TF('Hai xe nâng đưa hai thùng hàng lên sàn xe tải cao 1,2 m. Xe thứ nhất nâng thùng nặng 600 N trong 12 s; xe thứ hai nâng thùng nặng 900 N trong 20 s. Xác định đúng/sai:',[['Công xe thứ nhất thực hiện là 720 J.',true],['Xe thứ hai thực hiện công nhỏ hơn xe thứ nhất.',false],['Công suất của xe thứ hai là 54 W.',true],['Xe thứ nhất làm việc nhanh hơn xe thứ hai.',false]],'A₁ = 600 . 1,2 = 720 J; A₂ = 1080 J. P₁ = 720 : 12 = 60 W; P₂ = 1080 : 20 = 54 W → xe thứ nhất có công suất lớn hơn nên làm việc nhanh hơn. Ý d sai vì… hãy so sánh lại: P₁ = 60 W > P₂ = 54 W, nên xe thứ nhất nhanh hơn. Đáp án đúng của ý d là Đúng.')].map(q=>{ q.items[3].a=true; q.w='A₁ = 600 . 1,2 = 720 J; A₂ = 900 . 1,2 = 1080 J nên xe thứ hai thực hiện công lớn hơn. P₁ = 720 : 12 = 60 W; P₂ = 1080 : 20 = 54 W, nên xe thứ nhất có công suất lớn hơn, làm việc nhanh hơn.'; return q; }),[['hk_cong_tf',3]],{k:'Dạng đề Phần II'}),
 L('Trả lời ngắn (tính toán)','Ghi đáp số dạng số, dùng dấu phẩy hoặc dấu chấm thập phân đều được. Chú ý đơn vị đề hỏi.',[
  Ty('Một cần cẩu nâng kiện hàng nặng 2000 N lên cao 15 m trong 30 s. Tính công suất của cần cẩu (W).',['1000'],'A = 2000 . 15 = 30 000 J; P = 30 000 : 30 = 1000 W.')],[['hk_cong',2],['hk_congsuat',2],['hk_congsuat2',2]],{k:'Dạng đề Phần III'})]},

{free:1,t:'Khúc xạ ánh sáng',s:'Bài 5 · sin i / sin r = n21 · n = c/v',c:'#0F7C9A',gl:'n = c/v',lessons:[
 FC('Thẻ ghi nhớ: khúc xạ ánh sáng',[
  [DC[0].qa[2][0],DC[0].qa[2][1],'Đề cương câu 3'],[DC[0].qa[3][0],DC[0].qa[3][1],'Đề cương câu 4'],
  ['Các kí hiệu trên hình khúc xạ','I: điểm tới; SI: tia tới; IK: tia khúc xạ; NN\': pháp tuyến (vuông góc mặt phân cách tại I); i: góc tới (giữa tia tới và pháp tuyến); r: góc khúc xạ (giữa tia khúc xạ và pháp tuyến).'],
  ['Góc hợp bởi tia khúc xạ và mặt phân cách bằng bao nhiêu?','Bằng 90° − r (vì góc khúc xạ r đo với pháp tuyến, pháp tuyến vuông góc mặt phân cách).'],
  ['Ánh sáng đi từ không khí vào nước thì r so với i thế nào? Còn từ nước ra không khí?','Không khí → nước (vào môi trường chiết quang hơn): r < i, tia lệch gần pháp tuyến.\nNước → không khí: r > i, tia lệch xa pháp tuyến.'],
  ['Chiếu tia sáng vuông góc với mặt phân cách thì sao?','i = 0° thì r = 0°: tia sáng truyền thẳng, không bị gãy khúc.'],
  ['Chiết suất một số môi trường','Nước ≈ 1,333; thuỷ tinh crown 1,464–1,532; kim cương ≈ 2,419; không khí ≈ 1,00029 (lấy bằng 1).'],
  ['Hiện tượng thực tế do khúc xạ','Ống hút cắm nghiêng trong cốc nước trông như bị gãy; nhìn đáy bể nước thấy nông hơn thực tế; rót nước vào cốc thì thấy đồng xu vốn bị che khuất.']]),
 L('Trắc nghiệm nhiều lựa chọn','Định nghĩa phải có đủ: gãy khúc tại mặt phân cách, chiếu xiên góc, giữa hai môi trường trong suốt.',[
  M('Chiết suất tuyệt đối của một môi trường trong suốt là',['tỉ số giữa tốc độ ánh sáng trong chân không và tốc độ ánh sáng trong môi trường đó','tỉ số giữa tốc độ ánh sáng trong môi trường đó và tốc độ ánh sáng trong chân không','tỉ số giữa sin góc khúc xạ và sin góc tới','tỉ số giữa chiết suất môi trường thứ nhất và môi trường thứ hai'],'n = c/v, luôn ≥ 1.'),
  M('Với ánh sáng đơn sắc, chiết suất tuyệt đối của kim cương là n1, của thuỷ tinh là n2. Chiết suất tỉ đối của kim cương đối với thuỷ tinh là',['n1/n2','n2/n1','n1.n2','n1 − n2'],'Chiết suất tỉ đối của môi trường A đối với môi trường B bằng nA/nB.'),
  M('Ánh sáng truyền từ không khí vào nước với góc tới i ≠ 0. Kết luận nào đúng?',['Góc khúc xạ nhỏ hơn góc tới','Góc khúc xạ lớn hơn góc tới','Góc khúc xạ bằng góc tới','Không có tia khúc xạ'],'Nước chiết quang hơn không khí: r < i.'),
  M('Chiếu tia sáng từ không khí vào môi trường có chiết suất √2 với góc tới 45°. Góc khúc xạ là',['30°','45°','60°','90°'],'sin r = sin 45° : √2 = 1/2 → r = 30°.'),
  M('Tốc độ ánh sáng trong một môi trường là 2.10⁸ m/s. Chiết suất của môi trường là',['1,5','0,67','2','6'],'n = c/v = 3.10⁸ : 2.10⁸ = 1,5.'),
  M('Hiện tượng nào KHÔNG liên quan đến khúc xạ ánh sáng?',['Nhìn thấy ảnh của mình trong gương phẳng','Ống hút trong cốc nước trông như bị gãy','Đáy bể bơi trông nông hơn thực tế','Rót nước vào cốc thì thấy đồng xu ở đáy'],'Ảnh trong gương phẳng là do phản xạ ánh sáng.')],[['hk_kx_in',2]]),
 L('Trắc nghiệm đúng/sai','Tính sin r ra nháp; nhớ góc với mặt phân cách = 90° − r.',[
  TF('Chiếu tia sáng từ không khí (n = 1) vào thuỷ tinh có chiết suất 1,5 với góc tới 30°. Xác định đúng/sai:',[['Góc khúc xạ nhỏ hơn góc tới.',true],['Góc khúc xạ xấp xỉ 19,47°.',true],['Tia khúc xạ nằm cùng phía với tia tới so với pháp tuyến.',false],['Tốc độ ánh sáng trong thuỷ tinh là 4,5.10⁸ m/s.',false]],'sin r = 0,5 : 1,5 → r ≈ 19,47° < 30°. Tia khúc xạ nằm bên kia pháp tuyến. v = c/n = 3.10⁸ : 1,5 = 2.10⁸ m/s.'),
  TF('Tia sáng truyền từ nước (n = 1,33) ra không khí. Xác định đúng/sai:',[['Chiết suất tỉ đối của không khí đối với nước nhỏ hơn 1.',true],['Góc khúc xạ lớn hơn góc tới.',true],['Nếu góc tới bằng 0° thì tia sáng bị gãy khúc mạnh nhất.',false],['Tốc độ ánh sáng trong nước nhỏ hơn trong không khí.',true]],'n21 = 1 : 1,33 < 1 → r > i. Góc tới 0° thì tia đi thẳng. v = c/n nên n lớn hơn thì v nhỏ hơn.')],[['hk_kx_out',1]],{k:'Dạng đề Phần II'}),
 L('Trả lời ngắn (tính toán)','Đề thường hỏi 4 ý liên tiếp: chiết suất → góc khúc xạ → góc với mặt phân cách → góc khúc xạ khi đổi góc tới. Làm tròn theo yêu cầu.',[
  Ty('Tia sáng truyền từ thuỷ tinh (tốc độ ánh sáng 200 000 km/s) ra không khí với góc tới 30°. a) Chiết suất của thuỷ tinh bằng bao nhiêu?',['1,5','1.5'],'n = 300 000 : 200 000 = 1,5.'),
  Ty('b) Góc khúc xạ bằng bao nhiêu độ? (làm tròn 2 chữ số thập phân)',['48,59','48.59'],'sin r = 1,5 . sin 30° = 0,75 → r ≈ 48,59°.'),
  Ty('c) Góc hợp bởi tia khúc xạ và mặt phân cách bằng bao nhiêu độ?',['41,41','41.41'],'90° − 48,59° = 41,41°.'),
  Ty('d) Nếu góc tới tăng lên 40° thì góc khúc xạ bằng bao nhiêu độ? (làm tròn 2 chữ số thập phân)',['74,62','74.62'],'sin r = 1,5 . sin 40° ≈ 0,964 → r ≈ 74,62°.')],[['hk_kx_n',2],['hk_kx_in',1],['hk_kx_out',1]],{k:'Dạng đề Phần III'})]},

{free:1,t:'Dãy hoạt động hoá học',s:'Bài 19 · K Na Ca Mg Al Zn Fe Pb (H) Cu Ag Au',c:'#7C4DDB',gl:'K→Au',lessons:[
 FC('Thẻ ghi nhớ: dãy hoạt động hoá học',[
  [DC[1].qa[0][0],DC[1].qa[0][1],'Đề cương câu 1'],[DC[1].qa[1][0],DC[1].qa[1][1],'Đề cương câu 2'],
  ['Na cho vào nước có hiện tượng gì?','Na chạy trên mặt nước, tan dần, có khí thoát ra: 2Na + 2H2O → 2NaOH + H2.'],
  ['Cho đinh sắt vào dung dịch CuSO4 có hiện tượng gì?','Có lớp chất rắn màu đỏ (Cu) bám vào đinh sắt, màu xanh của dung dịch nhạt dần: Fe + CuSO4 → FeSO4 + Cu.'],
  ['Cho dây đồng vào dung dịch AgNO3 có hiện tượng gì?','Có lớp chất rắn màu trắng bạc (Ag) bám vào dây đồng, dung dịch chuyển dần sang màu xanh: Cu + 2AgNO3 → Cu(NO3)2 + 2Ag.'],
  ['Cu có tác dụng với dung dịch H2SO4 loãng hay HCl không?','Không, vì Cu đứng sau H trong dãy hoạt động hoá học.'],
  ['Làm sạch dung dịch muối của kim loại X có lẫn muối của kim loại Y (Y đứng sau X)','Cho kim loại X dư vào: X đẩy Y ra khỏi dung dịch muối, lọc bỏ chất rắn. Ví dụ: ZnSO4 lẫn CuSO4 → dùng Zn.'],
  ['Bài toán thanh kim loại tăng khối lượng','Fe + CuSO4: cứ 56 g Fe tan thì 64 g Cu bám vào, khối lượng thanh tăng 8 g. Lấy khối lượng tăng chia 8 ra số mol Fe phản ứng.']]),
 L('Trắc nghiệm nhiều lựa chọn','Muốn biết phản ứng có xảy ra không: tìm vị trí hai chất trong dãy, áp dụng đúng 3 ý nghĩa.',[
  M('Cho các thí nghiệm: (a) Ca vào nước; (b) Cu vào dung dịch FeSO4; (c) Ag vào dung dịch HCl; (d) Zn vào dung dịch H2SO4 loãng. Số thí nghiệm xảy ra phản ứng là',['2','1','3','4'],'(a) có, vì Ca tác dụng với nước; (d) có, vì Zn đứng trước H. (b) không, vì Cu đứng sau Fe; (c) không, vì Ag đứng sau H.'),
  M('Dung dịch FeSO4 có lẫn CuSO4. Dùng kim loại nào để làm sạch dung dịch FeSO4?',['Fe','Cu','Ag','Zn'],'Fe đẩy Cu ra và tạo FeSO4. Zn cũng đẩy được Cu nhưng lại tạo ZnSO4, làm bẩn dung dịch.'),
  M('Cho đinh sắt vào dung dịch CuSO4. Hiện tượng quan sát được là',['có chất rắn màu đỏ bám vào đinh sắt, màu xanh của dung dịch nhạt dần','có khí không màu thoát ra','đinh sắt không thay đổi','dung dịch chuyển sang màu xanh đậm hơn'],'Fe + CuSO4 → FeSO4 + Cu (màu đỏ).'),
  M('Có 4 kim loại X, Y, Z, T đứng sau Mg trong dãy hoạt động hoá học. X và Z tan trong dung dịch HCl; Y và T không tan. X đẩy được Z ra khỏi dung dịch muối của Z; T đẩy được Y ra khỏi dung dịch muối của Y. Thứ tự hoạt động hoá học tăng dần là',['Y, T, Z, X','X, Z, T, Y','T, Y, Z, X','Y, T, X, Z'],'Y, T đứng sau H; X, Z đứng trước H. T mạnh hơn Y; X mạnh hơn Z. Tăng dần: Y < T < Z < X.'),
  M('Kim loại nào tác dụng với nước ở nhiệt độ thường?',['K','Fe','Cu','Ag'],'K, Na, Ca tác dụng mạnh với nước ở nhiệt độ thường.'),
  M('Dãy kim loại nào được sắp xếp theo chiều hoạt động hoá học giảm dần?',['Na, Mg, Zn, Cu','Mg, Na, Cu, Zn','Cu, Zn, Mg, Na','Zn, Mg, Na, Cu'],'Theo dãy: Na > Mg > Zn > Cu.')],[['hk_dhh_mc',2]]),
 L('Trắc nghiệm đúng/sai','Mỗi ý là một kim loại cụ thể: kiểm tra vị trí trong dãy rồi mới quyết định.',[
  TF('Cho các kim loại: Na, Al, Cu, Zn, Ag. Xác định đúng/sai:',[['Thứ tự hoạt động hoá học tăng dần là Ag, Cu, Zn, Al, Na.',true],['Na, Al, Zn, Cu đều tác dụng được với dung dịch HCl giải phóng khí hydrogen.',false],['Na và Ag tác dụng mạnh với nước ở nhiệt độ thường.',false],['Al, Zn đẩy được Cu ra khỏi dung dịch muối của nó.',true]],'Cu đứng sau H nên không tác dụng với HCl; Ag không tác dụng với nước; Al, Zn đứng trước Cu và không phải K, Na, Ca nên đẩy được Cu.')],[['hk_dhh_tf',3]],{k:'Dạng đề Phần II'}),
 L('Trả lời ngắn (tính toán)','Bài thanh kim loại: dùng khối lượng tăng. Bài hỗn hợp: kim loại đứng sau H (Ag, Cu) không phản ứng với acid loãng.',[],[['hk_fe_cu',2],['hk_zn_ag',3]],{k:'Dạng đề Phần III'}),
 {card:{h:'Ôn lại từ khoá Hoá học 9',p:'Câu hỏi lấy từ chặng "Dãy hoạt động hoá học" của khoá Hoá học 9 em đã có.',k:'Tận dụng bài cũ'},qs:[],gen:[],reuse:1}]},

{free:1,t:'Quy luật di truyền của Mendel',s:'Bài 37 · phân li · lai phân tích',c:'#12895C',gl:'Aa × Aa',lessons:[
 FC('Thẻ ghi nhớ: quy luật Mendel',[
  [DC[2].qa[0][0],DC[2].qa[0][1],'Đề cương câu 1'],[DC[2].qa[1][0],DC[2].qa[1][1],'Đề cương câu 2'],
  ['Tính trạng trội là gì? Tính trạng lặn là gì?','Tính trạng trội: biểu hiện ở kiểu gene đồng hợp trội (AA) hoặc dị hợp (Aa), xuất hiện ở F1 khi P thuần chủng tương phản.\nTính trạng lặn: chỉ biểu hiện ở kiểu gene đồng hợp lặn (aa).'],
  ['Thế nào là đồng hợp, dị hợp?','Đồng hợp: hai allele của cặp giống nhau (AA, aa). Dị hợp: hai allele khác nhau (Aa).'],
  ['Kết quả các phép lai một cặp tính trạng (trội hoàn toàn)','AA × AA → 100% AA\nAA × aa → 100% Aa (100% trội)\nAA × Aa → 1 AA : 1 Aa (100% trội)\nAa × Aa → 1 AA : 2 Aa : 1 aa (3 trội : 1 lặn)\nAa × aa → 1 Aa : 1 aa (1 trội : 1 lặn)\naa × aa → 100% aa'],
  ['Quy luật phân li độc lập','Các cặp allele quy định các tính trạng khác nhau phân li độc lập với nhau trong quá trình hình thành giao tử. F1 AaBb tạo 4 loại giao tử bằng nhau (AB, Ab, aB, ab); F2 có 16 tổ hợp, tỉ lệ kiểu hình 9 : 3 : 3 : 1.'],
  ['F1 đồng tính, F2 phân tính nghĩa là gì?','Đồng tính: con lai đồng nhất một loại kiểu hình. Phân tính: con lai xuất hiện cả tính trạng trội và lặn.']]),
 L('Trắc nghiệm nhiều lựa chọn','Viết sơ đồ lai ra nháp: P → giao tử → đời con. Đếm tổ hợp trên 4.',[
  M('Tính trạng lặn là tính trạng',['chỉ biểu hiện khi kiểu gene ở dạng đồng hợp lặn','luôn biểu hiện ở F1','biểu hiện ở cả thể đồng hợp và dị hợp','không bao giờ biểu hiện'],'Tính trạng lặn biểu hiện ở aa.'),
  M('Phép lai nào sau đây là phép lai phân tích?',['BB × bb','Bb × Bb','BB × Bb','bb × bb'],'Lai cơ thể mang tính trạng trội với cơ thể mang tính trạng lặn (bb).'),
  M('Ở đậu hà lan, thân cao (B) trội hoàn toàn so với thân thấp (b). P: thân cao thuần chủng × thân thấp. Kết quả F2 là',['3 thân cao : 1 thân thấp','1 thân cao : 1 thân thấp','100% thân cao','100% thân thấp'],'P: BB × bb → F1: Bb → F2: 1 BB : 2 Bb : 1 bb.'),
  M('Theo Mendel, khi giảm phân hình thành giao tử, mỗi giao tử chứa',['một allele của cặp','cả hai allele của cặp','không chứa allele nào','hai cặp allele'],'Các allele trong cặp phân li đồng đều về các giao tử.'),
  M('Lai phân tích cây hoa tím thu được 50% hoa tím : 50% hoa trắng. Cây hoa tím đem lai có kiểu gene',['Aa','AA','aa','AA hoặc Aa'],'Phân tính 1 : 1 → cơ thể kiểm tra dị hợp.'),
  M('Cơ thể có kiểu gene AaBb (các gene phân li độc lập) tạo ra bao nhiêu loại giao tử?',['4','2','1','8'],'AB, Ab, aB, ab.'),
  M('Trong thí nghiệm lai hai cặp tính trạng của Mendel, tỉ lệ kiểu hình ở F2 là',['9 : 3 : 3 : 1','3 : 1','1 : 1','1 : 2 : 1'],'Tích tỉ lệ của hai tính trạng (3 : 1) × (3 : 1).')],[['hk_men_short',1]]),
 L('Trắc nghiệm đúng/sai','Mỗi ý kiểm tra một kĩ năng: số kiểu gene, tỉ lệ kiểu hình, tỉ lệ kiểu gene, nhận diện lai phân tích.',[
  TF('Ở đậu hà lan, gene D: hạt vàng trội hoàn toàn so với d: hạt xanh. Xác định đúng/sai:',[['Kiểu gene biểu hiện kiểu hình hạt vàng là DD và Dd.',true],['P: DD × dd cho F1 gồm 1 hạt vàng : 1 hạt xanh.',false],['P: Dd × dd cho đời con 1 Dd : 1 dd.',true],['Phép lai cho 100% hạt xanh là Dd × dd.',false]],'DD × dd → 100% Dd (hạt vàng). Chỉ dd × dd mới cho 100% hạt xanh.')],[['hk_men_tf',3]],{k:'Dạng đề Phần II'}),
 L('Trả lời ngắn','Gõ đáp số là số (số loại kiểu gene, phần trăm).',[
  Ty('Bố và mẹ đều có kiểu gene Bb. Theo lí thuyết, đời con có kiểu gene Bb chiếm bao nhiêu phần trăm?',['50'],'Bb × Bb → 1 BB : 2 Bb : 1 bb → Bb = 2/4 = 50%.'),
  Ty('Phép lai P: AA × aa cho đời con có bao nhiêu loại kiểu gene?',['1'],'100% Aa.')],[['hk_men_short',4]],{k:'Dạng đề Phần III'})]},

{free:1,t:'Đề thử giữa học kì I',s:'60 phút · 100% trắc nghiệm · 3 dạng',c:'#C4820A',gl:'Đề',lessons:[
 L('Đề thử số 1 (trộn cả 4 bài)','Cấu trúc như đề thật: nhiều lựa chọn, đúng/sai, trả lời ngắn. Mỗi lần mở đề, phần số liệu được máy đổi mới.',[
  M('Đơn vị nào là đơn vị của công suất?',['W','J','N','J.s'],'W = J/s.'),
  M('Hiện tượng khúc xạ ánh sáng là hiện tượng tia sáng',['bị gãy khúc tại mặt phân cách khi truyền xiên góc từ môi trường trong suốt này sang môi trường trong suốt khác','bị uốn cong khi đi qua môi trường trong suốt','bị gãy khúc khi chiếu vuông góc với mặt phân cách','bị hắt trở lại môi trường cũ'],'Chiếu vuông góc thì không bị gãy khúc.'),
  M('Kim loại nào KHÔNG tác dụng với dung dịch H2SO4 loãng?',['Ag','Zn','Fe','Mg'],'Ag đứng sau H.'),
  M('Theo Mendel, mỗi tính trạng của cơ thể do',['một cặp nhân tố di truyền quy định','một nhân tố di truyền quy định','hai cặp nhân tố di truyền quy định','môi trường quy định'],'Nội dung quy luật phân li.')],[['hk_kx_in',1],['hk_congsuat2',1],['hk_dhh_tf',1],['hk_men_tf',1],['hk_fe_cu',1],['hk_men_short',1],['hk_cong_tf',1]],{k:'Đề thử'}),
 L('Đề thử số 2 (máy tạo đề mới)','Toàn bộ câu được sinh ngẫu nhiên theo đúng dạng đề cương. Làm nhiều lần để quen tay.',[],[['hk_dhh_mc',1],['hk_kx_out',1],['hk_cong',1],['hk_men_tf',1],['hk_cong_tf',1],['hk_dhh_tf',1],['hk_zn_ag',1],['hk_kx_n',1],['hk_men_short',1],['hk_congsuat',1],['hk_kx_in',1],['hk_fe_cu',1]],{k:'Đề thử'})]}
];
{ const src=HOA.find(u=>u.t==='Dãy hoạt động hoá học'); const rl=HK[2].lessons.find(l=>l.reuse); if(src&&rl) rl.qs=src.lessons.flatMap(l=>l.qs).filter(q=>q.t!=='bal').slice(0,10); }
window.KHTN_HK=HK;
})();

/* ===== KHTN ôn tập: thêm kiểu ghi nhớ (điền khuyết, ghép đôi, phân loại, sắp xếp), ví dụ mẫu, luyện thuần thục ===== */
(()=>{
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const sh=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const nf=(x,d=2)=>String(+(+x).toFixed(d)).replace('.',',');
const nv=(x,d=2)=>{ const c=nf(x,d); return [c,c.replace(',','.')]; };
const mc=(q,correct,cands,w,code)=>{ const o=[String(correct)]; for(const c of cands){ const s=String(c); if(!o.includes(s)) o.push(s); if(o.length===4) break; } let k=1; while(o.length<4){ o.push(String(correct).replace(/\d+/,m=>String(+m+k))); k++; } return {t:'mc',q,o,a:0,w,...(code?{code}:{})}; };
const ty=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const match=(q,pairs,w)=>({t:'match',q,pairs,w});
const grp=(q,cats,items,w)=>({t:'grp',q,cats,items:items.map(([s,c])=>({s,c})),w});
const SER=['K','Na','Ca','Mg','Al','Zn','Fe','Pb','Cu','Ag','Au'];
const PHYS=[['Công','A = F.s'],['Công suất','P = A/t'],['Chiết suất tuyệt đối','n = c/v'],['Chiết suất tỉ đối','n21 = n2/n1'],['Định luật khúc xạ','sin i / sin r = hằng số'],['Đơn vị của công','J (jun)'],['Đơn vị của công suất','W (oát)'],['1 HP','khoảng 746 W'],['1 kJ','1000 J'],['Tốc độ ánh sáng trong chân không','3.10⁸ m/s'],['Góc hợp bởi tia khúc xạ và mặt phân cách','90° − r'],['Chiết suất của chân không','bằng 1']];
const CHEMP=[['Na cho vào nước','Chạy trên mặt nước, tan dần, có khí thoát ra'],['Đinh Fe vào dung dịch CuSO4','Chất rắn đỏ bám vào, màu xanh nhạt dần'],['Dây Cu vào dung dịch AgNO3','Chất rắn trắng bạc bám vào, dung dịch hoá xanh'],['Viên Zn vào dung dịch HCl','Kẽm tan dần, sủi bọt khí'],['Dây Cu vào dung dịch HCl','Không có hiện tượng gì'],['Ca cho vào nước','Tan, có khí thoát ra, dung dịch hơi đục']];
const BIOP=[['AA × aa','100% Aa'],['Aa × Aa','1 AA : 2 Aa : 1 aa'],['Aa × aa','1 Aa : 1 aa'],['AA × Aa','1 AA : 1 Aa'],['aa × aa','100% aa'],['AA × AA','100% AA']];
const BIOC=[['Đồng hợp','Hai allele giống nhau (AA, aa)'],['Dị hợp','Hai allele khác nhau (Aa)'],['Lai phân tích','Cơ thể trội × cơ thể lặn'],['Tính trạng trội','Biểu hiện ở cả AA và Aa'],['Tính trạng lặn','Chỉ biểu hiện ở aa'],['F1 AaBb','Tạo 4 loại giao tử']];
const LIGHT=[['Ống hút trong cốc nước trông như bị gãy',0],['Đáy bể bơi trông nông hơn thực tế',0],['Nhìn con cá dưới hồ thấy gần mặt nước hơn thực tế',0],['Rót nước vào cốc thì nhìn thấy đồng xu ở đáy',0],['Soi mặt trong gương phẳng',1],['Bóng cây in trên mặt đất lúc trưa nắng',1],['Ảnh ngọn núi in trên mặt hồ phẳng lặng',1],['Tia laser chiếu thẳng trong không khí',1]];
Object.assign(GEN,{
 hk_match_phys(){ return match('Ghép mỗi khái niệm với công thức hoặc giá trị đúng',sh(PHYS).slice(0,4),'Ôn lại bảng công thức trong đề cương.'); },
 hk_match_chem(){ return match('Ghép thí nghiệm với hiện tượng quan sát được',sh(CHEMP).slice(0,4),'Kim loại đứng trước đẩy kim loại đứng sau; K, Na, Ca tác dụng với nước; kim loại sau H không tác dụng với HCl.'); },
 hk_match_bio(){ return match(Math.random()<.5?'Ghép phép lai với tỉ lệ kiểu gene ở đời con':'Ghép khái niệm với ý nghĩa đúng',Math.random()<.5?sh(BIOP).slice(0,4):sh(BIOC).slice(0,4),'Viết sơ đồ lai: giao tử mỗi bên rồi tổ hợp.'); },
 hk_grp_metal(){ const ms=sh(['K','Na','Ca','Mg','Al','Zn','Fe','Cu','Ag','Au']).slice(0,5); return grp('Xếp mỗi kim loại vào nhóm phù hợp (ở điều kiện thường)',['Tác dụng với nước','Không tác dụng với nước nhưng tác dụng với HCl','Không tác dụng với HCl'],ms.map(m=>[m,['K','Na','Ca'].includes(m)?0:['Cu','Ag','Au'].includes(m)?2:1]),'K, Na, Ca tác dụng với nước; Mg, Al, Zn, Fe đứng trước H; Cu, Ag, Au đứng sau H.'); },
 hk_grp_gene(){ const L=pk(['A','B','D','R']), l=L.toLowerCase(); const pool=sh([...new Set([L+L,L+l,l+l,'Aa','bb','DD','Rr','dd'])]).slice(0,5); return grp('Phân loại các kiểu gene',['Đồng hợp trội','Dị hợp','Đồng hợp lặn'],pool.map(g=>[g,g[0]!==g[1]?1:g[0]===g[0].toUpperCase()?0:2]),'Đồng hợp: hai allele giống nhau; dị hợp: hai allele khác nhau.'); },
 hk_grp_light(){ return grp('Hiện tượng nào do khúc xạ ánh sáng gây ra?',['Do khúc xạ','Không phải khúc xạ'],sh(LIGHT).slice(0,5),'Khúc xạ xảy ra khi ánh sáng đi qua mặt phân cách giữa hai môi trường trong suốt (nước – không khí). Gương phẳng, mặt hồ phẳng lặng là phản xạ; bóng cây là do ánh sáng truyền thẳng.'); },
 hk_order_series(){ const ms=sh(SER).slice(0,5).sort((a,b)=>SER.indexOf(a)-SER.indexOf(b)); return {t:'order',q:'Sắp xếp các kim loại theo chiều hoạt động hoá học giảm dần',lines:ms,w:'Dãy: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au.'}; },
 hk_cong_full(){ const F=ri(5,40)*10, s=pk([2,3,4,5,6,8,10,12]), t=pk([4,5,8,10,12,15,20,24,30]); const A=F*s; return ty(`Một người kéo đều vật bằng lực ${F} N đi được ${s} m theo hướng của lực trong ${t} s. Tính công suất của người đó (W, làm tròn 2 chữ số thập phân nếu cần).`,nv(A/t),`Bước 1: A = F.s = ${F} . ${s} = ${A} J. Bước 2: P = A/t = ${A} : ${t} = ${nf(A/t)} W.`); },
 hk_weight(){ const m=pk([20,25,40,50,60,80,100,150,200,500]), h=pk([2,3,4,5,6,8,10,12]); return ty(`Một cần cẩu nâng đều vật có khối lượng ${m} kg lên cao ${h} m. Tính công của lực nâng (J). (Trọng lượng = 10.m)`,nv(10*m*h),`Trọng lượng = 10 . ${m} = ${10*m} N. A = ${10*m} . ${h} = ${10*m*h} J.`); },
 hk_kx_reverse(){ const i=pk([30,40,45,50,60]), n=pk([1.33,1.5,1.41,1.73]); const r=+(Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI).toFixed(2); const nn=Math.sin(i*Math.PI/180)/Math.sin(r*Math.PI/180);
   return mc(`Tia sáng truyền từ không khí vào một môi trường với góc tới ${i}°, góc khúc xạ đo được là ${nf(r)}°. Chiết suất của môi trường xấp xỉ bằng`,nf(nn),[nf(1/nn),nf(nn+0.2),nf(i/r),nf(nn-0.15)],`n = sin i / sin r = sin ${i}° / sin ${nf(r)}° ≈ ${nf(nn)}.`); },
 hk_mix_cu(){ const [X,M]=pk([['Zn',65],['Fe',56],['Mg',24]]); const n=pk([0.05,0.1,0.15,0.2]), mCu=pk([1.6,3.2,4.8,6.4]), mX=M*n, tot=mX+mCu;
   const stem=`Cho ${nf(tot)} g hỗn hợp ${X} và Cu vào dung dịch HCl dư, thu được ${nf(n*24.79,4)} lít khí H2 (đkc). (${X} = ${M})`;
   if(Math.random()<.5) return ty(stem+` Tính khối lượng ${X} trong hỗn hợp (g).`,nv(mX),`Cu không phản ứng với HCl. n(${X}) = n(H2) = ${nf(n*24.79,4)} : 24,79 = ${nf(n)} mol → m(${X}) = ${nf(mX)} g.`);
   return ty(stem+' Tính phần trăm khối lượng Cu trong hỗn hợp (lấy 1 chữ số thập phân).',nv(100*mCu/tot,1),`n(${X}) = ${nf(n)} mol → m(${X}) = ${nf(mX)} g → m(Cu) = ${nf(mCu)} g → %Cu ≈ ${nf(100*mCu/tot,1)}%.`); },
 hk_men_back(){ const t=pk([{L:'A',d:'hoa tím',r:'hoa trắng'},{L:'B',d:'thân cao',r:'thân thấp'},{L:'D',d:'hạt vàng',r:'hạt xanh'}]); const L=t.L, l=L.toLowerCase();
   const cases=[[`3 ${t.d} : 1 ${t.r}`,`${L+l} × ${L+l}`],[`1 ${t.d} : 1 ${t.r}`,`${L+l} × ${l+l}`],[`100% ${t.d}, trong đó một cây P là ${t.r}`,`${L+L} × ${l+l}`],[`100% ${t.r}`,`${l+l} × ${l+l}`]];
   const [res,ans]=pk(cases); return mc(`${L}: ${t.d} trội hoàn toàn so với ${l}: ${t.r}. Đời con thu được ${res}. Kiểu gene của P là`,ans,cases.map(c=>c[1]),`Đối chiếu: 3 : 1 → ${L+l} × ${L+l}; 1 : 1 → ${L+l} × ${l+l} (lai phân tích cơ thể dị hợp); 100% trội khi lai với cây lặn → ${L+L} × ${l+l}.`); }
});

const M=(q,o,w,code)=>({t:'mc',q,o,a:0,w,...(code?{code}:{})});
const Ty=(q,a,w,code)=>({t:'type',q,a,w,...(code?{code}:{})});
const Fi=(q,code,bank,a,w)=>({t:'fill',q,code,bank,a,w,prose:1});
const Or=(q,lines,w)=>({t:'order',q,lines,w});
const L=(h,p,qs,gen,o={})=>({card:{h,p,...(o.code?{code:o.code}:{}),...(o.k?{k:o.k}:{})},qs,gen:gen||[],...(o.min?{min:o.min}:{}),...(o.deep?{deep:1}:{})});

const ADD=[
 { cloze:L('Điền khuyết lí thuyết','Chọn từ đúng điền vào chỗ trống. Đây là cách nhớ "chủ động": tự gọi lại từ khoá thay vì chỉ đọc lại.',[
   Fi('Điền vào định nghĩa công cơ học','Công cơ học là số đo phần ___ được truyền từ vật này sang vật khác khi lực tác dụng làm vật ___.',['năng lượng','dịch chuyển','nhiệt độ','đứng yên'],['năng lượng','dịch chuyển'],'Có lực và có dịch chuyển theo hướng của lực mới có công.'),
   Fi('Hoàn thành công thức tính công','A = ___ . ___ , trong đó s là quãng đường dịch chuyển theo ___ của lực.',['F','s','hướng','t','P','độ lớn'],['F','s','hướng'],'A = F.s.'),
   Fi('Hoàn thành định nghĩa công suất','Công suất là đại lượng đặc trưng cho ___ thực hiện công: P = ___ / ___ .',['tốc độ','A','t','độ lớn','F','s'],['tốc độ','A','t'],'P = A/t.'),
   Fi('Điền giá trị đổi đơn vị','1 kW = ___ W;  1 HP ≈ ___ W;  1 W = 1 ___',['1000','746','J/s','100','J.s','4,186'],['1000','746','J/s'],'1 kW = 1000 W; 1 HP ≈ 746 W; 1 W = 1 J/s.'),
   Ty('Đơn vị của công là gì? (gõ tên đơn vị)',['jun','J','joule'],'Công đo bằng jun (J); 1 J = 1 N.m.'),
   Ty('Muốn tính công suất, phải đổi thời gian về đơn vị nào? (gõ tên đơn vị)',['giây','s','giay'],'Thời gian tính bằng giây: 15 phút = 900 s.')],[],{k:'Kiểu nhớ: điền khuyết',min:8}),
   pair:L('Ghép đôi và sắp xếp','Ghép đúng cặp khái niệm – công thức, rồi sắp xếp các bước giải. Ghép đôi giúp nhớ mối liên hệ giữa các ý.',[
   {t:'match',q:'Ghép đại lượng với đơn vị đo',pairs:[['Công A','J'],['Công suất P','W'],['Lực F','N'],['Quãng đường s','m']],w:'Đơn vị chuẩn: A (J), P (W), F (N), s (m), t (s).'},
   Or('Sắp xếp các bước giải bài toán tính công suất',['Tóm tắt đề, đổi đơn vị (phút → giây)','Tính công: A = F.s','Tính công suất: P = A/t','Ghi đáp số kèm đơn vị'],'Thiếu bước đổi đơn vị là lỗi hay gặp nhất.')],[['hk_match_phys',2]],{k:'Kiểu nhớ: ghép và sắp xếp',min:8}),
   ex:L('Ví dụ mẫu: tính công và công suất','Đọc bài giải mẫu bên dưới, rồi tự làm lại từng bước với bài tương tự.',[
   Ty('Bước 1: Tính công người đó thực hiện (J).',['900'],'A = F.s = 150 . 6 = 900 J.','Đề tương tự: Một người kéo đều thùng nước nặng 150 N từ giếng sâu 6 m hết 15 s. Tính công và công suất.'),
   Ty('Bước 2: Tính công suất của người đó (W).',['60'],'P = A/t = 900 : 15 = 60 W.','Đề tương tự: Một người kéo đều thùng nước nặng 150 N từ giếng sâu 6 m hết 15 s. Tính công và công suất.'),
   M('Một vật khối lượng 50 kg được nâng đều lên cao 2 m. Công của lực nâng là (trọng lượng = 10.m)',['1000 J','100 J','25 J','500 J'],'Trọng lượng = 500 N; A = 500 . 2 = 1000 J.')],[['hk_cong_full',3],['hk_weight',2]],{k:'Ví dụ mẫu',min:10,code:'Đề: Một người kéo đều thùng nước nặng 120 N từ giếng sâu 8 m hết 20 s. Tính công và công suất.\nTóm tắt: F = 120 N; s = 8 m; t = 20 s\nBước 1: A = F.s = 120 . 8 = 960 J\nBước 2: P = A/t = 960 : 20 = 48 W\nĐáp số: A = 960 J; P = 48 W'}),
   drill:L('Luyện thuần thục: công và công suất','16 câu biến thể, số liệu đổi mới mỗi lần. Làm đến khi đúng liền mạch không cần nghĩ lâu.',[],[['hk_cong',3],['hk_congsuat',3],['hk_cong_full',3],['hk_congsuat2',2],['hk_weight',2],['hk_cong_tf',2],['hk_match_phys',1]],{k:'Luyện thuần thục',min:16}) },
 { cloze:L('Điền khuyết lí thuyết','Gọi lại đúng từ khoá của định nghĩa và định luật khúc xạ.',[
   Fi('Điền vào định nghĩa hiện tượng khúc xạ','Khúc xạ ánh sáng là hiện tượng tia sáng bị ___ tại mặt phân cách khi truyền ___ góc từ môi trường trong suốt này sang môi trường trong suốt khác.',['gãy khúc','xiên','vuông','hắt lại'],['gãy khúc','xiên'],'Chiếu vuông góc thì tia sáng đi thẳng.'),
   Fi('Hoàn thành định luật khúc xạ','Tia khúc xạ nằm trong mặt phẳng ___ và ở ___ pháp tuyến so với tia tới.',['tới','bên kia','bên này','phân cách'],['tới','bên kia'],'Đây là ý thứ nhất của định luật khúc xạ.'),
   Fi('Hoàn thành công thức','sin i / sin r = ___ = n2/n1.  Nếu n21 > 1 thì r ___ i.',['n21','<','>','n12','='],['n21','<'],'n21 > 1: tia khúc xạ lệch gần pháp tuyến, r < i.'),
   Fi('Hoàn thành định nghĩa chiết suất tuyệt đối','n = ___ / ___ , với c = 3.10⁸ m/s là tốc độ ánh sáng trong ___.',['c','v','chân không','nước','i','r'],['c','v','chân không'],'n = c/v.'),
   Ty('Chiết suất của chân không bằng bao nhiêu?',['1'],'Chân không n = 1; không khí xấp xỉ 1.'),
   Ty('Góc khúc xạ r = 35°. Góc hợp bởi tia khúc xạ và mặt phân cách bằng bao nhiêu độ?',['55'],'90° − 35° = 55°.')],[],{k:'Kiểu nhớ: điền khuyết',min:8}),
   pair:L('Phân loại và sắp xếp','Phân biệt khúc xạ với phản xạ, truyền thẳng; nhớ thứ tự các bước giải bài khúc xạ.',[
   Or('Sắp xếp các bước giải bài tìm góc khúc xạ',['Xác định n1 (môi trường chứa tia tới) và n2 (môi trường chứa tia khúc xạ)','Viết n1 . sin i = n2 . sin r','Tính sin r rồi suy ra r','Nếu đề hỏi góc với mặt phân cách: lấy 90° − r'],'Không khí lấy n = 1.')],[['hk_grp_light',2],['hk_match_phys',2]],{k:'Kiểu nhớ: phân loại',min:8}),
   ex:L('Ví dụ mẫu: bài toán khúc xạ','Theo bài mẫu, làm lại từng bước với số liệu mới.',[
   Ty('Bước 1: Tính góc khúc xạ (độ).',['30'],'sin r = sin 60° / √3 = 0,5 → r = 30°.','Đề tương tự: Chiếu tia sáng từ không khí vào môi trường có n = √3 với góc tới 60°.'),
   Ty('Bước 2: Góc hợp bởi tia khúc xạ và mặt phân cách bằng bao nhiêu độ?',['60'],'90° − 30° = 60°.','Đề tương tự: Chiếu tia sáng từ không khí vào môi trường có n = √3 với góc tới 60°.'),
   M('Bước 3: Tốc độ ánh sáng trong môi trường đó xấp xỉ',['1,73.10⁸ m/s','3.10⁸ m/s','5,2.10⁸ m/s','1,5.10⁸ m/s'],'v = c/n = 3.10⁸ / 1,732 ≈ 1,73.10⁸ m/s.','Đề tương tự: Chiếu tia sáng từ không khí vào môi trường có n = √3 với góc tới 60°.')],[['hk_kx_in',2],['hk_kx_reverse',2]],{k:'Ví dụ mẫu',min:10,code:'Đề: Chiếu tia sáng từ không khí vào môi trường có n = √2 với góc tới 45°.\nBước 1: sin r = sin i / n = sin 45° / √2 = 0,5 → r = 30°\nBước 2: góc với mặt phân cách = 90° − 30° = 60°\nBước 3: v = c/n = 3.10⁸ / 1,414 ≈ 2,12.10⁸ m/s'}),
   drill:L('Luyện thuần thục: khúc xạ ánh sáng','16 câu biến thể: tìm góc khúc xạ, chiết suất, tốc độ ánh sáng, phân loại hiện tượng.',[],[['hk_kx_in',4],['hk_kx_out',3],['hk_kx_n',3],['hk_kx_reverse',3],['hk_grp_light',2],['hk_match_phys',1]],{k:'Luyện thuần thục',min:16}) },
 { cloze:L('Điền khuyết và sắp xếp dãy','Tự xếp lại dãy hoạt động hoá học và điền đúng 3 ý nghĩa của dãy.',[
   Or('Sắp xếp dãy hoạt động hoá học (giảm dần)',['K','Na','Ca','Mg','Al','Zn','Fe','Pb','H','Cu','Ag','Au'],'Mẹo: Khi Nào Cần May Áo Giáp Sắt Phải Hỏi Cửa Hàng Á Âu.'),
   Fi('Điền vào ý nghĩa của dãy','Kim loại đứng trước ___ tác dụng với dung dịch acid, giải phóng khí ___.',['H','hydrogen','Cu','oxygen'],['H','hydrogen'],'Ví dụ: Zn + 2HCl → ZnCl2 + H2.'),
   Fi('Điền vào ý nghĩa của dãy','Kim loại đứng trước (trừ ___, Na, Ca…) đẩy được kim loại đứng ___ ra khỏi dung dịch muối.',['K','sau','trước','Fe'],['K','sau'],'Ví dụ: Fe + CuSO4 → FeSO4 + Cu.'),
   Fi('Điền vào ý nghĩa của dãy','Từ trái sang phải, mức độ hoạt động hoá học của kim loại ___ dần. Kim loại như K, Na, Ca tác dụng với ___ ở điều kiện thường.',['giảm','nước','tăng','muối'],['giảm','nước'],'Đó là các kim loại hoạt động mạnh nhất.'),
   Ty('Kim loại nào đứng ngay trước H trong dãy?',['Pb'],'… Fe, Pb, (H), Cu…')],[],{k:'Kiểu nhớ: điền khuyết',min:8}),
   pair:L('Ghép hiện tượng và phân loại kim loại','Ghép thí nghiệm với hiện tượng; xếp kim loại vào đúng nhóm tính chất.',[],[['hk_match_chem',2],['hk_grp_metal',2],['hk_order_series',2]],{k:'Kiểu nhớ: ghép và phân loại',min:8}),
   ex:L('Ví dụ mẫu: thanh kim loại và hỗn hợp','Hai dạng tính toán hay ra: thanh kim loại tăng khối lượng và hỗn hợp có một kim loại không phản ứng.',[
   Ty('Bước 2: Tính số mol Fe đã phản ứng (mol).',['0,1','0.1'],'Δm = 20,8 − 20 = 0,8 g → n(Fe) = 0,8 : 8 = 0,1 mol.','Đề tương tự: Ngâm thanh Fe nặng 20 g vào dung dịch CuSO4, lấy ra cân được 20,8 g.'),
   Ty('Bước 3: Tính khối lượng Fe đã phản ứng (g).',['5,6','5.6'],'0,1 . 56 = 5,6 g.','Đề tương tự: Ngâm thanh Fe nặng 20 g vào dung dịch CuSO4, lấy ra cân được 20,8 g.'),
   Ty('Khối lượng Cu bám vào thanh là bao nhiêu gam?',['6,4','6.4'],'0,1 . 64 = 6,4 g. Kiểm tra: 20 − 5,6 + 6,4 = 20,8 g.','Đề tương tự: Ngâm thanh Fe nặng 20 g vào dung dịch CuSO4, lấy ra cân được 20,8 g.'),
   Ty('Cho 10 g hỗn hợp Zn và Cu vào dung dịch HCl dư, thu được 2,479 lít H2 (đkc). Tính phần trăm khối lượng Cu (Zn = 65).',['35'],'n(Zn) = 0,1 mol → m(Zn) = 6,5 g → m(Cu) = 3,5 g → %Cu = 35%. Cu không phản ứng với HCl.')],[['hk_fe_cu',2],['hk_mix_cu',2]],{k:'Ví dụ mẫu',min:10,code:'Đề: Ngâm thanh Fe nặng 10 g vào dung dịch CuSO4, lấy ra cân được 10,4 g.\nPTHH: Fe + CuSO4 → FeSO4 + Cu\nBước 1: 1 mol Fe tan (56 g) thì 1 mol Cu bám (64 g) → khối lượng tăng 8 g\nBước 2: Δm = 10,4 − 10 = 0,4 g → n(Fe) = 0,4 : 8 = 0,05 mol\nBước 3: m(Fe) = 0,05 . 56 = 2,8 g; m(Cu) = 0,05 . 64 = 3,2 g'}),
   drill:L('Luyện thuần thục: dãy hoạt động hoá học','16 câu biến thể: dự đoán phản ứng, đúng/sai, phân loại, tính toán.',[],[['hk_dhh_mc',3],['hk_dhh_tf',3],['hk_fe_cu',3],['hk_mix_cu',2],['hk_zn_ag',2],['hk_grp_metal',2],['hk_order_series',1]],{k:'Luyện thuần thục',min:16}) },
 { cloze:L('Điền khuyết lí thuyết','Gọi lại đúng nội dung quy luật phân li và lai phân tích.',[
   Fi('Điền vào nội dung quy luật phân li','Mỗi tính trạng do một cặp ___ quy định. Khi giảm phân, các allele trong cặp ___ đồng đều về các giao tử, nên mỗi giao tử chỉ chứa ___ allele của cặp.',['allele','phân li','một','hai','tổ hợp','nhiễm sắc thể'],['allele','phân li','một'],'Nội dung quy luật phân li.'),
   Fi('Điền vào khái niệm lai phân tích','Lai phân tích là lai cơ thể mang tính trạng ___ cần kiểm tra kiểu gene với cơ thể mang tính trạng ___.',['trội','lặn','trung gian'],['trội','lặn'],'Cơ thể lặn chỉ cho một loại giao tử nên đời con phản ánh giao tử của cơ thể trội.'),
   Fi('Điền vào kết luận lai phân tích','Đời con đồng tính → cơ thể cần kiểm tra có kiểu gene ___; đời con phân tính 1 : 1 → có kiểu gene ___.',['đồng hợp','dị hợp','đồng hợp lặn'],['đồng hợp','dị hợp'],'AA × aa → 100% Aa; Aa × aa → 1 Aa : 1 aa.'),
   Fi('Điền vào kết quả thí nghiệm Mendel','P thuần chủng khác nhau một cặp tính trạng → F1 ___ tính; F2 phân tính theo tỉ lệ ___.',['đồng','phân','3 : 1','1 : 1','9 : 3 : 3 : 1'],['đồng','3 : 1'],'F1 mang tính trạng trội; F2 3 trội : 1 lặn.'),
   Ty('Cơ thể AaBb (hai gene phân li độc lập) tạo ra bao nhiêu loại giao tử?',['4'],'AB, Ab, aB, ab.')],[],{k:'Kiểu nhớ: điền khuyết',min:8}),
   pair:L('Ghép, phân loại và sắp xếp sơ đồ lai','Ghép phép lai với kết quả; phân loại kiểu gene; xếp đúng thứ tự viết sơ đồ lai.',[
   Or('Sắp xếp thứ tự viết sơ đồ lai',['Quy ước gene','Xác định kiểu gene của P','Viết giao tử của P','Viết kiểu gene, kiểu hình F1','Viết giao tử F1 và lập F2'],'Thiếu bước quy ước gene thường bị trừ điểm.')],[['hk_match_bio',2],['hk_grp_gene',2]],{k:'Kiểu nhớ: ghép và phân loại',min:8}),
   ex:L('Ví dụ mẫu: viết sơ đồ lai','Theo bài mẫu, tự làm với tính trạng màu hạt.',[
   M('Bước 1–2: P hạt vàng thuần chủng × hạt xanh có kiểu gene là',['DD × dd','Dd × dd','DD × Dd','Dd × Dd'],'Thuần chủng là đồng hợp.','Đề tương tự: Ở đậu hà lan, hạt vàng (D) trội hoàn toàn so với hạt xanh (d). P: hạt vàng thuần chủng × hạt xanh → F1; F1 tự thụ phấn → F2.'),
   M('Bước 3: F1 có kiểu gene và kiểu hình là',['100% Dd, hạt vàng','100% DD, hạt vàng','1 Dd : 1 dd','100% dd, hạt xanh'],'DD cho giao tử D, dd cho giao tử d → F1 Dd.','Đề tương tự: Ở đậu hà lan, hạt vàng (D) trội hoàn toàn so với hạt xanh (d). P: hạt vàng thuần chủng × hạt xanh → F1; F1 tự thụ phấn → F2.'),
   M('Bước 4: Tỉ lệ kiểu gene ở F2 là',['1 DD : 2 Dd : 1 dd','1 DD : 1 dd','3 DD : 1 dd','100% Dd'],'Dd × Dd: mỗi bên cho giao tử D, d.','Đề tương tự: Ở đậu hà lan, hạt vàng (D) trội hoàn toàn so với hạt xanh (d). P: hạt vàng thuần chủng × hạt xanh → F1; F1 tự thụ phấn → F2.'),
   Ty('Ở F2, cây hạt xanh chiếm bao nhiêu phần trăm?',['25'],'dd = 1/4 = 25%.','Đề tương tự: Ở đậu hà lan, hạt vàng (D) trội hoàn toàn so với hạt xanh (d). P: hạt vàng thuần chủng × hạt xanh → F1; F1 tự thụ phấn → F2.'),
   M('Lai phân tích một cây hạt vàng ở F2 được 1 hạt vàng : 1 hạt xanh. Cây đó có kiểu gene',['Dd','DD','dd','DD hoặc Dd'],'Phân tính 1 : 1 → dị hợp.')],[['hk_men_back',2],['hk_men_short',2]],{k:'Ví dụ mẫu',min:10,code:'Đề: Thân cao (B) trội hoàn toàn so với thân thấp (b). P: thân cao thuần chủng × thân thấp → F1; F1 tự thụ phấn → F2.\nBước 1: Quy ước: B thân cao; b thân thấp\nBước 2: P: BB × bb\nBước 3: Giao tử P: B và b → F1: 100% Bb (thân cao)\nBước 4: F1 × F1: Bb × Bb → giao tử mỗi bên: B, b\nF2: 1 BB : 2 Bb : 1 bb → 3 thân cao : 1 thân thấp'}),
   drill:L('Luyện thuần thục: quy luật Mendel','16 câu biến thể: sơ đồ lai, suy ngược kiểu gene, đúng/sai, phân loại.',[],[['hk_men_short',4],['hk_men_tf',3],['hk_men_back',3],['hk_grp_gene',2],['hk_match_bio',2]],{k:'Luyện thuần thục',min:16}) }
];
const HK=window.KHTN_HK;
ADD.forEach((a,ui)=>{ const ls=HK[ui].lessons; ls.splice(1,0,a.cloze,a.pair,a.ex); ls.push(a.drill); ls.forEach(l=>{ if(!l.fc&&!l.min) l.min=12; }); });
HK[4].lessons.forEach(l=>l.min=16);
})();

/* ===== LSĐL 9 · giữa HK I · nguồn: nguon/nguon-mang.md ===== */
(()=>{
const M=(q,o,w)=>({t:'mc',q,o,a:0,w});
const TF=(q,items,w)=>({t:'tf',q,items:items.map(([s,a])=>({s,a})),w});
const F=(q,code,bank,a,w)=>({t:'fill',q,code,bank,a,w,prose:1});
const O=(q,lines,w)=>({t:'order',q,lines,w});
const P=(q,pairs,w)=>({t:'match',q,pairs,w});
const G=(q,cats,items,w)=>({t:'grp',q,cats,items:items.map(([s,c])=>({s,c})),w});
const L=(h,p,qs)=>({card:{h,p},qs,fixed:1});
const FC=cards=>({card:{h:'Thẻ nhớ trọng tâm',p:'Tự trả lời rồi lật thẻ. Chưa nhớ thì thẻ quay lại cuối lượt.',k:'Thẻ ghi nhớ'},fc:cards.map(([f,b])=>({f,b})),qs:[]});
const LS=[];

LS.push({free:1,t:'Sử 2 · Châu Âu và nước Mỹ (1918–1945)',s:'Cách mạng · Đại suy thoái · Chính sách mới',c:'#A85A32',gl:'1918–1945',lessons:[
FC([
['9/11/1918 ở Đức?','Nhân dân Béc-lin nổi dậy, lật đổ chế độ quân chủ.'],
['Đảng Cộng sản Đức ra đời khi nào?','Tháng 12/1918.'],
['Quốc tế Cộng sản thành lập khi nào, ở đâu?','Tháng 3/1919 tại Mát-xcơ-va.'],
['Ai có vai trò quan trọng trong việc thành lập Quốc tế Cộng sản?','Lê-nin và Đảng Bôn-sê-vích Nga.'],
['Quốc tế Cộng sản hoạt động đến năm nào?','Năm 1943; đã tổ chức 7 đại hội.'],
['Đại suy thoái bùng nổ ở đâu, khi nào?','Mỹ, tháng 10/1929; trầm trọng nhất năm 1932.'],
['Vì sao gọi là khủng hoảng thừa?','Sản xuất tăng nhanh, nhu cầu và sức mua không tăng tương ứng, hàng hóa ế thừa.'],
['Anh, Pháp và Đức chọn lối thoát nào?','Anh, Pháp cải cách kinh tế–xã hội; Đức phát xít hóa bộ máy nhà nước.'],
['Hung-ga-ri tháng 3/1919?','Cộng hòa Xô viết Hung-ga-ri được thành lập.'],
['Khởi nghĩa Hăm-buốc (Đức)?','Tháng 10/1923, công nhân Hăm-buốc khởi nghĩa; bị đàn áp.'],
['Chủ nghĩa phát xít lên cầm quyền ở I-ta-li-a và Đức?','I-ta-li-a: Mu-xô-li-ni nắm chính quyền năm 1922. Đức: Hít-le lên làm Thủ tướng ngày 30/1/1933.'],
['Ru-dơ-ven gắn với chính sách nào?','Chính sách mới từ năm 1933, nhằm đưa Mỹ thoát khỏi khủng hoảng.'],
['Đối ngoại Mỹ từ năm 1933 có điểm gì?','Công nhận Liên Xô, thực hiện chính sách láng giềng thân thiện với Mỹ La-tinh.']
]),
L('Vì sao cách mạng châu Âu dâng cao năm 1918–1923?','Hậu quả Chiến tranh thế giới thứ nhất và ảnh hưởng Cách mạng tháng Mười Nga thúc đẩy đấu tranh. Ngày 9/11/1918, nhân dân Béc-lin lật đổ quân chủ Đức; chính quyền sau đó thuộc giai cấp tư sản. Đảng Cộng sản Đức ra đời tháng 12/1918.',[
M('Hai tác động thúc đẩy cao trào cách mạng châu Âu 1918–1923 là gì?',['Hậu quả chiến tranh và ảnh hưởng Cách mạng tháng Mười Nga','Chính sách mới và cuộc khủng hoảng năm 1929','Nhật đầu hàng và Chiến tranh thế giới thứ hai kết thúc','Khủng hoảng tài chính Tô-ky-ô và chính sách láng giềng'],'Chiến tranh gây khó khăn; Cách mạng tháng Mười cổ vũ đấu tranh.'),
M('Sự kiện tại Béc-lin ngày 9/11/1918 lật đổ chế độ nào?',['Quân chủ','Xã hội chủ nghĩa','Thuộc địa của Nhật','Cộng hòa Xô viết'],'Cuộc nổi dậy lật đổ chế độ quân chủ ở Đức.'),
M('Đảng Cộng sản Đức thành lập vào thời điểm nào?',['12/1918','3/1919','10/1929','7/1922'],'Đảng Cộng sản Đức ra đời tháng 12/1918.'),
TF('Nhận định về cao trào cách mạng ở Đức:',[['Cao trào gắn với hậu quả Chiến tranh thế giới thứ nhất.',true],['Cuộc nổi dậy ở Béc-lin diễn ra ngày 9/11/1918.',true],['Ngay sau khi quân chủ bị lật đổ, chính quyền thuộc giai cấp vô sản.',false],['Các cuộc đấu tranh cách mạng ở Đức năm 1919–1923 đều giành thắng lợi.',false]],'Quân chủ bị lật đổ nhưng chính quyền thuộc tư sản; các nỗ lực cách mạng 1919–1923 thất bại.'),
F('Điền hai mốc của cách mạng Đức.','Béc-lin nổi dậy: ___. Đảng Cộng sản Đức ra đời: ___.',['9/11/1918','12/1918','10/1929'],['9/11/1918','12/1918'],'Cuộc nổi dậy tháng 11 diễn ra trước khi Đảng Cộng sản Đức ra đời tháng 12.'),
O('Xếp các mốc từ sớm đến muộn.',['Cách mạng tháng Mười Nga (1917)','Béc-lin lật đổ quân chủ (9/11/1918)','Đảng Cộng sản Đức ra đời (12/1918)','Quốc tế Cộng sản thành lập (3/1919)'],'So sánh năm trước, rồi so tháng trong cùng năm.')
]),
L('Quốc tế Cộng sản ra đời và hoạt động ra sao?','Phong trào cách mạng cần một tổ chức lãnh đạo quốc tế. Với vai trò của Lê-nin và Đảng Bôn-sê-vích, Quốc tế Cộng sản thành lập tháng 3/1919 tại Mát-xcơ-va, đề ra đường lối cho phong trào cách mạng thế giới; tổ chức 7 đại hội rồi giải tán năm 1943.',[
M('Quốc tế Cộng sản ra đời tại đâu?',['Mát-xcơ-va','Béc-lin','Luân Đôn','Oa-sinh-tơn'],'Đại hội thành lập họp tại Mát-xcơ-va tháng 3/1919.'),
M('Nhân vật có vai trò quan trọng trong việc thành lập Quốc tế Cộng sản là ai?',['Lê-nin','Ru-dơ-ven','Gan-di','Hít-le'],'Lê-nin cùng Đảng Bôn-sê-vích thúc đẩy sự thành lập tổ chức.'),
M('Nhu cầu nào dẫn đến sự ra đời Quốc tế Cộng sản?',['Lãnh đạo, thống nhất phong trào cách mạng quốc tế','Điều hành Chính sách mới của Mỹ','Tổ chức phát xít hóa ở Đức','Mở rộng thuộc địa của Nhật'],'Phong trào cách mạng phát triển đòi hỏi tổ chức lãnh đạo quốc tế.'),
TF('Kiểm tra thông tin về Quốc tế Cộng sản:',[['Thành lập tháng 3/1919.',true],['Còn gọi là Quốc tế thứ ba.',true],['Tổ chức 7 đại hội trong thời gian hoạt động.',true],['Giải tán năm 1929.',false]],'Quốc tế thứ ba ra đời năm 1919, tổ chức 7 đại hội và giải tán năm 1943.'),
P('Ghép sự kiện với thời điểm.',[['Thành lập Quốc tế Cộng sản','3/1919'],['Giải tán Quốc tế Cộng sản','1943'],['Thành lập Đảng Cộng sản Đức','12/1918']],'Ba mốc thuộc hai tổ chức khác nhau; không nhầm năm giải tán với năm khủng hoảng.'),
F('Điền nơi thành lập và năm giải tán.','Quốc tế Cộng sản ra đời tại ___ và giải tán năm ___.',['Mát-xcơ-va','1943','Béc-lin','1933'],['Mát-xcơ-va','1943'],'Mát-xcơ-va là nơi thành lập; 1943 là năm kết thúc hoạt động.')
]),
L('Đại suy thoái 1929–1933 có nguyên nhân và diễn biến gì?','Sản xuất tăng nhanh trong khi nhu cầu và sức mua không tăng tương ứng gây hàng hóa ế thừa. Khủng hoảng bùng nổ ở Mỹ tháng 10/1929, lan ra thế giới tư bản, bao trùm nhiều lĩnh vực và trầm trọng nhất năm 1932.',[
M('Bản chất nguyên nhân kinh tế của Đại suy thoái là gì?',['Hàng hóa sản xuất vượt khả năng tiêu thụ','Hoàn toàn không có hàng hóa để bán','Dân số thế giới đột ngột về không','Mọi nước ngừng dùng tiền'],'Đây là khủng hoảng thừa: sản xuất không phù hợp với nhu cầu và sức mua.'),
M('Đại suy thoái bắt đầu ở Mỹ vào lúc nào?',['10/1929','3/1919','9/1931','8/1945'],'Tháng 10/1929, khủng hoảng bùng nổ tại Mỹ rồi lan rộng.'),
M('Năm nào khủng hoảng trở nên trầm trọng nhất?',['1932','1918','1921','1945'],'Nguồn bài học xác định năm 1932 là thời điểm trầm trọng nhất.'),
TF('Nhận định về Đại suy thoái:',[['Khởi đầu tại Mỹ rồi lan ra thế giới tư bản.',true],['Chỉ ảnh hưởng ngành ngân hàng, không ảnh hưởng nông nghiệp.',false],['Sản xuất và sức mua mất cân đối là nguyên nhân.',true],['Không gây tác động xã hội nào.',false]],'Khủng hoảng bao trùm nhiều lĩnh vực, gây thất nghiệp và đời sống khó khăn.'),
O('Xếp các mốc liên quan khủng hoảng.',['Mỹ tăng trưởng trong thập niên 1920','Khủng hoảng bùng nổ tháng 10/1929','Khủng hoảng trầm trọng nhất năm 1932','Ru-dơ-ven thực hiện Chính sách mới từ 1933'],'Thời kì tăng trưởng đi trước khủng hoảng và biện pháp khắc phục.'),
F('Hoàn thành quan hệ nguyên nhân.','Sản xuất tăng nhanh nhưng ___ không tăng tương ứng, dẫn tới hàng hóa ___.',['sức mua','ế thừa','khan hiếm','xuất khẩu'],['sức mua','ế thừa'],'Sức mua không theo kịp làm hàng sản xuất ra không tiêu thụ hết.')
]),
L('Các nước tư bản tìm lối thoát khủng hoảng như thế nào?','Anh, Pháp tiến hành cải cách kinh tế–xã hội. Đức chọn phát xít hóa bộ máy nhà nước và hướng tới chiến tranh xâm lược. Đức, I-ta-li-a, Nhật Bản đi theo con đường phát xít hóa. Sự phát triển của chủ nghĩa phát xít làm tăng nguy cơ chiến tranh thế giới.',[
M('Anh và Pháp lựa chọn biện pháp nào để vượt khủng hoảng?',['Cải cách kinh tế–xã hội','Đều từ bỏ hoàn toàn chủ nghĩa tư bản','Đều áp dụng đúng mô hình quân phiệt Nhật','Không có bất cứ biện pháp nào'],'Hai nước tiến hành các biện pháp cải cách để khắc phục khủng hoảng.'),
M('Con đường được Đức lựa chọn là gì?',['Phát xít hóa bộ máy nhà nước','Thực hiện Chính sách mới của Ru-dơ-ven','Thành lập Quốc tế Cộng sản','Thực hiện chính sách láng giềng thân thiện'],'Đức phát xít hóa, chuẩn bị chiến tranh để chia lại thế giới.'),
M('Sự phát triển của chủ nghĩa phát xít gây hậu quả quốc tế nào?',['Làm tăng nguy cơ chiến tranh','Bảo đảm hòa bình vĩnh viễn','Xóa bỏ cạnh tranh giữa các đế quốc','Chấm dứt mọi hoạt động quân sự'],'Chính sách xâm lược của các nước phát xít đe dọa hòa bình.'),
TF('Phân biệt các lối thoát khủng hoảng:',[['Anh, Pháp thực hiện cải cách kinh tế–xã hội.',true],['Đức phát xít hóa bộ máy nhà nước.',true],['Mỹ thực hiện Chính sách mới.',true],['Phát xít hóa đồng nghĩa với mở rộng dân chủ.',false]],'Cải cách và phát xít hóa là các lối thoát khác nhau; phát xít hóa không mở rộng dân chủ.'),
G('Phân nhóm theo biện pháp ứng phó khủng hoảng.',['Cải cách kinh tế–xã hội','Phát xít hóa'],[['Anh',0],['Pháp',0],['Mỹ',0],['Đức',1]],'Anh, Pháp, Mỹ chọn cải cách; Đức chọn con đường phát xít hóa.'),
P('Ghép quốc gia với chính sách đặc trưng.',[['Mỹ','Chính sách mới'],['Đức','Phát xít hóa bộ máy nhà nước'],['Anh và Pháp','Cải cách kinh tế–xã hội']],'Chính sách mới là tên riêng của hệ thống biện pháp ở Mỹ.')
]),
L('Nước Mỹ giữa hai cuộc chiến tranh có điểm gì nổi bật?','Thập niên 1920, kinh tế Mỹ tăng trưởng và Đảng Cộng hòa cầm quyền. Từ năm 1933, Ru-dơ-ven thực hiện Chính sách mới: giải quyết thất nghiệp, khôi phục kinh tế–tài chính, cải cách ngân hàng; đồng thời công nhận Liên Xô và thực hiện chính sách láng giềng thân thiện với Mỹ La-tinh.',[
M('Ai gắn với Chính sách mới ở Mỹ?',['Ru-dơ-ven','Lê-nin','Gan-di','Hít-le'],'Tổng thống Ru-dơ-ven thực hiện Chính sách mới từ năm 1933.'),
M('Nội dung nào thuộc Chính sách mới?',['Cải cách ngân hàng, tạo việc làm, phục hồi kinh tế','Giải tán mọi cơ sở sản xuất','Phát động xâm lược Đông Bắc Trung Quốc','Thành lập Quốc tế Cộng sản'],'Các biện pháp nhằm khắc phục khủng hoảng và thất nghiệp.'),
M('Chính sách mới góp phần duy trì điều gì ở Mỹ?',['Chế độ tư bản và dân chủ tư sản','Chế độ quân chủ chuyên chế','Bộ máy nhà nước phát xít','Chính quyền thuộc địa của Anh'],'Chính sách mới giúp ổn định kinh tế–xã hội và duy trì chế độ hiện có.'),
TF('Nhận định về Mỹ:',[['Kinh tế phát triển mạnh trong thập niên 1920.',true],['Đại suy thoái không ảnh hưởng tới Mỹ.',false],['Từ 1933, Mỹ công nhận Liên Xô.',true],['Chính sách láng giềng thân thiện hướng tới Mỹ La-tinh.',true]],'Mỹ là nơi khởi phát Đại suy thoái; các chính sách từ 1933 tạo bước chuyển.'),
G('Phân biệt đối nội và đối ngoại của Mỹ từ 1933.',['Đối nội','Đối ngoại'],[['Cải cách ngân hàng',0],['Giải quyết thất nghiệp',0],['Công nhận Liên Xô',1],['Láng giềng thân thiện với Mỹ La-tinh',1]],'Đối nội giải quyết vấn đề trong nước; đối ngoại điều chỉnh quan hệ với bên ngoài.'),
F('Điền tên chính sách và người thực hiện.','___ thực hiện ___ từ năm 1933.',['Ru-dơ-ven','Chính sách mới','Lê-nin','Quốc tế Cộng sản'],['Ru-dơ-ven','Chính sách mới'],'Ru-dơ-ven dùng Chính sách mới để đưa Mỹ vượt khủng hoảng.')
]),
L('Cao trào 1918–1923 lan rộng và chủ nghĩa phát xít hình thành ở đâu?','Ngoài Đức, tháng 3/1919 Cộng hòa Xô viết Hung-ga-ri được thành lập; tháng 10/1923 công nhân Hăm-buốc (Đức) khởi nghĩa. Quốc tế Cộng sản: Đại hội II (1920) thông qua Luận cương về vấn đề dân tộc và thuộc địa của Lê-nin; Đại hội VII (1935) chủ trương lập Mặt trận nhân dân chống phát xít. Chủ nghĩa phát xít: I-ta-li-a (Mu-xô-li-ni, 1922), Đức (Hít-le làm Thủ tướng 30/1/1933), Nhật Bản (quân phiệt).',[
M('Tháng 3/1919, nhà nước nào được thành lập ở châu Âu?',['Cộng hòa Xô viết Hung-ga-ri','Cộng hòa Liên bang Đức','Liên bang Xô viết','Cộng hòa I-ta-li-a'],'Cộng hòa Xô viết Hung-ga-ri ra đời tháng 3/1919, cùng thời điểm Quốc tế Cộng sản thành lập.'),
M('Cuộc khởi nghĩa của công nhân Hăm-buốc (Đức) diễn ra năm nào?',['1923','1918','1929','1933'],'Tháng 10/1923, công nhân Hăm-buốc (Đức) khởi nghĩa nhưng bị đàn áp.'),
M('Đại hội II Quốc tế Cộng sản (1920) thông qua văn kiện nào?',['Luận cương về vấn đề dân tộc và thuộc địa của Lê-nin','Chính sách mới của Ru-dơ-ven','Hiến pháp Vai-ma','Hòa ước Véc-xai'],'Luận cương của Lê-nin chỉ ra con đường giải phóng cho các dân tộc thuộc địa.'),
M('Hít-le lên làm Thủ tướng Đức vào thời điểm nào?',['30/1/1933','9/11/1918','10/1929','3/1919'],'Từ 30/1/1933, chủ nghĩa phát xít cầm quyền ở Đức.'),
TF('Về chủ nghĩa phát xít và Quốc tế Cộng sản:',[['Mu-xô-li-ni nắm chính quyền ở I-ta-li-a năm 1922.',true],['Đức, I-ta-li-a, Nhật Bản đi theo con đường phát xít hóa.',true],['Đại hội VII Quốc tế Cộng sản (1935) chủ trương lập Mặt trận nhân dân chống phát xít.',true],['Chủ nghĩa phát xít giúp giảm nguy cơ chiến tranh thế giới.',false]],'Các nước phát xít chạy đua vũ trang, gây chiến tranh để chia lại thế giới.'),
P('Ghép nước với người đứng đầu chế độ phát xít.',[['I-ta-li-a','Mu-xô-li-ni'],['Đức','Hít-le']],'Mu-xô-li-ni ở I-ta-li-a (1922), Hít-le ở Đức (1933).')
]),
L('Làm sao hệ thống hóa các mốc Sử Bài 2?','Ghi nhớ chuỗi 1918 cách mạng Đức → 1919 Quốc tế Cộng sản → 1929 khủng hoảng → 1933 Chính sách mới → 1943 Quốc tế Cộng sản giải tán. Phân biệt nguyên nhân, biện pháp và kết quả, tránh đảo lộn thời gian.',[
M('Sự kiện nào xảy ra trước Đại suy thoái?',['Quốc tế Cộng sản thành lập','Chính sách mới được thực hiện','Quốc tế Cộng sản giải tán','Mỹ công nhận Liên Xô năm 1933'],'Quốc tế Cộng sản ra đời năm 1919, trước khủng hoảng năm 1929.'),
M('Đảng nào nắm quyền ở Mỹ trong thập niên 1920?',['Đảng Cộng hòa','Đảng Bôn-sê-vích','Đảng Quốc đại','Đảng Cộng sản Đức'],'Bài học nêu Đảng Cộng hòa cầm quyền ở Mỹ trong thập niên 1920.'),
M('Cặp nhân vật – hoạt động nào đúng?',['Lê-nin – thành lập Quốc tế Cộng sản','Gan-di – Chính sách mới ở Mỹ','Ru-dơ-ven – cách mạng Đức năm 1918','Hít-le – chính sách láng giềng thân thiện'],'Lê-nin có vai trò quan trọng trong sự thành lập Quốc tế Cộng sản.'),
TF('Tổng hợp Bài 2:',[['Đại suy thoái bùng nổ trước khi Quốc tế Cộng sản ra đời.',false],['Chính sách mới được thực hiện sau khi khủng hoảng bùng nổ.',true],['Khủng hoảng năm 1929 bắt đầu tại Mỹ.',true],['Anh, Pháp và Đức có cùng một cách ứng phó khủng hoảng.',false]],'Quốc tế Cộng sản ra đời năm 1919; các nước lựa chọn cách ứng phó khác nhau.'),
O('Xếp từ sớm đến muộn.',['Quốc tế Cộng sản ra đời (1919)','Đại suy thoái bùng nổ (1929)','Chính sách mới bắt đầu (1933)','Quốc tế Cộng sản giải tán (1943)'],'Chuỗi mốc là 1919 → 1929 → 1933 → 1943.'),
P('Ghép khái niệm với ý nghĩa.',[['Khủng hoảng thừa','Sản xuất vượt khả năng tiêu thụ'],['Chính sách mới','Các biện pháp của Ru-dơ-ven khắc phục khủng hoảng'],['Quốc tế Cộng sản','Tổ chức lãnh đạo phong trào cách mạng quốc tế']],'Mỗi khái niệm chỉ một hiện tượng, chính sách hoặc tổ chức riêng.')
])
]});

LS.push({free:1,t:'Sử 3 · Châu Á (1918–1945)',s:'Nhật Bản · Giải phóng dân tộc',c:'#8063A4',gl:'1918–1945',lessons:[
FC([
['Kinh tế Nhật sau Chiến tranh thế giới thứ nhất?','Phát triển ngắn ngủi, suy giảm năm 1920–1921; sau đó tăng trưởng không ổn định.'],
['Đảng Cộng sản Nhật Bản ra đời khi nào?','Tháng 7/1922.'],
['Nhật xâm lược Đông Bắc Trung Quốc khi nào?','Tháng 9/1931.'],
['Nhật tiến vào Đông Dương khi nào?','Tháng 9/1940.'],
['Nhật tấn công Trân Châu cảng khi nào?','Tháng 12/1941.'],
['15/8/1945 là mốc gì của Nhật?','Chấp nhận đầu hàng vô điều kiện; không phải ngày kí văn kiện đầu hàng.'],
['Hai khuynh hướng giải phóng dân tộc ở châu Á?','Dân chủ tư sản và vô sản.'],
['Gan-di và Đảng Quốc đại gắn với nước nào?','Ấn Độ; đấu tranh bất bạo động, không hợp tác với chính quyền Anh, tẩy chay hàng Anh.'],
['Ngũ Tứ và Đảng Cộng sản Trung Quốc?','Ngũ Tứ: 4/5/1919 ở Bắc Kinh. Đảng Cộng sản Trung Quốc: 7/1921.'],
['Gia-va, Xu-ma-tơ-ra và Xô viết Nghệ-Tĩnh?','Khởi nghĩa ở In-đô-nê-xi-a: 1926–1927; Xô viết Nghệ-Tĩnh ở Việt Nam: 1930–1931.']
]),
L('Kinh tế Nhật Bản phát triển có ổn định không?','Sau chiến tranh, Nhật phát triển trong thời gian ngắn rồi suy giảm năm 1920–1921. Giai đoạn 1924–1929 tăng trưởng không ổn định, có khủng hoảng tài chính ở Tô-ky-ô năm 1927. Đảng Cộng sản Nhật Bản ra đời tháng 7/1922.',[
M('Đặc điểm đúng của kinh tế Nhật sau Chiến tranh thế giới thứ nhất là gì?',['Phát triển ngắn ngủi rồi suy giảm','Tăng trưởng liên tục, không có khủng hoảng','Ngừng hoàn toàn sản xuất công nghiệp','Không chịu tác động của thị trường thế giới'],'Sự phát triển sau chiến tranh không bền vững; suy giảm năm 1920–1921.'),
M('Khủng hoảng tài chính ở Tô-ky-ô diễn ra năm nào?',['1927','1919','1933','1945'],'Năm 1927 có khủng hoảng tài chính ở Tô-ky-ô.'),
M('Đảng Cộng sản Nhật Bản ra đời khi nào?',['7/1922','7/1921','12/1918','3/1919'],'Không nhầm tháng 7/1922 của Nhật với tháng 7/1921 của Trung Quốc.'),
TF('Kinh tế và xã hội Nhật giữa hai cuộc chiến tranh:',[['Kinh tế suy giảm năm 1920–1921.',true],['Giai đoạn 1924–1929 phát triển hoàn toàn ổn định.',false],['Đại suy thoái tác động nặng nề đến Nhật.',true],['Đảng Cộng sản Nhật ra đời tháng 7/1922.',true]],'Tăng trưởng của Nhật không ổn định và chịu tác động nặng của khủng hoảng.'),
O('Xếp các mốc của Nhật từ sớm đến muộn.',['Suy giảm kinh tế (1920–1921)','Đảng Cộng sản Nhật ra đời (7/1922)','Khủng hoảng tài chính Tô-ky-ô (1927)','Xâm lược Đông Bắc Trung Quốc (9/1931)'],'Các mốc lần lượt thuộc đầu, giữa và cuối thập niên 1920 rồi đầu thập niên 1930.'),
F('Điền mốc thành lập đảng và khủng hoảng tài chính.','Đảng Cộng sản Nhật ra đời tháng ___. Khủng hoảng tài chính Tô-ky-ô xảy ra năm ___.',['7/1922','1927','7/1921','1933'],['7/1922','1927'],'Hai sự kiện đều diễn ra trước khi Nhật xâm lược Đông Bắc Trung Quốc.')
]),
L('Nhật Bản tìm lối thoát khủng hoảng ra sao?','Nhật tăng cường quân sự hóa bộ máy nhà nước, mở rộng chiến tranh xâm lược. Tháng 9/1931, Nhật chiếm Đông Bắc Trung Quốc, tạo lò lửa chiến tranh ở châu Á–Thái Bình Dương. Tiếp đó là Đông Dương 9/1940, Trân Châu cảng 12/1941; ngày 15/8/1945 Nhật chấp nhận đầu hàng vô điều kiện.',[
M('Nhật lựa chọn cách nào để thoát khủng hoảng?',['Quân sự hóa và mở rộng chiến tranh xâm lược','Áp dụng Chính sách mới của Ru-dơ-ven','Giải thể quân đội và từ bỏ xâm lược','Thành lập Quốc tế Cộng sản'],'Nhật tăng cường bộ máy quân sự và chiến tranh để tìm lối thoát.'),
M('Tháng 9/1931, Nhật xâm lược khu vực nào?',['Đông Bắc Trung Quốc','Mỹ La-tinh','Bắc Phi','Tây Âu'],'Cuộc xâm lược Đông Bắc Trung Quốc mở đầu sự mở rộng chiến tranh của Nhật.'),
M('Ngày 15/8/1945, Nhật Bản làm gì?',['Chấp nhận đầu hàng vô điều kiện','Bắt đầu xâm lược Đông Dương','Tấn công Trân Châu cảng','Thành lập Đảng Cộng sản'],'Đây là mốc chấp nhận đầu hàng, không phải ngày kí văn kiện.'),
TF('Các mốc chiến tranh của Nhật:',[['Xâm lược Đông Bắc Trung Quốc tháng 9/1931.',true],['Tiến vào Đông Dương tháng 9/1940.',true],['Tấn công Trân Châu cảng tháng 12/1941.',true],['Chấp nhận đầu hàng trước khi tiến vào Đông Dương.',false]],'Nhật chấp nhận đầu hàng năm 1945, sau các cuộc tấn công nói trên.'),
O('Sắp xếp các mốc theo trình tự.',['Đông Bắc Trung Quốc (9/1931)','Đông Dương (9/1940)','Trân Châu cảng (12/1941)','Chấp nhận đầu hàng (15/8/1945)'],'Trình tự thể hiện chiến tranh mở rộng rồi kết thúc bằng đầu hàng.'),
P('Ghép địa điểm và thời điểm Nhật tấn công hoặc tiến vào.',[['Đông Bắc Trung Quốc','9/1931'],['Đông Dương','9/1940'],['Trân Châu cảng','12/1941']],'Ba địa điểm tương ứng ba mốc, không đổi năm 1940 và 1941 cho nhau.')
]),
L('Phong trào giành độc lập ở châu Á có những khuynh hướng nào?','Dưới ảnh hưởng của Cách mạng tháng Mười Nga, phong trào giải phóng dân tộc phát triển với hai khuynh hướng: dân chủ tư sản và vô sản. Ở Ấn Độ, Đảng Quốc đại và Gan-di lãnh đạo đấu tranh giành độc lập theo phương pháp bất bạo động: không hợp tác với chính quyền Anh, tẩy chay hàng Anh, phát triển kinh tế dân tộc.',[
M('Hai khuynh hướng chính của phong trào giải phóng dân tộc châu Á là gì?',['Dân chủ tư sản và vô sản','Quân phiệt và phát xít','Thực dân cũ và thực dân mới','Quân chủ và phong kiến phân quyền'],'Phong trào xuất hiện cả khuynh hướng dân chủ tư sản và vô sản.'),
M('Gan-di gắn với phong trào độc lập ở nước nào?',['Ấn Độ','Nhật Bản','Đức','Mỹ'],'Gan-di là nhân vật tiêu biểu của phong trào độc lập Ấn Độ.'),
M('Phương pháp đấu tranh mà Gan-di chủ trương là gì?',['Bất bạo động, không hợp tác với chính quyền Anh','Khởi nghĩa vũ trang toàn quốc ngay lập tức','Liên minh với phát xít Nhật','Thành lập Quốc tế Cộng sản'],'Gan-di chủ trương đấu tranh hòa bình, bất bạo động.'),
M('Một hình thức đấu tranh của phong trào Ấn Độ là gì?',['Tẩy chay hàng hóa Anh','Ủng hộ mở rộng thuộc địa Anh','Tấn công Trân Châu cảng','Thành lập nhà nước phát xít'],'Tẩy chay hàng Anh gắn với yêu cầu độc lập và phát triển kinh tế dân tộc.'),
TF('Phong trào giải phóng dân tộc châu Á:',[['Chịu ảnh hưởng của Cách mạng tháng Mười Nga.',true],['Chỉ có duy nhất khuynh hướng vô sản.',false],['Đảng Quốc đại có vai trò ở Ấn Độ.',true],['Gan-di lãnh đạo Chính sách mới ở Mỹ.',false]],'Có hai khuynh hướng; Gan-di thuộc phong trào Ấn Độ, không phải Chính sách mới.'),
P('Ghép nhân vật hoặc tổ chức với nước hoạt động.',[['Gan-di','Ấn Độ'],['Đảng Cộng sản Nhật Bản','Nhật Bản'],['Đảng Cộng sản Trung Quốc','Trung Quốc']],'Phân biệt nhân vật và đảng chính trị theo địa bàn hoạt động.'),
G('Phân nhóm tổ chức theo khuynh hướng.',['Dân chủ tư sản','Vô sản'],[['Đảng Quốc đại Ấn Độ',0],['Đảng Dân tộc In-đô-nê-xi-a',0],['Đảng Cộng sản Trung Quốc',1],['Đảng Cộng sản Nhật Bản',1]],'Các đảng cộng sản thuộc khuynh hướng vô sản; hai đảng còn lại thuộc khuynh hướng dân chủ tư sản.')
]),
L('Phong trào ở Trung Quốc chuyển biến như thế nào?','Phong trào Ngũ Tứ bùng nổ ngày 4/5/1919 tại Bắc Kinh, phản đối âm mưu xâu xé Trung Quốc của các nước đế quốc. Đảng Cộng sản Trung Quốc ra đời tháng 7/1921. Sau nội chiến 1927–1937, Quốc dân đảng và Đảng Cộng sản hợp tác chống Nhật khi Nhật mở rộng xâm lược tháng 7/1937.',[
M('Phong trào Ngũ Tứ bùng nổ vào thời điểm nào?',['4/5/1919','9/11/1918','15/8/1945','10/1929'],'Tên Ngũ Tứ gắn với ngày 4 tháng 5 năm 1919.'),
M('Đảng Cộng sản Trung Quốc ra đời vào lúc nào?',['7/1921','7/1922','12/1918','3/1919'],'Đảng Cộng sản Trung Quốc ra đời tháng 7/1921.'),
M('Vì sao Quốc dân đảng và Đảng Cộng sản Trung Quốc hợp tác năm 1937?',['Để chống Nhật mở rộng xâm lược','Để thực hiện Chính sách mới của Mỹ','Để giải tán Quốc tế Cộng sản ngay năm 1937','Để giúp Nhật chia cắt Trung Quốc'],'Nguy cơ Nhật xâm lược thúc đẩy hợp tác chống kẻ thù chung.'),
TF('Các sự kiện ở Trung Quốc:',[['Ngũ Tứ khởi đầu tại Bắc Kinh.',true],['Ngũ Tứ phản đối âm mưu xâu xé Trung Quốc của đế quốc.',true],['Nội chiến Quốc dân đảng–Đảng Cộng sản diễn ra trong giai đoạn 1927–1937.',true],['Hai đảng hợp tác năm 1937 nhằm hỗ trợ Nhật.',false]],'Hợp tác năm 1937 nhằm chống Nhật, không phải hỗ trợ Nhật.'),
O('Xếp các sự kiện theo trình tự thời gian.',['Ngũ Tứ (4/5/1919)','Đảng Cộng sản Trung Quốc ra đời (7/1921)','Bắt đầu nội chiến (1927)','Hợp tác chống Nhật (1937)'],'Từ phong trào yêu nước tới thành lập đảng, nội chiến và hợp tác chống Nhật.'),
F('Hoàn thành thông tin Ngũ Tứ.','Phong trào Ngũ Tứ bùng nổ ngày ___ tại ___.',['4/5/1919','Bắc Kinh','7/1921','Tô-ky-ô'],['4/5/1919','Bắc Kinh'],'Mốc và địa điểm khởi đầu là 4/5/1919 tại Bắc Kinh.')
]),
L('Đông Nam Á đấu tranh giành độc lập như thế nào?','Đông Nam Á có cả khuynh hướng dân chủ tư sản và vô sản. Khởi nghĩa Gia-va, Xu-ma-tơ-ra (1926–1927) ở In-đô-nê-xi-a và Xô viết Nghệ-Tĩnh (1930–1931) ở Việt Nam bị đàn áp. Tháng 8/1945, Nhật đầu hàng Đồng minh tạo thời cơ: In-đô-nê-xi-a tuyên bố độc lập (17/8/1945), Việt Nam thắng lợi Cách mạng tháng Tám, Lào giành chính quyền (10/1945).',[
M('Khởi nghĩa Gia-va và Xu-ma-tơ-ra diễn ra ở nước nào?',['In-đô-nê-xi-a','Ấn Độ','Trung Quốc','Nhật Bản'],'Gia-va và Xu-ma-tơ-ra là địa bàn khởi nghĩa ở In-đô-nê-xi-a năm 1926–1927.'),
M('Xô viết Nghệ-Tĩnh diễn ra trong những năm nào?',['1930–1931','1926–1927','1918–1919','1940–1941'],'Xô viết Nghệ-Tĩnh là cao trào ở Việt Nam năm 1930–1931.'),
M('Sự kiện nào tạo thời cơ giành độc lập ở Đông Nam Á năm 1945?',['Nhật Bản đầu hàng','Khủng hoảng Tô-ky-ô năm 1927','Mỹ thực hiện Chính sách mới năm 1933','Đảng Cộng sản Đức ra đời'],'Nhật đầu hàng làm xuất hiện thời cơ cách mạng ở nhiều nước trong khu vực.'),
TF('Đấu tranh ở Đông Nam Á:',[['Gia-va và Xu-ma-tơ-ra khởi nghĩa năm 1926–1927.',true],['Xô viết Nghệ-Tĩnh diễn ra ở Việt Nam.',true],['Hai phong trào trên đều không gặp sự đàn áp.',false],['Năm 1945, mọi nước Đông Nam Á tự động độc lập mà không cần đấu tranh.',false]],'Hai phong trào bị đàn áp; thời cơ năm 1945 phải được lực lượng cách mạng tận dụng.'),
P('Ghép nước với sự kiện năm 1945.',[['In-đô-nê-xi-a','Tuyên bố độc lập ngày 17/8/1945'],['Việt Nam','Cách mạng tháng Tám thành công'],['Lào','Giành chính quyền tháng 10/1945']],'Ba nước tận dụng thời cơ Nhật đầu hàng Đồng minh.'),
P('Ghép phong trào với địa bàn.',[['Khởi nghĩa Gia-va, Xu-ma-tơ-ra','In-đô-nê-xi-a'],['Xô viết Nghệ-Tĩnh','Việt Nam'],['Phong trào Tha-kin','Miến Điện']],'Các phong trào tiêu biểu diễn ra ở những nước khác nhau trong Đông Nam Á.'),
O('Xếp ba mốc của Đông Nam Á.',['Khởi nghĩa Gia-va, Xu-ma-tơ-ra (1926–1927)','Xô viết Nghệ-Tĩnh (1930–1931)','Nhật đầu hàng, xuất hiện thời cơ độc lập (1945)'],'Trình tự là cuối thập niên 1920, đầu thập niên 1930 rồi năm 1945.')
]),
L('Ôn tổng hợp châu Á: nối đúng sự kiện và ý nghĩa','Phân biệt Nhật quân sự hóa, xâm lược với phong trào độc lập của nhân dân châu Á. Ghi nhớ các mốc Ngũ Tứ 1919, hai đảng cộng sản Trung Quốc 1921 và Nhật 1922, Nhật xâm lược 1931, hợp tác chống Nhật 1937, đầu hàng 1945.',[
M('Sự kiện nào diễn ra sớm nhất?',['Phong trào Ngũ Tứ','Đảng Cộng sản Trung Quốc thành lập','Đảng Cộng sản Nhật thành lập','Nhật xâm lược Đông Bắc Trung Quốc'],'Ngũ Tứ năm 1919, trước các mốc 1921, 1922 và 1931.'),
M('Khu vực nào trở thành lò lửa chiến tranh do Nhật mở rộng xâm lược?',['Châu Á–Thái Bình Dương','Bắc Âu','Mỹ La-tinh','Nam Phi'],'Quân phiệt Nhật gây nguy cơ chiến tranh tại châu Á–Thái Bình Dương.'),
M('Cặp sự kiện – quốc gia nào đúng?',['Ngũ Tứ – Trung Quốc','Xô viết Nghệ-Tĩnh – Nhật Bản','Gia-va, Xu-ma-tơ-ra – Ấn Độ','Chính sách mới – Việt Nam'],'Ngũ Tứ khởi đầu tại Bắc Kinh, Trung Quốc.'),
TF('Ôn tổng hợp Sử Bài 3:',[['Đảng Cộng sản Trung Quốc ra đời trước Đảng Cộng sản Nhật.',true],['Ngũ Tứ diễn ra sau năm 1937.',false],['Nhật tiến vào Đông Dương trước khi tấn công Trân Châu cảng.',true],['Nhật chấp nhận đầu hàng vào ngày 15/8/1945.',true]],'Các cặp mốc tương ứng là 1921–1922, 1919, 1940–1941 và 15/8/1945.'),
P('Ghép năm với sự kiện.',[['1919','Phong trào Ngũ Tứ'],['1921','Đảng Cộng sản Trung Quốc ra đời'],['1922','Đảng Cộng sản Nhật ra đời'],['1945','Nhật chấp nhận đầu hàng']],'Chú ý hai đảng cộng sản ra đời cách nhau một năm.'),
F('Điền hai khuynh hướng.','Phong trào giải phóng dân tộc châu Á có khuynh hướng ___ và ___.',['dân chủ tư sản','vô sản','quân phiệt','phát xít'],['dân chủ tư sản','vô sản'],'Hai khuynh hướng cùng tồn tại trong phong trào giải phóng dân tộc.')
])
]});

LS.push({free:1,t:'Địa 3 · Lao động và việc làm',s:'Số liệu 2024 · Cơ cấu · Giải pháp',c:'#287C79',gl:'2024',lessons:[
FC([
['Lực lượng lao động năm 2024 chiếm bao nhiêu dân số?','52,2% tổng số dân (theo đề cương giáo viên).'],
['Cơ cấu tuổi của lao động thay đổi thế nào?','Nhóm lao động trẻ giảm; nhóm từ 50 tuổi trở lên tăng.'],
['Tỉ lệ lao động đã qua đào tạo năm 2024?','28,4%; tăng 13,8% so với năm 2010.'],
['Số lao động có việc làm năm 2024?','Khoảng 51,9 triệu người.'],
['Lao động nông, lâm nghiệp và thủy sản: 2010 → 2024?','49,5% → 26,4%.'],
['Lao động công nghiệp và xây dựng: 2010 → 2024?','20,9% → 33,4%.'],
['Lao động dịch vụ: 2010 → 2024?','29,6% → 40,2%; cao nhất năm 2024.'],
['Ngoài Nhà nước: 2010 → 2024?','86,1% → 81,9%; vẫn sử dụng nhiều lao động nhất.'],
['Nhà nước và vốn đầu tư nước ngoài: 2010 → 2024?','Nhà nước: 10,4% → 7,7%. Có vốn đầu tư nước ngoài: 3,5% → 10,4%.'],
['Thất nghiệp và thiếu việc làm năm 2024?','Thất nghiệp 2,24%; thiếu việc làm 1,85%.'],
['Thất nghiệp thanh niên năm 2024?','8,8%; theo đề cương của cô: cao gấp 3,5 lần tỉ lệ thất nghiệp chung.'],
['Các hướng giải quyết việc làm?','Phát triển kinh tế; hoàn thiện chính sách; đào tạo nghề; tư vấn, thông tin thị trường; hợp tác quốc tế về lao động.']
]),
L('Nguồn lao động nước ta có đặc điểm gì?','Theo đề cương, năm 2024 lực lượng lao động chiếm 52,2% dân số, lao động qua đào tạo chiếm 28,4%, tăng 13,8% so với năm 2010. Người lao động chăm chỉ, sáng tạo, nhiều kinh nghiệm; nhóm trẻ giảm, nhóm từ 50 tuổi tăng. Một bộ phận còn hạn chế thể lực và kĩ năng chuyên sâu.',[
M('Năm 2024, lực lượng lao động chiếm bao nhiêu tổng số dân?',['52,2%','28,4%','40,2%','81,9%'],'52,2% là tỉ lệ lực lượng lao động trong tổng số dân, không phải tỉ lệ qua đào tạo.'),
M('Tỉ lệ lao động đã qua đào tạo năm 2024 là bao nhiêu?',['28,4%','52,2%','26,4%','7,7%'],'Đề cương giáo viên nêu lao động đã qua đào tạo chiếm 28,4%.'),
M('Xu hướng cơ cấu tuổi của lao động là gì?',['Nhóm trẻ giảm, nhóm từ 50 tuổi trở lên tăng','Nhóm trẻ tăng, nhóm từ 50 tuổi trở lên giảm','Mọi nhóm tuổi đều biến mất','Chỉ còn lao động dưới 20 tuổi'],'Nguồn chuẩn nêu xu hướng già hóa trong cơ cấu lao động.'),
TF('Đặc điểm nguồn lao động Việt Nam:',[['Nguồn lao động dồi dào.',true],['Người lao động có nhiều kinh nghiệm sản xuất.',true],['Mọi lao động đều có kĩ năng chuyên sâu tốt.',false],['Hạn chế thể lực và kĩ năng có thể ảnh hưởng năng suất.',true]],'Ưu điểm không loại bỏ các hạn chế của một bộ phận lao động.'),
P('Ghép chỉ tiêu năm 2024 với giá trị.',[['Lực lượng lao động / tổng dân số','52,2%'],['Lao động qua đào tạo','28,4%'],['Lao động có việc làm','Khoảng 51,9 triệu người']],'Phân biệt hai tỉ lệ phần trăm với số lượng tính bằng triệu người.'),
G('Phân loại đặc điểm lao động.',['Thế mạnh','Hạn chế'],[['Chăm chỉ, sáng tạo',0],['Kinh nghiệm sản xuất',0],['Một bộ phận hạn chế thể lực',1],['Một bộ phận thiếu kĩ năng chuyên sâu',1]],'Kinh nghiệm và tinh thần lao động là thế mạnh; thể lực, kĩ năng còn hạn chế cần cải thiện.')
]),
L('Cơ cấu lao động theo ngành kinh tế chuyển dịch ra sao?','Khoảng 51,9 triệu người có việc làm năm 2024. Giai đoạn 2010–2024: nông, lâm nghiệp và thủy sản 49,5% → 26,4%; công nghiệp–xây dựng 20,9% → 33,4%; dịch vụ 29,6% → 40,2% và cao nhất. Đây là chuyển dịch phù hợp công nghiệp hóa, hiện đại hóa.',[
M('Năm 2024, ngành nào sử dụng tỉ trọng lao động lớn nhất?',['Dịch vụ','Nông nghiệp, lâm nghiệp và thủy sản','Công nghiệp và xây dựng','Cả ba ngành bằng nhau'],'Dịch vụ 40,2%, cao hơn 33,4% và 26,4%.'),
M('Tỉ trọng lao động nông, lâm nghiệp và thủy sản thay đổi như thế nào?',['49,5% → 26,4%','26,4% → 49,5%','20,9% → 33,4%','29,6% → 40,2%'],'Tỉ trọng khu vực này giảm trong giai đoạn 2010–2024.'),
M('Công nghiệp và xây dựng chiếm bao nhiêu lao động năm 2024?',['33,4%','26,4%','40,2%','20,9%'],'33,4% là mức năm 2024; 20,9% là mức năm 2010.'),
TF('Cơ cấu lao động theo ngành, 2010–2024:',[['Nông, lâm nghiệp và thủy sản giảm tỉ trọng.',true],['Công nghiệp và xây dựng tăng tỉ trọng.',true],['Dịch vụ giảm từ 40,2% xuống 29,6%.',false],['Chuyển dịch phù hợp công nghiệp hóa, hiện đại hóa.',true]],'Dịch vụ tăng từ 29,6% lên 40,2%, không phải giảm.'),
P('Ghép ngành với tỉ trọng lao động năm 2024.',[['Nông, lâm nghiệp và thủy sản','26,4%'],['Công nghiệp và xây dựng','33,4%'],['Dịch vụ','40,2%']],'Ba tỉ trọng cộng lại bằng 100%.'),
F('Điền hai đầu mốc tỉ trọng lao động dịch vụ.','Dịch vụ tăng từ ___ năm 2010 lên ___ năm 2024.',['29,6%','40,2%','49,5%','26,4%'],['29,6%','40,2%'],'Dịch vụ tăng và trở thành khu vực có tỉ trọng lao động cao nhất năm 2024.')
]),
L('Cơ cấu lao động theo thành phần kinh tế thay đổi thế nào?','Giai đoạn 2010–2024: ngoài Nhà nước 86,1% → 81,9%, vẫn lớn nhất; Nhà nước 10,4% → 7,7%; có vốn đầu tư nước ngoài 3,5% → 10,4%. Không nhầm thành phần kinh tế với ngành kinh tế.',[
M('Thành phần nào sử dụng nhiều lao động nhất năm 2024?',['Ngoài Nhà nước','Nhà nước','Có vốn đầu tư nước ngoài','Ba thành phần bằng nhau'],'Ngoài Nhà nước chiếm 81,9%, vượt xa hai thành phần còn lại.'),
M('Tỉ trọng lao động khu vực Nhà nước năm 2024 là bao nhiêu?',['7,7%','10,4%','81,9%','3,5%'],'Khu vực Nhà nước giảm từ 10,4% năm 2010 còn 7,7% năm 2024.'),
M('Khu vực có vốn đầu tư nước ngoài chuyển dịch ra sao?',['Tăng từ 3,5% lên 10,4%','Giảm từ 10,4% xuống 3,5%','Tăng từ 81,9% lên 86,1%','Giảm từ 40,2% xuống 29,6%'],'Đây là thành phần tăng tỉ trọng trong bảng 2010–2024.'),
TF('Cơ cấu theo thành phần kinh tế:',[['Ngoài Nhà nước giảm tỉ trọng nhưng vẫn lớn nhất.',true],['Nhà nước tăng từ 7,7% lên 10,4%.',false],['Có vốn đầu tư nước ngoài đạt 10,4% năm 2024.',true],['Dịch vụ là một thành phần kinh tế trong bảng này.',false]],'Nhà nước giảm; dịch vụ là ngành kinh tế, không phải thành phần kinh tế.'),
P('Ghép thành phần với tỉ trọng lao động năm 2024.',[['Ngoài Nhà nước','81,9%'],['Nhà nước','7,7%'],['Có vốn đầu tư nước ngoài','10,4%']],'Các mức năm 2024 cộng lại bằng 100%.'),
G('Phân biệt ngành và thành phần kinh tế.',['Ngành kinh tế','Thành phần kinh tế'],[['Dịch vụ',0],['Công nghiệp và xây dựng',0],['Ngoài Nhà nước',1],['Có vốn đầu tư nước ngoài',1]],'Ngành chỉ loại hoạt động; thành phần phân theo khu vực sở hữu kinh tế.')
]),
L('Vấn đề việc làm hiện nay có những mặt nào?','Từ 2010 đến 2024, thất nghiệp giảm 2,88% → 2,24%, thiếu việc làm giảm 3,57% → 1,85%. Thất nghiệp thanh niên năm 2024 còn cao, 8,8%. AI, logistics, khoa học dữ liệu tạo cơ hội mới. Năng suất cải thiện nhưng còn thấp do nhiều lao động chưa qua đào tạo và công việc giản đơn.',[
M('Tỉ lệ thất nghiệp năm 2024 theo đề cương là bao nhiêu?',['2,24%','1,85%','8,8%','28,4%'],'2,24% là thất nghiệp chung; 1,85% là thiếu việc làm.'),
M('Tỉ lệ thiếu việc làm năm 2024 là bao nhiêu?',['1,85%','2,24%','3,57%','8,8%'],'Thiếu việc làm giảm từ 3,57% năm 2010 còn 1,85% năm 2024.'),
M('Tỉ lệ thất nghiệp thanh niên năm 2024 là bao nhiêu?',['8,8%','2,24%','1,85%','52,2%'],'Nguồn giáo viên nêu mức 8,8%, cao gấp 3,5 lần tỉ lệ thất nghiệp chung.'),
M('Theo đề cương, so với năm 2010, tỉ lệ lao động qua đào tạo năm 2024 tăng bao nhiêu?',['13,8%','28,4%','52,2%','3,5%'],'Năm 2024 đạt 28,4%, tăng 13,8% so với năm 2010.'),
TF('Nhận định về việc làm:',[['Thất nghiệp chung giảm trong giai đoạn 2010–2024.',true],['Thiếu việc làm tăng từ 1,85% lên 3,57%.',false],['Khoa học dữ liệu là lĩnh vực tạo cơ hội việc làm mới.',true],['Năng suất còn thấp có liên quan lao động chưa qua đào tạo.',true]],'Thiếu việc làm giảm; đào tạo và tính chất công việc có tác động tới năng suất.'),
P('Ghép chỉ tiêu với chuyển dịch 2010–2024.',[['Thất nghiệp','2,88% → 2,24%'],['Thiếu việc làm','3,57% → 1,85%'],['Lao động dịch vụ','29,6% → 40,2%']],'Hai chỉ tiêu việc làm giảm trong khi tỉ trọng lao động dịch vụ tăng.'),
F('Hoàn thành nhận xét.','Thất nghiệp thanh niên năm 2024 là ___, ___ mức thất nghiệp chung.',['8,8%','cao hơn','1,85%','thấp hơn'],['8,8%','cao hơn'],'So sánh trực tiếp 8,8% với 2,24%; không sử dụng hệ số chưa thống nhất trong nguồn.')
]),
L('Cần làm gì để giải quyết việc làm?','Phát triển các ngành kinh tế, hoàn thiện chính sách và huy động nguồn lực tạo việc làm. Đẩy mạnh đào tạo nghề; cung cấp thông tin, tư vấn thị trường lao động; tăng hợp tác quốc tế về lao động. Giải pháp cần gắn với hạn chế thực tế, không chỉ tăng số người lao động.',[
M('Biện pháp trực tiếp giúp khắc phục thiếu kĩ năng nghề là gì?',['Đẩy mạnh đào tạo nghề','Ngừng đào tạo lao động','Giảm cung cấp thông tin tuyển dụng','Chỉ tăng số lượng dân cư'],'Đào tạo nghề nâng cao chất lượng và kĩ năng người lao động.'),
M('Người tìm việc thiếu thông tin tuyển dụng nên được hỗ trợ bằng cách nào?',['Tư vấn và cung cấp thông tin thị trường lao động','Đóng các kênh thông tin việc làm','Hạn chế liên hệ cơ sở tuyển dụng','Ngừng hoạt động tư vấn'],'Thông tin thị trường giúp kết nối người tìm việc với nhu cầu tuyển dụng.'),
M('Biện pháp nào tạo thêm cơ hội việc làm mới?',['Phát triển các ngành kinh tế','Thu hẹp mọi hoạt động sản xuất','Dừng huy động nguồn lực đầu tư','Không hoàn thiện chính sách lao động'],'Phát triển kinh tế tạo nhu cầu và vị trí việc làm mới.'),
TF('Đánh giá các giải pháp việc làm:',[['Cần hoàn thiện chính sách, pháp luật lao động.',true],['Đào tạo nghề giúp nâng chất lượng lao động.',true],['Hợp tác quốc tế về lao động không nằm trong giải pháp.',false],['Nên phát triển hệ thống tư vấn việc làm.',true]],'Nguồn giáo viên nêu đủ chính sách, đào tạo, thông tin và hợp tác quốc tế.'),
P('Ghép vấn đề với giải pháp phù hợp nhất.',[['Thiếu kĩ năng nghề','Đào tạo nghề'],['Thiếu thông tin tuyển dụng','Tư vấn thị trường lao động'],['Cần thêm vị trí việc làm','Phát triển các ngành kinh tế']],'Ghép theo mục tiêu trực tiếp của từng giải pháp.'),
G('Chọn nhóm cho các biện pháp.',['Phù hợp đề cương','Không phù hợp'],[['Đẩy mạnh đào tạo nghề',0],['Hoàn thiện pháp luật lao động',0],['Ngừng hợp tác quốc tế về lao động',1],['Giảm cung cấp thông tin thị trường',1]],'Nguồn khuyến nghị tăng hợp tác và thông tin, không thu hẹp các hoạt động này.')
]),
L('Làm sao tránh nhầm các số liệu lao động?','Luôn gắn số với chỉ tiêu và năm: 52,2% dân số là lực lượng lao động; 28,4% lao động qua đào tạo; 51,9 triệu người có việc làm. Dịch vụ 40,2% thuộc ngành, ngoài Nhà nước 81,9% thuộc thành phần. Tính chênh lệch hai tỉ trọng bằng điểm phần trăm.',[
M('Khoảng 51,9 triệu người năm 2024 là chỉ tiêu nào?',['Lao động có việc làm','Toàn bộ dân số Việt Nam','Lao động thất nghiệp','Lao động có vốn đầu tư nước ngoài'],'51,9 triệu là số lao động có việc làm, không phải tỉ trọng.'),
M('Từ 49,5% xuống 26,4%, tỉ trọng lao động nông, lâm nghiệp và thủy sản giảm bao nhiêu điểm phần trăm?',['23,1','12,5','10,6','26,4'],'49,5 − 26,4 = 23,1 điểm phần trăm; không gọi đây là phần trăm giảm tương đối.'),
M('Cặp chỉ tiêu nào cùng tăng tỉ trọng giai đoạn 2010–2024?',['Dịch vụ và có vốn đầu tư nước ngoài','Nông, lâm nghiệp, thủy sản và Nhà nước','Ngoài Nhà nước và Nhà nước','Nông, lâm nghiệp, thủy sản và ngoài Nhà nước'],'Dịch vụ tăng 29,6% → 40,2%; vốn nước ngoài tăng 3,5% → 10,4%.'),
TF('Tổng hợp số liệu theo đề cương:',[['40,2% là tỉ trọng lao động dịch vụ năm 2024.',true],['81,9% là tỉ trọng lao động ngoài Nhà nước năm 2024.',true],['28,4% là số triệu lao động có việc làm.',false],['52,2% là tỉ trọng lực lượng lao động trong tổng dân số.',true]],'28,4% là tỉ lệ qua đào tạo, không phải số lượng lao động có việc làm.'),
P('Ghép chỉ tiêu với đơn vị phù hợp.',[['Số người có việc làm','Triệu người'],['Tỉ trọng lao động dịch vụ','Phần trăm'],['Chênh lệch 49,5% và 26,4%','Điểm phần trăm']],'Phân biệt số lượng, tỉ trọng và hiệu hai tỉ trọng.'),
F('Điền hai khu vực lớn nhất năm 2024.','Theo ngành: ___. Theo thành phần: ___.',['dịch vụ','ngoài Nhà nước','Nhà nước','nông, lâm nghiệp và thủy sản'],['dịch vụ','ngoài Nhà nước'],'Dịch vụ cao nhất trong cơ cấu ngành; ngoài Nhà nước cao nhất trong cơ cấu thành phần.')
])
]});

LS.push({free:1,t:'Địa 5 · Nông nghiệp',s:'Nhân tố · Trồng trọt · Chăn nuôi',c:'#698533',gl:'65,3% · 30,6%',lessons:[
FC([
['Đồi núi chiếm bao nhiêu diện tích, đất chủ yếu là gì?','3/4 diện tích; chủ yếu đất feralit. Thuận lợi cây công nghiệp, cây ăn quả, chăn nuôi gia súc lớn nơi có đồng cỏ.'],
['Đồng bằng chiếm bao nhiêu diện tích, đất chủ yếu là gì?','1/4 diện tích; chủ yếu đất phù sa, thuận lợi cây lương thực, thực phẩm.'],
['Khí hậu phân hóa có tác dụng gì?','Đa dạng mùa vụ và sản phẩm; tạo điều kiện chuyên môn hóa sản xuất.'],
['Các nhân tố kinh tế–xã hội chính?','Dân cư–lao động; chính sách; khoa học công nghệ–cơ sở vật chất kĩ thuật; thị trường.'],
['Tỉ trọng trồng trọt và chăn nuôi năm 2024?','Trồng trọt 65,3%; chăn nuôi 30,6% giá trị sản xuất nông nghiệp.'],
['Cây lương thực tập trung ở đâu?','Đồng bằng sông Cửu Long và Đồng bằng sông Hồng.'],
['Cây rau, đậu trồng nhiều ở đâu?','Duyên hải Nam Trung Bộ, Tây Nguyên và các đồng bằng.'],
['Cây công nghiệp lâu năm tập trung ở đâu?','Tây Nguyên, Đông Nam Bộ, Trung du và miền núi phía Bắc.'],
['Cây ăn quả tập trung nhiều ở đâu?','Đồng bằng sông Cửu Long, Trung du và miền núi phía Bắc, Đông Nam Bộ.'],
['Xu hướng quy mô các đàn vật nuôi?','Trâu giảm; bò và lợn biến động; gia cầm tăng nhanh.'],
['Trâu và bò phân bố thế nào?','Trâu nhiều nhất ở Trung du và miền núi phía Bắc; bò tập trung ở Duyên hải Nam Trung Bộ, Tây Nguyên, Bắc Trung Bộ.'],
['Lợn và gia cầm phân bố thế nào?','Lợn nhiều ở Trung du và miền núi phía Bắc, Đồng bằng sông Hồng; gia cầm nhiều nhất ở Đồng bằng sông Hồng, tiếp đến Duyên hải Nam Trung Bộ và Tây Nguyên.']
]),
L('Tự nhiên tác động đến nông nghiệp như thế nào?','Đồi núi chiếm 3/4 diện tích, chủ yếu đất feralit, thuận lợi cây công nghiệp, cây ăn quả; đồng bằng 1/4, đất phù sa phù hợp lương thực, thực phẩm. Nhiệt ẩm, nước và sinh vật là thế mạnh. Khí hậu phân hóa làm đa dạng mùa vụ, sản phẩm; thiên tai, sâu bệnh, thoái hóa đất là hạn chế.',[
M('Loại đất chủ yếu ở vùng đồi núi nước ta là gì?',['Feralit','Phù sa','Đất băng giá','Đất hoang mạc cát nóng'],'Theo đề cương, vùng đồi núi chủ yếu có đất feralit.'),
M('Đồng bằng và đất phù sa thuận lợi nổi bật cho nhóm cây nào?',['Lương thực, thực phẩm','Chỉ cây công nghiệp lâu năm','Chỉ cây ôn đới chịu băng giá','Không phù hợp cây trồng'],'Đồng bằng là địa bàn thuận lợi để chuyên canh cây lương thực, thực phẩm.'),
M('Khí hậu phân hóa theo bắc–nam, độ cao và mùa giúp điều gì?',['Đa dạng mùa vụ và sản phẩm nông nghiệp','Mọi vùng chỉ có một mùa vụ giống hệt nhau','Loại bỏ hoàn toàn sâu bệnh','Không còn cần nguồn nước'],'Sự phân hóa khí hậu tạo điều kiện sản xuất nhiều loại sản phẩm và mùa vụ.'),
TF('Các nhân tố tự nhiên:',[['Nguồn nước gồm sông, hồ và nước ngầm.',true],['Sinh vật phong phú là nguồn vật liệu lai tạo giống.',true],['Nóng ẩm chỉ có lợi, không làm sâu bệnh phát triển.',false],['Thoái hóa đất và thiên tai là những hạn chế.',true]],'Nóng ẩm thuận lợi sinh trưởng nhưng cũng làm sâu bệnh phát triển.'),
P('Ghép nhân tố với tác động nổi bật.',[['Đất phù sa đồng bằng','Thuận lợi cây lương thực, thực phẩm'],['Khí hậu phân hóa','Đa dạng mùa vụ, sản phẩm'],['Sinh vật phong phú','Cơ sở thuần dưỡng, lai tạo giống'],['Sông, hồ, nước ngầm','Cung cấp nước sản xuất']],'Mỗi nhân tố có tác động riêng, cùng ảnh hưởng phát triển và phân bố nông nghiệp.'),
F('Điền tỉ lệ diện tích.','Đồi núi chiếm ___, đồng bằng chiếm ___ diện tích lãnh thổ.',['3/4','1/4','1/2'],['3/4','1/4'],'Đồi núi chiếm phần lớn diện tích, nhưng chủ yếu là đồi núi thấp.')
]),
L('Nhân tố kinh tế–xã hội ảnh hưởng ra sao?','Dân số đông tạo thị trường; lao động nhiều kinh nghiệm. Chính sách hỗ trợ nông thôn bền vững, hữu cơ, doanh nghiệp; chuyển từ tư duy sản xuất sang kinh tế nông nghiệp. Giống mới, thủy lợi, chế biến gắn vùng chuyên canh và thị trường mở rộng thúc đẩy sản xuất; hạ tầng không đồng đều và cạnh tranh vẫn là thách thức.',[
M('Dân số đông tác động đến nông nghiệp theo hướng nào?',['Tạo thị trường tiêu thụ trong nước lớn','Làm mất hoàn toàn nhu cầu lương thực','Thay thế mọi công nghệ sản xuất','Quyết định toàn bộ khí hậu'],'Dân cư vừa liên quan nguồn lao động, vừa tạo thị trường nông sản.'),
M('Chính sách tái cơ cấu nông nghiệp nhấn mạnh chuyển sang tư duy nào?',['Kinh tế nông nghiệp','Chỉ tăng sản lượng bằng mọi giá','Tách sản xuất khỏi thị trường','Ngừng thu hút doanh nghiệp'],'Nguồn nêu chuyển từ tư duy sản xuất nông nghiệp sang tư duy kinh tế nông nghiệp.'),
M('Cơ sở chế biến gắn với vùng chuyên canh giúp điều gì?',['Thúc đẩy sản xuất nông nghiệp quy mô lớn','Loại bỏ nhu cầu tiêu thụ sản phẩm','Làm mất mọi vùng chuyên canh','Thay thế hoàn toàn điều kiện tự nhiên'],'Sự gắn kết chế biến và vùng nguyên liệu hỗ trợ sản xuất quy mô lớn.'),
TF('Nhân tố kinh tế–xã hội:',[['Lao động nông nghiệp có kinh nghiệm sản xuất.',true],['Chính sách khuyến khích nông nghiệp hữu cơ.',true],['Thị trường trong và ngoài nước mở rộng thúc đẩy sản xuất.',true],['Cơ sở vật chất ở mọi nơi đều hoàn thiện như nhau.',false]],'Cơ sở vật chất vẫn còn hạn chế ở một số nơi; thị trường cũng có biến động và cạnh tranh.'),
G('Phân nhóm các nhân tố nông nghiệp.',['Tự nhiên','Kinh tế–xã hội'],[['Đất và địa hình',0],['Nguồn nước',0],['Chính sách hỗ trợ sản xuất',1],['Công nghiệp chế biến',1],['Thị trường tiêu thụ',1]],'Chính sách, chế biến và thị trường thuộc nhóm kinh tế–xã hội.'),
P('Ghép nhân tố với biểu hiện.',[['Khoa học công nghệ','Tạo giống mới, nâng năng suất'],['Cơ sở vật chất kĩ thuật','Xây dựng hệ thống thủy lợi'],['Thị trường','Mở rộng tiêu thụ trong và ngoài nước'],['Chính sách','Hỗ trợ nông nghiệp hữu cơ']],'Các biểu hiện tương ứng với bốn phương diện kinh tế–xã hội.')
]),
L('Trồng trọt phát triển và phân bố thế nào?','Năm 2024 trồng trọt chiếm 65,3% giá trị sản xuất nông nghiệp. Cây trồng đa dạng, chuyển sang cây giá trị cao, chuyên canh và công nghệ. Lương thực tập trung hai đồng bằng lớn; rau, đậu ở Duyên hải Nam Trung Bộ, Tây Nguyên, các đồng bằng; cây lâu năm và cây ăn quả có vùng phân bố riêng.',[
M('Trồng trọt chiếm bao nhiêu giá trị sản xuất nông nghiệp năm 2024?',['65,3%','30,6%','40,2%','26,4%'],'65,3% thuộc giá trị sản xuất trồng trọt; không nhầm số liệu lao động.'),
M('Cây lương thực tập trung ở hai vùng nào?',['Đồng bằng sông Cửu Long và Đồng bằng sông Hồng','Tây Nguyên và Đông Nam Bộ','Bắc Trung Bộ và Tây Nguyên','Đông Nam Bộ và Trung du, miền núi phía Bắc'],'Hai đồng bằng lớn là vùng tập trung cây lương thực theo nguồn giáo viên.'),
M('Hướng phát triển của trồng trọt là gì?',['Cây giá trị cao, chuyên canh, ứng dụng công nghệ','Chỉ tự cấp tự túc, không dùng kĩ thuật','Giảm mọi loại cây có giá trị kinh tế','Loại bỏ vùng chuyên canh'],'Đề cương nhấn mạnh hiệu quả kinh tế, chuyên canh và khoa học công nghệ.'),
TF('Nhận định về trồng trọt:',[['Nhóm cây gồm lương thực, rau đậu, công nghiệp và ăn quả.',true],['Cây công nghiệp lâu năm tập trung ở Tây Nguyên, Đông Nam Bộ, Trung du và miền núi phía Bắc.',true],['Cây rau, đậu chỉ trồng ở một vùng duy nhất.',false],['Trồng trọt chiếm 30,6% giá trị sản xuất nông nghiệp năm 2024.',false]],'Trồng trọt chiếm 65,3%; rau, đậu có nhiều địa bàn phân bố.'),
P('Ghép nhóm cây với các vùng phân bố theo đề cương.',[['Lương thực','Đồng bằng sông Cửu Long; Đồng bằng sông Hồng'],['Rau, đậu','Duyên hải Nam Trung Bộ; Tây Nguyên; các đồng bằng'],['Công nghiệp lâu năm','Tây Nguyên; Đông Nam Bộ; Trung du và miền núi phía Bắc'],['Ăn quả','Đồng bằng sông Cửu Long; Trung du và miền núi phía Bắc; Đông Nam Bộ']],'Phân bố dùng đúng danh sách vùng của giáo viên, dù một vùng trồng được nhiều nhóm cây.'),
F('Điền tỉ trọng và hướng phát triển trồng trọt.','Trồng trọt chiếm ___ năm 2024, đẩy mạnh vùng ___ và ứng dụng công nghệ.',['65,3%','chuyên canh','30,6%','băng giá'],['65,3%','chuyên canh'],'65,3% là tỉ trọng giá trị sản xuất; chuyên canh là một hướng tổ chức sản xuất.')
]),
L('Chăn nuôi phát triển và phân bố thế nào?','Năm 2024 chăn nuôi chiếm 30,6% giá trị sản xuất nông nghiệp, có xu hướng tăng. Sản xuất theo hướng công nghệ cao, tập trung, gắn chế biến và tiêu thụ. Đàn trâu giảm, bò và lợn biến động, gia cầm tăng nhanh. Trâu nhiều nhất ở Trung du và miền núi phía Bắc; gia cầm nhiều nhất ở Đồng bằng sông Hồng.',[
M('Chăn nuôi chiếm bao nhiêu giá trị sản xuất nông nghiệp năm 2024?',['30,6%','65,3%','33,4%','28,4%'],'30,6% là tỉ trọng chăn nuôi, có xu hướng tăng.'),
M('Nhóm vật nuôi nào có đàn tăng nhanh theo đề cương?',['Gia cầm','Trâu','Bò luôn tăng liên tục','Lợn luôn tăng liên tục'],'Đàn gia cầm tăng nhanh; trâu giảm, bò và lợn biến động.'),
M('Trâu được nuôi nhiều nhất ở vùng nào?',['Trung du và miền núi phía Bắc','Đồng bằng sông Cửu Long','Đông Nam Bộ','Đồng bằng sông Hồng'],'Nguồn giáo viên xác định Trung du và miền núi phía Bắc nuôi trâu nhiều nhất.'),
TF('Nhận định về chăn nuôi:',[['Đàn trâu có xu hướng giảm.',true],['Đàn bò và lợn biến động.',true],['Chăn nuôi tách rời chế biến và tiêu thụ là hướng khuyến khích.',false],['Công nghệ cao và sản xuất tập trung là hướng phát triển.',true]],'Chăn nuôi cần gắn sản xuất với chế biến và tiêu thụ sản phẩm.'),
P('Ghép vật nuôi với phân bố theo đề cương.',[['Trâu','Nhiều nhất: Trung du và miền núi phía Bắc'],['Bò','Duyên hải Nam Trung Bộ; Tây Nguyên; Bắc Trung Bộ'],['Lợn','Trung du và miền núi phía Bắc; Đồng bằng sông Hồng'],['Gia cầm','Nhiều nhất: Đồng bằng sông Hồng; tiếp đến Duyên hải Nam Trung Bộ, Tây Nguyên']],'Các danh sách vùng dùng theo hướng dẫn giáo viên.'),
G('Phân loại xu hướng đàn vật nuôi.',['Giảm','Biến động','Tăng nhanh'],[['Trâu',0],['Bò',1],['Lợn',1],['Gia cầm',2]],'Không đồng nhất xu hướng của mọi đàn vật nuôi.')
]),
L('Nhớ phân bố cây trồng và vật nuôi bằng cách nào?','Gắn nhóm sản phẩm với danh sách vùng, tránh hiểu vùng nào chỉ sản xuất một loại. Tây Nguyên có cây công nghiệp lâu năm, rau đậu và chăn nuôi bò. Đồng bằng sông Hồng có lương thực, lợn, gia cầm. Các cụm “nhiều nhất”, “tập trung”, “tiếp đến” phải dùng đúng nguồn.',[
M('Cây công nghiệp lâu năm tập trung ở nhóm vùng nào?',['Tây Nguyên, Đông Nam Bộ, Trung du và miền núi phía Bắc','Chỉ hai đồng bằng sông Hồng và sông Cửu Long','Chỉ Duyên hải Nam Trung Bộ','Chỉ Bắc Trung Bộ'],'Ba vùng này được nêu trong phân bố cây công nghiệp lâu năm.'),
M('Gia cầm được nuôi nhiều nhất ở đâu?',['Đồng bằng sông Hồng','Tây Nguyên','Duyên hải Nam Trung Bộ','Đông Nam Bộ'],'Đồng bằng sông Hồng đứng đầu; tiếp đến Duyên hải Nam Trung Bộ và Tây Nguyên.'),
M('Theo đề cương, bò tập trung ở những vùng nào?',['Duyên hải Nam Trung Bộ, Tây Nguyên, Bắc Trung Bộ','Chỉ Đồng bằng sông Hồng','Chỉ Đông Nam Bộ','Chỉ Đồng bằng sông Cửu Long'],'Nhóm ba vùng này là phân bố chăn nuôi bò trong nguồn chuẩn.'),
TF('Kiểm tra phân bố nông nghiệp:',[['Cây ăn quả nhiều ở Đồng bằng sông Cửu Long, Trung du và miền núi phía Bắc, Đông Nam Bộ.',true],['Lợn được nuôi nhiều ở Trung du và miền núi phía Bắc và Đồng bằng sông Hồng.',true],['Gia cầm nhiều nhất ở Tây Nguyên.',false],['Rau, đậu trồng nhiều ở Duyên hải Nam Trung Bộ, Tây Nguyên và các đồng bằng.',true]],'Gia cầm nhiều nhất ở Đồng bằng sông Hồng, không phải Tây Nguyên.'),
P('Ghép mô tả phân bố với sản phẩm.',[['Hai đồng bằng sông Cửu Long và sông Hồng','Cây lương thực'],['Trung du và miền núi phía Bắc có đàn nhiều nhất','Trâu'],['Duyên hải Nam Trung Bộ, Tây Nguyên, Bắc Trung Bộ','Bò']],'Ghép theo đúng từng danh sách, không loại trừ sản phẩm khác cũng có ở vùng đó.'),
F('Điền hai vùng nuôi lợn nhiều.','Lợn được nuôi nhiều ở ___ và ___.',['Trung du và miền núi phía Bắc','Đồng bằng sông Hồng','Bắc Trung Bộ','Tây Nguyên'],['Trung du và miền núi phía Bắc','Đồng bằng sông Hồng'],'Hai vùng nuôi lợn nhiều được nêu trực tiếp trong hướng dẫn giáo viên.')
]),
L('Vận dụng kiến thức nông nghiệp vào tình huống','Muốn giải thích phát triển nông nghiệp cần xét cả tự nhiên và kinh tế–xã hội. Nguồn nước phục vụ tưới; sinh vật là vật liệu giống; công nghệ nâng năng suất. Thị trường thúc đẩy sản xuất nhưng cũng có cạnh tranh. Tỉ trọng trồng trọt và chăn nuôi không phải hai phần duy nhất được nêu của toàn bộ ngành.',[
M('Muốn lai tạo giống phù hợp địa phương, thế mạnh tự nhiên nào quan trọng?',['Hệ động, thực vật phong phú','Thị trường xuất khẩu mở rộng','Chính sách thu hút doanh nghiệp','Cơ sở chế biến mới'],'Sinh vật phong phú là cơ sở thuần dưỡng, lai tạo giống; ba ý còn lại thuộc kinh tế–xã hội.'),
M('Hạn chế nào thuộc nhóm kinh tế–xã hội?',['Thị trường biến động và cạnh tranh','Đất bị thoái hóa','Thiên tai','Khí hậu nóng ẩm làm sâu bệnh phát triển'],'Thị trường là nhân tố kinh tế–xã hội, khác các hạn chế tự nhiên.'),
M('Tỉ trọng trồng trọt cao hơn chăn nuôi năm 2024 bao nhiêu điểm phần trăm?',['34,7','95,9','4,1','30,6'],'65,3 − 30,6 = 34,7 điểm phần trăm.'),
TF('Vận dụng các nhân tố nông nghiệp:',[['Nhiệt ẩm dồi dào thuận lợi phát triển nông nghiệp nhiệt đới.',true],['Nguồn nước ngầm không có vai trò với sản xuất.',false],['Thị trường mở rộng có thể thúc đẩy đa dạng sản phẩm.',true],['Biến đổi khí hậu có thể ảnh hưởng chất lượng và sản lượng nông sản.',true]],'Nước ngầm cũng là nguồn cấp nước; biến đổi khí hậu là một hạn chế cần xét.'),
G('Phân loại điều kiện sản xuất.',['Thuận lợi','Khó khăn'],[['Nguồn nước phong phú',0],['Giống mới phù hợp sinh thái',0],['Thoái hóa đất',1],['Biến động thị trường',1]],'Nước và giống mới hỗ trợ sản xuất; đất thoái hóa và thị trường biến động tạo thách thức.'),
F('Điền số liệu theo đúng ngành.','Năm 2024: trồng trọt ___; chăn nuôi ___ giá trị sản xuất nông nghiệp.',['65,3%','30,6%','26,4%','33,4%'],['65,3%','30,6%'],'Hai số của giá trị sản xuất nông nghiệp không phải số liệu cơ cấu lao động.')
])
]});

/* ===== Đề thử giữa HK I (Claude soạn): mỗi đề 20 Sử + 20 Địa; mỗi môn 16 chọn đáp án + 4 đúng/sai ===== */
const EXAM=(n,su,dia)=>({...L(`Đề thử số ${n} · 40 câu · 60 phút`,'Theo phạm vi đề cương trường: 20 câu Lịch sử + 20 câu Địa lí, 100% trắc nghiệm. App phân bổ mỗi môn 16 câu chọn đáp án và 4 câu đúng/sai (4 ý/câu); đây không phải ma trận chính thức. Tự canh 60 phút. App chữa ngay và lặp câu sai để luyện, không phải chế độ chấm thi.',
  [...su.map(q=>({...q,q:'Lịch sử · '+q.q})),...dia.map(q=>({...q,q:'Địa lí · '+q.q}))]),exam:1});

const D1_SU=[
M('Cao trào cách mạng 1918–1923 ở châu Âu bùng nổ trong bối cảnh nào?',['Hậu quả Chiến tranh thế giới thứ nhất và ảnh hưởng của Cách mạng tháng Mười Nga','Cuộc Đại suy thoái 1929–1933 lan rộng','Chủ nghĩa phát xít đã thống trị toàn châu Âu','Chiến tranh thế giới thứ hai kết thúc'],'Chiến tranh để lại hậu quả nặng nề; Cách mạng tháng Mười cổ vũ nhân dân đấu tranh.'),
M('Ngày 9/11/1918, nhân dân Béc-lin (Đức) khởi nghĩa nhằm',['lật đổ chế độ quân chủ','thành lập Quốc tế Cộng sản','chống chủ nghĩa phát xít','đòi thực hiện Chính sách mới'],'Cuộc khởi nghĩa lật đổ chế độ quân chủ ở Đức.'),
M('Quốc tế Cộng sản được thành lập tại',['Mát-xcơ-va','Béc-lin','Pa-ri','Luân Đôn'],'Tháng 3/1919, Quốc tế Cộng sản thành lập ở Mát-xcơ-va.'),
M('Quốc tế Cộng sản còn được gọi là',['Quốc tế thứ ba','Quốc tế thứ nhất','Quốc tế thứ hai','Hội Quốc liên'],'Quốc tế Cộng sản là Quốc tế thứ ba.'),
M('Đảng Cộng sản Đức được thành lập vào',['tháng 12/1918','tháng 3/1919','tháng 7/1921','tháng 10/1929'],'Đảng Cộng sản Đức ra đời tháng 12/1918.'),
M('Cuộc Đại suy thoái kinh tế 1929–1933 bùng nổ đầu tiên ở',['Mỹ','Anh','Đức','Nhật Bản'],'Tháng 10/1929, khủng hoảng bùng nổ ở Mỹ rồi lan ra toàn thế giới tư bản.'),
M('Nguyên nhân sâu xa của Đại suy thoái 1929–1933 là',['sản xuất ồ ạt, cung vượt quá cầu, hàng hóa ế thừa','thiên tai làm mất mùa trên toàn thế giới','chiến tranh thế giới thứ hai bùng nổ','các nước ngừng sản xuất hàng hóa'],'Đây là cuộc khủng hoảng thừa: sức mua không theo kịp sản xuất.'),
M('Để thoát khỏi Đại suy thoái, Đức, I-ta-li-a, Nhật Bản đã',['phát xít hóa bộ máy nhà nước, chuẩn bị chiến tranh','tiến hành cải cách kinh tế – xã hội ôn hòa','thực hiện Chính sách mới','gia nhập Quốc tế Cộng sản'],'Ba nước đi theo con đường phát xít hóa (Nhật là quân phiệt hóa).'),
M('Hít-le lên làm Thủ tướng Đức vào năm',['1933','1918','1923','1929'],'Ngày 30/1/1933, Hít-le làm Thủ tướng, chủ nghĩa phát xít cầm quyền ở Đức.'),
M('Người đề ra Chính sách mới ở Mỹ là',['Tổng thống Ru-dơ-ven','Lê-nin','Hít-le','Mu-xô-li-ni'],'Ru-dơ-ven thực hiện Chính sách mới từ năm 1933.'),
M('Chính sách đối ngoại của Mỹ với các nước Mỹ La-tinh từ năm 1933 là',['chính sách láng giềng thân thiện','chính sách xâm lược bằng quân sự','chính sách phát xít hóa','chính sách đóng cửa, cô lập'],'Mỹ thực hiện chính sách láng giềng thân thiện với Mỹ La-tinh.'),
M('Nhật Bản tìm lối thoát khỏi khủng hoảng bằng cách',['quân phiệt hóa bộ máy nhà nước, gây chiến tranh xâm lược','thực hiện Chính sách mới như Mỹ','cải cách dân chủ, giải tán quân đội','gia nhập Quốc tế Cộng sản'],'Nhật quân phiệt hóa và mở rộng xâm lược, bắt đầu từ Trung Quốc.'),
M('Năm 1931, Nhật Bản đánh chiếm',['vùng Đông Bắc Trung Quốc','Đông Dương','Trân Châu cảng','In-đô-nê-xi-a'],'Tháng 9/1931, Nhật xâm lược Đông Bắc Trung Quốc.'),
M('Phong trào Ngũ Tứ (4/5/1919) diễn ra ở',['Trung Quốc','Ấn Độ','Nhật Bản','In-đô-nê-xi-a'],'Phong trào bùng nổ tại Bắc Kinh, Trung Quốc.'),
M('Lãnh tụ tiêu biểu của phong trào đấu tranh giành độc lập ở Ấn Độ là',['Gan-di','Xu-các-nô','Ru-dơ-ven','Lê-nin'],'Gan-di cùng Đảng Quốc đại lãnh đạo phong trào ở Ấn Độ.'),
M('Khởi nghĩa ở Gia-va và Xu-ma-tơ-ra (1926–1927) diễn ra ở',['In-đô-nê-xi-a','Việt Nam','Lào','Miến Điện'],'Gia-va và Xu-ma-tơ-ra là hai đảo của In-đô-nê-xi-a.'),
TF('Về Quốc tế Cộng sản:',[['Thành lập tháng 3/1919 tại Mát-xcơ-va.',true],['Đại hội II (1920) thông qua Luận cương của Lê-nin về vấn đề dân tộc và thuộc địa.',true],['Tuyên bố giải tán năm 1943.',true],['Do Mỹ đề xướng thành lập.',false]],'Quốc tế Cộng sản ra đời với vai trò của Lê-nin và Đảng Bôn-sê-vích Nga, không liên quan đến Mỹ.'),
TF('Về cuộc Đại suy thoái 1929–1933:',[['Bắt đầu ở Mỹ từ tháng 10/1929.',true],['Trầm trọng nhất vào năm 1932.',true],['Anh và Pháp thoát khủng hoảng bằng con đường phát xít hóa.',false],['Mỹ vượt qua khủng hoảng nhờ Chính sách mới.',true]],'Anh, Pháp cải cách kinh tế – xã hội; Đức, I-ta-li-a, Nhật Bản mới phát xít hóa.'),
TF('Về Nhật Bản từ năm 1918 đến năm 1945:',[['Đảng Cộng sản Nhật Bản ra đời tháng 7/1922.',true],['Năm 1927 xảy ra khủng hoảng tài chính ở Tô-ky-ô.',true],['Ngày 15/8/1945, Nhật Bản chấp nhận đầu hàng không điều kiện.',true],['Nhật Bản thoát khủng hoảng bằng cải cách dân chủ, từ bỏ chiến tranh.',false]],'Nhật đi theo con đường quân phiệt hóa và chiến tranh xâm lược.'),
TF('Về phong trào giành độc lập ở châu Á (1918–1945):',[['Có hai khuynh hướng: dân chủ tư sản và vô sản.',true],['Đảng Cộng sản Trung Quốc thành lập tháng 7/1921.',true],['Gan-di chủ trương đấu tranh bằng bạo lực vũ trang.',false],['Nhật đầu hàng năm 1945 tạo thời cơ để nhiều nước Đông Nam Á giành độc lập.',true]],'Gan-di chủ trương bất bạo động, không hợp tác với chính quyền Anh.')
];

const D1_DIA=[
M('Năm 2024, lực lượng lao động nước ta chiếm khoảng bao nhiêu phần trăm tổng số dân?',['52,2%','28,4%','40,2%','81,9%'],'Lực lượng lao động chiếm 52,2% tổng số dân.'),
M('Năm 2024, nước ta có khoảng bao nhiêu triệu lao động có việc làm?',['51,9 triệu','52,2 triệu','28,4 triệu','40,2 triệu'],'Khoảng 51,9 triệu lao động có việc làm.'),
M('Năm 2024, khu vực kinh tế có tỉ trọng lao động cao nhất là',['dịch vụ','nông, lâm nghiệp và thủy sản','công nghiệp và xây dựng','khai khoáng'],'Dịch vụ chiếm 40,2%, cao nhất.'),
M('Tỉ trọng lao động nông, lâm nghiệp và thủy sản năm 2024 là',['26,4%','49,5%','33,4%','40,2%'],'Giảm từ 49,5% (2010) xuống 26,4% (2024).'),
M('Thành phần kinh tế sử dụng nhiều lao động nhất ở nước ta là',['ngoài Nhà nước','Nhà nước','có vốn đầu tư nước ngoài','tập thể nước ngoài'],'Ngoài Nhà nước chiếm 81,9% năm 2024.'),
M('Giai đoạn 2010–2024, tỉ trọng lao động khu vực có vốn đầu tư nước ngoài',['tăng từ 3,5% lên 10,4%','giảm từ 10,4% xuống 3,5%','giảm từ 10,4% xuống 7,7%','tăng từ 7,7% lên 10,4%'],'Khu vực có vốn đầu tư nước ngoài tăng từ 3,5% lên 10,4%; 10,4% → 7,7% là khu vực Nhà nước.'),
M('Tỉ lệ thất nghiệp chung của nước ta năm 2024 là',['2,24%','2,88%','1,85%','8,8%'],'Thất nghiệp giảm từ 2,88% (2010) xuống 2,24% (2024).'),
M('Hạn chế của một bộ phận lao động nước ta là',['hạn chế về thể lực và kĩ năng chuyên sâu','thiếu kinh nghiệm sản xuất nông nghiệp','không chăm chỉ, thiếu sáng tạo','số lượng lao động quá ít'],'Hạn chế này ảnh hưởng đến năng suất và khả năng cạnh tranh quốc tế.'),
M('Lĩnh vực mới nào đang tạo thêm cơ hội việc làm ở nước ta?',['Trí tuệ nhân tạo, logistics, khoa học dữ liệu','Chỉ trồng lúa nước','Chỉ khai thác than','Chỉ đánh bắt thủy sản ven bờ'],'Ngành nghề ngày càng đa dạng, xuất hiện nhiều lĩnh vực mới.'),
M('Năng suất lao động nước ta còn thấp chủ yếu do',['tỉ lệ lao động chưa qua đào tạo còn cao, công việc giản đơn phổ biến','lao động quá ít','không có lao động trẻ','toàn bộ lao động làm dịch vụ'],'Đề cương nêu hai nguyên nhân: lao động chưa qua đào tạo và công việc giản đơn.'),
M('Địa hình đồi núi chiếm 3/4 diện tích, đất feralit là chủ yếu, thuận lợi cho',['phát triển cây công nghiệp, cây ăn quả','trồng lúa nước quy mô lớn','nuôi trồng thủy sản nước lợ','chỉ trồng rau ôn đới'],'Vùng đồi núi thuận lợi quy hoạch vùng chuyên canh cây công nghiệp, cây ăn quả.'),
M('Khí hậu nhiệt đới ẩm gió mùa với nguồn nhiệt ẩm dồi dào là điều kiện để',['phát triển nền nông nghiệp nhiệt đới','trồng cây ôn đới quanh năm ở mọi vùng','chỉ sản xuất một vụ mỗi năm','không cần thủy lợi'],'Cây trồng, vật nuôi sinh trưởng nhanh, phát triển quanh năm.'),
M('Năm 2024, trồng trọt chiếm bao nhiêu phần trăm giá trị sản xuất ngành nông nghiệp?',['65,3%','30,6%','52,2%','26,4%'],'Trồng trọt 65,3%; chăn nuôi 30,6%.'),
M('Cây lương thực ở nước ta tập trung chủ yếu ở',['Đồng bằng sông Cửu Long và Đồng bằng sông Hồng','Tây Nguyên và Đông Nam Bộ','Trung du và miền núi phía Bắc','Duyên hải Nam Trung Bộ'],'Hai đồng bằng lớn có đất phù sa màu mỡ.'),
M('Vùng nuôi nhiều trâu nhất nước ta là',['Trung du và miền núi phía Bắc','Đồng bằng sông Hồng','Đông Nam Bộ','Đồng bằng sông Cửu Long'],'Trâu nhiều nhất ở Trung du và miền núi phía Bắc.'),
M('Vùng nuôi nhiều gia cầm nhất nước ta là',['Đồng bằng sông Hồng','Tây Nguyên','Trung du và miền núi phía Bắc','Đông Nam Bộ'],'Gia cầm nhiều nhất ở Đồng bằng sông Hồng, tiếp đến Duyên hải Nam Trung Bộ và Tây Nguyên.'),
TF('Cơ cấu lao động theo ngành kinh tế giai đoạn 2010–2024:',[['Nông, lâm nghiệp và thủy sản giảm từ 49,5% xuống 26,4%.',true],['Công nghiệp và xây dựng tăng từ 20,9% lên 33,4%.',true],['Dịch vụ giảm tỉ trọng.',false],['Sự chuyển dịch phù hợp với quá trình công nghiệp hóa, hiện đại hóa.',true]],'Dịch vụ tăng từ 29,6% lên 40,2% và chiếm tỉ trọng cao nhất.'),
TF('Vấn đề việc làm ở nước ta:',[['Tỉ lệ thiếu việc làm giảm từ 3,57% xuống 1,85%.',true],['Năm 2024, tỉ lệ thất nghiệp của thanh niên là 8,8%.',true],['Tỉ lệ thất nghiệp của thanh niên thấp hơn tỉ lệ thất nghiệp chung.',false],['Đẩy mạnh đào tạo nghề là một phương hướng giải quyết việc làm.',true]],'Thất nghiệp thanh niên cao gấp 3,5 lần tỉ lệ thất nghiệp chung (theo đề cương).'),
TF('Các nhân tố tự nhiên ảnh hưởng đến nông nghiệp:',[['Đồng bằng chiếm 1/4 diện tích, đất phù sa là chủ yếu.',true],['Khí hậu phân hóa tạo nên cơ cấu mùa vụ, sản phẩm đa dạng.',true],['Nguồn nước ngầm nghèo nàn, không có vai trò với nông nghiệp.',false],['Đất thoái hóa, sâu bệnh, thiên tai là những hạn chế.',true]],'Nguồn nước ngầm khá phong phú, là nguồn cung cấp nước cho nông nghiệp.'),
TF('Ngành chăn nuôi nước ta:',[['Năm 2024 chiếm 30,6% giá trị sản xuất nông nghiệp.',true],['Đàn trâu tăng nhanh.',false],['Bò tập trung ở Duyên hải Nam Trung Bộ, Tây Nguyên và Bắc Trung Bộ.',true],['Phát triển theo hướng công nghệ cao, gắn với chế biến và tiêu thụ.',true]],'Đàn trâu giảm; đàn gia cầm mới là đàn tăng nhanh.')
];

const D2_SU=[
M('Tháng 3/1919, ở châu Âu đã thành lập',['Cộng hòa Xô viết Hung-ga-ri','Cộng hòa Liên bang Đức','Liên hợp quốc','Cộng hòa I-ta-li-a'],'Cộng hòa Xô viết Hung-ga-ri ra đời tháng 3/1919.'),
M('Cuộc khởi nghĩa của công nhân Hăm-buốc (Đức) diễn ra vào năm',['1923','1918','1919','1933'],'Tháng 10/1923, công nhân Hăm-buốc khởi nghĩa.'),
M('Người có vai trò quan trọng trong việc thành lập Quốc tế Cộng sản là',['Lê-nin','Gan-di','Ru-dơ-ven','Hít-le'],'Lê-nin và Đảng Bôn-sê-vích Nga thúc đẩy thành lập Quốc tế Cộng sản.'),
M('Trong thời gian hoạt động (1919–1943), Quốc tế Cộng sản tiến hành bao nhiêu đại hội?',['7','3','5','10'],'Quốc tế Cộng sản tổ chức 7 đại hội.'),
M('Đại hội VII Quốc tế Cộng sản (1935) chủ trương',['thành lập Mặt trận nhân dân chống phát xít','thực hiện Chính sách mới','thành lập Hội Quốc liên','phát xít hóa bộ máy nhà nước'],'Trước nguy cơ phát xít, Đại hội VII chủ trương lập Mặt trận nhân dân.'),
M('Đặc điểm của cuộc Đại suy thoái 1929–1933 là',['kéo dài, trầm trọng, tàn phá nặng nề nhất từ trước đến lúc đó','chỉ diễn ra trong một ngày','chỉ ảnh hưởng tới các nước thuộc địa','không ảnh hưởng đến đời sống nhân dân'],'Khủng hoảng lan khắp thế giới tư bản, gây thất nghiệp hàng loạt.'),
M('Để thoát khủng hoảng, Anh và Pháp đã',['tiến hành cải cách kinh tế – xã hội','phát xít hóa bộ máy nhà nước','gia nhập Quốc tế Cộng sản','xâm lược Đông Bắc Trung Quốc'],'Anh, Pháp có nền dân chủ lâu đời, thuộc địa rộng nên chọn cải cách.'),
M('Ở I-ta-li-a, Mu-xô-li-ni lên nắm chính quyền vào năm',['1922','1919','1929','1933'],'Năm 1922, Mu-xô-li-ni và đảng phát xít nắm quyền ở I-ta-li-a.'),
M('Sự hình thành chủ nghĩa phát xít ở Đức, I-ta-li-a, Nhật Bản dẫn tới hệ quả nào?',['Nguy cơ một cuộc chiến tranh thế giới mới','Hòa bình được bảo đảm lâu dài','Quốc tế Cộng sản giải tán ngay','Đại suy thoái chấm dứt trên toàn thế giới'],'Các nước phát xít chạy đua vũ trang, chuẩn bị chiến tranh chia lại thế giới.'),
M('Trong thập niên 1920, kinh tế Mỹ',['phát triển mạnh, phồn vinh','khủng hoảng liên tục suốt 10 năm','chỉ dựa vào nông nghiệp lạc hậu','bị phát xít kiểm soát'],'Thập niên 1920 kinh tế Mỹ tăng trưởng, Đảng Cộng hòa cầm quyền.'),
M('Năm 1933, trong quan hệ đối ngoại, Mỹ đã',['công nhận Liên Xô','tuyên chiến với Anh','rút khỏi châu Mỹ','xâm lược Đông Dương'],'Năm 1933 Mỹ công nhận và đặt quan hệ ngoại giao với Liên Xô.'),
M('Quân đội Nhật Bản tiến vào Đông Dương vào',['tháng 9/1940','tháng 9/1931','tháng 12/1941','tháng 8/1945'],'Tháng 9/1940, Nhật tiến vào Đông Dương.'),
M('Tháng 12/1941, Nhật Bản tấn công',['Trân Châu cảng','Đông Bắc Trung Quốc','Bắc Kinh','Mát-xcơ-va'],'Nhật bất ngờ tấn công căn cứ Mỹ ở Trân Châu cảng.'),
M('Đảng Cộng sản Trung Quốc được thành lập vào',['tháng 7/1921','tháng 5/1919','tháng 7/1922','tháng 7/1937'],'Đảng Cộng sản Trung Quốc ra đời tháng 7/1921; tháng 7/1922 là Đảng Cộng sản Nhật Bản.'),
M('Phong trào Xô viết Nghệ – Tĩnh diễn ra vào những năm',['1930–1931','1926–1927','1919–1923','1940–1941'],'Xô viết Nghệ – Tĩnh là cao trào cách mạng ở Việt Nam năm 1930–1931.'),
M('Phương pháp đấu tranh mà Gan-di chủ trương ở Ấn Độ là',['bất bạo động, không hợp tác với chính quyền Anh','khởi nghĩa vũ trang','liên minh với Nhật Bản','phát xít hóa đất nước'],'Gan-di chủ trương đấu tranh hòa bình, tẩy chay hàng Anh.'),
TF('Về phong trào cách mạng ở Đức (1918–1923):',[['Ngày 9/11/1918, nhân dân Béc-lin lật đổ chế độ quân chủ.',true],['Sau cuộc khởi nghĩa, chính quyền rơi vào tay giai cấp tư sản.',true],['Đảng Cộng sản Đức ra đời trước cuộc khởi nghĩa ở Béc-lin.',false],['Năm 1923, công nhân Hăm-buốc khởi nghĩa.',true]],'Khởi nghĩa Béc-lin (11/1918) diễn ra trước khi Đảng Cộng sản Đức ra đời (12/1918).'),
TF('Về Chính sách mới ở Mỹ:',[['Do Tổng thống Ru-dơ-ven đề ra.',true],['Bắt đầu thực hiện từ năm 1933.',true],['Gồm các biện pháp cải cách ngân hàng, giải quyết thất nghiệp, phục hồi kinh tế.',true],['Biến nước Mỹ thành nước phát xít.',false]],'Chính sách mới giúp Mỹ vượt khủng hoảng và duy trì chế độ dân chủ tư sản.'),
TF('Về Trung Quốc giai đoạn 1919–1937:',[['Phong trào Ngũ Tứ bùng nổ ngày 4/5/1919 tại Bắc Kinh.',true],['Phong trào Ngũ Tứ phản đối âm mưu xâu xé Trung Quốc của các nước đế quốc.',true],['Đảng Cộng sản Trung Quốc ra đời sau phong trào Ngũ Tứ.',true],['Năm 1937, Quốc dân đảng và Đảng Cộng sản tiếp tục nội chiến, không hợp tác.',false]],'Năm 1937, trước việc Nhật mở rộng xâm lược, hai đảng hợp tác chống Nhật.'),
TF('Về Đông Nam Á năm 1945:',[['In-đô-nê-xi-a tuyên bố độc lập ngày 17/8/1945.',true],['Việt Nam giành thắng lợi trong Cách mạng tháng Tám.',true],['Nhân dân Lào giành chính quyền tháng 10/1945.',true],['Việc Nhật đầu hàng Đồng minh làm mất thời cơ cách mạng.',false]],'Nhật đầu hàng tạo ra thời cơ để nhân dân Đông Nam Á giành độc lập.')
];

const D2_DIA=[
M('Năm 2024, lao động đã qua đào tạo ở nước ta chiếm',['28,4%','52,2%','13,8%','40,2%'],'28,4%, tăng 13,8% so với năm 2010.'),
M('Xu hướng thay đổi cơ cấu tuổi của lao động nước ta là',['nhóm lao động trẻ giảm, nhóm từ 50 tuổi trở lên tăng','nhóm lao động trẻ tăng, nhóm từ 50 tuổi trở lên giảm','mọi nhóm tuổi đều tăng nhanh','mọi nhóm tuổi đều giảm'],'Đề cương: nhóm lao động trẻ giảm, nhóm từ 50 tuổi trở lên tăng.'),
M('Tỉ trọng lao động công nghiệp và xây dựng năm 2024 là',['33,4%','20,9%','26,4%','40,2%'],'Tăng từ 20,9% (2010) lên 33,4% (2024).'),
M('Tỉ trọng lao động khu vực kinh tế Nhà nước năm 2024 là',['7,7%','10,4%','3,5%','81,9%'],'Khu vực Nhà nước giảm từ 10,4% xuống 7,7%.'),
M('Tỉ lệ thiếu việc làm của nước ta năm 2024 là',['1,85%','3,57%','2,24%','8,8%'],'Thiếu việc làm giảm từ 3,57% xuống 1,85%.'),
M('Theo đề cương, năm 2024 tỉ lệ thất nghiệp của thanh niên cao gấp khoảng bao nhiêu lần tỉ lệ thất nghiệp chung?',['3,5 lần','1,5 lần','2 lần','10 lần'],'Thất nghiệp thanh niên 8,8%, cao gấp 3,5 lần tỉ lệ chung.'),
M('Phương hướng nào giúp kết nối người lao động với nơi tuyển dụng?',['Phát triển hệ thống tư vấn, cung cấp thông tin thị trường lao động','Hạn chế đào tạo nghề','Giảm hợp tác quốc tế về lao động','Thu hẹp các ngành kinh tế'],'Thông tin và tư vấn giúp người lao động tìm được việc phù hợp.'),
M('Thế mạnh của người lao động nước ta là',['chăm chỉ, sáng tạo, có nhiều kinh nghiệm','thể lực tốt nhất thế giới','tất cả đều đã qua đào tạo','chỉ làm việc trong khu vực Nhà nước'],'Người lao động chăm chỉ, sáng tạo, nhiều kinh nghiệm sản xuất.'),
M('Cơ cấu sử dụng lao động nước ta chuyển dịch phù hợp với',['quá trình công nghiệp hóa, hiện đại hóa và nền kinh tế nhiều thành phần','nền kinh tế tự cung tự cấp','xu hướng tăng tỉ trọng nông nghiệp','việc giảm lao động dịch vụ'],'Lao động chuyển từ nông nghiệp sang công nghiệp, dịch vụ; khu vực ngoài Nhà nước và có vốn nước ngoài phát triển.'),
M('Hệ động, thực vật phong phú là cơ sở để',['thuần dưỡng, lai tạo nhiều giống cây trồng, vật nuôi','xây dựng hệ thống thủy lợi','mở rộng thị trường xuất khẩu','tăng số dân'],'Sinh vật phong phú, nhiều loài thích nghi điều kiện sinh thái địa phương.'),
M('Chính sách tái cơ cấu nông nghiệp chuyển từ tư duy sản xuất nông nghiệp sang',['tư duy kinh tế nông nghiệp','tư duy tự cung tự cấp','tư duy chỉ trồng lúa','tư duy giảm sản lượng'],'Nhà nước tái cơ cấu nông nghiệp theo tư duy kinh tế nông nghiệp.'),
M('Cơ sở vật chất kĩ thuật trong nông nghiệp nước ta ngày càng hoàn thiện, thể hiện ở việc',['đã xây dựng các hệ thống thủy lợi lớn','không còn sử dụng máy móc','bỏ hết vùng chuyên canh','ngừng đầu tư chế biến'],'Hệ thống thủy lợi lớn là biểu hiện rõ của cơ sở vật chất kĩ thuật.'),
M('Cây công nghiệp lâu năm tập trung ở',['Tây Nguyên, Đông Nam Bộ, Trung du và miền núi phía Bắc','Đồng bằng sông Hồng và Đồng bằng sông Cửu Long','chỉ Duyên hải Nam Trung Bộ','chỉ Bắc Trung Bộ'],'Ba vùng có đất feralit, đất badan và khí hậu phù hợp.'),
M('Cây ăn quả được trồng nhiều nhất ở',['Đồng bằng sông Cửu Long, Trung du và miền núi phía Bắc, Đông Nam Bộ','Tây Nguyên và Bắc Trung Bộ','chỉ Đồng bằng sông Hồng','chỉ Duyên hải Nam Trung Bộ'],'Đề cương nêu ba vùng trồng cây ăn quả nhiều nhất.'),
M('Lợn được nuôi nhiều ở',['Trung du và miền núi phía Bắc, Đồng bằng sông Hồng','Tây Nguyên, Đông Nam Bộ','Duyên hải Nam Trung Bộ, Bắc Trung Bộ','chỉ Đồng bằng sông Cửu Long'],'Lợn nhiều ở Trung du và miền núi phía Bắc, Đồng bằng sông Hồng.'),
M('Năm 2024, chăn nuôi chiếm bao nhiêu phần trăm giá trị sản xuất ngành nông nghiệp?',['30,6%','65,3%','33,4%','26,4%'],'Chăn nuôi chiếm 30,6% và có xu hướng tăng.'),
TF('Đặc điểm nguồn lao động nước ta:',[['Nguồn lao động dồi dào.',true],['Năm 2024, lao động đã qua đào tạo chiếm 28,4%.',true],['Nhóm lao động từ 50 tuổi trở lên có xu hướng giảm.',false],['Một bộ phận lao động còn hạn chế về thể lực và kĩ năng chuyên sâu.',true]],'Nhóm từ 50 tuổi trở lên tăng; nhóm lao động trẻ mới giảm.'),
TF('Cơ cấu lao động theo thành phần kinh tế (2010–2024):',[['Khu vực ngoài Nhà nước giảm từ 86,1% xuống 81,9% nhưng vẫn lớn nhất.',true],['Khu vực Nhà nước giảm từ 10,4% xuống 7,7%.',true],['Khu vực có vốn đầu tư nước ngoài giảm tỉ trọng.',false],['Năm 2024, khu vực có vốn đầu tư nước ngoài chiếm 10,4%.',true]],'Khu vực có vốn đầu tư nước ngoài tăng từ 3,5% lên 10,4%.'),
TF('Các nhân tố kinh tế – xã hội ảnh hưởng đến nông nghiệp:',[['Số dân đông tạo thị trường tiêu thụ nông sản lớn.',true],['Chính sách gắn với phát triển nông thôn bền vững, nông nghiệp hữu cơ.',true],['Công nghiệp chế biến được đầu tư gắn với các vùng chuyên canh.',true],['Thị trường nông sản luôn ổn định, không có cạnh tranh.',false]],'Sự biến động và cạnh tranh của thị trường tạo nhiều thách thức cho nông nghiệp.'),
TF('Ngành trồng trọt nước ta:',[['Năm 2024 chiếm 65,3% giá trị sản xuất nông nghiệp.',true],['Cây trồng đa dạng: lương thực; rau, đậu; cây công nghiệp; cây ăn quả.',true],['Cây rau, đậu chỉ được trồng ở các đồng bằng.',false],['Sản xuất chuyển sang các cây có giá trị kinh tế cao.',true]],'Rau, đậu trồng nhiều ở Duyên hải Nam Trung Bộ, Tây Nguyên và các đồng bằng.')
];

LS.push({free:1,t:'Đề thử giữa HK I',s:'2 đề · 40 câu/đề · 20 Sử + 20 Địa',c:'#A46B28',gl:'60 phút',lessons:[EXAM(1,D1_SU,D1_DIA),EXAM(2,D2_SU,D2_DIA)]});

// Đề cương dùng lại thẻ lí thuyết và thẻ nhớ để không lệch số liệu giữa các màn hình.
window.LSDL_DC=LS.slice(0,4).map(u=>({t:u.t,qa:[...u.lessons.filter(l=>!l.fc).map(l=>[l.card.h,l.card.p]),...u.lessons[0].fc.map(c=>[c.f,c.b])]}));
window.LSDL_HK=LS;
})();
/* ===== Hết dữ liệu LSĐL 9 ===== */

