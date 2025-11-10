#!/usr/bin/env node

/**
 * Notion 학습 대시보드 초기 설정
 * 체크리스트와 AI 조언 섹션을 가진 페이지 생성
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });

async function setupDashboard() {
  console.log("📚 영어 학습 대시보드 생성 중...\n");

  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  // 대시보드 페이지 생성
  const dashboardPage = await notion.pages.create({
    parent: { page_id: process.env.NOTION_PAGE_ID },
    properties: {
      title: {
        title: [
          {
            text: {
              content: `🎯 영어 학습 대시보드 - ${today}`
            }
          }
        ]
      }
    },
    children: [
      // 제목
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            {
              type: "text",
              text: { content: "📚 실시간 반응형 영어 학습 시스템" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "체크리스트를 완료하면 AI가 자동으로 분석하고 조언을 추가합니다!" }
            }
          ],
          color: "gray"
        }
      },
      {
        object: "block",
        type: "divider",
        divider: {}
      },

      // 오늘의 학습 섹션
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: `📝 오늘의 학습 (${today})` }
            }
          ],
          color: "blue"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "아래 항목을 체크하면 AI가 자동으로 분석합니다:" }
            }
          ]
        }
      },

      // 듣기 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🎧 듣기 (Listening)" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "TED Talks 듣기 15분" }
            }
          ],
          checked: false
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "영어 팟캐스트 10분" }
            }
          ],
          checked: false
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "영어 뉴스 듣기 10분" }
            }
          ],
          checked: false
        }
      },

      // 문법 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "📖 문법 (Grammar)" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "문법 학습 20분" }
            }
          ],
          checked: false
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "문법 문제 풀이 10개" }
            }
          ],
          checked: false
        }
      },

      // 어휘 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "📚 어휘 (Vocabulary)" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "새로운 단어 20개 암기" }
            }
          ],
          checked: false
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "어휘 복습 15분" }
            }
          ],
          checked: false
        }
      },

      // 말하기 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🗣️ 말하기 (Speaking)" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "쉐도잉 연습 15분" }
            }
          ],
          checked: false
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "영어로 일기 쓰기 10분" }
            }
          ],
          checked: false
        }
      },

      // 독해 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "📰 독해 (Reading)" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "영어 기사 읽기 1편" }
            }
          ],
          checked: false
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "영어 소설 읽기 20분" }
            }
          ],
          checked: false
        }
      },

      {
        object: "block",
        type: "divider",
        divider: {}
      },

      // AI 조언 섹션 (여기에 자동으로 추가됨)
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "🤖 AI 실시간 분석 & 조언" }
            }
          ],
          color: "purple"
        }
      },
      {
        object: "block",
        type: "callout",
        callout: {
          rich_text: [
            {
              type: "text",
              text: { content: "체크리스트를 완료하면 10분 이내에 AI가 자동으로 분석 결과를 여기에 추가합니다!" }
            }
          ],
          icon: {
            emoji: "⏱️"
          },
          color: "gray_background"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "(이 아래에 AI 조언이 자동으로 추가됩니다)" }
            }
          ],
          color: "gray"
        }
      },

      {
        object: "block",
        type: "divider",
        divider: {}
      },

      // 주간 통계 섹션
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "📊 이번 주 학습 통계" }
            }
          ],
          color: "green"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "AI가 주간 학습 패턴을 분석하여 자동으로 업데이트합니다." }
            }
          ]
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "🎧 듣기: 0분\n📖 문법: 0분\n📚 어휘: 0분\n🗣️ 말하기: 0분\n📰 독해: 0분" }
            }
          ]
        }
      }
    ]
  });

  console.log("✅ 대시보드 페이지 생성 완료!");
  console.log(`📄 페이지 ID: ${dashboardPage.id}`);
  console.log(`🔗 URL: https://notion.so/${dashboardPage.id.replace(/-/g, '')}`);

  // .env 파일에 대시보드 ID 추가
  const fs = require('fs');
  const envPath = '/Users/kiwoong/mcp-test/.env';
  let envContent = fs.readFileSync(envPath, 'utf8');

  if (!envContent.includes('NOTION_DASHBOARD_ID')) {
    envContent += `\nNOTION_DASHBOARD_ID=${dashboardPage.id}`;
    fs.writeFileSync(envPath, envContent);
    console.log("\n✅ .env 파일에 NOTION_DASHBOARD_ID 추가됨!");
  }

  console.log("\n🎉 설정 완료! 이제 체크리스트를 사용할 수 있습니다!");
  console.log("\n📝 다음 단계:");
  console.log("1. Notion에서 페이지를 열어보세요");
  console.log("2. 체크리스트 항목을 체크해보세요");
  console.log("3. 10분 후 AI 조언이 자동으로 추가됩니다!");

  return dashboardPage.id;
}

setupDashboard().catch(error => {
  console.error("❌ 오류:", error.message);
  process.exit(1);
});
