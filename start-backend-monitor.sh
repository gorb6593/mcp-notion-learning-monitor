#!/bin/bash

# 백엔드 학습 모니터 시작 스크립트

echo "🚀 백엔드 학습 모니터링 시작!"
echo ""

cd ~/mcp-test

# 이미 실행 중인지 확인
if pgrep -f "backend-learning-monitor.js" > /dev/null; then
    echo "⚠️  이미 실행 중입니다!"
    echo ""
    echo "종료하려면: ./stop-backend-monitor.sh"
    exit 0
fi

# 백그라운드 실행
nohup node backend-learning-monitor.js > backend-monitor.log 2>&1 &

sleep 2

echo "✅ 백엔드 학습 모니터링 시작됨!"
echo ""
echo "📊 Notion 대시보드:"
echo "   $(grep BACKEND_DASHBOARD_ID .env | cut -d'=' -f2 | sed 's/\(.*\)/https:\/\/notion.so\/\1/' | tr -d '-')"
echo ""
echo "📝 로그 확인:"
echo "   tail -f ~/mcp-test/backend-monitor.log"
echo ""
echo "🛑 종료:"
echo "   ./stop-backend-monitor.sh"
echo ""
