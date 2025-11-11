
import formidable from 'formidable'
import fs from 'fs'
import path from 'path'
import XLSX from 'xlsx'
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export const config = { api: { bodyParser: false } }

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()
  const form = new formidable.IncomingForm()
  form.parse(req, async (err, fields, files) => {
    if(err) return res.status(500).json({error: err.message})
    const file = files.file
    const data = fs.readFileSync(file.path)
    const workbook = XLSX.read(data, {type:'buffer'})
    const sheet = workbook.Sheets['Invoice'] || workbook.Sheets[workbook.SheetNames[0]]
    const rows = XLSX.utils.sheet_to_json(sheet, {defval: null})
    for(const r of rows){
      await prisma.invoice.create({
        data: {
          invoiceNo: r['Invoice No'] ? String(r['Invoice No']) : 'N/A',
          vendorName: r['Vendor'] || r['Vendor Name'] || '---',
          date: r['Date'] ? new Date(r['Date']) : null,
          amount: typeof r['Amount'] === 'number' ? r['Amount'] : parseFloat(r['Amount']||0),
          vatAmount: typeof r['VAT'] === 'number' ? r['VAT'] : null,
          totalAmount: typeof r['Total'] === 'number' ? r['Total'] : null
        }
      })
    }
    res.json({ok:true, rows: rows.length})
  })
}
