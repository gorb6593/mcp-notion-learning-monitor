#!/bin/bash

echo "🚀 MCP 서버 빠른 시작"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 현재 위치 확인
cd ~/mcp-test

# 1. 파일 확인
echo "📁 1. 설치된 MCP 서버 확인..."
if [ -f "excel-server.js" ] && [ -f "productivity-server.js" ] && [ -f "simple-server.js" ]; then
  echo "   ✅ 모든 서버 파일 존재"
else
  echo "   ❌ 서버 파일 누락!"
  exit 1
fi

# 2. Node 확인
echo ""
echo "🔧 2. Node.js 확인..."
if command -v node &> /dev/null; then
  NODE_VERSION=$(node --version)
  echo "   ✅ Node.js $NODE_VERSION"
else
  echo "   ❌ Node.js가 설치되지 않았습니다!"
  exit 1
fi

# 3. 의존성 확인
echo ""
echo "📦 3. 패키지 확인..."
if [ -d "node_modules" ]; then
  echo "   ✅ 패키지 설치됨"
else
  echo "   ⚠️  패키지 설치 중..."
  npm install --silent
  echo "   ✅ 설치 완료"
fi

# 4. 설정 파일 확인
echo ""
echo "⚙️  4. Claude Desktop 설정 확인..."
if [ -f ~/.claude/claude_desktop_config.json ]; then
  echo "   ✅ 설정 파일 존재"
  echo ""
  echo "   등록된 서버:"
  cat ~/.claude/claude_desktop_config.json | grep "\"" | grep -v "{" | grep -v "}" | grep -v "mcpServers"
else
  echo "   ⚠️  설정 파일 없음 - Claude Desktop에서 MCP를 사용하려면 설정 필요"
fi

# 5. 테스트 실행 옵션
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ 모든 준비 완료!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 사용 방법:"
echo ""
echo "1️⃣  Claude Desktop 사용:"
echo "   open -a Claude"
echo "   → '현재 시간 알려줘' 또는 'Excel 만들어줘'"
echo ""
echo "2️⃣  직접 테스트:"
echo "   node test-excel.js         # Excel 테스트"
echo "   node test-productivity.js  # 생산성 도구 테스트"
echo "   node test-client.js        # 시간/계산 테스트"
echo ""
echo "3️⃣  README 보기:"
echo "   cat README.md"
echo ""

# 인터랙티브 메뉴
read -p "테스트를 실행하시겠습니까? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
  echo ""
  echo "🧪 Excel MCP 테스트 실행..."
  node test-excel.js
fi
