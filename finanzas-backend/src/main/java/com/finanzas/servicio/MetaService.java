package com.finanzas.servicio;

import com.finanzas.modelo.Meta;
import com.finanzas.repositorio.MetaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MetaService {

    private final MetaRepository metaRepository;

    @Transactional
    public Meta save(Meta meta) {
        return metaRepository.save(meta);
    }

    public List<Meta> findAll() {
        return metaRepository.findAll();
    }

    public Optional<Meta> findById(Long id) {
        return metaRepository.findById(id);
    }

    @Transactional
    public void deleteById(Long id) {
        metaRepository.deleteById(id);
    }
}

