package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Entity recording fee payment transactions for students.
 *
 * <p>Schema: {@code fee_transactions} table</p>
 * <ul>
 *   <li>Mode values: "Online" | "Cash" | "Cheque" | "DD"</li>
 *   <li>Status values: "Success" | "Failed" | "Pending"</li>
 *   <li>Receipt number is auto-generated on successful payment</li>
 *   <li>Transaction date is set at the time of payment initiation</li>
 * </ul>
 */
@Entity
@Table(name = "fee_transactions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeeTransaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** The student who made or owes this payment. */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    /** Description of the fee e.g. "Semester 1 Tuition Fee". */
    @Column(nullable = false, length = 255)
    private String description;

    /** Amount payable or paid in INR. */
    @Column(nullable = false)
    private Double amount;

    /** Payment mode: "Online" | "Cash" | "Cheque" | "DD". */
    @Column(nullable = false, length = 20)
    private String mode;

    /** Payment status: "Success" | "Failed" | "Pending". */
    @Column(nullable = false, length = 20)
    private String status;

    /** Timestamp when the transaction was initiated. */
    @Column(nullable = false)
    private LocalDateTime transactionDate;

    /** Unique receipt number generated upon successful payment. */
    @Column(unique = true, length = 50)
    private String receiptNumber;
}
