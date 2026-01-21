import { useState } from 'react';
import { db, collection, addDoc } from '../firebase';
import { AUDIT_RULES } from '../constants/auditRules';

export const useAudit = () => {
  const [codeToAudit, setCodeToAudit] = useState('// Pega tu código aquí\nvar x = 10;\nfunction test(){\n  if(x == 10){\n    alert("Error");\n  }\n}');
  const [auditResults, setAuditResults] = useState([]);

  const auditHistoryRef = collection(db, "auditHistory");

  // 🔍 Ejecutar Auditoría de Código
  const runAudit = async () => {
    const findings = codeToAudit.split('\n').reduce((acc, line, index) => {
      AUDIT_RULES.forEach(rule => {
        const matches = typeof rule.pattern === 'string' 
          ? line.includes(rule.pattern)
          : rule.pattern.test(line);
        
        if (matches) {
          acc.push({ line: index + 1, msg: rule.message, severity: rule.severity });
        }
      });
      return acc;
    }, []);

    setAuditResults(findings);
    
    // Guardar en Firebase
    if (findings.length > 0 || codeToAudit.trim()) {
      try {
        await addDoc(auditHistoryRef, {
          code: codeToAudit,
          findings: findings.length,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        console.error("Error guardando auditoría:", error);
      }
    }
  };

  return {
    codeToAudit,
    setCodeToAudit,
    auditResults,
    runAudit
  };
};
