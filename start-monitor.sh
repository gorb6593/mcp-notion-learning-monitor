#!/bin/bash

# 영어 학습 모니터 시작 스크립트

echo "🚀 영어 학습 모니터링 시작!"
echo ""

cd ~/mcp-test

# 이미 실행 중인지 확인
if pgrep -f "smart-learning-monitor.js" > /dev/null; then
    echo "⚠️  이미 실행 중입니다!"
    echo ""
    echo "종료하려면: ./stop-monitor.sh"
    exit 0
fi

# 백그라운드 실행
nohup node smart-learning-monitor.js > monitor.log 2>&1 &

sleep 2

echo "✅ 모니터링 시작됨!"
echo ""
echo "📊 Notion 대시보드:"
echo "   https://notion.so/2a77ef09c55581c5bb12d0aaa9f9f633"
echo ""
echo "📝 로그 확인:"
echo "   tail -f ~/mcp-test/monitor.log"
echo ""
echo "🛑 종료:"
echo "   ./stop-monitor.sh"
echo ""
