package com.finanzas.servicio;

import com.finanzas.modelo.Transaccion;
import com.finanzas.repositorio.TransaccionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TransaccionService {

    private final TransaccionRepository transaccionRepository;

    @Transactional
    public Transaccion save(Transaccion transaccion) {
        return transaccionRepository.save(transaccion);
    }

    public List<Transaccion> findAll() {
        return transaccionRepository.findAll();
    }

    public Optional<Transaccion> findById(Long id) {
        return transaccionRepository.findById(id);
    }

    @Transactional
    public void deleteById(Long id) {
        transaccionRepository.deleteById(id);
    }
}

