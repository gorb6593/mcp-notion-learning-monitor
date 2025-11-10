#!/usr/bin/env node

/**
 * 백엔드 학습 대시보드 초기 설정
 * 체크리스트와 AI 조언 섹션을 가진 페이지 생성
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });

async function setupBackendDashboard() {
  console.log("🚀 백엔드 학습 대시보드 생성 중...\n");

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
              content: `💻 백엔드 학습 대시보드 - ${today}`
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
              text: { content: "🚀 실시간 반응형 백엔드 학습 시스템" }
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

      // API 개발 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🔌 API 개발 (Backend API)" }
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
              text: { content: "REST API 설계 및 구현 30분" }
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
              text: { content: "GraphQL API 학습 20분" }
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
              text: { content: "인증/인가 구현 (JWT, OAuth) 40분" }
            }
          ],
          checked: false
        }
      },

      // 데이터베이스 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "💾 데이터베이스 (Database)" }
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
              text: { content: "SQL 쿼리 작성 및 최적화 30분" }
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
              text: { content: "NoSQL (MongoDB) 스키마 설계 20분" }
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
              text: { content: "데이터베이스 인덱싱 및 성능 튜닝 30분" }
            }
          ],
          checked: false
        }
      },

      // 아키텍처 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🏗️ 아키텍처 (Architecture)" }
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
              text: { content: "마이크로서비스 패턴 학습 30분" }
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
              text: { content: "클린 아키텍처 / DDD 공부 40분" }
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
              text: { content: "디자인 패턴 구현 (Singleton, Factory...) 30분" }
            }
          ],
          checked: false
        }
      },

      // DevOps 체크리스트
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "⚙️ DevOps & 인프라" }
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
              text: { content: "Docker 컨테이너 작성 및 관리 30분" }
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
              text: { content: "CI/CD 파이프라인 구축 (GitHub Actions) 40분" }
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
              text: { content: "Kubernetes 배포 및 관리 30분" }
            }
          ],
          checked: false
        }
      },

      // 프론트엔드 체크리스트 (선택)
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🎨 프론트엔드 (Frontend - 선택)" }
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
              text: { content: "React/Next.js 컴포넌트 개발 30분" }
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
              text: { content: "상태 관리 (Redux, Zustand) 20분" }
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
              text: { content: "API 연동 및 최적화 20분" }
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

      // AI 조언 섹션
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
              text: { content: "🔌 API 개발: 0분\n💾 데이터베이스: 0분\n🏗️ 아키텍처: 0분\n⚙️ DevOps: 0분\n🎨 프론트엔드: 0분" }
            }
          ]
        }
      }
    ]
  });

  console.log("✅ 백엔드 대시보드 페이지 생성 완료!");
  console.log(`📄 페이지 ID: ${dashboardPage.id}`);
  console.log(`🔗 URL: https://notion.so/${dashboardPage.id.replace(/-/g, '')}`);

  // .env 파일에 대시보드 ID 추가
  const fs = require('fs');
  const envPath = '/Users/kiwoong/mcp-test/.env';
  let envContent = fs.readFileSync(envPath, 'utf8');

  // 기존 BACKEND_DASHBOARD_ID 제거
  envContent = envContent.split('\n').filter(line => !line.startsWith('BACKEND_DASHBOARD_ID')).join('\n');

  // 새로운 ID 추가
  if (!envContent.endsWith('\n')) {
    envContent += '\n';
  }
  envContent += `BACKEND_DASHBOARD_ID=${dashboardPage.id}\n`;

  fs.writeFileSync(envPath, envContent);
  console.log("\n✅ .env 파일에 BACKEND_DASHBOARD_ID 추가됨!");

  console.log("\n🎉 설정 완료! 이제 체크리스트를 사용할 수 있습니다!");
  console.log("\n📝 다음 단계:");
  console.log("1. Notion에서 페이지를 열어보세요");
  console.log("2. 체크리스트 항목을 체크해보세요");
  console.log("3. 10분 후 AI 조언이 자동으로 추가됩니다!");

  return dashboardPage.id;
}

setupBackendDashboard().catch(error => {
  console.error("❌ 오류:", error.message);
  process.exit(1);
});
