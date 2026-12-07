/* ตั้งค่าการเชื่อมต่อ
 * mode: 'demo' = ข้อมูลตัวอย่างในเบราว์เซอร์ · 'live' = อ่าน/บันทึกข้อมูลลง Google Sheets ผ่าน Apps Script
 * เปลี่ยนชั่วคราวผ่าน URL ได้: ?mode=demo หรือ ?mode=live
 */
window.SWC_CONFIG = {
  mode: 'demo',   // เปลี่ยนเป็น 'live' หลัง Deploy Code.gs ของแพลตฟอร์มนี้แล้ว (ทดสอบก่อนได้ด้วย ?mode=live)
  apiUrl: 'https://script.google.com/macros/s/AKfycbxuxQjg_fTF-N8IlDeoppugb3p5UvJl44l1U30p7CornfSK78f44__p4LFW2SaFLZSHyg/exec',
  apiToken: '',        // ใส่ค่าเดียวกับ Script Property API_TOKEN ถ้าตั้งไว้
  legacyApiUrl: 'https://script.google.com/macros/s/AKfycbyzhzXrSnGYr-i9HkPBWtyLPhBJce2HcBOKjQzxbufvYWNaLVvKmhu34AJOvGok88nOIQ/exec'     // URL ของ Apps Script ระบบสมาชิกเดิม (ถ้ามี)
};
