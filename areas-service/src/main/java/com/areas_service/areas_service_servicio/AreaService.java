package com.areas_service.areas_service_servicio;

import com.areas_service.areas_service_entity.Area;
import java.util.List;
import java.util.Optional;

public interface AreaService {

    List<Area> getAllAreas();

    Optional<Area> getAreaById(Long id);

    Area createArea(Area area);

    Area updateArea(Long id, Area area);

    void deleteArea(Long id);
}
