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

        List<Map<String, Object>> formattedHistory = history.stream().map(t -> {
            Map<String, Object> m = new HashMap<>();
            m.put("receipt_no", t.getReceiptNumber());
            m.put("date", t.getTransactionDate().toLocalDate().toString());
            m.put("amount", t.getAmount());
            m.put("method", t.getMode());
            m.put("status", t.getStatus());
            return m;
        }).toList();

        Map<String, Object> result = new HashMap<>();
        result.put("summary", summary);
        result.put("breakdown", breakdown);
        result.put("history", formattedHistory);
        return result;
    }

    public Map<String, Object> recordPayment(Student student, Map<String, Object> paymentData) {
        double amount = TOTAL_FEE;
        if (paymentData.get("amount") != null) {
            amount = ((Number) paymentData.get("amount")).doubleValue();
        }
        String mode = "Online";
        if (paymentData.get("method") != null) {
            mode = (String) paymentData.get("method");
        }

        FeeTransaction txn = FeeTransaction.builder()
                .student(student)
                .description("Online Payment")
                .amount(amount)
                .mode(mode)
                .status("Success")
                .transactionDate(LocalDateTime.now())
                .receiptNumber("RCP" + System.currentTimeMillis())
                .build();
        
        FeeTransaction saved = feeTransactionRepository.save(txn);

        Map<String, Object> response = new HashMap<>();
        response.put("transaction_id", saved.getReceiptNumber());
        response.put("message", "Payment Successful!");
        response.put("amount", saved.getAmount());
        response.put("receipt_no", saved.getReceiptNumber());
        return response;
    }

    private Map<String, Object> feeBreakdownItem(String name, double amount, boolean paid) {
        Map<String, Object> item = new HashMap<>();
        item.put("type", name);
        item.put("amount", amount);
        item.put("paid", paid ? amount : 0);
        item.put("status", paid ? "Paid" : "Pending");
        return item;
    }
}
