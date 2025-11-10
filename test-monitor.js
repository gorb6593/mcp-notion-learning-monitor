#!/usr/bin/env node

/**
 * 모니터링 시스템 빠른 테스트
 * 10분 기다리지 않고 바로 확인
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DASHBOARD_ID = process.env.NOTION_DASHBOARD_ID;

async function testMonitor() {
  console.log("🧪 모니터링 시스템 테스트\n");

  try {
    // 1. 대시보드 확인
    console.log("1️⃣  대시보드 연결 확인...");
    const page = await notion.pages.retrieve({ page_id: DASHBOARD_ID });
    console.log("   ✅ 대시보드 연결 성공!");
    console.log(`   📄 제목: ${page.properties.title.title[0].plain_text}`);

    // 2. 블록 읽기
    console.log("\n2️⃣  체크리스트 읽기...");
    const blocks = await getAllBlocks(DASHBOARD_ID);
    const todoBlocks = blocks.filter(block => block.type === 'to_do');

    console.log(`   ✅ 총 ${todoBlocks.length}개 체크리스트 발견`);

    let checkedCount = 0;
    todoBlocks.forEach(block => {
      const text = block.to_do.rich_text[0]?.plain_text || "";
      const checked = block.to_do.checked;

      if (checked) {
        checkedCount++;
        console.log(`   ✅ ${text}`);
      } else {
        console.log(`   ⬜ ${text}`);
      }
    });

    console.log(`\n   📊 완료: ${checkedCount}/${todoBlocks.length}`);

    // 3. 테스트 조언 추가
    console.log("\n3️⃣  테스트 조언 추가...");

    const testAdvice = [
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
                content: "✅ 테스트 성공! 시스템이 정상 작동합니다!"
              },
              annotations: { bold: true }
            }
          ],
          icon: { emoji: "🎉" },
          color: "green_background"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: {
                content: "이제 'node smart-learning-monitor.js'를 실행하고\nNotion에서 체크박스를 클릭해보세요!\n\n10분 후 AI 조언이 자동으로 추가됩니다! 🚀"
              }
            }
          ]
        }
      }
    ];

    await notion.blocks.children.append({
      block_id: DASHBOARD_ID,
      children: testAdvice
    });

    console.log("   ✅ 테스트 조언 추가 완료!");
    console.log(`   🔗 확인: https://notion.so/${DASHBOARD_ID.replace(/-/g, '')}`);

    console.log("\n━".repeat(60));
    console.log("🎉 모든 테스트 통과!");
    console.log("━".repeat(60));
    console.log("\n📝 다음 단계:");
    console.log("   1. Notion에서 페이지 확인");
    console.log("   2. node smart-learning-monitor.js 실행");
    console.log("   3. 체크박스 클릭 후 10분 대기");
    console.log("   4. AI 조언 자동 추가 확인!");
    console.log();

  } catch (error) {
    console.error("❌ 테스트 실패:", error.message);
    process.exit(1);
  }
}

async function getAllBlocks(blockId) {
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

testMonitor();
