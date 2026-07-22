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

    /**
     * Returns fee data shaped for the frontend:
     * { summary: { total_due, total_paid, next_due_date }, breakdown: [...], history: [...] }
     */
    public Map<String, Object> getFeesForStudent(Student student) {
        List<FeeTransaction> history = feeTransactionRepository.findByStudentOrderByTransactionDateDesc(student);

        double totalDue = history.stream()
                .mapToDouble(FeeTransaction::getAmount)
                .sum();

        double totalPaid = history.stream()
                .filter(t -> "Success".equals(t.getStatus()))
                .mapToDouble(FeeTransaction::getAmount)
                .sum();

        Map<String, Object> summary = new HashMap<>();
        summary.put("total_due", totalDue);
        summary.put("total_paid", totalPaid);
        summary.put("next_due_date", "2025-12-31");

        // Map breakdown dynamically from database records
        List<Map<String, Object>> breakdown = history.stream().map(t -> {
            Map<String, Object> m = new HashMap<>();
            m.put("type", t.getDescription());
            m.put("amount", t.getAmount());
            m.put("paid", "Success".equals(t.getStatus()) ? t.getAmount() : 0.0);
            m.put("status", "Success".equals(t.getStatus()) ? "Paid" : "Pending");
            return m;
        }).toList();

        List<Map<String, Object>> formattedHistory = history.stream()
                .filter(t -> "Success".equals(t.getStatus()))
                .map(t -> {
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
        String mode = "Online";
        if (paymentData.get("method") != null) {
            mode = (String) paymentData.get("method");
        }

        List<FeeTransaction> pendingTxns = feeTransactionRepository.findByStudentOrderByTransactionDateDesc(student)
                .stream()
                .filter(t -> "Pending".equals(t.getStatus()))
                .toList();

        String receiptNo = "RCP" + System.currentTimeMillis();
        for (FeeTransaction t : pendingTxns) {
            t.setStatus("Success");
            t.setMode(mode);
            t.setTransactionDate(LocalDateTime.now());
            t.setReceiptNumber(receiptNo);
            feeTransactionRepository.save(t);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("transaction_id", receiptNo);
        response.put("message", "Payment Successful!");
        response.put("receipt_no", receiptNo);
        return response;
    }
}
