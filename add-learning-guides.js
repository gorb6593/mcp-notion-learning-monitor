#!/usr/bin/env node

/**
 * 시니어 개발자용 학습 가이드 자동 추가
 * 각 주제별 상세 학습 방법, 체크 기준, 추천 자료 포함
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DASHBOARD_ID = process.env.SENIOR_DASHBOARD_ID;

// 학습 가이드 데이터
const learningGuides = {
  "jvm-memory": {
    title: "📚 JVM 메모리 구조 학습 가이드",
    checkCriteria: [
      "✅ Heap의 Young Gen(Eden, S0, S1)과 Old Gen을 그림으로 설명할 수 있다",
      "✅ Stack Frame의 구조(Local Variables, Operand Stack)를 설명할 수 있다",
      "✅ Metaspace가 PermGen과 어떻게 다른지 설명할 수 있다",
      "✅ -Xms, -Xmx, -XX:MetaspaceSize 옵션의 의미를 안다",
      "✅ OutOfMemoryError: Java heap space vs Metaspace 차이를 안다"
    ],
    howToLearn: [
      "1. 공식 문서 읽기 (30분)",
      "   → Oracle JVM Specification - Memory Areas",
      "   → 각 영역의 목적과 역할 이해",
      "",
      "2. VisualVM으로 실습 (20분)",
      "   → 간단한 Java 프로그램 실행",
      "   → Heap, Stack 사용량 실시간 확인",
      "   → OutOfMemoryError 의도적으로 발생시키기",
      "",
      "3. 블로그 정리 (10분)",
      "   → 배운 내용을 그림으로 그리기",
      "   → \"JVM 메모리 구조 완벽 이해\" 포스팅"
    ],
    resources: [
      "📖 Java Performance (스콧 오크스) - Chapter 5",
      "📖 Optimizing Java (벤자민 에번스) - Chapter 3",
      "🎥 Oracle - Understanding the JVM Memory Model",
      "📝 Baeldung - Guide to Java Memory Model",
      "🛠️ VisualVM - https://visualvm.github.io/"
    ],
    practiceCode: `// JVM 메모리 실습 코드
public class MemoryTest {
    public static void main(String[] args) {
        // Heap 영역 테스트
        List<byte[]> list = new ArrayList<>();

        // OutOfMemoryError 발생시키기
        try {
            while(true) {
                list.add(new byte[1024 * 1024]); // 1MB씩 추가
            }
        } catch (OutOfMemoryError e) {
            System.out.println("Heap 메모리 부족!");
        }

        // Stack 영역 테스트 (StackOverflowError)
        recursiveMethod();
    }

    static void recursiveMethod() {
        recursiveMethod(); // 무한 재귀
    }
}

// JVM 옵션:
// -Xms512m -Xmx512m -XX:+PrintGCDetails`
  },

  "gc-algorithms": {
    title: "📚 GC 알고리즘 학습 가이드",
    checkCriteria: [
      "✅ Serial, Parallel, CMS, G1GC의 동작 방식 차이를 설명할 수 있다",
      "✅ G1GC의 Region 개념과 Mixed GC를 이해한다",
      "✅ ZGC의 Colored Pointer와 Load Barrier를 설명할 수 있다",
      "✅ GC 로그를 읽고 문제점을 찾을 수 있다",
      "✅ 실무에서 어떤 GC를 선택할지 근거를 댈 수 있다"
    ],
    howToLearn: [
      "1. GC 기본 개념 (20분)",
      "   → Mark-Sweep-Compact 알고리즘",
      "   → Stop-The-World란?",
      "   → Young GC vs Full GC",
      "",
      "2. 각 GC 특징 비교 (30분)",
      "   → G1GC: 낮은 지연시간 (대부분 추천)",
      "   → ZGC: 극도로 낮은 지연시간 (대용량)",
      "   → Shenandoah: Red Hat의 저지연 GC",
      "",
      "3. GC 로그 분석 실습 (30분)",
      "   → -XX:+PrintGCDetails 옵션",
      "   → GCEasy.io로 로그 분석",
      "   → 병목 구간 찾기",
      "",
      "4. 실무 적용 전략 (20분)",
      "   → 어플리케이션 특성별 GC 선택",
      "   → GC 튜닝 베스트 프랙티스"
    ],
    resources: [
      "📖 Optimizing Java - Chapter 6 (GC 완벽 가이드)",
      "📖 Java Performance - Chapter 4 (GC 튜닝)",
      "🎥 Oracle - Garbage Collection Internals",
      "📝 Oracle Blog - Understanding G1GC",
      "🛠️ GCEasy.io - GC 로그 분석 도구",
      "📝 Shenandoah GC 공식 문서"
    ],
    practiceCode: `// GC 로그 확인 예제
// JVM 옵션:
// -XX:+UseG1GC
// -XX:+PrintGCDetails
// -XX:+PrintGCDateStamps
// -Xlog:gc*:file=gc.log

public class GCTest {
    public static void main(String[] args) {
        List<Object> cache = new ArrayList<>();

        for (int i = 0; i < 1000000; i++) {
            cache.add(new byte[1024]); // 1KB 객체

            if (i % 10000 == 0) {
                System.out.println("Objects created: " + i);
            }

            // 주기적으로 오래된 객체 제거 (Old Gen으로 이동 유도)
            if (i % 50000 == 0) {
                cache.clear();
            }
        }
    }
}

// 결과: gc.log 파일에서 Young GC, Mixed GC 확인`
  },

  "java-concurrency": {
    title: "📚 Java Concurrency 학습 가이드",
    checkCriteria: [
      "✅ volatile이 가시성을 보장하는 원리를 설명할 수 있다",
      "✅ synchronized의 Lock 메커니즘을 이해한다",
      "✅ ReentrantLock과 synchronized의 차이를 안다",
      "✅ Thread-Safe 코드를 작성할 수 있다",
      "✅ Deadlock을 찾고 해결할 수 있다"
    ],
    howToLearn: [
      "1. Java Memory Model 이해 (30분)",
      "   → happens-before 관계",
      "   → CPU 캐시와 메인 메모리",
      "   → 가시성(Visibility) 문제",
      "",
      "2. volatile vs synchronized (20분)",
      "   → volatile: 가시성만 보장",
      "   → synchronized: 가시성 + 원자성",
      "   → 언제 무엇을 써야 하나?",
      "",
      "3. Lock 실습 (30분)",
      "   → synchronized 블록",
      "   → ReentrantLock 사용",
      "   → tryLock으로 Deadlock 방지",
      "",
      "4. 실전 문제 해결 (20분)",
      "   → Race Condition 재현",
      "   → Deadlock 만들고 해결하기",
      "   → Thread Dump로 분석"
    ],
    resources: [
      "📖 Java Concurrency in Practice (필독!)",
      "📖 Effective Java - Item 78~84 (동시성)",
      "🎥 Oracle - Java Concurrency Tutorial",
      "📝 Baeldung - Java Concurrency",
      "📝 Java Memory Model Specification"
    ],
    practiceCode: `// Concurrency 실습 코드
public class ConcurrencyTest {
    private volatile boolean flag = false;  // volatile 테스트
    private int counter = 0;                // Race Condition

    // volatile 테스트
    public void volatileTest() {
        new Thread(() -> {
            while (!flag) {
                // busy waiting
            }
            System.out.println("Flag is true!");
        }).start();

        try { Thread.sleep(1000); } catch (Exception e) {}
        flag = true;
    }

    // synchronized 테스트
    public synchronized void incrementSync() {
        counter++;
    }

    // ReentrantLock 테스트
    private final Lock lock = new ReentrantLock();

    public void incrementLock() {
        lock.lock();
        try {
            counter++;
        } finally {
            lock.unlock();
        }
    }

    // Deadlock 재현
    private final Object lock1 = new Object();
    private final Object lock2 = new Object();

    public void deadlockTest() {
        Thread t1 = new Thread(() -> {
            synchronized (lock1) {
                System.out.println("Thread 1: lock1 획득");
                try { Thread.sleep(100); } catch (Exception e) {}
                synchronized (lock2) {
                    System.out.println("Thread 1: lock2 획득");
                }
            }
        });

        Thread t2 = new Thread(() -> {
            synchronized (lock2) {
                System.out.println("Thread 2: lock2 획득");
                try { Thread.sleep(100); } catch (Exception e) {}
                synchronized (lock1) {
                    System.out.println("Thread 2: lock1 획득");
                }
            }
        });

        t1.start();
        t2.start();
    }
}`
  }
};

async function addLearningGuidesToNotion() {
  console.log("📚 시니어 개발자용 학습 가이드 추가 중...\n");

  try {
    // JVM 메모리 구조 가이드
    await addGuide("jvm-memory", learningGuides["jvm-memory"]);

    // GC 알고리즘 가이드
    await addGuide("gc-algorithms", learningGuides["gc-algorithms"]);

    // Java Concurrency 가이드
    await addGuide("java-concurrency", learningGuides["java-concurrency"]);

    console.log("\n✅ 모든 학습 가이드 추가 완료!");
    console.log("\n📝 Notion에서 확인하세요:");
    console.log(`   https://notion.so/${DASHBOARD_ID.replace(/-/g, '')}`);

  } catch (error) {
    console.error("❌ 오류:", error.message);
  }
}

async function addGuide(id, guide) {
  console.log(`📝 ${guide.title} 추가 중...`);

  const blocks = [
    {
      object: "block",
      type: "divider",
      divider: {}
    },
    {
      object: "block",
      type: "heading_2",
      heading_2: {
        rich_text: [
          {
            type: "text",
            text: { content: guide.title }
          }
        ],
        color: "yellow"
      }
    }
  ];

  // 체크 기준
  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [
        {
          type: "text",
          text: { content: "✅ 이 정도면 체크해도 됩니다 (체크 기준)" },
          annotations: { bold: true }
        }
      ],
      children: guide.checkCriteria.map(criteria => ({
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: criteria }
            }
          ]
        }
      }))
    }
  });

  // 학습 방법
  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [
        {
          type: "text",
          text: { content: "📖 어떻게 학습하나요? (단계별 가이드)" },
          annotations: { bold: true }
        }
      ],
      children: [{
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: guide.howToLearn.join('\n') }
            }
          ]
        }
      }]
    }
  });

  // 추천 자료
  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [
        {
          type: "text",
          text: { content: "🎓 추천 학습 자료" },
          annotations: { bold: true }
        }
      ],
      children: guide.resources.map(resource => ({
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content: resource }
            }
          ]
        }
      }))
    }
  });

  // 실습 코드
  if (guide.practiceCode) {
    blocks.push({
      object: "block",
      type: "toggle",
      toggle: {
        rich_text: [
          {
            type: "text",
            text: { content: "💻 실습 코드" },
            annotations: { bold: true }
          }
        ],
        children: [{
          object: "block",
          type: "code",
          code: {
            rich_text: [
              {
                type: "text",
                text: { content: guide.practiceCode }
              }
            ],
            language: "java"
          }
        }]
      }
    });
  }

  await notion.blocks.children.append({
    block_id: DASHBOARD_ID,
    children: blocks
  });

  console.log(`   ✅ ${guide.title} 추가 완료!`);
}

addLearningGuidesToNotion();
