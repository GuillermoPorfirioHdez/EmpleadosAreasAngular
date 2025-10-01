package com.areas_service.areas_service_repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.areas_service.areas_service_entity.Area; // ✅ CORRECTO

@Repository
public interface AreaRepository extends JpaRepository<Area, Long> { }
