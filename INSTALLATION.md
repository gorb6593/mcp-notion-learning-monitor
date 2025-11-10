# 🚀 다른 PC에서 설치하기

## 📋 사전 준비

1. **Node.js 설치** (v16 이상)
   ```bash
   node --version  # 확인
   ```

2. **Git 설치**
   ```bash
   git --version  # 확인
   ```

---

## 📦 1단계: 프로젝트 클론

```bash
cd ~
git clone <your-repository-url> mcp-test
cd mcp-test
```

---

## 🔑 2단계: Notion API 키 발급

### **Notion Integration 생성:**

1. https://www.notion.so/my-integrations 접속
2. "+ New integration" 클릭
3. 이름: "MCP Learning Monitor" 입력
4. "Submit" 클릭
5. **API Key 복사** (ntn_으로 시작)

### **Notion 페이지와 연결:**

1. Notion에서 새 페이지 생성 (예: "학습 관리")
2. 페이지 우측 상단 "..." → "Connections" 클릭
3. 방금 만든 Integration 선택
4. **페이지 URL에서 ID 추출:**
   ```
   https://notion.so/2a77ef09-c555-80f0-bc47-c78f696808dd
                    ↑ 이 부분이 NOTION_PAGE_ID
   ```

---

## ⚙️ 3단계: 환경 변수 설정

```bash
# .env.example을 .env로 복사
cp .env.example .env

# .env 파일 편집
nano .env  # 또는 vi, code 등
```

**.env 파일 내용:**
```bash
# Notion API
NOTION_API_KEY=ntn_여기에_발급받은_키_붙여넣기

# Notion 페이지 ID
NOTION_PAGE_ID=여기에_페이지_ID_붙여넣기

# 나머지는 비워두기 (자동 생성됨)
NOTION_DASHBOARD_ID=
BACKEND_DASHBOARD_ID=
SENIOR_DASHBOARD_ID=
FINTECH_DASHBOARD_ID=
```

**저장:** `Ctrl+O` → `Enter` → `Ctrl+X`

---

## 📚 4단계: 의존성 설치

```bash
npm install
```

설치되는 패키지:
- `@notionhq/client` - Notion API 클라이언트
- `dotenv` - 환경 변수 로드

---

## 🎯 5단계: 대시보드 생성

### **선택 1: 영어 학습**
```bash
node setup-dashboard.js
```

### **선택 2: 백엔드 학습**
```bash
node setup-backend-dashboard.js
```

### **선택 3: 시니어 Java/Spring**
```bash
node setup-senior-backend-dashboard.js
```

### **선택 4: 금융권 개발자**
```bash
node setup-fintech-dashboard.js
```

**결과:**
- Notion에 대시보드 자동 생성
- `.env` 파일에 Dashboard ID 자동 추가
- URL 출력됨

---

## 🏃 6단계: 모니터링 시작

### **영어 학습:**
```bash
./start-monitor.sh
```

### **백엔드 학습:**
```bash
./start-backend-monitor.sh
```

### **시니어 Java/Spring:**
```bash
./start-senior-monitor.sh
```

### **금융권 개발자:**
```bash
./start-fintech-monitor.sh
```

---

## ✅ 7단계: 확인

### **1. 로그 확인:**
```bash
tail -f monitor.log
# 또는
tail -f backend-monitor.log
# 또는
tail -f senior-monitor.log
# 또는
tail -f fintech-monitor.log
```

### **2. Notion 열기:**
출력된 URL로 접속하여 대시보드 확인

### **3. 테스트:**
- Notion에서 체크리스트 하나 체크
- 10분 후 AI 조언 추가되는지 확인

---

## 🛑 종료하기

```bash
# 영어
./stop-monitor.sh

# 백엔드
./stop-backend-monitor.sh

# 시니어 (프로세스 직접 종료)
pkill -f 'backend-learning-monitor.js'

# 금융권 (프로세스 직접 종료)
pkill -f 'fintech-learning-monitor.js'
```

---

## ⚠️ 문제 해결

### **Q1: "NOTION_API_KEY is not defined"**
```bash
# .env 파일이 있는지 확인
ls -la .env

# .env 내용 확인
cat .env

# API 키가 제대로 입력되었는지 확인
```

### **Q2: "Could not find database"**
- Notion Integration이 페이지와 연결되었는지 확인
- 페이지 → "..." → "Connections"에서 Integration 추가

### **Q3: "Permission denied: ./start-monitor.sh"**
```bash
chmod +x *.sh
```

### **Q4: 모니터가 실행 중인지 확인**
```bash
ps aux | grep monitor
```

---

## 📝 여러 PC에서 사용하기

### **PC-A (원본):**
```bash
cd ~/mcp-test
git add .
git commit -m "Update learning progress"
git push
```

### **PC-B (다른 PC):**
```bash
cd ~/mcp-test
git pull

# .env는 각 PC마다 별도로 설정!
# (이미 설정되어 있다면 git pull해도 덮어씌워지지 않음)
```

### **⚠️ 중요:**
- `.env` 파일은 **PC마다 별도로 설정**
- Dashboard ID는 공유되므로 같은 Notion 페이지 사용
- API Key는 **절대 Git에 커밋하지 않기**

---

## 🎉 완료!

이제 다른 PC에서도 같은 학습 시스템을 사용할 수 있습니다!

**Notion 대시보드는 공유되므로:**
- 집 PC에서 체크 → 회사 PC에서도 보임
- 학습 진행 상황 동기화됨
- AI 조언도 공유됨

**Happy Learning!** 🚀
