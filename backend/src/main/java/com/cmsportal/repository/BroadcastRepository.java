package com.cmsportal.repository;

import com.cmsportal.entity.Broadcast;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BroadcastRepository extends JpaRepository<Broadcast, Long> {
    List<Broadcast> findAllByOrderBySentAtDesc();
}
