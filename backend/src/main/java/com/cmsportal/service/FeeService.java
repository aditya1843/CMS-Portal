package com.cmsportal.service;

import com.cmsportal.entity.FeeTransaction;
import com.cmsportal.entity.Student;
import com.cmsportal.repository.FeeTransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class FeeService {

    private final FeeTransactionRepository feeTransactionRepository;

    private static final double TOTAL_FEE = 125000.0;

    /**
     * Returns fee data shaped for the frontend:
     * { summary: { total_due, total_paid, next_due_date }, breakdown: [...], history: [...] }
     */
    public Map<String, Object> getFeesForStudent(Student student) {
        List<FeeTransaction> history = feeTransactionRepository.findByStudentOrderByTransactionDateDesc(student);

        double totalPaid = history.stream()
                .filter(t -> "Success".equals(t.getStatus()))
                .mapToDouble(FeeTransaction::getAmount)
                .sum();

        Map<String, Object> summary = new HashMap<>();
        summary.put("total_due", TOTAL_FEE);
        summary.put("total_paid", totalPaid);
        summary.put("next_due_date", "2025-12-31");

        // Simple breakdown
        List<Map<String, Object>> breakdown = List.of(
                feeBreakdownItem("Tuition Fee", 80000, totalPaid >= 80000),
                feeBreakdownItem("Lab Fee", 15000, totalPaid >= 95000),
                feeBreakdownItem("Hostel Fee", 20000, totalPaid >= 115000),
                feeBreakdownItem("Exam Fee", 10000, totalPaid >= 125000)
        );

        Map<String, Object> result = new HashMap<>();
        result.put("summary", summary);
        result.put("breakdown", breakdown);
        result.put("history", history);
        return result;
    }

    public FeeTransaction recordPayment(Student student, Map<String, Object> paymentData) {
        FeeTransaction txn = FeeTransaction.builder()
                .student(student)
                .description("Online Payment")
                .amount(TOTAL_FEE)
                .mode("Online")
                .status("Success")
                .transactionDate(LocalDateTime.now())
                .receiptNumber("RCP" + System.currentTimeMillis())
                .build();
        return feeTransactionRepository.save(txn);
    }

    private Map<String, Object> feeBreakdownItem(String name, double amount, boolean paid) {
        Map<String, Object> item = new HashMap<>();
        item.put("name", name);
        item.put("amount", amount);
        item.put("paid", paid ? amount : 0);
        item.put("status", paid ? "Paid" : "Pending");
        return item;
    }
}
