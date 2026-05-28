package com.finanzas.controlador;

import com.finanzas.modelo.Meta;
import com.finanzas.servicio.MetaService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/metas")
@RequiredArgsConstructor
public class MetaController {

    private final MetaService metaService;

    @PostMapping
    public Meta create(@RequestBody Meta meta) {
        return metaService.save(meta);
    }

    @GetMapping
    public List<Meta> findAll() {
        return metaService.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Meta> findById(@PathVariable Long id) {
        return metaService.findById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) {
        metaService.deleteById(id);
    }
}

