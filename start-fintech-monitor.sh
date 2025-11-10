#!/bin/bash

# 금융권 시니어 개발자 학습 모니터 시작 스크립트

echo "🏦 금융권 시니어 개발자 학습 모니터링 시작!"
echo ""

cd ~/mcp-test

# 이미 실행 중인지 확인
if pgrep -f "fintech-learning-monitor.js" > /dev/null; then
    echo "⚠️  이미 실행 중입니다!"
    echo ""
    echo "종료하려면: pkill -f 'fintech-learning-monitor.js'"
    exit 0
fi

# 환경 변수 설정
export DASHBOARD_ID=$(grep FINTECH_DASHBOARD_ID .env | cut -d'=' -f2)

# 백그라운드 실행
nohup node fintech-learning-monitor.js > fintech-monitor.log 2>&1 &

sleep 2

echo "✅ 금융권 학습 모니터링 시작됨!"
echo ""
echo "📊 Notion 대시보드:"
echo "   https://notion.so/2a77ef09c55581bb892cee127f536595"
echo ""
echo "📝 로그 확인:"
echo "   tail -f ~/mcp-test/fintech-monitor.log"
echo ""
echo "🛑 종료:"
echo "   pkill -f 'fintech-learning-monitor.js'"
echo ""
echo "💡 학습 카테고리:"
echo "   ☕ Core Java/Spring 심화"
echo "   💰 금융 도메인 지식"
echo "   🔒 보안 & 규제 준수"
echo "   💾 트랜잭션 & 정합성"
echo "   🏗️ 레거시 시스템 통합"
echo "   ⚡ 고가용성 & 대용량"
echo "   📊 감사 추적 & 컴플라이언스"
echo ""
echo "🎯 금융권 개발자의 목표:"
echo "   \"정확성 > 속도, 보안 First, 규제 준수\""
echo ""
