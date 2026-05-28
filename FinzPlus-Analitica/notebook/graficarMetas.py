def generar_reporte_grafico_metas(agrupaciones_metas):
    """
    Toma las agrupaciones resultantes de la tabla de Metas
    y genera los archivos visuales en la carpeta de assets.
    """
    print("\n=== GENERANDO GRÁFICOS DE METAS ===")
    
    # 1. Gráfico de Líneas: Fechas límite de las metas
    graficar_lineas(
        datos_agrupados=agrupaciones_metas["agrupacion1"],
        columna_eje_x="fecha_limite",
        columna_eje_y="conteo",
        titulo="Cronograma de Cumplimiento de Metas",
        color_linea="#4CAF50", # Verde para ahorro/crecimiento
        nombre_archivo="metas_cronograma_lineas.png"
    )
    
    # 2. Gráfico de Barras: Metas más ambiciosas por categoría
    graficar_barras(
        datos_agrupados=agrupaciones_metas["agrupacion2"],
        columna_categorias="nombre",
        columna_valores="conteo",
        titulo="Metas de Gran Volumen (>= 5M) por Categoría",
        color_barras="#00ACC1", # Cyan/Azul verdoso
        nombre_archivo="metas_ambiciosas_barras.png"
    )
    
    # 3. Mapa de Calor: Usuarios vs Categorías con ahorros activos
    graficar_mapa_calor(
        datos_agrupados=agrupaciones_metas["agrupacion3"],
        columna_filas="usuario_id",
        columna_columnas="nombre",
        columna_valores="conteo",
        titulo="Mapa de Actividad de Ahorro por Usuario",
        paleta_color="YlGn", # Paleta verde/amarilla de progreso
        nombre_archivo="metas_usuarios_heatmap.png"
    )
    
    # 4. Gráfico de Torta: Metas en ceros (Procrastinadas)
    graficar_torta(
        datos_agrupados=agrupaciones_metas["agrupacion4"],
        columna_etiquetas="nombre",
        columna_valores="conteo",
        titulo="Distribución de Metas Sin Iniciar (Monto Actual = 0)",
        lista_colores=["#FFB300", "#7E57C2", "#26A69A", "#EC407A", "#26C6DA"],
        nombre_archivo="metas_sin_iniciar_torta.png"
    )
