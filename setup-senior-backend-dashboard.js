#!/usr/bin/env node

/**
 * 시니어 백엔드 개발자 (5년차+) 학습 대시보드
 * Java/Spring 중심 - 깊이 있는 학습
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });

async function setupSeniorBackendDashboard() {
  console.log("🎯 시니어 백엔드 개발자 학습 대시보드 생성 중...\n");

  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  const dashboardPage = await notion.pages.create({
    parent: { page_id: process.env.NOTION_PAGE_ID },
    properties: {
      title: {
        title: [
          {
            text: {
              content: `☕ 시니어 Java/Spring 개발자 학습 - ${today}`
            }
          }
        ]
      }
    },
    children: [
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            {
              type: "text",
              text: { content: "☕ 시니어 백엔드 개발자 성장 시스템" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "callout",
        callout: {
          rich_text: [
            {
              type: "text",
              text: { content: "5년차+ 개발자를 위한 깊이 있는 학습 | Java & Spring 중심 | 실무 기반 근간 지식" }
            }
          ],
          icon: { emoji: "🎯" },
          color: "blue_background"
        }
      },
      {
        object: "block",
        type: "divider",
        divider: {}
      },

      // 오늘의 학습
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: `📚 오늘의 학습 (${today})` }
            }
          ],
          color: "blue"
        }
      },

      // 1. Core Java & JVM 깊이 파기
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "☕ Core Java & JVM 내부 동작 원리" }
            }
          ],
          color: "orange"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "근간: Java를 정말 이해하고 있는가?" }
            }
          ],
          color: "gray"
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "JVM 메모리 구조 (Heap, Stack, Metaspace) 깊이 이해 30분" }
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
              text: { content: "GC 알고리즘 (G1GC, ZGC, Shenandoah) 비교 분석 40분" }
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
              text: { content: "Java Concurrency (volatile, synchronized, Lock) 실전 30분" }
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
              text: { content: "ClassLoader & Reflection 동작 원리 20분" }
            }
          ],
          checked: false
        }
      },

      // 2. Spring Framework 내부 구조
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🍃 Spring Framework 내부 동작 원리" }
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
              text: { content: "근간: Spring이 마법처럼 작동한다고 생각하면 안 됩니다" }
            }
          ],
          color: "gray"
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "IoC Container & Bean Lifecycle 완벽 이해 30분" }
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
              text: { content: "AOP (Proxy 패턴, CGLIB, JDK Dynamic Proxy) 깊이 파기 40분" }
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
              text: { content: "Transaction 전파(Propagation) & 격리수준(Isolation) 실전 30분" }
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
              text: { content: "Spring Boot Auto-configuration 소스코드 분석 30분" }
            }
          ],
          checked: false
        }
      },

      // 3. 데이터베이스 & JPA 최적화
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "💾 Database & JPA 성능 최적화" }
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
              text: { content: "근간: N+1 문제를 근본적으로 이해하고 있는가?" }
            }
          ],
          color: "gray"
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "JPA N+1 문제 해결 (Fetch Join, EntityGraph, Batch Size) 40분" }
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
              text: { content: "영속성 컨텍스트 & 1차/2차 캐시 동작 원리 30분" }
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
              text: { content: "DB 인덱스 설계 & 실행 계획 분석 (EXPLAIN) 40분" }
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
              text: { content: "DB 락(Lock) 종류와 데드락 해결 전략 30분" }
            }
          ],
          checked: false
        }
      },

      // 4. 시스템 설계 & 아키텍처
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "🏗️ 시스템 설계 & 아키텍처 패턴" }
            }
          ],
          color: "purple"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "근간: 왜 이렇게 설계했는가 설명할 수 있는가?" }
            }
          ],
          color: "gray"
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "도메인 주도 설계(DDD) - Aggregate, Entity, VO 실전 적용 40분" }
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
              text: { content: "헥사고날 아키텍처 (포트 & 어댑터) 실습 40분" }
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
              text: { content: "이벤트 드리븐 아키텍처 (Kafka, RabbitMQ) 설계 40분" }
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
              text: { content: "CQRS 패턴 & Event Sourcing 이해 30분" }
            }
          ],
          checked: false
        }
      },

      // 5. 성능 & 장애 대응
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "⚡ 성능 튜닝 & 장애 대응" }
            }
          ],
          color: "red"
        }
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: "근간: 장애가 났을 때 어디서부터 봐야 하는가?" }
            }
          ],
          color: "gray"
        }
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [
            {
              type: "text",
              text: { content: "Thread Dump & Heap Dump 분석 실습 30분" }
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
              text: { content: "프로파일링 도구 (JProfiler, VisualVM) 활용 30분" }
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
              text: { content: "캐시 전략 (Redis, Caffeine) & Cache Stampede 대응 40분" }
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
              text: { content: "DB Connection Pool 튜닝 (HikariCP) 20분" }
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

      // 추천 학습 자료
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "📚 추천 학습 자료 (근간이 되는 책들)" }
            }
          ],
          color: "brown"
        }
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Effective Java 3판 (조슈아 블로크) - Java의 바이블" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "자바 ORM 표준 JPA 프로그래밍 (김영한) - JPA 완벽 가이드" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Optimizing Java (벤자민 J. 에번스) - 성능 튜닝 필독서" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "도메인 주도 설계 (에릭 에번스) - DDD의 원조" }
            }
          ]
        }
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Spring 5 Recipes (마틴 데이넘) - Spring 내부 동작 이해" }
            }
          ]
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
              text: { content: "체크리스트를 완료하면 10분 이내에 AI가 자동으로 시니어 개발자 관점의 조언을 추가합니다!" }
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

      // 주간 통계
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
              text: { content: "☕ Core Java/JVM: 0분\n🍃 Spring 내부: 0분\n💾 DB/JPA 최적화: 0분\n🏗️ 아키텍처: 0분\n⚡ 성능/장애: 0분" }
            }
          ]
        }
      }
    ]
  });

  console.log("✅ 시니어 백엔드 대시보드 페이지 생성 완료!");
  console.log(`📄 페이지 ID: ${dashboardPage.id}`);
  console.log(`🔗 URL: https://notion.so/${dashboardPage.id.replace(/-/g, '')}`);

  const fs = require('fs');
  const envPath = '/Users/kiwoong/mcp-test/.env';
  let envContent = fs.readFileSync(envPath, 'utf8');

  envContent = envContent.split('\n').filter(line => !line.startsWith('SENIOR_DASHBOARD_ID')).join('\n');

  if (!envContent.endsWith('\n')) {
    envContent += '\n';
  }
  envContent += `SENIOR_DASHBOARD_ID=${dashboardPage.id}\n`;

  fs.writeFileSync(envPath, envContent);
  console.log("\n✅ .env 파일에 SENIOR_DASHBOARD_ID 추가됨!");

  console.log("\n🎉 설정 완료!");
  console.log("\n📝 다음 단계:");
  console.log("1. Notion에서 페이지를 열어보세요");
  console.log("2. 깊이 있는 학습을 시작하세요");
  console.log("3. 10분 후 AI 조언이 자동으로 추가됩니다!");

  return dashboardPage.id;
}

setupSeniorBackendDashboard().catch(error => {
  console.error("❌ 오류:", error.message);
  process.exit(1);
});
