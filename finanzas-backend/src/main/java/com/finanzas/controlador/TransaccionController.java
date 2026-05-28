package com.finanzas.controlador;

import com.finanzas.modelo.Transaccion;
import com.finanzas.servicio.TransaccionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/transacciones")
@RequiredArgsConstructor
public class TransaccionController {

    private final TransaccionService transaccionService;

    @PostMapping
    public Transaccion create(@RequestBody Transaccion transaccion) {
        return transaccionService.save(transaccion);
    }

    @GetMapping
    public List<Transaccion> findAll() {
        return transaccionService.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Transaccion> findById(@PathVariable Long id) {
        return transaccionService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        transaccionService.deleteById(id);
    }
}

