
export default function Report(){
  return (<div dir='rtl' style={{padding:20,fontFamily:'Tahoma'}}>
    <h1>خروجی‌ها</h1>
    <p>در نسخهٔ محلی می‌توانی از API زیر خروجی بگیری:</p>
    <ul>
      <li>/api/reports/excel — خروجی Excel از فاکتورها</li>
      <li>/api/reports/pdf — خروجی PDF (نسخه ساده)</li>
    </ul>
  </div>)
}
