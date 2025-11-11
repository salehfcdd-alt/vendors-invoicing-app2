
const { PrismaClient } = require('@prisma/client');
const XLSX = require('xlsx');
const path = require('path');
const prisma = new PrismaClient();

async function main(){
  console.log('Seeding...');
  // create a default user
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', name: 'Admin', password: '$2a$10$abcdefghijklmnopqrstuv' }
  });

  // read sample excel if exists
  const excelPath = path.join(__dirname, '..', 'seed-data', 'Vendors Invoicing Forms v15.xlsx');
  try {
    const workbook = XLSX.readFile(excelPath);
    const sheetNames = workbook.SheetNames;
    if(sheetNames.includes('Invoice')){
      const ws = workbook.Sheets['Invoice'];
      const data = XLSX.utils.sheet_to_json(ws, {defval: null});
      for(const row of data){
        await prisma.invoice.create({
          data: {
            invoiceNo: row['Invoice No'] ? String(row['Invoice No']) : 'N/A',
            vendorName: row['Vendor'] || row['Vendor Name'] || '---',
            date: row['Date'] ? new Date(row['Date']) : null,
            currency: row['Currency'] || 'IRR',
            amount: typeof row['Amount'] === 'number' ? row['Amount'] : parseFloat(row['Amount']||0),
            vatAmount: typeof row['VAT'] === 'number' ? row['VAT'] : null,
            totalAmount: typeof row['Total'] === 'number' ? row['Total'] : null
          }
        });
      }
      console.log('Imported Invoice sheet rows:', data.length);
    } else {
      console.log('No Invoice sheet found; skipping import');
    }
  } catch(e){
    console.log('Could not read sample excel:', e.message);
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(()=> process.exit(0));
