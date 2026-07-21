package com.cmsportal.repository;

import com.cmsportal.entity.FeeTransaction;
import com.cmsportal.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeeTransactionRepository extends JpaRepository<FeeTransaction, Long> {
    List<FeeTransaction> findByStudentOrderByTransactionDateDesc(Student student);
}
