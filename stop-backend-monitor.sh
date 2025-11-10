#!/bin/bash

# 백엔드 학습 모니터 종료 스크립트

echo "🛑 백엔드 학습 모니터링 종료 중..."
echo ""

if pgrep -f "backend-learning-monitor.js" > /dev/null; then
    pkill -f "backend-learning-monitor.js"

    sleep 1

    echo "✅ 모니터링 종료됨!"
    echo ""
    echo "📊 오늘의 학습 로그:"
    echo ""
    tail -20 ~/mcp-test/backend-monitor.log
    echo ""
else
    echo "⚠️  실행 중인 모니터링이 없습니다."
fi
