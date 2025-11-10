#!/usr/bin/env node

/**
 * 🏦 금융권 시니어 개발자 학습 대시보드 생성
 *
 * 대상: 금융권(은행/증권/카드/핀테크)에서 성장하고 싶은 5년차+ 개발자
 *
 * 특징:
 * - 금융 도메인 지식 + 기술 심화
 * - 보안/규제/정합성 중심
 * - 실무 케이스 & 모범답안 포함
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const PARENT_PAGE_ID = process.env.NOTION_PAGE_ID;

async function createFintechDashboard() {
  console.log("🏦 금융권 시니어 개발자 학습 대시보드 생성 중...\n");

  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  try {
    const dashboardPage = await notion.pages.create({
      parent: { page_id: PARENT_PAGE_ID },
      properties: {
        title: {
          title: [{
            text: { content: `🏦 금융권 시니어 개발자 - ${today}` }
          }]
        }
      },
      children: [
        // 헤더
        {
          object: "block",
          type: "heading_1",
          heading_1: {
            rich_text: [{
              type: "text",
              text: { content: "🏦 금융권 시니어 개발자 성장 로드맵" }
            }],
            color: "blue"
          }
        },
        {
          object: "block",
          type: "quote",
          quote: {
            rich_text: [{
              type: "text",
              text: { content: "\"금융은 신뢰입니다. 한 줄의 버그가 수십억의 손실로 이어질 수 있습니다.\"\n\n이 대시보드는 금융권에서 인정받는 시니어 개발자로 성장하기 위한 로드맵입니다." }
            }],
            color: "blue_background"
          }
        },

        // 학습 철학
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "💡 금융권 개발자의 학습 철학" }
            }],
            color: "yellow"
          }
        },
        {
          object: "block",
          type: "bulleted_list_item",
          bulleted_list_item: {
            rich_text: [{
              type: "text",
              text: { content: "🎯 정확성 > 속도: 빠르게 틀리는 것보다 느리게 정확한 것이 낫다" }
            }]
          }
        },
        {
          object: "block",
          type: "bulleted_list_item",
          bulleted_list_item: {
            rich_text: [{
              type: "text",
              text: { content: "🔒 보안 First: 모든 설계에서 보안을 최우선으로" }
            }]
          }
        },
        {
          object: "block",
          type: "bulleted_list_item",
          bulleted_list_item: {
            rich_text: [{
              type: "text",
              text: { content: "📊 추적 가능성: 모든 거래는 감사 가능해야 한다" }
            }]
          }
        },
        {
          object: "block",
          type: "bulleted_list_item",
          bulleted_list_item: {
            rich_text: [{
              type: "text",
              text: { content: "⚖️ 규제 준수: 법과 규정을 이해하고 따른다" }
            }]
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 1. Core Java/Spring 심화 (금융권 필수)
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "☕ 1. Core Java/Spring 심화 (금융권은 Java 중심)" }
            }],
            color: "orange"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "금융권은 90% 이상이 Java/Spring 기반입니다. 근간이 되는 지식이 필수입니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "JVM 메모리 & GC 튜닝 (대용량 트랜잭션 처리) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "멀티 쓰레드 & 동시성 제어 (계좌 동시 출금 방지) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "Spring Transaction 전파 & 격리수준 완벽 이해 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "Thread Dump & Heap Dump 분석 (장애 대응) 30분" }
            }],
            checked: false
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 2. 금융 도메인 지식
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "💰 2. 금융 도메인 지식 (Business Domain)" }
            }],
            color: "green"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "기술만으로는 부족합니다. 금융 도메인을 이해해야 진짜 시니어입니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "계좌 시스템 (입출금, 이체, 잔액 관리) 설계 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "결제/정산 프로세스 (PG, VAN, 정산 주기) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "대출 시스템 (심사, 실행, 상환, 연체) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "외환/환율 처리 (실시간 환율, 마진, 수수료) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "금융상품 설계 (예금, 적금, 펀드, 보험) 30분" }
            }],
            checked: false
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 3. 보안 & 규제 준수
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "🔒 3. 보안 & 규제 준수 (Compliance)" }
            }],
            color: "red"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "금융권은 보안 사고 시 회사 생존이 위협받습니다. 규제를 모르면 안됩니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "전자금융거래법 핵심 조항 이해 (제21조 안전성 확보) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "개인정보보호법 & 신용정보법 (마스킹, 암호화) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "금융 인증/인가 (공동인증서, 생체인증, OTP, 2FA) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "암호화 (AES256, RSA, HSM, 키 관리) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "보안 취약점 (SQL Injection, XSS, CSRF 방어) 30분" }
            }],
            checked: false
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 4. 트랜잭션 & 데이터 정합성
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "💾 4. 트랜잭션 & 데이터 정합성 (Transaction Integrity)" }
            }],
            color: "purple"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "돈이 사라지거나 중복 생성되면 안됩니다. 정합성이 생명입니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "ACID 속성 완벽 이해 (Atomicity, Consistency, Isolation, Durability) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "분산 트랜잭션 (2PC, 3PC, XA Transaction) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "Saga 패턴 (보상 트랜잭션, Choreography vs Orchestration) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "분산 락 (Redis, Zookeeper, DB Lock) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "멱등성(Idempotency) 설계 (중복 요청 방지) 30분" }
            }],
            checked: false
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 5. 레거시 시스템 통합
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "🏗️ 5. 레거시 시스템 통합 & 마이그레이션" }
            }],
            color: "brown"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "금융권은 30년 된 메인프레임, COBOL 코드가 살아있습니다. 통합이 핵심입니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "메인프레임 통신 (MQ, Socket, FEP) 이해 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "전문(電文) 구조 (Fixed Length, 헤더/바디 파싱) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "API Gateway 패턴 (레거시 래핑, 프로토콜 변환) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "Strangler Fig 패턴 (점진적 마이그레이션) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "배치 처리 (Spring Batch, 대용량 데이터 정산) 40분" }
            }],
            checked: false
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 6. 고가용성 & 대용량 처리
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "⚡ 6. 고가용성 & 대용량 트랜잭션 처리" }
            }],
            color: "pink"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "금융은 24시간 무중단이 기본입니다. 초당 수만 건의 트랜잭션을 처리해야 합니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "무중단 배포 (Blue-Green, Rolling, Canary) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "Circuit Breaker & Fallback (장애 전파 차단) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "캐싱 전략 (Redis, 일관성 유지, Cache Stampede) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "DB 샤딩 & 파티셔닝 (대용량 거래 내역 관리) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "메시지 큐 (Kafka, RabbitMQ, 비동기 처리) 40분" }
            }],
            checked: false
          }
        },

        {
          object: "block",
          type: "divider",
          divider: {}
        },

        // 7. 감사 추적 & 컴플라이언스
        {
          object: "block",
          type: "heading_2",
          heading_2: {
            rich_text: [{
              type: "text",
              text: { content: "📊 7. 감사 추적 & 컴플라이언스 (Audit & Compliance)" }
            }],
            color: "gray"
          }
        },
        {
          object: "block",
          type: "paragraph",
          paragraph: {
            rich_text: [{
              type: "text",
              text: { content: "모든 금융 거래는 추적 가능해야 합니다. 금감원 검사 시 증명할 수 있어야 합니다." }
            }]
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "감사 로그 설계 (Who, When, What, 변경 전후) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "이벤트 소싱 (Event Sourcing, 완벽한 추적성) 40분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "모니터링 (Prometheus, Grafana, 알림 설정) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "APM (Pinpoint, Scouter, 트랜잭션 추적) 30분" }
            }],
            checked: false
          }
        },
        {
          object: "block",
          type: "to_do",
          to_do: {
            rich_text: [{
              type: "text",
              text: { content: "로그 수집 & 분석 (ELK Stack, 중앙 집중식) 30분" }
            }],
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
            rich_text: [{
              type: "text",
              text: { content: "🤖 AI 학습 코치의 조언" }
            }],
            color: "blue"
          }
        },
        {
          object: "block",
          type: "callout",
          callout: {
            rich_text: [{
              type: "text",
              text: { content: "이 영역에 AI가 자동으로 맞춤형 조언을 추가합니다.\n\n10분마다 체크리스트를 확인하고, 금융권 시니어 개발자 관점에서 피드백을 제공합니다." }
            }],
            icon: { emoji: "🤖" },
            color: "blue_background"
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
            rich_text: [{
              type: "text",
              text: { content: "📚 금융권 개발자 추천 도서" }
            }],
            color: "yellow"
          }
        },
        {
          object: "block",
          type: "toggle",
          toggle: {
            rich_text: [{
              type: "text",
              text: { content: "📖 기술 서적" },
              annotations: { bold: true }
            }],
            children: [
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "⭐⭐⭐ \"도메인 주도 설계\" - 에릭 에번스 (금융 도메인 모델링 필수)" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "⭐⭐⭐ \"엔터프라이즈 통합 패턴\" - 그레고어 호프 (레거시 통합)" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "⭐⭐ \"마이크로서비스 패턴\" - 크리스 리차드슨 (분산 트랜잭션)" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "⭐⭐ \"데이터 중심 애플리케이션 설계\" - 마틴 클레프만 (정합성)" }
                  }]
                }
              }
            ]
          }
        },
        {
          object: "block",
          type: "toggle",
          toggle: {
            rich_text: [{
              type: "text",
              text: { content: "🏦 금융 도메인" },
              annotations: { bold: true }
            }],
            children: [
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "📘 \"은행 시스템의 이해\" - 금융결제원" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "📘 \"금융IT 실무\" - 한국금융연수원" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "📘 각 은행/증권사 기술 블로그 (우리은행, 토스, 카카오뱅크)" }
                  }]
                }
              }
            ]
          }
        },
        {
          object: "block",
          type: "toggle",
          toggle: {
            rich_text: [{
              type: "text",
              text: { content: "⚖️ 법규/규제" },
              annotations: { bold: true }
            }],
            children: [
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "📕 전자금융거래법 (법제처)" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "📕 개인정보보호법 (개인정보보호위원회)" }
                  }]
                }
              },
              {
                object: "block",
                type: "bulleted_list_item",
                bulleted_list_item: {
                  rich_text: [{
                    type: "text",
                    text: { content: "📕 전자금융감독규정 (금융감독원)" }
                  }]
                }
              }
            ]
          }
        }
      ]
    });

    const dashboardId = dashboardPage.id;
    console.log(`✅ 대시보드 생성 완료!`);
    console.log(`   Dashboard ID: ${dashboardId}`);
    console.log(`   URL: https://notion.so/${dashboardId.replace(/-/g, '')}`);

    // .env 파일에 FINTECH_DASHBOARD_ID 추가
    const fs = require('fs');
    const envPath = '.env';
    let envContent = fs.readFileSync(envPath, 'utf8');

    if (!envContent.includes('FINTECH_DASHBOARD_ID')) {
      envContent += `FINTECH_DASHBOARD_ID=${dashboardId}\n`;
      fs.writeFileSync(envPath, envContent);
      console.log(`\n✅ .env 파일에 FINTECH_DASHBOARD_ID 추가됨`);
    }

    console.log(`\n🎉 금융권 시니어 개발자 대시보드 설정 완료!`);
    console.log(`\n📝 다음 단계:`);
    console.log(`   1. Notion에서 확인: https://notion.so/${dashboardId.replace(/-/g, '')}`);
    console.log(`   2. 모니터링 시작: ./start-fintech-monitor.sh`);

    return dashboardId;

  } catch (error) {
    console.error("❌ 오류:", error.message);
    if (error.body) {
      console.error("상세:", JSON.stringify(error.body, null, 2));
    }
    throw error;
  }
}

createFintechDashboard();
