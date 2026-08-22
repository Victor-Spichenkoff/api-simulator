// Relacionados ao gerenciamento de Tempo e operações assíncronas

export const sleep = async (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
