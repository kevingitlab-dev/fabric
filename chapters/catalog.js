/* 《織網者》The Fabric Weaver — NOVEL_META
   內容依 Gate 1 規劃書 v1.0；chapters 1-7 已出版，8-100 為規劃中。
   所有文案均為本專案原創；Fortinet 為 Fortinet Inc. 之商標。 */
window.NOVEL_META = {
  title: "織網者",
  subtitle: "The Fabric Weaver｜Fortinet 硬核科技 × 硬派推理懸疑",
  tagline: "誰織出了這張網，誰就決定了你看得見什麼。",
  premise: "台灣最大的關鍵基礎設施託管商雲帆託管（YMD）為全島電力、自來水、金融骨幹、機場港口統管 4,000 餘台 FortiGate。南電季度帳單跳出 37% 異常增幅，SOC 獵殺分析師紀妍順著「錢→電錶→燈號→韌體」的線索，挖出寄生在託管的幽靈軍團——零號租戶 Tenant-0，以及離島基金要用 FortiGate NP7「裁決」全島的計畫。",
  published: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100],
  plannedTotal: 100,
  volumes: [
    { num: 1, name: "查帳的人", range: "第 1–25 回", quote: "帳單不會說謊，說謊的人想讓你看不懂帳單。", note: "查帳→查機器→查到門禁" },
    { num: 2, name: "幽靈租戶", range: "第 26–50 回", quote: "網路裡多出來的機器，不是鬼，是帳。", note: "ADOM-UNUSED-0 現形" },
    { num: 3, name: "大紅總關", range: "第 51–75 回", quote: "當大門被推開，整座島都會屏住呼吸。", note: "opcode「裁決」" },
    { num: 4, name: "全都被看見", range: "第 76–100 回", quote: "被看見的不是人，是所有人都假裝沒看見的東西。", note: "第 0 號：透明" }
  ],
  characters: [
    { name: "紀妍", role: "YMD SOC L3 獵殺分析師", trait: "對藏在正常資料裡的異常極度敏銳；語帶鋒利，過度相信電子證據。弧線：從「證據不會說謊」到「證據也要被人驗證」。" },
    { name: "何知遠「小何」", role: "實習生", trait: "錄音留證；愛解釋技術卻總用錯對象；他的錄音最後封為證物。" },
    { name: "沈季恆", role: "南電資通處技術主管", trait: "沉穩；關鍵時刻以身擋設備、擋門、擋人。" },
    { name: "羅郁庭", role: "YMD 安全運營副處長", trait: "官方窗口；軟中帶硬；理性政治家——話都留一線。" },
    { name: "周禮「老周」", role: "南電夜班＋YMD 駐點工程師", trait: "每週三消失 40 分鐘；400V 直流離網機的守夜人。" },
    { name: "洪芷寧", role: "南電財會稽核專員", trait: "最早發現 37% 異常者；全書證據的起點與終點。" },
    { name: "周允聲", role: "前 YMD 創辦人（失聯於 2022）", trait: "ADOM 殘骸最深處的 ID；遺書「我不是為了錢」。" },
    { name: "魏海", role: "離島基金董事長，前南電董事長", trait: "理想主義反派——信奉「絕對裁決」；不是瘋子，是系統的修理匠。" },
    { name: "Y-SecOps Copilot", role: "YMD 託管 AI", trait: "被微調投毒的 SOC AI；第二反派兼唯一誠實證人——它不是凶手，是被改造成的刀。" },
    { name: "鄭組長", role: "國安局科技犯罪組", trait: "卷四圍捕行動主導者；冷靜近乎無情，只借紀妍的證據鏈。" }
  ],
  glossary: [
    { term: "FortiGate", simple: "公司的大門兼警衛室", tech: "Fortinet 新世代防火牆／NGFW，整合防火牆、IPS、SD-WAN、ZTNA 等功能；本書的 4400F 為旗艦型號。" },
    { term: "FortiOS", simple: "FortiGate 的作業系統", tech: "FortiGate 等設備的作業系統；本書以 7.x 為基準，CLI 以官方文件為準。" },
    { term: "FortiManager", simple: "一本總帳，管所有門衛", tech: "Fortinet 的集中管理平台，用 ADOM 做多租戶分割。" },
    { term: "ADOM", simple: "總帳裡的隔離分頁", tech: "Administrative Domain，FortiManager 的多租戶管理域；物件與策略以 ADOM 分割管理。" },
    { term: "Security Fabric", simple: "讓所有設備互相說話的織網", tech: "Fortinet 的跨產品關聯架構，讓 FortiGate／FortiAnalyzer／FortiSOAR 等共享上下文。" },
    { term: "FortiAnalyzer", simple: "保全日誌的倉庫", tech: "Fortinet 的集中日誌收集與分析平台，負責關聯、報表與威脅識別。" },
    { term: "FortiSOAR", simple: "會自己跑流程的應變機器人", tech: "Fortinet 的安全自動化與回應平台，以 playbook 執行應變流程。" },
    { term: "FortiSwitch", simple: "門內的走廊開關", tech: "Fortinet 的交換器產品線，可經 FortiLink 由 FortiGate 託管。" },
    { term: "FortiLink", simple: "讓 FortiGate 當總管的接線", tech: "FortiGate 以 FortiLink 管理 FortiSwitch 的專用協定與介面。" },
    { term: "ZTNA", simple: "先驗身份，才給看的門", tech: "Zero Trust Network Access；以身分為基礎、預設拒絕、逐應用授權的存取模式。" },
    { term: "SD-WAN", simple: "會自己選路的網路", tech: "Software-Defined WAN；以軟體定義路徑選擇、應用辨識與動態導流。" },
    { term: "NP7", simple: "FortiGate 裡的大力士心臟", tech: "Fortinet 第七代網路處理器（SPU），負責硬體加速；4400F 內建多顆 NP7。" },
    { term: "CP9", simple: "專門拆情書的翻譯官", tech: "Fortinet 第九代內容處理器，負責 SSL/TLS 解密與內容檢視。" },
    { term: "VDOM", simple: "一台機器裡的多間房", tech: "Virtual Domain；在單一 FortiGate 內切分出多個獨立虛擬設備執行實例。" },
    { term: "SSL-VPN", simple: "加密的遠端隧道", tech: "以 TLS 建立的 VPN 存取；屬歷史上多掃描器與高危漏洞熱區（見 CVE-2022-42475）。" },
    { term: "IPS", simple: "認得手法的防闖系統", tech: "Intrusion Prevention System，以特徵與異常行為封鎖入侵。" },
    { term: "SOC", simple: "全島的保全監控中心", tech: "Security Operations Center；此處指 YMD 的託管式安全維運團隊。" },
    { term: "C2", simple: "壞人遙控的指揮頻道", tech: "Command and Control；被控端與攻擊者通訊的通道。" },
    { term: "UEBA", simple: "看誰的行為不像平常", tech: "User and Entity Behavior Analytics；以行為基準找出離群點。" },
    { term: "AMI（智慧電錶）", simple: "會講話的電錶", tech: "Advanced Metering Infrastructure；以 15 分鐘或更短間隔回傳電壓、電流與功率因數。" },
    { term: "需量競標", simple: "用電高峰的價格拍賣", tech: "台灣電力公司的需量反應制度；以尖峰降載換取補貼，是本書「電錶簽名」的背景制度。" },
    { term: "fail-close", simple: "出事就關門", tech: "失效關閉原則：路徑或狀態不可信時，系統預設中斷而非繞行。" },
    { term: "session", simple: "一次連線的一整本帳", tech: "防火牆保存的連線狀態表；含五元組、動作與位元組計數。" },
    { term: "防火牆策略", simple: "門衛手上的放行清單", tech: "Policy：定義來源、目的、服務與動作的存取規則；本書 policy 12 為「歷史遺留、沒人敢動」的例子。" },
    { term: "PSIRT", simple: "廠商的資安應變小組", tech: "Product Security Incident Response Team；Fortinet 的漏洞應變團隊（fortiguard.com/psirt）。" },
    { term: "CVE", simple: "每個漏洞都有身分證", tech: "Common Vulnerabilities and Exposures；公開漏洞編號（如 CVE-2024-21762）。" },
    { term: "SPU", simple: "Fortinet 的特製加速晶片總稱", tech: "Security Processing Unit；NP7（網路）與 CP9（內容）合稱 SPU。" },
    { term: "灰色故障", simple: "半死不活、誰也說不清", tech: "Gray failure；監控顯示正常但實際異常的狀態；本書 B-11 即此型。" },
    { term: "站用直流離網機（虛構）", simple: "停電也活著的心臟", tech: "本作虛構元素：以直流供電、不依賴市電的獨立機房電源與控制單元。" },
    { term: "opcode「裁決」（虛構）", simple: "按一下，全島關門", tech: "本作虛構元素：跨 VDOM／ADOM 的強制 fail-close 廣播與配置凍結；真實 NP7 無此公開指令。" }
  ],
  chapters: (function () {
    const titles = [
      "02:41 的電壓抖動","37%","反外掛的目光","小何的錄音筆","值守台的 LED","五台機器，一個簽名","老周消失的 40 分鐘","電錶的指紋","Y-SecOps Copilot","南電資通處",
      "被退回的稽核","電壓曲線的簽名","告警的墓地","192.0.2 不存在","王牌機櫃的溫度","值守手冊","走線","洪芷寧家的貓","37% 的分解","Copilot 的沉默",
      "鐵殼下的低語","羅郁庭的杯子","門禁紀錄","退回再退回","三筆消失的紀錄","ADOM-UNUSED-0","幽靈的帳簿","周允聲","殘骸考古","「已知良性」的配方",
      "洪芷寧的第二份帳單","壓力從樓上下來","小何被攔下","第一盞紅燈","紅色告警","離島基金","404 的祝福","機房的心臟","周允聲的字跡","第二份遺書",
      "投毒的廚房","羅郁庭的天秤","老周的 40 分鐘","離島的潮汐","電錶之上的電錶","「裁決」的草圖","沒有人相信我","羅郁庭的決定","零號租戶","總關",
      "魏海的邏輯","全島清單","opcode「裁決」","夜巡","什麼是心臟","Copilot 的掙扎","國安局的影子","洪芷寧的證詞","沈季恆擋在前面","兵棋",
      "演習不是演習","72 小時","洩漏的截圖","老周的錄音","羅郁庭的袖口","「燈塔號」","南電斷電","鄭組長敲門","魏海的反駁","投毒源頭",
      "老周的代價","紀妍的錯誤","警報升級","斷網窗口","全島黑暗的前一夜","紅色倒數","鄭組長的棋盤","消失的守夜人","裁決・第一次落下","恢復的代價",
      "心臟停搏","沈季恆的位置","證據出洞","魏海的宣言","羅郁庭站隊","全島燈光","「燈塔號」靠岸","Copilot 說不","opcode 的真相","門開了",
      "圍捕","帳單寄到","最後一局","司法程序","後座力","ADOM 封存","第 0 號證人","誠實的最後一句","透明的代價","第 0 號：透明"
    ];
    const volOf = n => n <= 25 ? 1 : n <= 50 ? 2 : n <= 75 ? 3 : 4;
    const pub = new Set(Array.from({length: 100}, (_, i) => i + 1));
    const out = [];
    for (let n = 1; n <= 100; n++) {
      out.push({ num: n, vol: volOf(n), title: titles[n - 1], status: pub.has(n) ? 'published' : 'planned' });
    }
    return out;
  })()
};
