package com.areas_service.areas_service_servicio; 

import com.areas_service.areas_service_entity.Area; 
import com.areas_service.areas_service_exception.ResourceNotFoundException; 
import com.areas_service.areas_service_repository.AreaRepository; 
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AreaServiceImpl implements AreaService {

    private final AreaRepository areaRepository;

    @Override
    public List<Area> getAllAreas() {
        return areaRepository.findAll();
    }

    @Override
    public Optional<Area> getAreaById(Long id) {
        return areaRepository.findById(id);
    }

    @Override
    public Area createArea(Area area) {
        return areaRepository.save(area);
    }

    @Override
    public Area updateArea(Long id, Area area) {
        Area existingArea = areaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Area no encontrada con id: " + id));
        existingArea.setNombre(area.getNombre());
        return areaRepository.save(existingArea);
    }

    @Override
    public void deleteArea(Long id) {
        Area existingArea = areaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Area no encontrada con id: " + id));
        areaRepository.delete(existingArea);
    }
}
