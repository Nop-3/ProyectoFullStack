def generar_reporte_grafico_deudas(agrupaciones_deudas):
    """
    Toma las agrupaciones resultantes de la tabla de Deudas
    y genera los archivos visuales en la carpeta de assets.
    """
    print("\n=== GENERANDO GRÁFICOS DE DEUDAS ===")
    
    # 1. Gráfico de Líneas: Vencimiento de deudas activas en el tiempo
    graficar_lineas(
        datos_agrupados=agrupaciones_deudas["agrupacion1"],
        columna_eje_x="fecha_vencimiento",
        columna_eje_y="conteo",
        titulo="Tendencia de Vencimiento de Deudas Activas",
        color_linea="#E53935", # Rojo para deudas
        nombre_archivo="deudas_vencimiento_lineas.png"
    )
    
    # 2. Gráfico de Barras: Deudas de alto valor por tipo
    graficar_barras(
        datos_agrupados=agrupaciones_deudas["agrupacion2"],
        columna_categorias="tipo",
        columna_valores="conteo",
        titulo="Cantidad de Deudas de Alto Valor (>= 1M) por Tipo",
        color_barras="#FB8C00", # Naranja
        nombre_archivo="deudas_alto_valor_barras.png"
    )
    
    # 3. Mapa de Calor: Relación Tipo vs Entidad en deudas sin abonar
    graficar_mapa_calor(
        datos_agrupados=agrupaciones_deudas["agrupacion3"],
        columna_filas="tipo",
        columna_columnas="persona_entidad",
        columna_valores="conteo",
        titulo="Concentración de Deudas Intactas (Sin Abonos)",
        paleta_color="Reds", # Paleta roja de advertencia financiera
        nombre_archivo="deudas_intactas_heatmap.png"
    )
    
    # 4. Gráfico de Torta: Distribución de deudas bancarias
    graficar_torta(
        datos_agrupados=agrupaciones_deudas["agrupacion4"],
        columna_etiquetas="persona_entidad",
        columna_valores="conteo",
        titulo="Distribución de Acreedores en Deudas Bancarias",
        lista_colores=["#1E88E5", "#43A047", "#E53935", "#8E24AA", "#FDD835"],
        nombre_archivo="deudas_bancarias_torta.png"
    )
