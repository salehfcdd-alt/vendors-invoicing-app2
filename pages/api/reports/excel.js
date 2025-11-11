
import { PrismaClient } from '@prisma/client'
import XLSX from 'xlsx'
const prisma = new PrismaClient()
export default async function handler(req, res){
  const inv = await prisma.invoice.findMany()
  const data = inv.map(i => ({
    'Invoice No': i.invoiceNo,
    'Vendor': i.vendorName,
    'Date': i.date ? new Date(i.date).toISOString() : '',
    'Amount': i.amount,
    'VAT': i.vatAmount,
    'Total': i.totalAmount
  }))
  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.json_to_sheet(data)
  XLSX.utils.book_append_sheet(wb, ws, 'Invoices')
  const buf = XLSX.write(wb, {type:'buffer', bookType:'xlsx'})
  res.setHeader('Content-Disposition','attachment; filename="invoices.xlsx"')
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  res.send(buf)
}
