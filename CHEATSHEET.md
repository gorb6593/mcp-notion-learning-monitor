# 🚀 MCP 영어 학습 시스템 - 치트시트

## ⚡ 빠른 명령어

### 시작
```bash
cd ~/mcp-test
./start-monitor.sh
```

### 종료
```bash
./stop-monitor.sh
```

### 로그 확인
```bash
tail -f ~/mcp-test/monitor.log
```

### 실행 중인지 확인
```bash
ps aux | grep smart-learning-monitor
```

---

## 🔗 빠른 링크

### Notion 대시보드
```
https://notion.so/2a77ef09c55581c5bb12d0aaa9f9f633
```

### 프로젝트 위치
```
~/mcp-test/
```

---

## 📋 체크리스트

### 시작하기 전:
- [ ] Mac 켜기
- [ ] 터미널 열기
- [ ] `./start-monitor.sh` 실행

### 사용 중:
- [ ] Notion 열기
- [ ] 체크박스 클릭
- [ ] 10분 대기
- [ ] AI 조언 확인

### 종료:
- [ ] `./stop-monitor.sh` 실행
- [ ] 또는 그냥 Mac 끄기

---

## 🐛 문제 해결

### 실행 안 됨?
```bash
cat .env  # 환경 변수 확인
node test-monitor.js  # 테스트
```

### AI 조언 안 나옴?
```bash
tail -f monitor.log  # 로그 확인
```

### 멈춤?
```bash
pkill -f smart-learning-monitor
./start-monitor.sh  # 재시작
```

---

## 🎯 사용 팁

1. **매일 루틴**
   - 아침: `./start-monitor.sh`
   - 저녁: `./stop-monitor.sh`

2. **효과적인 사용**
   - 한 번에 여러 개 체크 OK
   - 10분 후 자동 분석됨
   - 균형잡힌 학습 추천

3. **백그라운드 실행**
   - 시작 후 터미널 최소화 가능
   - Mac 사용 중 자동 작동
   - 절전모드는 NO!

---

## 📞 빠른 도움말

### 더 자세한 정보:
- `START-HERE.md` - 빠른 시작
- `README-SMART-MONITOR.md` - 상세 가이드
- `MCP-FINAL-SUMMARY.md` - 전체 정리

### 프로젝트 폴더:
```bash
cd ~/mcp-test
ls -la
```

---

**간단하죠?** 😊

시작: `./start-monitor.sh`
사용: Notion 체크
종료: `./stop-monitor.sh`

**끝!** 🎉
