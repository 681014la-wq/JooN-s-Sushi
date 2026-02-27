export interface ManualSection {
    subtitle: string;
    content: string;
}

export interface ManualChapter {
    title: string;
    sections: ManualSection[];
}

export interface ManualData {
    [key: string]: {
        chapter1: ManualChapter;
        chapter2: ManualChapter;
        chapter3: ManualChapter;
        chapter4: ManualChapter;
    };
}

export const DEFAULT_MANUAL_CONTENT: ManualData = {
    ko: {
        chapter1: {
            title: "Chapter 1 – 준스시 서버 철학 (Philosophy)",
            sections: [
                {
                    subtitle: "1️⃣ Joon's Sushi의 정신 (Our Spirit)",
                    content: `준스시는 단순한 식당이 아닙니다.
 이곳은 매일 결과가 갈리는 <span style="color: #d93024; font-weight: bold;">전장!!!</span>입니다. 손님 한 명 한 명의 선택이 매장의 미래를 결정합니다.
서버의 태도 하나, 말투 하나, 표정 하나가 곧 매장의 수준이 됩니다.
 우리가 어떻게 움직이느냐에 따라 분위기가 달라지고, 그 분위기가 곧 매출로 이어집니다.
손님은 음식의 이름보다 그날 자신을 응대한 <span style="color: #1a73e8; font-weight: bold;">'사람'</span>을 먼저 기억합니다.
 <span style="color: #1a73e8; font-weight: bold;">따뜻한 한마디, 빠른 반응, 정돈된 테이블.</span>
 이 세 가지가 무너지면 재방문은 없습니다.
<span style="color: #1e8e3e; font-weight: bold;">"유 비즈니스 = 마이 비즈니스."</span>
이 말은 구호가 아닙니다.
 손님 한 명을 만족시키면 매출이 오르고, 매출이 오르면 팁이 오르며, 팁이 오르면 팀 전체가 강해집니다.
 반대로 무관심은 손님을 잃게 하고, 신뢰를 무너뜨립니다.
여기서는 변명이 아니라 <span style="font-weight: bold;">결과로 말합니다.</span>`
                },
                {
                    subtitle: "2️⃣ 서버의 역할 (The Role of a Server)",
                    content: `서버는 단순히 음식을 나르는 사람이 아닙니다.
 당신은 손님 경험을 설계하는 person이며, 매장의 분위기를 만드는 중심입니다.
- 👉 손님이 들어올 때는 <span style="color: #1a73e8; font-weight: bold;">눈을 맞추고 확신 있는 목소리로 인사하십시오.</span>
- 👉 주문을 받을 때는 <span style="color: #1e8e3e; font-weight: bold;">또박또박, 자신 있게 응대하십시오.</span>
- 👉 음식을 나갈 때는 <span style="color: #d93024; font-weight: bold;">빠르고 정확하게 움직이십시오.</span>
- 👉 계산할 때는 <span style="color: #1a73e8; font-weight: bold;">감사의 인사로 서비스를 마무리하십시오.</span>
이 네 순간은 서비스의 핵심입니다. 이 중 하나라도 놓치면 손님은 특별함을 느끼지 못합니다. 하지만 단 한 번의 진심 어린 서비스는 평생 단골을 만듭니다.`
                },
                {
                    subtitle: "3️⃣ 근무 태도 (Work Attitude)",
                    content: `기술보다 먼저 태도가 중요합니다.
- 👉 손님 앞에서는 항상 밝고 단정한 모습을 유지하십시오. 말은 부드럽게 하되, 행동은 신속하고 정확해야 합니다.
- 👉 손님이 없을 때는 가만히 서 있지 마십시오. <span style="color: #1e8e3e; font-weight: bold;">청소하고, 정리하고, 점검하십시오.</span> 준비된 매장이 좋은 서비스를 만듭니다.
- 👉 늦은 반응, 무표정, 무관심은 서비스의 적입니다.
- 👉 문제가 발생하면 숨기지 말고 즉시 보고하고 함께 해결하십시오.
하루가 끝날 때마다 스스로에게 물어보십시오: <span style="font-style: italic;">"오늘 내 손님은 만족하고 나갔는가?"</span>`
                },
                {
                    subtitle: "4️⃣ 팀워크 (Teamwork)",
                    content: `준스시는 개인 플레이가 아닙니다. 우리는 하나의 유닛으로 움직이는 <span style="color: #1a73e8; font-weight: bold;">팀</span>입니다.
서버, 바, 주방, 버서 어느 한 포지션이라도 흐름이 무너지면 전체 서비스가 흔들립니다. 한 사람의 <span style="color: #d93024;">지체</span>는 전체 속도를 늦추고, 한 사람의 <span style="color: #d93024;">실수</span>는 팀 전체의 수준으로 평가됩니다.
<div style="border: 1px dashed #1e8e3e; padding: 10px; margin: 10px 0; color: #1e8e3e; font-weight: bold; text-align: center;">"네가 바쁘면 내가 돕고, 네가 지치면 내가 분위기를 끌어올린다."</div>
이것이 준스시 팀워크의 기본입니다. 진짜 팀은 말로 설명하지 않습니다. 서로의 상황을 보고 먼저 움직이며 행동으로 증명합니다.`
                },
                {
                    subtitle: "5️⃣ 결론 (Final Message)",
                    content: `서버는 매장의 얼굴입니다. 당신의 말과 행동이 손님이 느끼는 서비스의 전부입니다.
- 👉 <span style="font-weight: bold;">준비된 태도</span>
- 👉 <span style="font-weight: bold;">즉각적인 반응</span>
- 👉 <span style="font-weight: bold;">세심한 배려</span>
이 세 가지가 준스시의 기준입니다. 형식적인 미소가 아니라, 진심으로 움직이십시오.
<div style="margin-top: 15px; font-weight: bold; font-family: serif;">
Serve with pride.<br/>
Smile with purpose.<br/>
Work with heart — <span style="color: #d93024;">or don't work here.</span>
</div>`
                }
            ]
        },
        chapter2: {
            title: "Chapter 2 – 현장 행동 지침 (Behavior Guidelines)",
            sections: [
                {
                    subtitle: "1️⃣ 기본 서비스 태도",
                    content: `손님이 들어오는 순간, 그날의 분위기가 결정됩니다. 밝은 표정과 또렷한 목소리로 인사하십시오.
<span style="color: #1a73e8; font-weight: bold;">"Welcome to JooN's Sushi!" "어서 오세요!"</span>
테이블 안내 후 반드시 확인하십시오: <span style="color: #1a73e8;">"저희 매장 방문은 처음이세요?"</span>
✔ 처음 방문일 경우 (AYCE 설명):
"저희는 <span style=\"font-weight: bold;\">All You Can Eat 시스템</span>입니다. 원하시는 만큼 주문 가능하시고, 남기시면 <span style=\"color: #d93024;\">추가 요금</span>이 있습니다. 진행하시겠어요?"
✔ 재방문일 경우:
"그럼 <span style=\"font-weight: bold;\">All You Can Eat 잘 아시죠?</span> 오늘도 진행해드릴까요?"
이 설명은 선택이 아닙니다. 처음부터 명확하게 안내해야 불필요한 문제를 막을 수 있습니다.
주문을 받을 때는 자신 있고 또박또박 말하십시오: <span style=\"color: #1a73e8;\">"주문 도와드릴게요." / "Ready to order?"</span>
스시 바에 전달할 때는 명확하고 크게: <span style=\"color: #d93024; font-weight: bold;\">"Order please!"</span>
목소리는 서비스의 에너지입니다.`
                },
                {
                    subtitle: "2️⃣ 서비스 상세",
                    content: `<div style=\"color: #d93024; font-weight: bold; font-size: 1.2em;\">디테일이 팁을 만듭니다.</div>
- 👉 <span style=\"font-weight: bold;\">빨대는 먼저 물어보고 제공합니다.</span> 자동 제공은 금지입니다.
- 👉 <span style=\"font-weight: bold;\">사케 데우기 기준은 정확히 지킵니다.</span> 작은 병, 큰 병. 대충은 없습니다.
- 👉 특별 메뉴를 제공할 때는 자랑스럽게 말하십시오: <span style=\"color: #1e8e3e; font-weight: bold;\">"This is Joon's Special!"</span> 당신의 자신감이 음식의 가치를 올립니다.
- 👉 디저트(아이스크림)를 드신 테이블에는 <span style=\"color: #1a73e8; font-weight: bold;\">자동으로 계산서를 준비하십시오.</span> 요청을 기다리지 마십시오.
- 👉 <span style=\"color: #d93024; font-weight: bold;\">아이들이 있는 테이블이라면 계산서를 가져오기 전에 풍선을 먼저 전달하십시오. 계산 후에 주는 것은 늦습니다.</span>
<div style=\"color: #1a73e8; font-weight: bold; font-size: 1.25em; margin-top: 10px;\">이 작은 차이가 팁의 차이를 만듭니다. 명심하십시오.</div>`
                },
                {
                    subtitle: "3️⃣ 손님 상호작용 (Guest Interaction)",
                    content: `음식이 나간 후 <span style=\"color: #1a73e8;\">2~3분 안에</span> 반드시 한 번 체크하십시오: <span style=\"color: #1a73e8; font-weight: bold;\">"음식 괜찮으세요?" / "맛은 어떠세요?"</span>
손님이 부르기 전에 상황을 읽고 먼저 다가가십시오. 좋은 서버는 눈치를 보는 것이 아니라, 상황을 읽습니다.
친절하되 과하지 않게, 빠르되 부담 주지 않게 응대하십시오.
결제 시에는 <span style=\"color: #1e8e3e; font-weight: bold;\">분명하고 따뜻하게</span> 마무리하십시오: <span style=\"color: #1e8e3e;\">"오늘 방문해주셔서 감사합니다. 또 뵙겠습니다!"</span>
손님이 떠날 때는 반드시 눈을 맞추고 큰 목소리로 인사하십시오. <span style=\"color: #d93024; text-decoration: underline;\">핸드폰을 보거나 다른 곳을 보지 마십시오.</span> 마지막 큰 인사가 고객을 다시 오게 만듭니다.`
                }
            ]
        },
        chapter3: {
            title: "Chapter 3 – 추가 지침 (Additional Guidelines)",
            sections: [
                {
                    subtitle: "1️⃣ 소스 (Sauces)",
                    content: `스파이시 마요, 일소스, 폰즈 등 모든 소스는 <span style=\"font-weight: bold;\">요청이 있을 때만 제공합니다.</span>
기본 세팅 금지, 자동 제공 금지. 소스는 서비스가 아니라 <span style=\"color: #d93024;\">관리 대상</span>입니다.
- 👉 제공할 때는 반드시 <span style=\"font-weight: bold;\">소량 원칙</span>을 지키십시오. 남기게 만들지 말고, 낭비하지 마십시오.
- 👉 추가 요청이 있을 때도 필요한 만큼만 리필하십시오.
- 👉 먼저 확인할 때는 정중하게 묻습니다: <span style=\"color: #1a73e8;\">"Would you like any sauce?" / "소스 조금 드릴까요?"</span>
손님이 원하지 않으면 절대 제공하지 마십시오. 테이블 정리 시 소스가 흘렀거나 묻어 있으면 즉시 닦고 정돈하십시오. 깔끔함은 기본입니다.`
                },
                {
                    subtitle: "2️⃣ 곁들임 (Condiments – 와사비 · 진저 · 간장)",
                    content: `와사비, 진저, 간장 역시 과잉 제공하지 않습니다. 초기 세팅 시 서빙 인원에 맞는 <span style=\"font-weight: bold;\">소량</span>만 제공하고 요청 시 보충하십시오.
제공 전 반드시 <span style=\"color: #1a73e8; font-weight: bold;\">용기 상태와 청결을 확인하십시오.</span> 지저분한 용기는 신뢰를 떨어뜨립니다.
플레이팅은 깔끔하게 유지하십시오. 작은 정리가 전체 인상을 만듭니다. 손님이 "간장 부족해요"라고 말하기 전에 테이블을 점검하는 습관을 가지십시오.`
                },
                {
                    subtitle: "3️⃣ 빨대 (Straw)",
                    content: `빨대는 <span style=\"color: #d93024; font-weight: bold;\">자동 제공하지 않습니다.</span> 요청 전에는 세팅하지 마십시오.
필요해 보일 경우 정중히 확인합니다: <span style=\"color: #1a73e8;\">"Would you like a straw?" / "빨대 필요하신가요?"</span>
제공 시에는 깨끗한 상태를 확인하고 컵 안에 꽂지 말고 옆에 건네십시오. 아이 동반 손님이나 얼음 음료 등은 상황을 판단해 배려형 제안을 하십시오. 위생과 낭비는 항상 고려 대상입니다.`
                },
                {
                    subtitle: "4️⃣ 청소·관리 (Cleaning & Maintenance)",
                    content: `손님이 없을 때는 휴식 시간이 아니라 <span style=\"color: #1e8e3e; font-weight: bold;\">정리 시간</span>입니다. <span style=\"color: #d93024; font-weight: bold;\">잡담 금지, 가만히 서 있는 것 금지.</span>
점검 순서: <span style=\"font-weight: bold;\">바닥 → 테이블 → 주방 → 냉장고.</span>
구석, 문턱, 소스통 뒤까지 확인하십시오. 보이지 않는 곳이 수준을 결정합니다. 깨끗한 매장은 최고의 서비스입니다. 손님이 언제 들어와도 준비된 상태를 유지하십시오.`
                },
                {
                    subtitle: "5️⃣ 스시바 응대 (Sushi Bar Interaction)",
                    content: `스시바와 홀은 한 팀입니다. 리듬이 맞지 않으면 서비스가 무너집니다.
오더장을 전달할 때는 분명하게: <span style=\"color: #d93024; font-weight: bold;\">"Order please!"</span>
스시바에서 "테이블!"이라고 부르면 즉시 <span style=\"color: #1a73e8; font-weight: bold;\">"OK!" 또는 "YES!"</span>로 반응하십시오.
늦은 반응은 흐름을 끊습니다. <span style=\"font-style: italic;\">"스시바는 지휘하고, 서버는 즉각 반응한다."</span>
<div style=\"border: 2px solid #1e8e3e; padding: 10px; margin: 10px 0; color: #1e8e3e; font-weight: bold; text-align: center;\">준비된 태도 + 즉각적인 반응 + 세심한 배려 = 손님 만족 + 매출 상승 + 팁 증가</div>`
                }
            ]
        },
        chapter4: {
            title: "Chapter 4 – 서버의 존중 (Server's Respectfulness)",
            sections: [
                {
                    subtitle: "1️⃣ 서버 간의 소통",
                    content: `우리는 혼자가 아닙니다. 팀으로 일합니다. 항상 명확하게 소통하십시오. 애매한 말, 흐릿한 지시는 오해를 만듭니다.
바쁘다면 혼자 버티지 말고 <span style=\"color: #1a73e8; font-weight: bold;\">즉시 도움을 요청하십시오.</span> 이것은 약함이 아니라 팀을 지키는 행동입니다. 테이블을 서로 번갈아 맡고 지원하여 고품질 서비스를 유지하십시오.`
                },
                {
                    subtitle: "2️⃣ 서로에 대한 배려",
                    content: `자신의 일을 동료에게 떠넘기지 마십시오. 시작한 일은 <span style=\"color: #1a73e8; font-weight: bold;\">끝까지 마무리하십시오.</span> 다 끝내지 못한다면 반드시 공유하십시오: <span style=\"font-style: italic;\">"잠시 후에 마무리할게요."</span>
To-go/Delivery 주문의 경우 소스 확인, 포장 밀봉, 영수증 부착을 철저히 하십시오. 다른 서버가 한눈에 볼 수 있도록 정리하십시오.`
                },
                {
                    subtitle: "3️⃣ 병가 또는 휴무 요청 시 예절",
                    content: `출근이 어려운 경우 <span style=\"color: #d93024; font-weight: bold;\">반드시 오너에게 직접 전화하십시오.</span> 그룹 채팅방에도 공유하여 지원을 요청하십시오. 휴무 요청은 최소 <span style=\"font-weight: bold;\">2-3주 전</span>에 신청하십시오. 갑작스러운 통보는 팀에 큰 부담이 됩니다.
<div style=\"background-color: #f1f3f5; padding: 10px; margin-top: 15px; font-weight: bold; border-left: 5px solid #343a40;\">
📌 서로에 대한 존중과 소통은 최고의 서비스를 위한 기본이며, 강한 팀만이 강한 매장을 만듭니다.
</div>`
                }
            ]
        }
    },
    en: {
        chapter1: {
            title: "Chapter 1 – Joon's Sushi Server Philosophy",
            sections: [
                {
                    subtitle: "1️⃣ Joon's Sushi Spirit (Our Spirit)",
                    content: `Joon's Sushi is not just a restaurant.
 This is a <span style=\"color: #d93024; font-weight: bold;\">battlefield</span> where results are decided every day. Every single guest's choice determines our future.
A server's attitude, words, and expressions set the level of this store.
 The atmosphere changes based on how we move, and that atmosphere directly leads to sales.
Guests remember the <span style=\"color: #1a73e8; font-weight: bold;\">'person'</span> who served them more than the food.
 <span style=\"color: #1a73e8; font-weight: bold;\">A warm word, fast reaction, and an organized table.</span>
 If these three crumble, there is no return visit.
<span style=\"color: #1e8e3e; font-weight: bold;\">"Your Business = My Business."</span>
This is not just a slogan.
 Satisfying one guest increases sales, higher sales mean higher tips, and more tips make the entire team stronger.
 Conversely, indifference loses guests and destroys trust.
We speak with <span style=\"font-weight: bold;\">results</span>, not excuses.`
                },
                {
                    subtitle: "2️⃣ The Role of a Server",
                    content: `A server is not just a person who carries food.
 You are the designer of the guest experience and the center of the store's atmosphere.
- 👉 When guests enter: <span style=\"color: #1a73e8; font-weight: bold;\">Make eye contact and greet with a confident voice.</span>
- 👉 When taking orders: <span style=\"color: #1e8e3e; font-weight: bold;\">Respond clearly and confidently.</span>
- 👉 When serving food: <span style=\"color: #d93024; font-weight: bold;\">Move fast and accurately.</span>
- 👉 When checking out: <span style=\"color: #1a73e8; font-weight: bold;\">Finish service with words of gratitude.</span>
These four moments are the core of service. If you miss even one, the guest won't feel special. But one moment of sincere service makes a lifelong customer.`
                },
                {
                    subtitle: "3️⃣ Work Attitude",
                    content: `Attitude is more important than skill.
- 👉 Always maintain a bright and neat appearance in front of guests. Speak softly, but act quickly and accurately.
- 👉 Do not stand still when there are no guests. <span style=\"color: #1e8e3e; font-weight: bold;\">Clean, organize, and check everything.</span> A prepared store creates good service.
- 👉 Slow reactions, blank expressions, and indifference are the enemies of service.
- 👉 If a problem occurs, do not hide it—report immediately and solve it together.
At the end of every day, ask yourself: <span style=\"font-style: italic;\">"Did my guest leave satisfied today?"</span>`
                },
                {
                    subtitle: "4️⃣ Teamwork",
                    content: `Joon's Sushi is not a solo game. We are a <span style=\"color: #1a73e8; font-weight: bold;\">team</span> moving as one unit.
If any one position—server, bar, kitchen, or busser—loses its flow, the entire service wavers. One person's <span style=\"color: #d93024;\">delay</span> slows the entire speed, and one person's <span style=\"color: #d93024;\">mistake</span> is judged as the entire team's quality.
<div style=\"border: 1px dashed #1e8e3e; padding: 10px; margin: 10px 0; color: #1e8e3e; font-weight: bold; text-align: center;\">"If you are busy, I help; if you are tired, I boost the energy."</div>
This is the basic of Joon's Sushi teamwork. A real team doesn't explain with words. We see each other's situation, move first, and prove it through actions.`
                },
                {
                    subtitle: "5️⃣ Final Message",
                    content: `The server is the face of the store. Your words and actions are everything the guest feels about the service.
- 👉 <span style=\"font-weight: bold;\">Prepared attitude</span>
- 👉 <span style=\"font-weight: bold;\">Immediate reaction</span>
- 👉 <span style=\"font-weight: bold;\">Thoughtful consideration</span>
These three are Joon's Sushi standards. Move with sincerity, not just a formal smile.
<div style=\"margin-top: 15px; font-weight: bold; font-family: serif;\">
Serve with pride.<br/>
Smile with purpose.<br/>
Work with heart — <span style=\"color: #d93024;\">or don't work here.</span>
</div>`
                }
            ]
        },
        chapter2: {
            title: "Chapter 2 – On-Site Behavior Guidelines",
            sections: [
                {
                    subtitle: "1️⃣ Basic Service Attitude",
                    content: `The moment a guest enters, the atmosphere of the day is decided. Greet with a bright expression and a clear voice.
<span style=\"color: #1a73e8; font-weight: bold;\">"Welcome to JooN's Sushi!" "Hello!"</span>
Always check after seating: <span style=\"color: #1a73e8;\">"Is this your first time visiting us?"</span>
✔ If first time (AYCE explanation):
"We are an <span style=\"font-weight: bold;\">All You Can Eat system</span>. You can order as much as you like, but there is an <span style=\"color: #d93024;\">extra charge</span> for leftovers. Would you like to proceed?"
✔ If returning guest:
"Then <span style=\"font-weight: bold;\">you know AYCE well, right?</span> Shall we go with that today?"
This explanation is not optional. Clear guidance from the start prevents unnecessary problems.
When taking orders, speak clearly and confidently: <span style=\"color: #1a73e8;\">"I'll help with your order." / "Ready to order?"</span>
When passing to the sushi bar, clearly and loudly: <span style=\"color: #d93024; font-weight: bold;\">"Order please!"</span>
Voice is the energy of service.`
                },
                {
                    subtitle: "2️⃣ Service Details",
                    content: `<div style=\"color: #d93024; font-weight: bold; font-size: 1.2em;\">Details make tips.</div>
- 👉 <span style=\"font-weight: bold;\">Ask before providing straws.</span> Auto-provision is prohibited.
- 👉 <span style=\"font-weight: bold;\">Follow sake warming standards exactly.</span> Small bottle, large bottle. No shortcuts.
- 👉 When serving special menus, say proudly: <span style=\"color: #1e8e3e; font-weight: bold;\">"This is Joon's Special!"</span> Your confidence increases the value of the food.
- 👉 For tables finishing dessert (ice cream), <span style=\"color: #1a73e8; font-weight: bold;\">prepare the check automatically.</span> Do not wait for a request.
- 👉 <span style=\"color: #d93024; font-weight: bold;\">For tables with children, deliver balloons first before bringing the check. Giving after payment is too late.</span>
<div style=\"color: #1a73e8; font-weight: bold; font-size: 1.25em; margin-top: 10px;\">This small difference creates the difference in tips. Keep this in mind.</div>`
                },
                {
                    subtitle: "3️⃣ Guest Interaction",
                    content: `Always check back <span style=\"color: #1a73e8;\">within 2-3 minutes</span> after food is served: <span style=\"color: #1a73e8; font-weight: bold;\">"How is everything?" / "Does the food taste good?"</span>
Read the situation and approach before the guest calls. A good server reads the situation, not just the guest's face.
Be kind but not excessive, fast but not overwhelming.
At payment, finish <span style=\"color: #1e8e3e; font-weight: bold;\">clearly and warmly</span>: <span style=\"color: #1e8e3e;\">"Thank you for visiting today. See you again!"</span>
When guests leave, always make eye contact and greet with a loud voice. <span style=\"color: #d93024; text-decoration: underline;\">Do not look at your phone or elsewhere.</span> The final loud greeting brings guests back.`
                }
            ]
        },
        chapter3: {
            title: "Chapter 3 – Additional Guidelines",
            sections: [
                {
                    subtitle: "1️⃣ Sauces",
                    content: `All sauces like Spicy Mayo, Eel sauce, and Ponzu are provided <span style=\"font-weight: bold;\">only upon request.</span>
No basic setting, no auto-provision. Sauces are an <span style=\"color: #d93024;\">item to be managed</span>, not a service.
- 👉 When providing, follow the <span style=\"font-weight: bold;\">small amount principle</span>. Do not cause leftovers, do not waste.
- 👉 Even for additional requests, refill only as much as needed.
- 👉 When checking first, ask politely: <span style=\"color: #1a73e8;\">"Would you like any sauce?"</span>
If the guest doesn't want it, never provide it. When cleaning the table, if sauce is spilled or smudged, clean it immediately. Cleanliness is basic.`
                },
                {
                    subtitle: "2️⃣ Condiments (Wasabi · Ginger · Soy Sauce)",
                    content: `Do not over-provide wasabi, ginger, or soy sauce. Provide only <span style=\"font-weight: bold;\">small amounts</span> suitable for the number of people at initial setting, and replenish upon request.
Always <span style=\"color: #1a73e8; font-weight: bold;\">check the container's status and cleanliness</span> before providing. Dirty containers lower trust.
Keep plating clean. Small organization creates the overall impression. Habituate checking the table before the guest says, "We need more soy sauce."`
                },
                {
                    subtitle: "3️⃣ Straw",
                    content: `Straws are <span style=\"color: #d93024; font-weight: bold;\">not automatically provided.</span> Do not set them before a request.
If it seems needed, check politely: <span style=\"color: #1a73e8;\">"Would you like a straw?"</span>
When providing, check for cleanliness and do not stick it in the cup; hand it over beside it. For guests with children or iced drinks, make thoughtful suggestions based on the situation. Hygiene and waste are always considerations.`
                },
                {
                    subtitle: "4️⃣ Cleaning & Maintenance",
                    content: `When there are no guests, it's not break time but <span style=\"color: #1e8e3e; font-weight: bold;\">organizing time.</span> <span style=\"color: #d93024; font-weight: bold;\">No small talk, no standing still.</span>
Inspection order: <span style=\"font-weight: bold;\">Floor → Table → Kitchen → Refrigerator.</span>
Check corners, thresholds, and behind sauce containers. Unseen places determine the level. A clean store is the best service. Maintain a prepared state for guests at all times.`
                },
                {
                    subtitle: "5️⃣ Sushi Bar Interaction",
                    content: `The sushi bar and the hall are one team. If the rhythm doesn't match, the service crumbles.
When delivering order sheets, be clear: <span style=\"color: #d93024; font-weight: bold;\">"Order please!"</span>
When the sushi bar calls "Table!", respond immediately with <span style=\"color: #1a73e8; font-weight: bold;\">"OK!" or "YES!"</span>
Slow responses break the flow. <span style=\"font-style: italic;\">"The sushi bar leads, and the server reacts immediately."</span>
<div style=\"border: 2px solid #1e8e3e; padding: 10px; margin: 10px 0; color: #1e8e3e; font-weight: bold; text-align: center;\">Prepared attitude + Immediate reaction + Thoughtful consideration = Guest satisfaction + Increased sales + More tips</div>`
                }
            ]
        },
        chapter4: {
            title: "Chapter 4 – Server's Respectfulness",
            sections: [
                {
                    subtitle: "1️⃣ Communication Between Servers",
                    content: `We are not alone. We work as a team. Always communicate clearly. Vague words and blurry instructions create misunderstandings.
If busy, do not endure alone; <span style=\"color: #1a73e8; font-weight: bold;\">request help immediately.</span> This is not weakness, but an action to protect the team. Take turns managing tables and support each other to maintain high-quality service.`
                },
                {
                    subtitle: "2️⃣ Mutual Consideration",
                    content: `Do not push your work onto colleagues. What you start, <span style=\"color: #1a73e8; font-weight: bold;\">finish until the end.</span> If you can't finish, always share: <span style=\"font-style: italic;\">"I'll finish this in a moment."</span>
For To-go/Delivery orders, thoroughly check sauce inclusion, sealing, and receipt attachment. Organize so other servers can see at a glance.`
                },
                {
                    subtitle: "3️⃣ Sick Leave or Time-off Request Etiquette",
                    content: `If it's difficult to come to work, <span style=\"color: #d93024; font-weight: bold;\">must call the owner directly.</span> Share in the group chat as well to request support. Submit time-off requests at least <span style=\"font-weight: bold;\">2-3 weeks</span> in advance. Sudden notifications are a huge burden on the team.
<div style=\"background-color: #f1f3f5; padding: 10px; margin-top: 15px; font-weight: bold; border-left: 5px solid #343a40;\">
📌 Respect and communication are the basics for the best service, and only a strong team makes a strong store.
</div>`
                }
            ]
        }
    }
};
