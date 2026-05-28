package com.finanzas.controlador;

import com.finanzas.modelo.Cuenta;
import com.finanzas.servicio.CuentaService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/cuentas")
@RequiredArgsConstructor
public class CuentaController {

    private final CuentaService cuentaService;

    @PostMapping
    public Cuenta create(@RequestBody Cuenta cuenta) {
        return cuentaService.save(cuenta);
    }

    @GetMapping
    public List<Cuenta> findAll() {
        return cuentaService.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Cuenta> findById(@PathVariable Long id) {
        return cuentaService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        cuentaService.deleteById(id);
    }
}

