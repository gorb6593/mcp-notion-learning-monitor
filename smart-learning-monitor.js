#!/usr/bin/env node

/**
 * 실시간 반응형 영어 학습 모니터
 * 10분마다 Notion 체크리스트를 확인하고 AI 조언을 자동 추가
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DASHBOARD_ID = process.env.NOTION_DASHBOARD_ID;
const CHECK_INTERVAL = 10 * 60 * 1000; // 10분 (밀리초)

// 학습 데이터 저장
let learningData = {
  listening: { completed: [], totalMinutes: 0 },
  grammar: { completed: [], totalMinutes: 0 },
  vocabulary: { completed: [], totalMinutes: 0 },
  speaking: { completed: [], totalMinutes: 0 },
  reading: { completed: [], totalMinutes: 0 }
};

// 이전 체크 상태 저장
let previousCheckState = {};

class SmartLearningMonitor {
  constructor() {
    this.isRunning = false;
    this.checkCount = 0;
  }

  async start() {
    console.log("🚀 실시간 반응형 영어 학습 모니터 시작!");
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
      // 1. Notion 페이지의 모든 블록 가져오기
      const blocks = await this.getAllBlocks(DASHBOARD_ID);

      // 2. 체크리스트 항목 추출
      const todoBlocks = blocks.filter(block => block.type === 'to_do');

      if (todoBlocks.length === 0) {
        console.log("⚠️  체크리스트를 찾을 수 없습니다.");
        return;
      }

      console.log(`📋 총 ${todoBlocks.length}개 체크리스트 발견`);

      // 3. 새로 체크된 항목 감지
      const newlyCompleted = [];

      todoBlocks.forEach(block => {
        const blockId = block.id;
        const isChecked = block.to_do.checked;
        const text = block.to_do.rich_text[0]?.plain_text || "";

        // 이전에 체크되지 않았는데 지금 체크된 경우
        if (isChecked && !previousCheckState[blockId]) {
          newlyCompleted.push({ id: blockId, text });
          console.log(`   ✅ 새로 완료: "${text}"`);
        }

        // 현재 상태 저장
        previousCheckState[blockId] = isChecked;
      });

      // 4. 학습 데이터 업데이트
      if (newlyCompleted.length > 0) {
        console.log(`\n🎯 ${newlyCompleted.length}개 항목이 새로 완료되었습니다!`);

        newlyCompleted.forEach(item => {
          this.updateLearningData(item.text);
        });

        // 5. AI 분석 실행
        console.log("\n🤖 AI 분석 중...");
        const analysis = this.analyzeLearningPattern();

        // 6. Notion에 조언 추가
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

    // 시간 추출 (예: "15분", "20분")
    const minuteMatch = text.match(/(\d+)분/);
    const minutes = minuteMatch ? parseInt(minuteMatch[1]) : 15; // 기본값 15분

    if (text.includes('듣기') || text.includes('listening') || text.includes('ted') || text.includes('팟캐스트') || text.includes('뉴스')) {
      learningData.listening.completed.push(taskText);
      learningData.listening.totalMinutes += minutes;
    } else if (text.includes('문법') || text.includes('grammar')) {
      learningData.grammar.completed.push(taskText);
      learningData.grammar.totalMinutes += minutes;
    } else if (text.includes('어휘') || text.includes('vocabulary') || text.includes('단어')) {
      learningData.vocabulary.completed.push(taskText);
      learningData.vocabulary.totalMinutes += minutes;
    } else if (text.includes('말하기') || text.includes('speaking') || text.includes('쉐도잉') || text.includes('일기')) {
      learningData.speaking.completed.push(taskText);
      learningData.speaking.totalMinutes += minutes;
    } else if (text.includes('독해') || text.includes('reading') || text.includes('읽기') || text.includes('기사') || text.includes('소설')) {
      learningData.reading.completed.push(taskText);
      learningData.reading.totalMinutes += minutes;
    }
  }

  analyzeLearningPattern() {
    const totalMinutes =
      learningData.listening.totalMinutes +
      learningData.grammar.totalMinutes +
      learningData.vocabulary.totalMinutes +
      learningData.speaking.totalMinutes +
      learningData.reading.totalMinutes;

    const analysis = {
      shouldAddAdvice: false,
      totalMinutes,
      strengths: [],
      weaknesses: [],
      recommendations: [],
      progress: {}
    };

    // 진도 계산
    analysis.progress = {
      listening: learningData.listening.totalMinutes,
      grammar: learningData.grammar.totalMinutes,
      vocabulary: learningData.vocabulary.totalMinutes,
      speaking: learningData.speaking.totalMinutes,
      reading: learningData.reading.totalMinutes
    };

    // 강점과 약점 분석
    const categories = [
      { name: '듣기', key: 'listening', emoji: '🎧' },
      { name: '문법', key: 'grammar', emoji: '📖' },
      { name: '어휘', key: 'vocabulary', emoji: '📚' },
      { name: '말하기', key: 'speaking', emoji: '🗣️' },
      { name: '독해', key: 'reading', emoji: '📰' }
    ];

    let maxMinutes = 0;
    let minMinutes = Infinity;
    let maxCategory = null;
    let minCategory = null;

    categories.forEach(cat => {
      const minutes = learningData[cat.key].totalMinutes;
      if (minutes > maxMinutes) {
        maxMinutes = minutes;
        maxCategory = cat;
      }
      if (minutes < minMinutes && minutes >= 0) {
        minMinutes = minutes;
        minCategory = cat;
      }
    });

    // 강점
    if (maxCategory && maxMinutes > 0) {
      analysis.strengths.push(`${maxCategory.emoji} ${maxCategory.name} (${maxMinutes}분)`);
    }

    // 약점 (0분이거나 평균보다 많이 적은 경우)
    const avgMinutes = totalMinutes / 5;
    categories.forEach(cat => {
      const minutes = learningData[cat.key].totalMinutes;
      if (minutes === 0) {
        analysis.weaknesses.push(`${cat.emoji} ${cat.name} (아직 안 함)`);
      } else if (minutes < avgMinutes * 0.5 && totalMinutes > 30) {
        analysis.weaknesses.push(`${cat.emoji} ${cat.name} (${minutes}분 - 부족)`);
      }
    });

    // 추천사항 생성
    if (analysis.weaknesses.length > 0) {
      analysis.shouldAddAdvice = true;

      analysis.weaknesses.forEach(weakness => {
        if (weakness.includes('듣기')) {
          analysis.recommendations.push("TED Talks나 영어 팟캐스트 듣기를 추천합니다 (15분)");
        } else if (weakness.includes('문법')) {
          analysis.recommendations.push("영어 문법 학습이 필요합니다 (20분)");
        } else if (weakness.includes('어휘')) {
          analysis.recommendations.push("새로운 단어 20개 암기를 시작해보세요");
        } else if (weakness.includes('말하기')) {
          analysis.recommendations.push("쉐도잉 연습으로 말하기를 강화하세요 (15분)");
        } else if (weakness.includes('독해')) {
          analysis.recommendations.push("영어 기사나 소설 읽기를 추천합니다 (20분)");
        }
      });
    } else if (totalMinutes >= 60) {
      analysis.shouldAddAdvice = true;
      analysis.recommendations.push("균형잡힌 학습을 하고 있습니다! 계속 이대로 진행하세요! 🎉");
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

    // 현재 진도
    blocks.push({
      object: "block",
      type: "heading_3",
      heading_3: {
        rich_text: [{ type: "text", text: { content: "📊 현재 진도" } }]
      }
    });

    const progressText = `🎧 듣기: ${analysis.progress.listening}분
📖 문법: ${analysis.progress.grammar}분
📚 어휘: ${analysis.progress.vocabulary}분
🗣️ 말하기: ${analysis.progress.speaking}분
📰 독해: ${analysis.progress.reading}분

📈 총 학습 시간: ${analysis.totalMinutes}분`;

    blocks.push({
      object: "block",
      type: "paragraph",
      paragraph: {
        rich_text: [{ type: "text", text: { content: progressText } }]
      }
    });

    // 강점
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

    // 약점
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

    // 추천사항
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

    // Notion에 블록 추가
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
    console.log(`   🎧 듣기: ${learningData.listening.totalMinutes}분`);
    console.log(`   📖 문법: ${learningData.grammar.totalMinutes}분`);
    console.log(`   📚 어휘: ${learningData.vocabulary.totalMinutes}분`);
    console.log(`   🗣️ 말하기: ${learningData.speaking.totalMinutes}분`);
    console.log(`   📰 독해: ${learningData.reading.totalMinutes}분`);

    const total =
      learningData.listening.totalMinutes +
      learningData.grammar.totalMinutes +
      learningData.vocabulary.totalMinutes +
      learningData.speaking.totalMinutes +
      learningData.reading.totalMinutes;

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

// 실행
async function main() {
  if (!DASHBOARD_ID) {
    console.error("❌ NOTION_DASHBOARD_ID가 설정되지 않았습니다!");
    console.log("먼저 'node setup-notion-dashboard.js'를 실행하세요.");
    process.exit(1);
  }

  const monitor = new SmartLearningMonitor();

  // Ctrl+C 처리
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
