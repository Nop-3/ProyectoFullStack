"""
FinzPlus - Sistema de gestión financiera
Módulo principal para simulación y limpieza de datos
"""

import pandas as pd
from utils.simulacion import simular_Categorias
from utils.simularcuentas import generar_metas, generar_deudas
from notebook.limpieza import limpiar_datos
from notebook.limpiezaDeudas import limpiar_datos_deudas
from notebook.limpiezaMetas import limpiar_datos_metas


def main():
    """
    Función principal que orquesta el flujo de simulación y limpieza de datos
    """
    
    print("=" * 80)
    print("INICIANDO PROCESO DE SIMULACIÓN Y LIMPIEZA DE DATOS - FinzPlus")
    print("=" * 80)
    
    # ============================================================================
    # 1. SIMULACIÓN DE DATOS
    # ============================================================================
    print("\n[1] Generando datos simulados...")
    
    # Simular categorías/transacciones
    simulaciones_categorias = simular_Categorias(100000)
    
    # Simular metas
    simulaciones_metas = generar_metas(100)
    
    # Simular deudas
    simulaciones_deudas = generar_deudas(100)
    
    print(f"   ✓ {len(simulaciones_categorias)} transacciones generadas")
    print(f"   ✓ {len(simulaciones_metas)} metas generadas")
    print(f"   ✓ {len(simulaciones_deudas)} deudas generadas")
    
    # ============================================================================
    # 2. CONVERTIR A DATAFRAMES
    # ============================================================================
    print("\n[2] Convirtiendo datos a DataFrames...")
    
    categorias_ordenadas = pd.DataFrame(simulaciones_categorias)
    metas_ordenadas = pd.DataFrame(simulaciones_metas)
    deudas_ordenadas = pd.DataFrame(simulaciones_deudas)
    
    print(f"   ✓ DataFrame de categorías: {categorias_ordenadas.shape[0]} filas")
    print(f"   ✓ DataFrame de metas: {metas_ordenadas.shape[0]} filas")
    print(f"   ✓ DataFrame de deudas: {deudas_ordenadas.shape[0]} filas")
    
    # ============================================================================
    # 3. LIMPIEZA DE DATOS
    # ============================================================================
    print("\n[3] Limpiando datos...")
    
    # Limpiar categorías/transacciones
    categorias_limpias = limpiar_datos(categorias_ordenadas)
    print(f"   ✓ Categorías después de limpieza: {categorias_limpias.shape[0]} filas")
    
    # Limpiar metas
    metas_limpias = limpiar_datos_metas(metas_ordenadas)
    print(f"   ✓ Metas después de limpieza: {metas_limpias.shape[0]} filas")
    
    # Limpiar deudas
    deudas_limpias = limpiar_datos_deudas(deudas_ordenadas)
    print(f"   ✓ Deudas después de limpieza: {deudas_limpias.shape[0]} filas")
    
    # ============================================================================
    # 4. MOSTRAR RESULTADOS
    # ============================================================================
    print("\n[4] Resultados finales:")
    print("\n--- CATEGORÍAS/TRANSACCIONES LIMPIAS ---")
    print(categorias_limpias.head(10))
    print(f"\nTotal de registros: {len(categorias_limpias)}")
    
    print("\n--- METAS LIMPIAS ---")
    print(metas_limpias.head(10))
    print(f"\nTotal de registros: {len(metas_limpias)}")
    
    print("\n--- DEUDAS LIMPIAS ---")
    print(deudas_limpias.head(10))
    print(f"\nTotal de registros: {len(deudas_limpias)}")
    
    # ============================================================================
    # 5. GUARDAR RESULTADOS
    # ============================================================================
    print("\n[5] Guardando resultados...")
    
    categorias_limpias.to_csv("outputs/categorias_limpias.csv", index=False)
    metas_limpias.to_csv("outputs/metas_limpias.csv", index=False)
    deudas_limpias.to_csv("outputs/deudas_limpias.csv", index=False)
    
    print("   ✓ Archivo: outputs/categorias_limpias.csv")
    print("   ✓ Archivo: outputs/metas_limpias.csv")
    print("   ✓ Archivo: outputs/deudas_limpias.csv")
    
    print("\n" + "=" * 80)
    print("PROCESO COMPLETADO EXITOSAMENTE")
    print("=" * 80)
    
    return {
        'categorias': categorias_limpias,
        'metas': metas_limpias,
        'deudas': deudas_limpias
    }


if __name__ == "__main__":
    resultados = main()




