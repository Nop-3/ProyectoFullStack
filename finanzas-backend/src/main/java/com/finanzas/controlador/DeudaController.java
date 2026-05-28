package com.finanzas.controlador;

import com.finanzas.modelo.Deuda;
import com.finanzas.servicio.DeudaService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/deudas")
@RequiredArgsConstructor
public class DeudaController {

    private final DeudaService deudaService;

    @PostMapping
    public Deuda create(@RequestBody Deuda deuda) {
        return deudaService.save(deuda);
    }

    @GetMapping
    public List<Deuda> findAll() {
        return deudaService.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Deuda> findById(@PathVariable Long id) {
        return deudaService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        deudaService.deleteById(id);
    }
}

