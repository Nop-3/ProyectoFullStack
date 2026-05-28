package com.finanzas.servicio;

import com.finanzas.modelo.Deuda;
import com.finanzas.repositorio.DeudaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DeudaService {

    private final DeudaRepository deudaRepository;

    @Transactional
    public Deuda save(Deuda deuda) {
        return deudaRepository.save(deuda);
    }

    public List<Deuda> findAll() {
        return deudaRepository.findAll();
    }

    public Optional<Deuda> findById(Long id) {
        return deudaRepository.findById(id);
    }

    @Transactional
    public void deleteById(Long id) {
        deudaRepository.deleteById(id);
    }
}

