package com.finanzas.servicio;

import com.finanzas.modelo.Cuenta;
import com.finanzas.repositorio.CuentaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CuentaService {

    private final CuentaRepository cuentaRepository;

    @Transactional
    public Cuenta save(Cuenta cuenta) {
        return cuentaRepository.save(cuenta);
    }

    public List<Cuenta> findAll() {
        return cuentaRepository.findAll();
    }

    public Optional<Cuenta> findById(Long id) {
        return cuentaRepository.findById(id);
    }

    @Transactional
    public void deleteById(Long id) {
        cuentaRepository.deleteById(id);
    }
}

