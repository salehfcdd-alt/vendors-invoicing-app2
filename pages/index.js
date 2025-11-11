
import Head from 'next/head'
import Link from 'next/link'
import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Home(){
  const { data, error } = useSWR('/api/invoices', fetcher)
  return (
    <div dir='rtl' style={{fontFamily: 'Tahoma, Arial, sans-serif', padding: 20}}>
      <Head><title>سامانه فاکتورها</title></Head>
      <h1>سامانه صدور و پیگیری فاکتور</h1>
      <p>این نسخه‌ی ساده برای تست محلی است. روی دکمه‌ها کلیک کن تا داده‌های نمونه را ببینی.</p>
      <div style={{marginTop:20}}>
        <Link href='/upload'><a style={{marginRight:10}}>آپلود فایل اکسل</a></Link>
        <Link href='/report'><a>خروجی Excel/PDF</a></Link>
      </div>

      <h2 style={{marginTop:30}}>فاکتورها</h2>
      {error && <div>خطا در دریافت فاکتورها</div>}
      {!data && <div>در حال بارگذاری...</div>}
      {data && (
        <table border={1} cellPadding={6} style={{width:'100%', textAlign:'right'}}>
          <thead><tr><th>شماره</th><th>فروشنده</th><th>تاریخ</th><th>مبلغ</th><th>مالیات</th><th>جمع</th></tr></thead>
          <tbody>
            {data.map(inv => (
              <tr key={inv.id}>
                <td>{inv.invoiceNo}</td>
                <td>{inv.vendorName}</td>
                <td>{inv.date ? new Date(inv.date).toLocaleDateString('fa-IR') : ''}</td>
                <td>{inv.amount}</td>
                <td>{inv.vatAmount||''}</td>
                <td>{inv.totalAmount||''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
