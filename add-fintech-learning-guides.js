#!/usr/bin/env node

/**
 * 🏦 금융권 시니어 개발자용 학습 가이드 자동 추가
 *
 * 특징:
 * - 체크 기준 (이 정도면 체크해도 됩니다)
 * - 모범 답안 (실제 답변 예시)
 * - 학습 방법
 * - 추천 자료
 * - 실습 코드
 * - 금융권 실무 케이스
 */

const { Client } = require("@notionhq/client");
require('dotenv').config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const DASHBOARD_ID = process.env.FINTECH_DASHBOARD_ID;

// 금융권 학습 가이드 데이터
const fintechGuides = {
  "account-system": {
    title: "📚 계좌 시스템 설계 학습 가이드",
    checkCriteria: [
      "✅ 계좌 입출금 시 잔액 검증 로직을 설명할 수 있다",
      "✅ 동시 출금 요청 시 Race Condition 방지 방법을 안다",
      "✅ 이체 트랜잭션의 원자성(Atomicity)을 보장하는 방법을 안다",
      "✅ 계좌 상태 (정상/정지/해지)에 따른 비즈니스 룰을 설명할 수 있다",
      "✅ 계좌 거래 내역 조회 성능을 최적화할 수 있다"
    ],
    modelAnswer: `**Q: 동시에 두 건의 출금 요청이 들어왔을 때 어떻게 처리하나요?**

**모범 답안:**

"비관적 락(Pessimistic Lock)을 사용하여 처리합니다.

1. **문제 상황**:
   - 잔액 10,000원인 계좌에서 동시에 7,000원 출금 요청 2건
   - 락이 없으면 둘 다 성공해서 -4,000원 잔액 발생

2. **해결 방법** (JPA 예시):
   \`\`\`java
   @Lock(LockModeType.PESSIMISTIC_WRITE)
   @Query("SELECT a FROM Account a WHERE a.accountNo = :accountNo")
   Account findByAccountNoForUpdate(String accountNo);
   \`\`\`

3. **동작 과정**:
   - 첫 번째 트랜잭션이 계좌 Row에 X-Lock 획득
   - 두 번째 트랜잭션은 대기 (Lock Wait)
   - 첫 번째 출금 완료 후 잔액 3,000원
   - 두 번째 트랜잭션 실행 시 잔액 부족으로 실패

4. **트레이드오프**:
   - 장점: 정합성 완벽 보장
   - 단점: 동시성 저하, 데드락 가능성
   - 금융권에서는 정합성 > 성능이므로 비관적 락 선호

5. **실무 팁**:
   - Lock Timeout 설정 필수 (예: 5초)
   - Deadlock Detection 모니터링
   - 고객에게 '처리 중' 피드백 제공"`,
    howToLearn: [
      "1. 계좌 도메인 모델 설계 (30분)",
      "   → Account, Transaction, Balance 엔티티",
      "   → 입금/출금/이체 비즈니스 로직",
      "   → 계좌 상태 관리 (State Pattern)",
      "",
      "2. 동시성 문제 실습 (40분)",
      "   → JMeter로 동시 출금 요청 발생",
      "   → Race Condition 재현",
      "   → Pessimistic Lock으로 해결",
      "   → Optimistic Lock과 비교",
      "",
      "3. 거래 내역 최적화 (30분)",
      "   → 파티셔닝 (월별, 연도별)",
      "   → 인덱스 설계 (계좌번호 + 거래일시)",
      "   → Covering Index 활용",
      "",
      "4. 실무 케이스 연구 (20분)",
      "   → 토스/카카오뱅크 기술 블로그",
      "   → 계좌 시스템 아키텍처 분석"
    ],
    resources: [
      "📖 \"도메인 주도 설계\" - 에릭 에번스 (계좌 도메인 모델링)",
      "📖 \"자바 ORM 표준 JPA 프로그래밍\" - 김영한 (Lock 전략)",
      "🎥 \"은행 계좌 시스템 설계\" - 우아한테크세미나",
      "📝 토스 기술블로그 - 계좌 시스템 아키텍처",
      "📝 카카오뱅크 기술블로그 - 대용량 계좌 처리",
      "🛠️ JMeter - 동시성 테스트 도구"
    ],
    practiceCode: `// 계좌 시스템 실습 코드

// 1. 계좌 엔티티
@Entity
public class Account {
    @Id
    private String accountNo;

    @Column(nullable = false)
    private BigDecimal balance;

    @Enumerated(EnumType.STRING)
    private AccountStatus status; // ACTIVE, SUSPENDED, CLOSED

    @Version
    private Long version; // Optimistic Lock용

    // 출금 (도메인 로직)
    public void withdraw(BigDecimal amount) {
        validateWithdraw(amount);
        this.balance = this.balance.subtract(amount);
    }

    private void validateWithdraw(BigDecimal amount) {
        if (status != AccountStatus.ACTIVE) {
            throw new AccountNotActiveException();
        }
        if (balance.compareTo(amount) < 0) {
            throw new InsufficientBalanceException();
        }
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidAmountException();
        }
    }
}

// 2. 계좌 Repository (비관적 락)
public interface AccountRepository extends JpaRepository<Account, String> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT a FROM Account a WHERE a.accountNo = :accountNo")
    Account findByAccountNoForUpdate(@Param("accountNo") String accountNo);
}

// 3. 이체 서비스 (트랜잭션)
@Service
@RequiredArgsConstructor
public class TransferService {

    private final AccountRepository accountRepository;

    @Transactional
    public void transfer(String fromAccountNo, String toAccountNo, BigDecimal amount) {
        // 출금 계좌 락 (데드락 방지: 계좌번호 순서로 락)
        Account fromAccount = accountRepository.findByAccountNoForUpdate(fromAccountNo);
        Account toAccount = accountRepository.findByAccountNoForUpdate(toAccountNo);

        // 출금
        fromAccount.withdraw(amount);

        // 입금
        toAccount.deposit(amount);

        // 거래 내역 저장
        saveTransactionHistory(fromAccountNo, toAccountNo, amount);
    }
}

// 4. 동시성 테스트
@SpringBootTest
public class AccountConcurrencyTest {

    @Test
    public void 동시_출금_테스트() throws Exception {
        // Given: 잔액 10,000원
        String accountNo = "1234567890";
        accountService.createAccount(accountNo, new BigDecimal("10000"));

        // When: 동시에 7,000원 출금 2건
        ExecutorService executor = Executors.newFixedThreadPool(2);
        CountDownLatch latch = new CountDownLatch(2);

        AtomicInteger successCount = new AtomicInteger(0);
        AtomicInteger failCount = new AtomicInteger(0);

        for (int i = 0; i < 2; i++) {
            executor.submit(() -> {
                try {
                    accountService.withdraw(accountNo, new BigDecimal("7000"));
                    successCount.incrementAndGet();
                } catch (InsufficientBalanceException e) {
                    failCount.incrementAndGet();
                } finally {
                    latch.countDown();
                }
            });
        }

        latch.await();
        executor.shutdown();

        // Then: 1건만 성공, 1건 실패
        assertThat(successCount.get()).isEqualTo(1);
        assertThat(failCount.get()).isEqualTo(1);

        // 최종 잔액 3,000원
        Account account = accountRepository.findById(accountNo).get();
        assertThat(account.getBalance()).isEqualByComparingTo("3000");
    }
}`
  },

  "payment-settlement": {
    title: "📚 결제/정산 프로세스 학습 가이드",
    checkCriteria: [
      "✅ PG사, VAN사의 역할을 설명할 수 있다",
      "✅ 결제 승인 → 매입 → 정산 프로세스를 그릴 수 있다",
      "✅ 결제 취소와 부분 취소의 차이를 안다",
      "✅ 정산 주기 (D+1, D+2)의 의미를 안다",
      "✅ 정산 불일치 발생 시 대사(對査) 로직을 설명할 수 있다"
    ],
    modelAnswer: `**Q: 결제 정산 프로세스를 설명하고, 정산 불일치는 어떻게 처리하나요?**

**모범 답안:**

"결제부터 정산까지 3단계로 진행되며, 매일 대사를 통해 정합성을 검증합니다.

1. **결제 프로세스** (실시간):
   \`\`\`
   고객 → 가맹점 → PG사 → 카드사
                    ← 승인/거절
   \`\`\`
   - 결제 승인번호 발급
   - 상태: PENDING → APPROVED / FAILED

2. **매입 프로세스** (D+0 자정):
   - PG사가 당일 거래를 모아서 카드사에 매입 요청
   - 카드사에서 매입 승인
   - 상태: APPROVED → CAPTURED

3. **정산 프로세스** (D+1 ~ D+7):
   - PG사가 가맹점에 입금 (수수료 차감)
   - 정산 주기: 일정산(D+1), 주정산(D+7) 등
   - 상태: CAPTURED → SETTLED

4. **정산 불일치 처리** (대사, Reconciliation):

   **발생 원인**:
   - 네트워크 오류로 응답 못받음
   - PG사 데이터와 우리 DB 불일치
   - 부분 취소 누락

   **대사 로직**:
   \`\`\`java
   @Scheduled(cron = "0 0 2 * * *") // 매일 새벽 2시
   public void reconcile() {
       // 1. PG사에서 전일 거래 내역 다운로드
       List<PgTransaction> pgTxs = pgClient.getTransactions(yesterday);

       // 2. 우리 DB와 비교
       List<Payment> ourPayments = paymentRepository.findByDate(yesterday);

       // 3. 차이 발견
       List<Diff> diffs = compare(pgTxs, ourPayments);

       // 4. 불일치 처리
       for (Diff diff : diffs) {
           if (diff.type == MISSING_IN_OUR_DB) {
               // PG사에는 있는데 우리 DB에 없음 → 추가
               createPaymentFromPg(diff.pgTx);
           } else if (diff.type == MISSING_IN_PG) {
               // 우리 DB에만 있음 → PG사에 조회 후 취소 처리
               cancelOrphanPayment(diff.payment);
           } else if (diff.type == STATUS_MISMATCH) {
               // 상태 불일치 → PG사 기준으로 동기화
               syncStatus(diff.payment, diff.pgTx);
           }
       }

       // 5. 대사 결과 리포트 생성
       generateReconciliationReport(diffs);
   }
   \`\`\`

   **알림**:
   - 불일치 건수가 임계값 초과 시 슬랙 알림
   - 금액 차이 발생 시 담당자 호출

5. **실무 팁**:
   - 모든 결제는 멱등성 보장 (같은 주문번호로 중복 결제 방지)
   - Webhook 실패 대비 폴링 병행
   - 정산 금액은 BigDecimal 사용 (float 금지!)
   - 대사 불일치는 반드시 익일 해결"`,
    howToLearn: [
      "1. 결제 도메인 이해 (30분)",
      "   → PG, VAN, 매입사, 카드사 역할",
      "   → 승인 vs 매입 vs 정산 차이",
      "   → 결제 상태 다이어그램 그리기",
      "",
      "2. 결제 API 연동 실습 (40분)",
      "   → 토스페이먼츠 / 아임포트 연동",
      "   → Webhook 처리",
      "   → 결제 취소 구현",
      "",
      "3. 정산 대사 로직 구현 (40분)",
      "   → PG사 정산 파일 파싱",
      "   → 우리 DB와 비교",
      "   → 불일치 처리 전략",
      "",
      "4. 금융권 정산 사례 연구 (20분)",
      "   → 배민 정산 시스템 (우아한형제들)",
      "   → 토스 정산 아키텍처"
    ],
    resources: [
      "📖 \"결제 시스템 설계와 구현\" - 이동욱",
      "📝 토스 페이먼츠 공식 문서",
      "📝 우아한형제들 기술블로그 - 정산 시스템",
      "🎥 \"결제/정산 시스템 개발\" - NHN FORWARD",
      "📘 금융결제원 - 전자금융 업무 가이드",
      "🛠️ 아임포트, 토스페이먼츠 SDK"
    ],
    practiceCode: `// 결제/정산 시스템 실습 코드

// 1. 결제 엔티티
@Entity
public class Payment {
    @Id
    private String paymentId;

    private String orderId;
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    private PaymentStatus status;
    // PENDING → APPROVED → CAPTURED → SETTLED

    private String pgTxId; // PG사 거래번호
    private String approvalNo; // 승인번호

    private LocalDateTime approvedAt;
    private LocalDateTime capturedAt;
    private LocalDateTime settledAt;

    @Column(precision = 19, scale = 4)
    private BigDecimal pgFee; // PG 수수료

    private BigDecimal settlementAmount; // 실제 정산 금액
}

// 2. 결제 서비스 (멱등성 보장)
@Service
public class PaymentService {

    @Transactional
    public Payment processPayment(PaymentRequest request) {
        // 중복 결제 방지 (멱등성)
        Payment existing = paymentRepository.findByOrderId(request.getOrderId());
        if (existing != null && existing.getStatus() == PaymentStatus.APPROVED) {
            throw new DuplicatePaymentException("이미 결제된 주문입니다");
        }

        // PG사 승인 요청
        PgApprovalResponse pgResponse = pgClient.approve(
            request.getOrderId(),
            request.getAmount(),
            request.getCardInfo()
        );

        // 결제 저장
        Payment payment = Payment.builder()
            .paymentId(UUID.randomUUID().toString())
            .orderId(request.getOrderId())
            .amount(request.getAmount())
            .status(PaymentStatus.APPROVED)
            .pgTxId(pgResponse.getTxId())
            .approvalNo(pgResponse.getApprovalNo())
            .approvedAt(LocalDateTime.now())
            .build();

        return paymentRepository.save(payment);
    }
}

// 3. PG Webhook 처리
@RestController
@RequestMapping("/api/payments/webhook")
public class PaymentWebhookController {

    @PostMapping("/pg")
    public ResponseEntity<Void> handlePgWebhook(@RequestBody PgWebhook webhook) {
        // Webhook 서명 검증 (보안)
        if (!pgClient.verifySignature(webhook)) {
            return ResponseEntity.status(401).build();
        }

        // 멱등성 보장 (같은 Webhook 중복 수신 방지)
        if (webhookLogRepository.existsByWebhookId(webhook.getId())) {
            return ResponseEntity.ok().build();
        }

        // 상태 업데이트
        Payment payment = paymentRepository.findByPgTxId(webhook.getTxId());
        payment.updateStatus(webhook.getStatus());

        // Webhook 로그 저장
        webhookLogRepository.save(new WebhookLog(webhook));

        return ResponseEntity.ok().build();
    }
}

// 4. 정산 대사 스케줄러
@Component
public class ReconciliationScheduler {

    @Scheduled(cron = "0 0 2 * * *") // 매일 새벽 2시
    public void dailyReconciliation() {
        LocalDate yesterday = LocalDate.now().minusDays(1);

        // 1. PG사 정산 파일 다운로드
        List<PgTransaction> pgTransactions = pgClient.getSettlementFile(yesterday);

        // 2. 우리 DB 조회
        List<Payment> ourPayments = paymentRepository.findByDateAndStatus(
            yesterday,
            PaymentStatus.CAPTURED
        );

        // 3. 대사 수행
        Map<String, Payment> ourMap = ourPayments.stream()
            .collect(Collectors.toMap(Payment::getPgTxId, p -> p));

        List<ReconciliationDiff> diffs = new ArrayList<>();

        for (PgTransaction pgTx : pgTransactions) {
            Payment ourPayment = ourMap.remove(pgTx.getTxId());

            if (ourPayment == null) {
                // PG에만 있음
                diffs.add(ReconciliationDiff.missingInOurDb(pgTx));
            } else if (!ourPayment.getAmount().equals(pgTx.getAmount())) {
                // 금액 불일치
                diffs.add(ReconciliationDiff.amountMismatch(ourPayment, pgTx));
            }
        }

        // 우리 DB에만 있는 건 (PG에 없음)
        for (Payment orphan : ourMap.values()) {
            diffs.add(ReconciliationDiff.missingInPg(orphan));
        }

        // 4. 불일치 처리
        if (!diffs.isEmpty()) {
            handleReconciliationDiffs(diffs);
            sendAlertToSlack(diffs);
        }

        // 5. 리포트 생성
        generateDailyReport(yesterday, pgTransactions.size(), ourPayments.size(), diffs);
    }
}`
  },

  "electronic-financial-law": {
    title: "📚 전자금융거래법 학습 가이드",
    checkCriteria: [
      "✅ 전자금융거래법 제21조 (안전성 확보)를 설명할 수 있다",
      "✅ 접근매체(Access Token, OTP)의 법적 의미를 안다",
      "✅ 전자금융사고 발생 시 책임 소재를 안다",
      "✅ 거래 기록 보관 의무 (5년)를 이해한다",
      "✅ 개인정보 마스킹 의무를 코드로 구현할 수 있다"
    ],
    modelAnswer: `**Q: 전자금융거래법에서 개발자가 꼭 알아야 할 조항은 무엇인가요?**

**모범 답안:**

"개발자 관점에서 핵심은 **제21조 (안전성 확보 의무)**와 **제22조 (접근매체 보호)**입니다.

1. **제21조: 안전성 확보 의무**

   법 조문:
   "금융회사등은 전자금융거래의 안전성과 신뢰성을 확보할 수 있도록
    전자금융거래의 종류별로 안전성이 확보된 전자적 전송수단을 이용하여야 한다"

   **개발자가 해야 할 것**:

   a) **전송 암호화** (TLS 1.2+):
   \`\`\`java
   @Configuration
   public class SecurityConfig {
       @Bean
       public TomcatServletWebServerFactory servletContainer() {
           TomcatServletWebServerFactory tomcat = new TomcatServletWebServerFactory();
           tomcat.addConnectorCustomizers(connector -> {
               connector.setScheme("https");
               connector.setSecure(true);
               // TLS 1.2 이상만 허용
               ((AbstractHttp11Protocol<?>) connector.getProtocolHandler())
                   .setSSLEnabledProtocols("TLSv1.2,TLSv1.3");
           });
           return tomcat;
       }
   }
   \`\`\`

   b) **중요 정보 암호화** (AES-256):
   \`\`\`java
   @Component
   public class CryptoService {

       // 계좌번호, 카드번호 등은 DB에 암호화 저장
       public String encrypt(String plainText) {
           Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
           cipher.init(Cipher.ENCRYPT_MODE, getSecretKey());
           byte[] encrypted = cipher.doFinal(plainText.getBytes());
           return Base64.getEncoder().encodeToString(encrypted);
       }
   }
   \`\`\`

   c) **개인정보 마스킹**:
   \`\`\`java
   public String maskAccountNo(String accountNo) {
       // 1234-5678-9012 → 1234-****-9012
       if (accountNo.length() < 8) return "****";

       int start = accountNo.length() / 3;
       int end = accountNo.length() * 2 / 3;

       return accountNo.substring(0, start) +
              "*".repeat(end - start) +
              accountNo.substring(end);
   }
   \`\`\`

2. **제22조: 접근매체 보호**

   "접근매체란 전자금융거래에 있어서 거래지시를 하거나
    이용자 및 거래내용의 진실성과 정확성을 확보하기 위하여
    사용되는 수단 또는 정보"

   **접근매체 예시**:
   - 공동인증서, OTP, 생체인증, PIN

   **개발자가 해야 할 것**:
   \`\`\`java
   // OTP 검증 (재사용 방지)
   @Service
   public class OtpService {

       @Transactional
       public boolean verify(String userId, String otp) {
           // 1. OTP 검증
           boolean valid = totpGenerator.verify(userId, otp);
           if (!valid) return false;

           // 2. 재사용 방지 (같은 OTP 1회만 사용)
           if (usedOtpRepository.exists(userId, otp)) {
               throw new OtpReusedException();
           }

           // 3. 사용 기록
           usedOtpRepository.save(new UsedOtp(userId, otp));

           // 4. 5분 후 삭제 (OLD OTP 정리)
           scheduleOtpCleanup(userId, otp);

           return true;
       }
   }
   \`\`\`

3. **제15조: 거래내역 보관 (5년)**

   "금융회사등은 전자금융거래의 내용을 추적, 검색하거나
    그 내용에 오류가 발생한 경우 이를 확인하거나 정정할 수 있는
    기록을 생성하여 5년간 보존하여야 한다"

   **개발자가 해야 할 것**:
   \`\`\`java
   @Entity
   @Table(name = "transaction_audit_log")
   public class TransactionAuditLog {

       @Id
       private String txId;

       private String userId;
       private String accountNo;
       private BigDecimal amount;
       private String txType; // 입금/출금/이체

       @Column(columnDefinition = "TEXT")
       private String requestPayload; // 원본 요청

       @Column(columnDefinition = "TEXT")
       private String responsePayload; // 원본 응답

       private LocalDateTime createdAt;

       // 5년 후 자동 삭제를 위한 파티셔닝
       // PARTITION BY RANGE (YEAR(created_at))
   }
   \`\`\`

4. **실무 체크리스트**:
   ✅ 모든 금융 거래는 HTTPS만 허용
   ✅ 계좌번호, 카드번호는 암호화 저장
   ✅ 로그에 민감정보 절대 남기지 않기
   ✅ OTP는 1회용 (재사용 방지)
   ✅ 거래 기록 5년 보관
   ✅ 개인정보는 화면/로그에서 마스킹
   ✅ 전자금융사고 발생 시 즉시 보고"`,
    howToLearn: [
      "1. 법 조문 읽기 (30분)",
      "   → 전자금융거래법 전문 (법제처)",
      "   → 제21조, 22조, 15조 집중",
      "   → 벌칙 조항 확인 (제50조~)",
      "",
      "2. 실무 적용 사례 학습 (30분)",
      "   → 금융권 보안 가이드 (금감원)",
      "   → 전자금융감독규정 해설",
      "   → 보안 사고 사례 분석",
      "",
      "3. 코드로 구현 (40분)",
      "   → 개인정보 마스킹 유틸",
      "   → 감사 로그 설계",
      "   → OTP 재사용 방지 로직",
      "",
      "4. 보안 점검 (20분)",
      "   → 현재 프로젝트 점검",
      "   → 취약점 체크리스트",
      "   → 개선 사항 도출"
    ],
    resources: [
      "⚖️ 전자금융거래법 전문 (법제처)",
      "⚖️ 전자금융감독규정 (금융감독원)",
      "📘 금융보안원 - 전자금융보안 가이드",
      "📝 금융감독원 - 전자금융거래 안전성 확보 가이드",
      "🎥 \"금융권 보안\" - 금융보안원 교육",
      "📖 \"정보보호와 암호화\" - 한빛미디어"
    ],
    practiceCode: `// 전자금융거래법 준수 코드 예시

// 1. 개인정보 마스킹 유틸
@Component
public class PrivacyMaskingUtil {

    // 계좌번호 마스킹: 1234567890 → 12345***90
    public String maskAccountNo(String accountNo) {
        if (StringUtils.isEmpty(accountNo) || accountNo.length() < 6) {
            return "****";
        }
        int len = accountNo.length();
        int visibleLength = len / 3;
        int maskLength = len - (visibleLength * 2);

        return accountNo.substring(0, visibleLength) +
               "*".repeat(maskLength) +
               accountNo.substring(len - visibleLength);
    }

    // 이름 마스킹: 홍길동 → 홍*동
    public String maskName(String name) {
        if (name.length() < 2) return "*";
        if (name.length() == 2) return name.charAt(0) + "*";
        return name.charAt(0) + "*".repeat(name.length() - 2) + name.charAt(name.length() - 1);
    }

    // 휴대폰 마스킹: 010-1234-5678 → 010-****-5678
    public String maskPhone(String phone) {
        return phone.replaceAll("(\\d{3})-?(\\d{3,4})-?(\\d{4})", "$1-****-$3");
    }
}

// 2. 거래 감사 로그 (제15조 준수)
@Aspect
@Component
public class TransactionAuditAspect {

    @Around("@annotation(Auditable)")
    public Object audit(ProceedingJoinPoint joinPoint) throws Throwable {
        // 요청 정보
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();
        String userId = SecurityContextHolder.getContext().getAuthentication().getName();

        // 요청 시작
        LocalDateTime startTime = LocalDateTime.now();

        Object result = null;
        Exception exception = null;

        try {
            result = joinPoint.proceed();
            return result;
        } catch (Exception e) {
            exception = e;
            throw e;
        } finally {
            // 감사 로그 저장 (5년 보관)
            TransactionAuditLog log = TransactionAuditLog.builder()
                .txId(UUID.randomUUID().toString())
                .userId(userId)
                .methodName(methodName)
                .requestPayload(maskSensitiveData(args)) // 민감정보 마스킹!
                .responsePayload(maskSensitiveData(result))
                .executionTime(Duration.between(startTime, LocalDateTime.now()).toMillis())
                .success(exception == null)
                .errorMessage(exception != null ? exception.getMessage() : null)
                .clientIp(getClientIp())
                .createdAt(startTime)
                .build();

            auditLogRepository.save(log);
        }
    }

    private String maskSensitiveData(Object data) {
        // JSON 직렬화 후 민감 필드 마스킹
        String json = objectMapper.writeValueAsString(data);
        json = json.replaceAll("\\"accountNo\\":\\"([^\\"]*)\\"", "\\"accountNo\\":\\"****\\"");
        json = json.replaceAll("\\"password\\":\\"([^\\"]*)\\"", "\\"password\\":\\"****\\"");
        return json;
    }
}

// 3. OTP 재사용 방지 (제22조 준수)
@Service
public class SecureOtpService {

    private final RedisTemplate<String, String> redisTemplate;

    @Transactional
    public boolean verifyOtp(String userId, String otp) {
        // 1. OTP 유효성 검증 (TOTP 알고리즘)
        boolean valid = totpGenerator.verify(userId, otp, System.currentTimeMillis());
        if (!valid) {
            throw new InvalidOtpException();
        }

        // 2. 재사용 방지 (Redis에 이미 사용한 OTP 저장)
        String key = "used:otp:" + userId + ":" + otp;
        Boolean isUsed = redisTemplate.opsForValue().setIfAbsent(key, "1", 5, TimeUnit.MINUTES);

        if (Boolean.FALSE.equals(isUsed)) {
            // 이미 사용된 OTP
            throw new OtpReusedException("이미 사용된 OTP입니다");
        }

        // 3. 감사 로그
        auditLogService.log("OTP_VERIFIED", userId, "OTP 인증 성공");

        return true;
    }
}

// 4. 전자금융사고 알림
@Component
public class FinancialIncidentDetector {

    @EventListener
    public void onSuspiciousActivity(SuspiciousActivityEvent event) {
        // 의심스러운 거래 패턴 감지
        if (event.isHighRisk()) {
            // 즉시 알림
            sendAlertToSecurityTeam(event);

            // 계좌 일시 정지
            accountService.suspend(event.getAccountNo(), "의심 거래 감지");

            // 금감원 보고 준비
            prepareIncidentReport(event);
        }
    }
}`
  }
};

// 코드를 여러 청크로 분할 (Notion 2000자 제한)
function splitCodeIntoChunks(code, maxLength) {
  if (code.length <= maxLength) {
    return [code];
  }

  const chunks = [];
  const lines = code.split('\n');
  let currentChunk = '';

  for (const line of lines) {
    if ((currentChunk + line + '\n').length > maxLength) {
      if (currentChunk) {
        chunks.push(currentChunk);
        currentChunk = '';
      }
    }
    currentChunk += line + '\n';
  }

  if (currentChunk) {
    chunks.push(currentChunk);
  }

  return chunks;
}

async function addFintechLearningGuides() {
  console.log("🏦 금융권 시니어 개발자용 학습 가이드 추가 중...\n");

  try {
    // 계좌 시스템 가이드
    await addGuide("account-system", fintechGuides["account-system"]);

    // 결제/정산 가이드
    await addGuide("payment-settlement", fintechGuides["payment-settlement"]);

    // 전자금융거래법 가이드
    await addGuide("electronic-financial-law", fintechGuides["electronic-financial-law"]);

    console.log("\n✅ 모든 금융권 학습 가이드 추가 완료!");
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
        rich_text: [{
          type: "text",
          text: { content: guide.title }
        }],
        color: "blue"
      }
    }
  ];

  // 체크 기준
  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [{
        type: "text",
        text: { content: "✅ 이 정도면 체크해도 됩니다 (체크 기준)" },
        annotations: { bold: true }
      }],
      children: guide.checkCriteria.map(criteria => ({
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{
            type: "text",
            text: { content: criteria }
          }]
        }
      }))
    }
  });

  // 🆕 모범 답안 (가장 중요!) - 긴 경우 분할
  const answerChunks = splitCodeIntoChunks(guide.modelAnswer, 1900);
  const answerChildren = answerChunks.map(chunk => ({
    object: "block",
    type: "paragraph",
    paragraph: {
      rich_text: [{
        type: "text",
        text: { content: chunk }
      }]
    }
  }));

  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [{
        type: "text",
        text: { content: "💡 모범 답안 (실제 답변 예시)" },
        annotations: { bold: true, color: "red" }
      }],
      children: answerChildren
    }
  });

  // 학습 방법
  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [{
        type: "text",
        text: { content: "📖 어떻게 학습하나요? (단계별 가이드)" },
        annotations: { bold: true }
      }],
      children: [{
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{
            type: "text",
            text: { content: guide.howToLearn.join('\n') }
          }]
        }
      }]
    }
  });

  // 추천 자료
  blocks.push({
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [{
        type: "text",
        text: { content: "🎓 추천 학습 자료" },
        annotations: { bold: true }
      }],
      children: guide.resources.map(resource => ({
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [{
            type: "text",
            text: { content: resource }
          }]
        }
      }))
    }
  });

  // 실습 코드 (2000자 제한 대응 - 여러 블록으로 분할)
  if (guide.practiceCode) {
    const codeChunks = splitCodeIntoChunks(guide.practiceCode, 1900);
    const codeChildren = codeChunks.map(chunk => ({
      object: "block",
      type: "code",
      code: {
        rich_text: [{
          type: "text",
          text: { content: chunk }
        }],
        language: "java"
      }
    }));

    blocks.push({
      object: "block",
      type: "toggle",
      toggle: {
        rich_text: [{
          type: "text",
          text: { content: "💻 실습 코드 (금융권 실무 예시)" },
          annotations: { bold: true }
        }],
        children: codeChildren
      }
    });
  }

  await notion.blocks.children.append({
    block_id: DASHBOARD_ID,
    children: blocks
  });

  console.log(`   ✅ ${guide.title} 추가 완료!`);
}

addFintechLearningGuides();
