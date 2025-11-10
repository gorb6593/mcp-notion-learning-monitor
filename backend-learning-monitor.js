#!/usr/bin/env node

/**
 * 실시간 반응형 백엔드 학습 모니터
 * 10분마다 Notion 체크리스트를 확인하고 AI 조언을 자동 추가
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DASHBOARD_ID = process.env.BACKEND_DASHBOARD_ID;
const CHECK_INTERVAL = 10 * 60 * 1000; // 10분

// 학습 데이터 저장
let learningData = {
  api: { completed: [], totalMinutes: 0 },
  database: { completed: [], totalMinutes: 0 },
  architecture: { completed: [], totalMinutes: 0 },
  devops: { completed: [], totalMinutes: 0 },
  frontend: { completed: [], totalMinutes: 0 }
};

// 이전 체크 상태 저장
let previousCheckState = {};

class BackendLearningMonitor {
  constructor() {
    this.isRunning = false;
    this.checkCount = 0;
  }

  async start() {
    console.log("🚀 실시간 반응형 백엔드 학습 모니터 시작!");
    console.log("━".repeat(60));
    console.log(`📊 대시보드 ID: ${DASHBOARD_ID}`);
    console.log(`⏱️  체크 주기: 10분`);
    console.log(`🔗 Notion: https://notion.so/${DASHBOARD_ID.replace(/-/g, '')}`);
    console.log("━".repeat(60));
    console.log("\n💡 Notion에서 체크리스트를 체크하면 자동으로 분석합니다!");
    console.log("   Ctrl+C를 눌러 종료할 수 있습니다.\n");

    this.isRunning = true;

    // 즉시 첫 체크 실행
    await this.checkAndAnalyze();

    // 10분마다 반복 실행
    this.intervalId = setInterval(async () => {
      if (this.isRunning) {
        await this.checkAndAnalyze();
      }
    }, CHECK_INTERVAL);
  }

  async checkAndAnalyze() {
    this.checkCount++;
    const now = new Date().toLocaleTimeString('ko-KR');

    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔍 [${now}] 체크 #${this.checkCount} 시작...`);
    console.log(`${"=".repeat(60)}\n`);

    try {
      const blocks = await this.getAllBlocks(DASHBOARD_ID);
      const todoBlocks = blocks.filter(block => block.type === 'to_do');

      if (todoBlocks.length === 0) {
        console.log("⚠️  체크리스트를 찾을 수 없습니다.");
        return;
      }

      console.log(`📋 총 ${todoBlocks.length}개 체크리스트 발견`);

      const newlyCompleted = [];

      todoBlocks.forEach(block => {
        const blockId = block.id;
        const isChecked = block.to_do.checked;
        const text = block.to_do.rich_text[0]?.plain_text || "";

        if (isChecked && !previousCheckState[blockId]) {
          newlyCompleted.push({ id: blockId, text });
          console.log(`   ✅ 새로 완료: "${text}"`);
        }

        previousCheckState[blockId] = isChecked;
      });

      if (newlyCompleted.length > 0) {
        console.log(`\n🎯 ${newlyCompleted.length}개 항목이 새로 완료되었습니다!`);

        newlyCompleted.forEach(item => {
          this.updateLearningData(item.text);
        });

        console.log("\n🤖 AI 분석 중...");
        const analysis = this.analyzeLearningPattern();

        if (analysis.shouldAddAdvice) {
          await this.addAdviceToNotion(analysis);
        }

      } else {
        console.log("📊 변경 사항 없음");
        this.displayCurrentStats();
      }

    } catch (error) {
      console.error("❌ 오류:", error.message);
    }
  }

  async getAllBlocks(blockId) {
    let blocks = [];
    let hasMore = true;
    let startCursor = undefined;

    while (hasMore) {
      const response = await notion.blocks.children.list({
        block_id: blockId,
        start_cursor: startCursor
      });

      blocks = blocks.concat(response.results);
      hasMore = response.has_more;
      startCursor = response.next_cursor;
    }

    return blocks;
  }

  updateLearningData(taskText) {
    const text = taskText.toLowerCase();

    const minuteMatch = text.match(/(\d+)분/);
    const minutes = minuteMatch ? parseInt(minuteMatch[1]) : 20;

    if (text.includes('api') || text.includes('rest') || text.includes('graphql') || text.includes('인증') || text.includes('인가')) {
      learningData.api.completed.push(taskText);
      learningData.api.totalMinutes += minutes;
    } else if (text.includes('데이터베이스') || text.includes('database') || text.includes('sql') || text.includes('nosql') || text.includes('mongodb')) {
      learningData.database.completed.push(taskText);
      learningData.database.totalMinutes += minutes;
    } else if (text.includes('아키텍처') || text.includes('architecture') || text.includes('마이크로서비스') || text.includes('디자인 패턴') || text.includes('ddd')) {
      learningData.architecture.completed.push(taskText);
      learningData.architecture.totalMinutes += minutes;
    } else if (text.includes('devops') || text.includes('docker') || text.includes('kubernetes') || text.includes('ci/cd') || text.includes('배포')) {
      learningData.devops.completed.push(taskText);
      learningData.devops.totalMinutes += minutes;
    } else if (text.includes('프론트') || text.includes('frontend') || text.includes('react') || text.includes('next') || text.includes('상태 관리')) {
      learningData.frontend.completed.push(taskText);
      learningData.frontend.totalMinutes += minutes;
    }
  }

  analyzeLearningPattern() {
    const totalMinutes =
      learningData.api.totalMinutes +
      learningData.database.totalMinutes +
      learningData.architecture.totalMinutes +
      learningData.devops.totalMinutes +
      learningData.frontend.totalMinutes;

    const analysis = {
      shouldAddAdvice: false,
      totalMinutes,
      strengths: [],
      weaknesses: [],
      recommendations: [],
      progress: {}
    };

    analysis.progress = {
      api: learningData.api.totalMinutes,
      database: learningData.database.totalMinutes,
      architecture: learningData.architecture.totalMinutes,
      devops: learningData.devops.totalMinutes,
      frontend: learningData.frontend.totalMinutes
    };

    const categories = [
      { name: 'API 개발', key: 'api', emoji: '🔌' },
      { name: '데이터베이스', key: 'database', emoji: '💾' },
      { name: '아키텍처', key: 'architecture', emoji: '🏗️' },
      { name: 'DevOps', key: 'devops', emoji: '⚙️' },
      { name: '프론트엔드', key: 'frontend', emoji: '🎨' }
    ];

    let maxMinutes = 0;
    let maxCategory = null;

    categories.forEach(cat => {
      const minutes = learningData[cat.key].totalMinutes;
      if (minutes > maxMinutes) {
        maxMinutes = minutes;
        maxCategory = cat;
      }
    });

    if (maxCategory && maxMinutes > 0) {
      analysis.strengths.push(`${maxCategory.emoji} ${maxCategory.name} (${maxMinutes}분)`);
    }

    const avgMinutes = totalMinutes / 5;
    categories.forEach(cat => {
      const minutes = learningData[cat.key].totalMinutes;
      if (minutes === 0) {
        analysis.weaknesses.push(`${cat.emoji} ${cat.name} (아직 안 함)`);
      } else if (minutes < avgMinutes * 0.5 && totalMinutes > 60) {
        analysis.weaknesses.push(`${cat.emoji} ${cat.name} (${minutes}분 - 부족)`);
      }
    });

    if (analysis.weaknesses.length > 0) {
      analysis.shouldAddAdvice = true;

      analysis.weaknesses.forEach(weakness => {
        if (weakness.includes('API')) {
          analysis.recommendations.push("REST API 설계 및 구현 실습을 추천합니다 (30분)");
        } else if (weakness.includes('데이터베이스')) {
          analysis.recommendations.push("SQL 쿼리 최적화 학습이 필요합니다 (30분)");
        } else if (weakness.includes('아키텍처')) {
          analysis.recommendations.push("마이크로서비스 패턴이나 클린 아키텍처 공부를 시작해보세요 (40분)");
        } else if (weakness.includes('DevOps')) {
          analysis.recommendations.push("Docker 컨테이너 실습으로 DevOps를 강화하세요 (30분)");
        } else if (weakness.includes('프론트')) {
          analysis.recommendations.push("React/Next.js 컴포넌트 개발을 추가해보세요 (30분)");
        }
      });
    } else if (totalMinutes >= 120) {
      analysis.shouldAddAdvice = true;
      analysis.recommendations.push("풀스택 개발자로 균형잡힌 학습을 하고 있습니다! 계속 진행하세요! 🎉");
    }

    return analysis;
  }

  async addAdviceToNotion(analysis) {
    console.log("\n📝 Notion에 AI 조언 추가 중...");

    const now = new Date().toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit'
    });

    const blocks = [
      {
        object: "block",
        type: "divider",
        divider: {}
      },
      {
        object: "block",
        type: "callout",
        callout: {
          rich_text: [
            {
              type: "text",
              text: {
                content: `AI 분석 완료 - ${now}`
              },
              annotations: { bold: true }
            }
          ],
          icon: { emoji: "🤖" },
          color: "blue_background"
        }
      }
    ];

    blocks.push({
      object: "block",
      type: "heading_3",
      heading_3: {
        rich_text: [{ type: "text", text: { content: "📊 현재 진도" } }]
      }
    });

    const progressText = `🔌 API 개발: ${analysis.progress.api}분
💾 데이터베이스: ${analysis.progress.database}분
🏗️ 아키텍처: ${analysis.progress.architecture}분
⚙️ DevOps: ${analysis.progress.devops}분
🎨 프론트엔드: ${analysis.progress.frontend}분

📈 총 학습 시간: ${analysis.totalMinutes}분`;

    blocks.push({
      object: "block",
      type: "paragraph",
      paragraph: {
        rich_text: [{ type: "text", text: { content: progressText } }]
      }
    });

    if (analysis.strengths.length > 0) {
      blocks.push({
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [{ type: "text", text: { content: "💪 잘하고 있는 부분" } }],
          color: "green"
        }
      });

      analysis.strengths.forEach(strength => {
        blocks.push({
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{ type: "text", text: { content: `✅ ${strength}` } }]
          }
        });
      });
    }

    if (analysis.weaknesses.length > 0) {
      blocks.push({
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [{ type: "text", text: { content: "⚠️ 보완이 필요한 부분" } }],
          color: "orange"
        }
      });

      analysis.weaknesses.forEach(weakness => {
        blocks.push({
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{ type: "text", text: { content: weakness } }]
          }
        });
      });
    }

    if (analysis.recommendations.length > 0) {
      blocks.push({
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [{ type: "text", text: { content: "💡 AI 추천사항" } }],
          color: "purple"
        }
      });

      analysis.recommendations.forEach((rec, idx) => {
        blocks.push({
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{ type: "text", text: { content: `${idx + 1}. ${rec}` } }]
          }
        });
      });
    }

    try {
      await notion.blocks.children.append({
        block_id: DASHBOARD_ID,
        children: blocks
      });

      console.log("✅ AI 조언이 Notion에 추가되었습니다!");
      console.log(`🔗 확인: https://notion.so/${DASHBOARD_ID.replace(/-/g, '')}`);
    } catch (error) {
      console.error("❌ Notion 업데이트 실패:", error.message);
    }
  }

  displayCurrentStats() {
    console.log("\n📊 현재 학습 통계:");
    console.log(`   🔌 API 개발: ${learningData.api.totalMinutes}분`);
    console.log(`   💾 데이터베이스: ${learningData.database.totalMinutes}분`);
    console.log(`   🏗️ 아키텍처: ${learningData.architecture.totalMinutes}분`);
    console.log(`   ⚙️ DevOps: ${learningData.devops.totalMinutes}분`);
    console.log(`   🎨 프론트엔드: ${learningData.frontend.totalMinutes}분`);

    const total =
      learningData.api.totalMinutes +
      learningData.database.totalMinutes +
      learningData.architecture.totalMinutes +
      learningData.devops.totalMinutes +
      learningData.frontend.totalMinutes;

    console.log(`\n   📈 총: ${total}분`);
  }

  stop() {
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    console.log("\n\n🛑 모니터링 중지됨");
    console.log("━".repeat(60));
    this.displayCurrentStats();
    console.log("\n👋 프로그램을 종료합니다.");
  }
}

async function main() {
  if (!DASHBOARD_ID) {
    console.error("❌ BACKEND_DASHBOARD_ID가 설정되지 않았습니다!");
    console.log("먼저 'node setup-backend-dashboard.js'를 실행하세요.");
    process.exit(1);
  }

  const monitor = new BackendLearningMonitor();

  process.on('SIGINT', () => {
    monitor.stop();
    process.exit(0);
  });

  await monitor.start();
}

main().catch(error => {
  console.error("❌ 오류:", error);
  process.exit(1);
});
