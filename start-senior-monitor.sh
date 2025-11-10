#!/bin/bash

# 시니어 백엔드 개발자 학습 모니터 시작 스크립트

echo "🎯 시니어 Java/Spring 학습 모니터링 시작!"
echo ""

cd ~/mcp-test

# 이미 실행 중인지 확인
if pgrep -f "senior-learning-monitor.js" > /dev/null; then
    echo "⚠️  이미 실행 중입니다!"
    echo ""
    echo "종료하려면: ./stop-senior-monitor.sh"
    exit 0
fi

# 환경 변수 설정
export DASHBOARD_ID=$(grep SENIOR_DASHBOARD_ID .env | cut -d'=' -f2)

# 백그라운드 실행
nohup node backend-learning-monitor.js > senior-monitor.log 2>&1 &

sleep 2

echo "✅ 시니어 학습 모니터링 시작됨!"
echo ""
echo "📊 Notion 대시보드:"
echo "   https://notion.so/2a77ef09c555810ab95fdddc8d5f554c"
echo ""
echo "📝 로그 확인:"
echo "   tail -f ~/mcp-test/senior-monitor.log"
echo ""
echo "🛑 종료:"
echo "   ./stop-senior-monitor.sh"
echo ""
echo "💡 학습 카테고리:"
echo "   ☕ Core Java/JVM"
echo "   🍃 Spring 내부 동작"
echo "   💾 DB/JPA 최적화"
echo "   🏗️ 시스템 설계"
echo "   ⚡ 성능/장애 대응"
echo ""
