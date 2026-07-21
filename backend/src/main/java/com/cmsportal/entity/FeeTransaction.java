package com.cmsportal.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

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

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    private String description;
    private Double amount;
    private String mode; // Online / Cash / Cheque
    private String status; // Success / Failed / Pending
    private LocalDateTime transactionDate;
    private String receiptNumber;
}
