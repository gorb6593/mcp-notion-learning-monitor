# Notion API 설정 가이드

## 1️⃣ Notion Integration 생성

### 1. Notion Integrations 페이지 접속
https://www.notion.so/my-integrations

### 2. "New integration" 클릭

### 3. 정보 입력
- **Name:** MCP Automation (아무거나)
- **Associated workspace:** 본인 워크스페이스 선택
- **Type:** Internal

### 4. "Submit" 클릭

### 5. API Key 복사
- `secret_...` 형태의 키가 생성됨
- 이 키를 안전하게 보관!

---

## 2️⃣ Notion 페이지 준비

### 1. 새 페이지 만들기
Notion에서 새 페이지 생성:
- 이름: "MCP 보고서" (아무거나)

### 2. Integration 연결
- 페이지 우측 상단 `...` (점 3개) 클릭
- "Add connections" 선택
- 방금 만든 Integration (MCP Automation) 선택
- "Confirm" 클릭

### 3. Page ID 복사
브라우저 URL에서 Page ID 확인:

```
https://www.notion.so/My-Page-1234567890abcdef?...
                              ^^^^^^^^^^^^^^^^
                              이 부분이 Page ID
```

또는:

```
https://notion.so/workspace/Page-Title-1234567890abcdef1234567890abcdef
                                      ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                                      이 부분 전체가 Page ID
```

**Page ID 형태:**
- 32자 길이
- 숫자와 알파벳 조합
- 예: `1234567890abcdef1234567890abcdef`

---

## 3️⃣ 환경 변수 설정

```bash
# ~/mcp-test/.env 파일 생성
cd ~/mcp-test

cat > .env << 'EOF'
# Notion API
NOTION_API_KEY=secret_your_key_here
NOTION_PAGE_ID=your_page_id_here

# Anthropic API (이미 있으면 추가하지 않아도 됨)
ANTHROPIC_API_KEY=your_anthropic_key_here
EOF
```

---

## 4️⃣ 확인 사항

✅ Notion Integration 생성 완료
✅ API Key 발급 완료
✅ Notion 페이지에 Integration 연결 완료
✅ Page ID 확인 완료
✅ .env 파일에 저장 완료

---

## 🚨 문제 해결

### "Integration not found" 오류
→ 페이지에 Integration 연결 확인

### "Unauthorized" 오류
→ API Key가 올바른지 확인

### Page ID를 모르겠어요
→ 페이지 URL 전체를 복사해서 보내주세요!

---

**다음 단계:** Notion MCP 서버 만들기!
