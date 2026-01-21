export const AUDIT_RULES = [
  { 
    pattern: 'var ', 
    message: 'Uso de "var" detectado. Usa "let" o "const".', 
    severity: 'Baja' 
  },
  { 
    pattern: 'alert(', 
    message: 'Uso de "alert()" detectado. Bloquea el hilo principal.', 
    severity: 'Media' 
  },
  { 
    pattern: / == /, 
    message: 'Comparación débil (==). Usa comparación estricta (===).', 
    severity: 'Media' 
  },
  { 
    pattern: /function.*\{\s*\}/, 
    message: 'Función vacía detectada. Elimina código muerto.', 
    severity: 'Baja' 
  }
];
