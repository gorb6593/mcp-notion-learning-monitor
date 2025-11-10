#!/usr/bin/env node

/**
 * Notion MCP 서버
 * Notion에 페이지/블록 생성 및 데이터베이스 관리
 */

const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} = require("@modelcontextprotocol/sdk/types.js");
const { Client } = require("@notionhq/client");
require('dotenv').config();

// Notion 클라이언트 초기화
const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const server = new Server(
  {
    name: "notion-automation-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// 도구 목록
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "create_page",
        description: "Notion에 새로운 페이지를 생성합니다",
        inputSchema: {
          type: "object",
          properties: {
            parentPageId: {
              type: "string",
              description: "상위 페이지 ID (여기에 새 페이지가 생성됨)"
            },
            title: {
              type: "string",
              description: "페이지 제목"
            },
            content: {
              type: "string",
              description: "페이지 내용 (마크다운 형식)"
            }
          },
          required: ["parentPageId", "title", "content"]
        }
      },
      {
        name: "create_report",
        description: "AI 토론 보고서를 Notion 페이지로 생성합니다",
        inputSchema: {
          type: "object",
          properties: {
            parentPageId: {
              type: "string",
              description: "보고서를 생성할 상위 페이지 ID"
            },
            topic: {
              type: "string",
              description: "보고서 주제"
            },
            summary: {
              type: "string",
              description: "요약"
            },
            iterations: {
              type: "array",
              description: "토론 반복 데이터",
              items: { type: "object" }
            }
          },
          required: ["parentPageId", "topic", "summary"]
        }
      },
      {
        name: "append_content",
        description: "기존 Notion 페이지에 내용을 추가합니다",
        inputSchema: {
          type: "object",
          properties: {
            pageId: {
              type: "string",
              description: "내용을 추가할 페이지 ID"
            },
            content: {
              type: "string",
              description: "추가할 내용 (마크다운 형식)"
            }
          },
          required: ["pageId", "content"]
        }
      },
      {
        name: "get_page",
        description: "Notion 페이지의 내용을 가져옵니다",
        inputSchema: {
          type: "object",
          properties: {
            pageId: {
              type: "string",
              description: "가져올 페이지 ID"
            }
          },
          required: ["pageId"]
        }
      }
    ]
  };
});

// 마크다운을 Notion 블록으로 변환
function markdownToBlocks(markdown) {
  const blocks = [];
  const lines = markdown.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) continue;

    // 헤더
    if (line.startsWith('# ')) {
      blocks.push({
        object: 'block',
        type: 'heading_1',
        heading_1: {
          rich_text: [{ type: 'text', text: { content: line.slice(2) } }]
        }
      });
    } else if (line.startsWith('## ')) {
      blocks.push({
        object: 'block',
        type: 'heading_2',
        heading_2: {
          rich_text: [{ type: 'text', text: { content: line.slice(3) } }]
        }
      });
    } else if (line.startsWith('### ')) {
      blocks.push({
        object: 'block',
        type: 'heading_3',
        heading_3: {
          rich_text: [{ type: 'text', text: { content: line.slice(4) } }]
        }
      });
    }
    // 리스트
    else if (line.startsWith('- ')) {
      blocks.push({
        object: 'block',
        type: 'bulleted_list_item',
        bulleted_list_item: {
          rich_text: [{ type: 'text', text: { content: line.slice(2) } }]
        }
      });
    }
    // 번호 리스트
    else if (/^\d+\.\s/.test(line)) {
      blocks.push({
        object: 'block',
        type: 'numbered_list_item',
        numbered_list_item: {
          rich_text: [{ type: 'text', text: { content: line.replace(/^\d+\.\s/, '') } }]
        }
      });
    }
    // 구분선
    else if (line === '---') {
      blocks.push({
        object: 'block',
        type: 'divider',
        divider: {}
      });
    }
    // 일반 텍스트
    else {
      blocks.push({
        object: 'block',
        type: 'paragraph',
        paragraph: {
          rich_text: [{ type: 'text', text: { content: line } }]
        }
      });
    }
  }

  return blocks;
}

// 도구 실행
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    // 1. 페이지 생성
    if (name === "create_page") {
      const { parentPageId, title, content } = args;

      const blocks = markdownToBlocks(content);

      // Notion API는 한 번에 최대 100개 블록만 허용
      const firstBatch = blocks.slice(0, 100);

      const response = await notion.pages.create({
        parent: { page_id: parentPageId },
        properties: {
          title: {
            title: [
              {
                type: 'text',
                text: { content: title }
              }
            ]
          }
        },
        children: firstBatch
      });

      // 나머지 블록 추가
      if (blocks.length > 100) {
        for (let i = 100; i < blocks.length; i += 100) {
          const batch = blocks.slice(i, i + 100);
          await notion.blocks.children.append({
            block_id: response.id,
            children: batch
          });
        }
      }

      return {
        content: [
          {
            type: "text",
            text: `✅ Notion 페이지 생성 완료!\n📄 제목: ${title}\n🔗 URL: ${response.url}\n📝 페이지 ID: ${response.id}`
          }
        ]
      };
    }

    // 2. AI 토론 보고서 생성
    if (name === "create_report") {
      const { parentPageId, topic, summary, iterations = [] } = args;

      const content = `# AI 토론 보고서

## 주제
${topic}

## 요약
${summary}

---

## 토론 과정

${iterations.map((iter, idx) => `
### 반복 ${idx + 1}
- **작성자:** ${iter.writer || 'N/A'}
- **점수:** ${iter.score || 0}/100
- **피드백:** ${iter.feedback || '없음'}
`).join('\n')}

---

## 결론

총 ${iterations.length}회의 반복을 거쳐 보고서가 완성되었습니다.

최종 점수: ${iterations[iterations.length - 1]?.score || 0}/100

---

*생성일: ${new Date().toLocaleString('ko-KR')}*
`;

      const blocks = markdownToBlocks(content);

      const response = await notion.pages.create({
        parent: { page_id: parentPageId },
        properties: {
          title: {
            title: [
              {
                type: 'text',
                text: { content: `AI 토론: ${topic}` }
              }
            ]
          }
        },
        children: blocks
      });

      return {
        content: [
          {
            type: "text",
            text: `✅ AI 토론 보고서 생성 완료!\n📄 제목: AI 토론: ${topic}\n🔗 URL: ${response.url}\n📊 반복 횟수: ${iterations.length}\n📝 페이지 ID: ${response.id}`
          }
        ]
      };
    }

    // 3. 내용 추가
    if (name === "append_content") {
      const { pageId, content } = args;

      const blocks = markdownToBlocks(content);

      await notion.blocks.children.append({
        block_id: pageId,
        children: blocks
      });

      return {
        content: [
          {
            type: "text",
            text: `✅ 내용 추가 완료!\n📝 페이지 ID: ${pageId}\n📦 추가된 블록: ${blocks.length}개`
          }
        ]
      };
    }

    // 4. 페이지 가져오기
    if (name === "get_page") {
      const { pageId } = args;

      const page = await notion.pages.retrieve({ page_id: pageId });
      const blocks = await notion.blocks.children.list({ block_id: pageId });

      let content = `📄 페이지 정보\n\n`;
      content += `제목: ${page.properties.title?.title?.[0]?.text?.content || '제목 없음'}\n`;
      content += `생성일: ${page.created_time}\n`;
      content += `마지막 수정: ${page.last_edited_time}\n`;
      content += `URL: ${page.url}\n\n`;
      content += `블록 수: ${blocks.results.length}개\n`;

      return {
        content: [
          {
            type: "text",
            text: content
          }
        ]
      };
    }

    throw new Error(`Unknown tool: ${name}`);

  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `❌ 오류 발생: ${error.message}\n\n확인 사항:\n- Notion API 키가 올바른가요?\n- Page ID가 올바른가요?\n- 해당 페이지에 Integration이 연결되어 있나요?`
        }
      ],
      isError: true
    };
  }
});

// 서버 시작
async function main() {
  if (!process.env.NOTION_API_KEY) {
    console.error("❌ NOTION_API_KEY가 설정되지 않았습니다.");
    console.error("   .env 파일에 NOTION_API_KEY를 추가하세요.");
    process.exit(1);
  }

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Notion MCP Server running");
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
