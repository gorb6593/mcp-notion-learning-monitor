#!/usr/bin/env node

/**
 * 🏦 금융권 시니어 개발자 학습 모니터
 *
 * 10분마다 Notion 체크리스트 확인 → 금융권 관점 분석 → 맞춤 조언
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DASHBOARD_ID = process.env.FINTECH_DASHBOARD_ID;

// 학습 데이터 저장
let learningData = {
  coreJava: { time: 0, items: [] },
  financeDomain: { time: 0, items: [] },
  security: { time: 0, items: [] },
  transaction: { time: 0, items: [] },
  legacy: { time: 0, items: [] },
  highAvailability: { time: 0, items: [] },
  audit: { time: 0, items: [] },
  lastChecked: new Date().toISOString()
};

let previousChecklistState = {};

console.log("🏦 금융권 시니어 개발자 학습 모니터 시작!");
console.log(`   대시보드 ID: ${DASHBOARD_ID}`);
console.log(`   체크 주기: 10분\n`);

// 10분마다 실행
setInterval(async () => {
  try {
    await updateLearningData();
  } catch (error) {
    console.error("❌ 오류:", error.message);
  }
}, 10 * 60 * 1000); // 10분

// 초기 실행
updateLearningData();

async function updateLearningData() {
  console.log(`[${new Date().toLocaleTimeString('ko-KR')}] 체크리스트 확인 중...`);

  try {
    const blocks = await notion.blocks.children.list({
      block_id: DASHBOARD_ID,
      page_size: 100
    });

    const todoBlocks = blocks.results.filter(block => block.type === 'to_do');
    let hasNewCompletions = false;

    for (const todo of todoBlocks) {
      const text = todo.to_do.rich_text[0]?.text?.content || "";
      const isChecked = todo.to_do.checked;
      const blockId = todo.id;

      // 이전 상태와 비교
      const wasChecked = previousChecklistState[blockId];

      if (isChecked && !wasChecked) {
        // 새로 완료된 항목!
        hasNewCompletions = true;
        const time = extractTime(text);

        // 카테고리별로 분류
        categorizeTask(text, time);

        console.log(`   ✅ 새로 완료: ${text}`);
      }

      // 상태 저장
      previousChecklistState[blockId] = isChecked;
    }

    if (hasNewCompletions) {
      console.log(`\n📊 금융권 관점 학습 분석 중...`);
      await analyzeLearningPattern();
    } else {
      console.log(`   변경사항 없음`);
    }

  } catch (error) {
    console.error("오류:", error.message);
  }
}

function extractTime(text) {
  const match = text.match(/(\d+)분/);
  return match ? parseInt(match[1]) : 0;
}

function categorizeTask(text, time) {
  const lower = text.toLowerCase();

  // 1. Core Java/Spring
  if (lower.includes('jvm') || lower.includes('gc') || lower.includes('쓰레드') ||
      lower.includes('멀티') || lower.includes('동시성') || lower.includes('spring') ||
      lower.includes('transaction') || lower.includes('dump')) {
    learningData.coreJava.time += time;
    learningData.coreJava.items.push(text);
  }
  // 2. 금융 도메인
  else if (lower.includes('계좌') || lower.includes('결제') || lower.includes('정산') ||
           lower.includes('대출') || lower.includes('외환') || lower.includes('금융상품')) {
    learningData.financeDomain.time += time;
    learningData.financeDomain.items.push(text);
  }
  // 3. 보안 & 규제
  else if (lower.includes('보안') || lower.includes('암호화') || lower.includes('인증') ||
           lower.includes('개인정보') || lower.includes('전자금융') || lower.includes('규제')) {
    learningData.security.time += time;
    learningData.security.items.push(text);
  }
  // 4. 트랜잭션 & 정합성
  else if (lower.includes('acid') || lower.includes('분산') || lower.includes('saga') ||
           lower.includes('락') || lower.includes('멱등성') || lower.includes('정합성')) {
    learningData.transaction.time += time;
    learningData.transaction.items.push(text);
  }
  // 5. 레거시 통합
  else if (lower.includes('레거시') || lower.includes('메인프레임') || lower.includes('전문') ||
           lower.includes('gateway') || lower.includes('배치')) {
    learningData.legacy.time += time;
    learningData.legacy.items.push(text);
  }
  // 6. 고가용성 & 대용량
  else if (lower.includes('무중단') || lower.includes('circuit') || lower.includes('캐싱') ||
           lower.includes('샤딩') || lower.includes('파티셔닝') || lower.includes('kafka') ||
           lower.includes('메시지')) {
    learningData.highAvailability.time += time;
    learningData.highAvailability.items.push(text);
  }
  // 7. 감사 & 컴플라이언스
  else if (lower.includes('감사') || lower.includes('이벤트 소싱') || lower.includes('모니터링') ||
           lower.includes('apm') || lower.includes('로그')) {
    learningData.audit.time += time;
    learningData.audit.items.push(text);
  }
}

async function analyzeLearningPattern() {
  const totalTime =
    learningData.coreJava.time +
    learningData.financeDomain.time +
    learningData.security.time +
    learningData.transaction.time +
    learningData.legacy.time +
    learningData.highAvailability.time +
    learningData.audit.time;

  if (totalTime === 0) {
    console.log("   아직 학습 데이터가 없습니다.");
    return;
  }

  // 카테고리별 분석
  const analysis = {
    coreJava: learningData.coreJava.time,
    financeDomain: learningData.financeDomain.time,
    security: learningData.security.time,
    transaction: learningData.transaction.time,
    legacy: learningData.legacy.time,
    highAvailability: learningData.highAvailability.time,
    audit: learningData.audit.time
  };

  console.log("\n📊 금융권 개발자 학습 분석:");
  console.log(`   ☕ Core Java/Spring: ${analysis.coreJava}분`);
  console.log(`   💰 금융 도메인: ${analysis.financeDomain}분`);
  console.log(`   🔒 보안 & 규제: ${analysis.security}분`);
  console.log(`   💾 트랜잭션: ${analysis.transaction}분`);
  console.log(`   🏗️ 레거시 통합: ${analysis.legacy}분`);
  console.log(`   ⚡ 고가용성: ${analysis.highAvailability}분`);
  console.log(`   📊 감사 추적: ${analysis.audit}분`);
  console.log(`   합계: ${totalTime}분\n`);

  // 금융권 관점 AI 조언 생성
  const advice = generateFintechAdvice(analysis, totalTime);
  console.log("💡 AI 조언 생성 완료!");

  // Notion에 조언 추가
  await addAdviceToNotion(advice, analysis, totalTime);
  console.log("✅ Notion에 조언 추가 완료!\n");
}

function generateFintechAdvice(analysis, totalTime) {
  let advice = [];

  // 1. 전체 학습 시간 평가
  if (totalTime >= 120) {
    advice.push("🎉 훌륭합니다! 금융권 시니어답게 충분한 시간을 투자하고 있습니다.");
  } else if (totalTime >= 60) {
    advice.push("👍 좋은 시작입니다! 조금 더 깊이 있게 학습해보세요.");
  } else {
    advice.push("💪 금융권 시니어가 되려면 주당 최소 5-6시간 학습이 필요합니다.");
  }

  // 2. 카테고리별 밸런스 체크
  const categories = [
    { name: "Core Java/Spring", value: analysis.coreJava, emoji: "☕", importance: "필수 기반" },
    { name: "금융 도메인", value: analysis.financeDomain, emoji: "💰", importance: "핵심" },
    { name: "보안 & 규제", value: analysis.security, emoji: "🔒", importance: "필수" },
    { name: "트랜잭션", value: analysis.transaction, emoji: "💾", importance: "핵심" },
    { name: "레거시 통합", value: analysis.legacy, emoji: "🏗️", importance: "실무 필수" },
    { name: "고가용성", value: analysis.highAvailability, emoji: "⚡", importance: "중요" },
    { name: "감사 추적", value: analysis.audit, emoji: "📊", importance: "컴플라이언스" }
  ];

  // 가장 많이 학습한 영역
  const strongest = categories.reduce((max, cat) => cat.value > max.value ? cat : max);
  if (strongest.value > 0) {
    advice.push(`\n💪 **강점**: ${strongest.emoji} ${strongest.name} (${strongest.value}분)`);
    advice.push(`   → ${strongest.importance} 영역을 잘 학습하고 있습니다!`);
  }

  // 부족한 영역 찾기
  const weak = categories.filter(cat => cat.value === 0);
  if (weak.length > 0) {
    advice.push(`\n⚠️ **보완 필요**:`);
    weak.slice(0, 3).forEach(cat => {
      advice.push(`   • ${cat.emoji} ${cat.name} - ${getRecommendation(cat.name)}`);
    });
  }

  // 3. 금융권 특화 조언
  advice.push(`\n🏦 **금융권 개발자를 위한 조언**:`);

  // 도메인 지식 체크
  if (analysis.financeDomain === 0) {
    advice.push(`   ⚠️ 금융 도메인 지식이 부족합니다!`);
    advice.push(`      → 기술만으로는 금융권 시니어가 될 수 없습니다.`);
    advice.push(`      → "계좌 시스템 설계"부터 시작하세요.`);
  }

  // 보안/규제 체크
  if (analysis.security === 0) {
    advice.push(`   🔒 보안과 규제는 금융권의 생명입니다!`);
    advice.push(`      → 전자금융거래법은 필수로 알아야 합니다.`);
    advice.push(`      → 개인정보 마스킹, 암호화는 기본입니다.`);
  }

  // 트랜잭션 정합성 체크
  if (analysis.transaction === 0) {
    advice.push(`   💾 트랜잭션 정합성은 금융의 핵심!`);
    advice.push(`      → 돈이 사라지거나 중복되면 안됩니다.`);
    advice.push(`      → ACID, 분산 트랜잭션, Saga 패턴을 학습하세요.`);
  }

  // 레거시 통합 (현실적 조언)
  if (analysis.legacy > 0) {
    advice.push(`   👏 레거시 통합을 학습 중이군요!`);
    advice.push(`      → 금융권 실무에서 가장 많이 마주칠 영역입니다.`);
    advice.push(`      → 메인프레임, 전문 통신은 금융권 필수 지식입니다.`);
  }

  // 4. 다음 단계 제안
  advice.push(`\n🎯 **다음 단계 추천**:`);

  if (analysis.coreJava > 0 && analysis.financeDomain === 0) {
    advice.push(`   1. 금융 도메인 지식 학습 (계좌, 결제, 정산)`);
    advice.push(`   2. 기술과 도메인을 결합한 설계 연습`);
  } else if (analysis.financeDomain > 0 && analysis.transaction === 0) {
    advice.push(`   1. 트랜잭션 정합성 학습 (ACID, 분산 트랜잭션)`);
    advice.push(`   2. 금융 거래의 정합성을 보장하는 설계`);
  } else if (analysis.transaction > 0 && analysis.security === 0) {
    advice.push(`   1. 보안과 규제 학습 (전자금융거래법, 암호화)`);
    advice.push(`   2. 보안을 고려한 금융 시스템 설계`);
  } else {
    advice.push(`   1. 학습한 내용을 실제 프로젝트에 적용해보세요`);
    advice.push(`   2. 기술 블로그에 금융 시스템 설계 경험 작성`);
    advice.push(`   3. 사내 세미나에서 금융 아키텍처 발표`);
  }

  // 5. 금융권 시니어의 자세
  advice.push(`\n💎 **금융권 시니어의 자세**:`);
  advice.push(`   ✅ "왜 이렇게 설계했나?"를 항상 물어보세요`);
  advice.push(`   ✅ 장애가 나면 "돈이 어떻게 되나?"를 먼저 생각하세요`);
  advice.push(`   ✅ 모든 코드에서 "이게 해킹당하면?"을 고민하세요`);
  advice.push(`   ✅ 규제와 법을 이해하고 따르는 것이 프로입니다`);

  return advice.join('\n');
}

function getRecommendation(categoryName) {
  const recommendations = {
    "Core Java/Spring": "금융권은 Java 기반입니다. JVM, GC, 동시성을 먼저 학습하세요.",
    "금융 도메인": "계좌 시스템부터 시작하세요. 기술보다 도메인이 중요합니다.",
    "보안 & 규제": "전자금융거래법은 필수입니다. 보안 사고는 회사를 망칩니다.",
    "트랜잭션": "돈의 정합성이 생명입니다. ACID와 분산 트랜잭션을 학습하세요.",
    "레거시 통합": "현실적으로 가장 많이 마주칩니다. 메인프레임 통신을 이해하세요.",
    "고가용성": "금융은 24시간입니다. 무중단 배포와 Circuit Breaker를 학습하세요.",
    "감사 추적": "모든 거래는 추적 가능해야 합니다. 감사 로그를 설계하세요."
  };
  return recommendations[categoryName] || "균형있는 학습이 필요합니다.";
}

async function addAdviceToNotion(advice, analysis, totalTime) {
  try {
    // 기존 AI 조언 블록 찾기
    const blocks = await notion.blocks.children.list({
      block_id: DASHBOARD_ID,
      page_size: 100
    });

    // "AI 학습 코치의 조언" 헤더 찾기
    const aiSectionIndex = blocks.results.findIndex(block =>
      block.type === 'heading_2' &&
      block.heading_2.rich_text[0]?.text?.content?.includes('AI 학습 코치')
    );

    if (aiSectionIndex === -1) {
      console.log("AI 조언 섹션을 찾을 수 없습니다.");
      return;
    }

    const aiHeaderBlock = blocks.results[aiSectionIndex];

    // 새로운 조언 블록 생성
    const timestamp = new Date().toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newAdviceBlock = {
      object: "block",
      type: "callout",
      callout: {
        rich_text: [{
          type: "text",
          text: {
            content: `🏦 금융권 AI 코치 조언 (${timestamp})\n\n${advice}`
          }
        }],
        icon: { emoji: "🏦" },
        color: "blue_background"
      }
    };

    // AI 헤더 다음에 조언 추가
    await notion.blocks.children.append({
      block_id: DASHBOARD_ID,
      children: [newAdviceBlock],
      after: aiHeaderBlock.id
    });

    console.log(`   조언이 Notion에 추가되었습니다.`);

  } catch (error) {
    console.error("Notion 업데이트 오류:", error.message);
  }
}
