
import XLSX from 'xlsx'
export function readExcelBuffer(buf){ const wb = XLSX.read(buf, {type:'buffer'}); return wb; }
