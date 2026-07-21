package com.cmsportal.repository;

import com.cmsportal.entity.TimetableEvent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimetableEventRepository extends JpaRepository<TimetableEvent, Long> {
}
