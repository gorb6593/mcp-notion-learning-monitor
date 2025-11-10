# ☕ 시니어 Java/Spring 개발자 성장 가이드

## 🎯 5년차+ 개발자를 위한 깊이 있는 학습

**"왜?"를 물을 수 있는 개발자 되기**

---

## 🚀 빠른 시작

```bash
cd ~/mcp-test

# 시니어 학습 시작
./start-senior-monitor.sh

# Notion 열기
open "https://notion.so/2a77ef09c555810ab95fdddc8d5f554c"
```

---

## 🎓 학습 철학

### **초급 개발자:**
```
"어떻게(How) 동작하나요?"
→ 사용법, 문법, 기능
```

### **시니어 개발자:**
```
"왜(Why) 이렇게 설계했나요?"
→ 내부 동작 원리, 트레이드오프, 설계 이유
```

---

## 📚 5대 핵심 영역

### 1. ☕ Core Java & JVM 내부 동작 원리

#### **근간이 되는 질문들:**
```
Q: JVM은 왜 Heap과 Stack을 분리했을까?
Q: GC는 어떻게 "죽은" 객체를 찾아낼까?
Q: volatile과 synchronized의 차이는 무엇인가?
Q: ClassLoader는 왜 3단계로 나뉘어 있을까?
```

#### **학습 체크리스트:**
- [ ] JVM 메모리 구조 완벽 이해
  - Heap (Young Gen, Old Gen)
  - Stack (Thread-local)
  - Metaspace (Java 8+)
  - Direct Memory

- [ ] GC 알고리즘 깊이 파기
  - Serial GC vs Parallel GC
  - G1GC의 Region 개념
  - ZGC의 Colored Pointer
  - GC 로그 분석 실습

- [ ] Java Concurrency
  - Memory Model (happens-before)
  - volatile의 가시성 보장
  - synchronized의 Lock
  - Lock-Free 알고리즘

#### **추천 학습 자료:**
- 📖 "Optimizing Java" - 벤자민 J. 에번스
- 📖 "Java Performance" - 스콧 오크스
- 🎥 "Understanding the JVM" - Oracle 공식 세미나
- 📝 JEP (JDK Enhancement Proposals) 읽기

---

### 2. 🍃 Spring Framework 내부 동작 원리

#### **근간이 되는 질문들:**
```
Q: @Autowired는 어떻게 자동으로 주입될까?
Q: @Transactional은 왜 public 메서드만 작동할까?
Q: AOP Proxy는 언제 CGLIB를 쓰고 언제 JDK Dynamic Proxy를 쓸까?
Q: Spring Boot는 어떻게 설정 없이 작동할까?
```

#### **학습 체크리스트:**
- [ ] IoC Container 깊이 이해
  - BeanFactory vs ApplicationContext
  - Bean Lifecycle (11단계)
  - BeanPostProcessor 활용
  - Circular Dependency 해결

- [ ] AOP 내부 구조
  - Proxy 패턴의 한계
  - CGLIB vs JDK Dynamic Proxy
  - AspectJ와의 차이
  - @Transactional의 내부 동작

- [ ] Spring Transaction
  - PlatformTransactionManager
  - 전파 속성 7가지 (REQUIRED, REQUIRES_NEW...)
  - 격리 수준 4가지 (READ_COMMITTED...)
  - @Transactional 실패 케이스

- [ ] Spring Boot Auto-configuration
  - @Conditional 시리즈
  - spring.factories 메커니즘
  - starter의 역할

#### **추천 학습 자료:**
- 📖 "토비의 스프링 3.1" - 이일민 (바이블)
- 📖 "Spring 5 Recipes" - 마틴 데이넘
- 🎥 "Spring 핵심 원리" - 김영한 강의
- 📝 Spring 소스 코드 직접 읽기

---

### 3. 💾 Database & JPA 성능 최적화

#### **근간이 되는 질문들:**
```
Q: N+1 문제는 왜 발생할까?
Q: 영속성 컨텍스트는 왜 필요할까?
Q: 인덱스는 언제 사용되고 언제 무시될까?
Q: DB 락은 언제 걸리고 언제 풀릴까?
```

#### **학습 체크리스트:**
- [ ] JPA N+1 문제 완벽 해결
  - 즉시 로딩 vs 지연 로딩
  - Fetch Join 전략
  - @EntityGraph 활용
  - @BatchSize 설정

- [ ] 영속성 컨텍스트
  - 1차 캐시 동작 원리
  - Dirty Checking 메커니즘
  - Write-Behind 전략
  - 플러시 타이밍

- [ ] DB 인덱스 설계
  - B-Tree vs Hash Index
  - 복합 인덱스 설계 원칙
  - Covering Index
  - 실행 계획 (EXPLAIN) 분석

- [ ] DB 락과 동시성
  - Optimistic Lock (낙관적 락)
  - Pessimistic Lock (비관적 락)
  - 데드락 감지와 해결
  - MVCC (Multi-Version Concurrency Control)

#### **추천 학습 자료:**
- 📖 "자바 ORM 표준 JPA 프로그래밍" - 김영한 (JPA 바이블)
- 📖 "Real MySQL" - 이성욱 (DB 바이블)
- 📖 "High Performance MySQL" - Baron Schwartz
- 🎥 "JPA 최적화" - 김영한 강의

---

### 4. 🏗️ 시스템 설계 & 아키텍처 패턴

#### **근간이 되는 질문들:**
```
Q: 레이어드 아키텍처의 한계는 무엇인가?
Q: DDD의 Aggregate는 왜 필요한가?
Q: 이벤트 드리븐 아키텍처의 트레이드오프는?
Q: CQRS는 언제 도입해야 하는가?
```

#### **학습 체크리스트:**
- [ ] 도메인 주도 설계 (DDD)
  - Ubiquitous Language
  - Bounded Context
  - Aggregate 설계 원칙
  - Entity vs Value Object
  - Domain Event

- [ ] 헥사고날 아키텍처
  - 포트와 어댑터 패턴
  - 의존성 역전 원칙 (DIP)
  - 도메인 독립성 보장
  - 테스트 용이성

- [ ] 이벤트 드리븐 아키텍처
  - 메시지 브로커 (Kafka, RabbitMQ)
  - 이벤트 스토밍
  - Saga 패턴
  - 최종 일관성 (Eventually Consistent)

- [ ] CQRS & Event Sourcing
  - Command와 Query 분리
  - Event Store 설계
  - Projection 구현
  - 언제 사용할까?

#### **추천 학습 자료:**
- 📖 "도메인 주도 설계" - 에릭 에번스 (DDD 원조)
- 📖 "도메인 주도 설계 구현" - 반 버논
- 📖 "마이크로서비스 패턴" - 크리스 리차드슨
- 📖 "Clean Architecture" - 로버트 C. 마틴

---

### 5. ⚡ 성능 튜닝 & 장애 대응

#### **근간이 되는 질문들:**
```
Q: 어플리케이션이 느려졌다. 어디서부터 볼까?
Q: OutOfMemoryError가 났다. 원인은?
Q: Thread가 Deadlock에 걸렸다. 어떻게 찾을까?
Q: DB 쿼리가 느리다. 병목은 어디?
```

#### **학습 체크리스트:**
- [ ] Thread Dump 분석
  - jstack 사용법
  - Thread 상태 (RUNNABLE, WAITING...)
  - Deadlock 감지
  - CPU 사용률 높은 Thread 찾기

- [ ] Heap Dump 분석
  - jmap 사용법
  - Memory Leak 찾기
  - Shallow Size vs Retained Size
  - MAT (Memory Analyzer Tool) 활용

- [ ] 프로파일링
  - JProfiler, VisualVM 사용
  - Method 레벨 성능 측정
  - Object Allocation 추적
  - Hot Spot 찾기

- [ ] 캐시 전략
  - Cache Aside Pattern
  - Write-Through vs Write-Behind
  - Cache Stampede 대응
  - Redis vs Caffeine 선택

- [ ] DB Connection Pool 튜닝
  - HikariCP 설정
  - maximumPoolSize 계산
  - Connection Timeout 설정
  - Pool 사이즈 모니터링

#### **추천 학습 자료:**
- 📖 "Optimizing Java" - 벤자민 J. 에번스
- 📖 "자바 트러블슈팅" - 이상민
- 📖 "엔터프라이즈 애플리케이션 아키텍처 패턴" - 마틴 파울러
- 🎥 "대용량 트래픽 처리" - 우아한형제들 세미나

---

## 💡 시니어 개발자의 학습법

### **1. 소스 코드를 읽어라**
```java
// Spring의 TransactionInterceptor 소스 읽기
// JPA의 LazyInitializationException 발생 지점 추적
// HikariCP의 Connection Pool 로직 분석
```

### **2. 문제를 직접 재현하라**
```java
// N+1 문제를 의도적으로 발생시키기
// Deadlock 상황 만들어보기
// Memory Leak 재현하기
```

### **3. 블로그가 아닌 공식 문서를 읽어라**
```
- Spring Reference Documentation
- JPA Specification
- Java Language Specification
- Database 공식 문서
```

### **4. 실무 문제를 기술 블로그에 작성하라**
```
"이 문제를 어떻게 해결했는가?"
"왜 이 방법을 선택했는가?"
"어떤 트레이드오프가 있었는가?"
```

---

## 🎯 주간 학습 계획 (시니어 개발자용)

### **월요일: Core Java & JVM** (90분)
```
- GC 로그 분석 실습 (30분)
- Thread Dump 읽는 법 (30분)
- Concurrency 패턴 구현 (30분)
```

### **화요일: Spring 내부 구조** (90분)
```
- AOP Proxy 소스 읽기 (40분)
- @Transactional 동작 추적 (30분)
- BeanPostProcessor 구현 (20분)
```

### **수요일: DB & JPA** (90분)
```
- N+1 문제 해결 실습 (40분)
- 실행 계획 분석 (30분)
- 인덱스 설계 리뷰 (20분)
```

### **목요일: 아키텍처 & 설계** (90분)
```
- DDD Aggregate 설계 (40분)
- 헥사고날 아키텍처 적용 (30분)
- 이벤트 드리븐 설계 (20분)
```

### **금요일: 성능 & 장애** (90분)
```
- 프로파일링 실습 (40분)
- 캐시 전략 검토 (30분)
- Connection Pool 튜닝 (20분)
```

### **주말: 통합 프로젝트** (120분)
```
- 실무 문제를 DDD로 설계
- 성능 최적화 적용
- 기술 블로그 작성
```

---

## 📊 AI가 분석하는 것

### **시니어 개발자 관점:**
```
✅ 근간이 되는 지식을 쌓고 있는가?
✅ 깊이 있는 학습을 하고 있는가?
✅ 실무에 적용 가능한 학습인가?
✅ 트레이드오프를 이해하고 있는가?
```

### **AI 조언 예시:**
```
[체크] JVM 메모리 구조 30분 ☑️
[체크] GC 알고리즘 분석 40분 ☑️

[AI 분석]
☕ Core Java/JVM: 70분 (훌륭합니다!)

💡 다음 단계 추천:
1. Spring AOP Proxy 내부 동작도 학습하세요
   → Java와 Spring을 연결하는 지식
2. JPA의 Proxy 패턴도 함께 이해하면 시너지!
3. 실무에서 GC 튜닝 경험을 블로그로 작성해보세요
```

---

## 🏆 시니어 개발자의 목표

### **기술적 목표:**
```
✅ 소스 코드를 읽고 이해할 수 있다
✅ 내부 동작 원리를 설명할 수 있다
✅ 장애 상황에서 근본 원인을 찾을 수 있다
✅ 설계 결정의 트레이드오프를 설명할 수 있다
```

### **성장 지표:**
```
- 블로그에 깊이 있는 기술 글 작성
- 사내 기술 세미나 발표
- 오픈소스 프로젝트 기여
- 주니어 개발자 멘토링
```

---

## 🎊 명령어

```bash
# 시작
./start-senior-monitor.sh

# Notion 확인
open "https://notion.so/2a77ef09c555810ab95fdddc8d5f554c"

# 로그 확인
tail -f senior-monitor.log
```

---

## 📚 필독서 목록

### **Java 깊이 파기:**
1. ⭐⭐⭐ "Effective Java 3판" - 조슈아 블로크
2. ⭐⭐⭐ "Optimizing Java" - 벤자민 J. 에번스
3. ⭐⭐ "Java Concurrency in Practice" - 브라이언 괴츠
4. ⭐⭐ "자바 트러블슈팅" - 이상민

### **Spring 마스터:**
1. ⭐⭐⭐ "토비의 스프링 3.1" - 이일민
2. ⭐⭐ "Spring 5 Recipes" - 마틴 데이넘
3. ⭐⭐ "자바 ORM 표준 JPA 프로그래밍" - 김영한

### **아키텍처 & 설계:**
1. ⭐⭐⭐ "도메인 주도 설계" - 에릭 에번스
2. ⭐⭐⭐ "Clean Architecture" - 로버트 C. 마틴
3. ⭐⭐ "마이크로서비스 패턴" - 크리스 리차드슨
4. ⭐⭐ "엔터프라이즈 애플리케이션 아키텍처 패턴" - 마틴 파울러

---

**깊이 있는 학습을 시작하세요!** ☕🚀

```bash
./start-senior-monitor.sh
```

**"왜?"를 물을 수 있는 개발자가 되세요!** 💪
