/* Demo backend สำหรับหน้าจอเดิมของ swc-web-flat
 * ทำงานเมื่อยังไม่ได้ตั้งค่า API จริง: ตอบทุก action ด้วยข้อมูลเดโม และบันทึกการเปลี่ยนแปลงไว้ใน localStorage
 * (ฟังก์ชันการทำงานของหน้าเดิมคงเดิมทั้งหมด เพียงเปลี่ยนแหล่งข้อมูล)
 */
(function () {
  var KEY = 'swc_demo_db_v1';
  var today = '2026-12-03';
  function iso(d) { return d + 'T09:00:00.000Z'; }
  function seed() {
    return {
      profile: {
        profile_kind: 'person', member_no: '2871', member_type: 'สามัญ', member_status: 'ปกติ', status: 'ปกติ',
        prefix_th: 'สค.ร.', first_name_th: 'สมหญิง', last_name_th: 'รักงาน', prefix_en: 'Miss', first_name_en: 'Somying', last_name_en: 'Rakngan',
        national_id: '3101200045812', dob: '1988-05-14', gender: 'หญิง', religion: 'พุทธ', ethnicity: 'ไทย', nationality: 'ไทย',
        phone: '081-234-5678', email: 'somying@example.com', line_id: 'somying.sw', work_status: 'ทำงาน',
        workplace_name: 'โรงพยาบาลชุมชนตัวอย่าง', position: 'นักสังคมสงเคราะห์ชำนาญการ',
        addr_current_house_no: '99/12', addr_current_moo: '4', addr_current_road: 'ราชวิถี', addr_current_zipcode: '10400', addr_current_province: 'กรุงเทพมหานคร', addr_current_district: 'ราชเทวี', addr_current_subdistrict: 'ทุ่งพญาไท',
        addr_registered_house_no: '99/12', addr_registered_road: 'ราชวิถี', addr_registered_zipcode: '10400',
        education_json: JSON.stringify([{ level: 'ปริญญาตรี', degree: 'สังคมสงเคราะห์ศาสตรบัณฑิต', institution: 'มหาวิทยาลัยธรรมศาสตร์', year: '2553' }, { level: 'ปริญญาโท', degree: 'สังคมสงเคราะห์ศาสตรมหาบัณฑิต', institution: 'มหาวิทยาลัยธรรมศาสตร์', year: '2558' }]),
        applied_date: iso('2017-03-01'), membership_expire_date: iso('2027-12-31'), membership_issue_date: iso('2023-01-01'),
        license_no: '3458', license_status: 'ปกติ', license_issue_date: iso('2022-04-01'), license_expire_date: iso('2027-03-31'),
        photo_url: '', photo_public_consent: 'true', use_professional_prefix: 'true'
      },
      changes: [
        { changed_at: iso('2026-06-10'), field: 'phone', old_value: '089-111-2222', new_value: '081-234-5678', changed_by: 'somying.demo' },
        { changed_at: iso('2025-02-02'), field: 'workplace_name', old_value: 'สำนักงาน พม. จังหวัด', new_value: 'โรงพยาบาลชุมชนตัวอย่าง', changed_by: 'somying.demo' }
      ],
      applications: [
        { application_id: 'APP-2560-0871', type: 'สมัครสมาชิก', applicant_type: 'สามัญ', submitted_at: iso('2017-02-20'), status: 'อนุมัติแล้ว', fee_amount: 1000, reviewed_at: iso('2017-03-01') },
        { application_id: 'NC-2569-0042', type: 'เปลี่ยนชื่อ-นามสกุล', applicant_type: 'สามัญ', submitted_at: iso('2026-08-12'), status: 'อนุมัติแล้ว', fee_amount: 0, ref_data_json: JSON.stringify({ old_name: 'นางสาวสมหญิง ทองดี', new_name: 'นางสาวสมหญิง รักงาน' }) },
        { application_id: 'MRN-2565-0042', type: 'ต่ออายุสมาชิก', applicant_type: 'สามัญ', submitted_at: iso('2022-12-20'), status: 'ต่ออายุสำเร็จ', fee_amount: 1000 }
      ],
      examRounds: [
        { round_id: 'R-W-2-2569', exam_type: 'ข้อเขียน', round_label: 'สอบข้อเขียน รอบ 2/2569', exam_date: iso('2026-12-20'), open_date: iso('2026-11-01'), close_date: iso('2026-12-10'), status: 'เปิดรับสมัคร', fee_per_subject: 500 },
        { round_id: 'R-I-3-2569', exam_type: 'สัมภาษณ์', round_label: 'สอบสัมภาษณ์ รอบ 3/2569', exam_date: iso('2026-12-31'), open_date: iso('2026-11-15'), close_date: iso('2026-12-20'), status: 'เปิดรับสมัคร', fee_per_subject: 1000 }
      ],
      examApps: [
        { application_id: 'EX-2564-0118', applicant_type: 'ข้อเขียน', exam_type: 'ข้อเขียน', submitted_at: iso('2021-10-05'), status: 'สอบผ่าน', fee_amount: 1000, round: { round_id: 'R-W-2-2564', round_label: 'สอบข้อเขียน รอบ 2/2564' }, ref_data_json: JSON.stringify({ subjects: ['วิชาที่ 1', 'วิชาที่ 2'] }), documents_json: '[]' },
        { application_id: 'EX-2565-0042', applicant_type: 'สัมภาษณ์', exam_type: 'สัมภาษณ์', submitted_at: iso('2022-01-15'), status: 'สอบผ่าน', fee_amount: 1000, round: { round_id: 'R-I-1-2565', round_label: 'สอบสัมภาษณ์ รอบ 1/2565' }, ref_data_json: '{}', documents_json: '[]' }
      ],
      beneficiaries: [
        { beneficiary_id: 'B-001', prefix: 'นาง', name: 'สมใจ รักงาน', relationship: 'มารดา', phone: '082-222-3333' },
        { beneficiary_id: 'B-002', prefix: 'นาย', name: 'สมชาย รักงาน', relationship: 'บิดา', phone: '082-444-5555' }
      ],
      welfare: [
        { welfare_id: 'W-2569-0007', welfare_type: 'สวัสดิการกรณีเจ็บป่วย', requested_at: iso('2026-09-02'), incident_date: iso('2026-08-25'), description: 'เข้ารับการรักษาตัวในโรงพยาบาล 3 วัน', status: 'อนุมัติแล้ว', approved_amount: 3000, disbursed_at: iso('2026-09-20'), note: 'โอนเข้าบัญชีที่แจ้งไว้' },
        { welfare_id: 'W-2569-0015', welfare_type: 'สวัสดิการหรือบริการอื่นๆ ตามที่คณะอนุกรรมการสวัสดิการอนุมัติ', requested_at: iso('2026-11-20'), incident_date: iso('2026-11-10'), description: 'ขอรับการสนับสนุนค่าอบรม', status: 'รอพิจารณา' }
      ],
      receipts: [
        { payment_id: 'PM-2565-0420', ref_type: 'ต่ออายุสมาชิก', ref_id: 'MRN-2565-0042', amount: 1000, paid_at: iso('2022-12-21'), channel: 'พร้อมเพย์ (QR PromptPay)', receipt_no: 'RC-2565-000420', status: 'ชำระแล้ว' },
        { payment_id: 'PM-2565-0311', ref_type: 'ขึ้นทะเบียนรับใบอนุญาต', ref_id: 'LIC-2565-0311', amount: 1000, paid_at: iso('2022-03-20'), channel: 'โอนเงินผ่านธนาคาร', receipt_no: 'RC-2565-000311', status: 'ชำระแล้ว' },
        { payment_id: 'PM-2564-0118', ref_type: 'สมัครสอบข้อเขียน', ref_id: 'EX-2564-0118', amount: 1000, paid_at: iso('2021-10-06'), channel: 'Mobile Banking', receipt_no: 'RC-2564-000118', status: 'ชำระแล้ว' }
      ],
      pdpa: { accepted: true, policy_version: '2.0', last_status: 'ให้ความยินยอม', consents: [{ action: 'ให้ความยินยอม', version: '2.0', at: iso('2026-01-12') }], requests: [{ request_id: 'PD-2569-003', request_type: 'ขอสำเนาข้อมูล', detail: 'ขอสำเนาข้อมูลส่วนบุคคล', status: 'ดำเนินการแล้ว', created_at: iso('2026-05-02') }] }
    };
  }
  function db() { try { var d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d) return d; } catch (e) {} var s = seed(); save(s); return s; }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  function id(p) { return p + '-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 9000) + 1000); }
  var POLICY = {
    title: 'ประกาศความเป็นส่วนตัว สภาวิชาชีพสังคมสงเคราะห์', controller: 'สภาวิชาชีพสังคมสงเคราะห์ (ผู้ควบคุมข้อมูลส่วนบุคคล)', version: '2.0',
    sections: [
      { heading: 'ข้อมูลที่เก็บรวบรวม', body: 'ชื่อ-นามสกุล เลขประจำตัวประชาชน ที่อยู่ ข้อมูลการติดต่อ ประวัติการศึกษา ข้อมูลใบอนุญาต และข้อมูลการชำระเงิน' },
      { heading: 'วัตถุประสงค์', body: 'เพื่อการรับสมัครและทะเบียนสมาชิก การออกใบอนุญาต การศึกษาต่อเนื่อง สวัสดิการ และการแจ้งข่าวสารที่เกี่ยวข้อง' },
      { heading: 'สิทธิของเจ้าของข้อมูล', body: 'ขอเข้าถึง ขอสำเนา ขอแก้ไข ขอลบ ขอระงับการใช้ คัดค้าน และเพิกถอนความยินยอมได้ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562' }
    ],
    consent_statement: 'ข้าพเจ้ายินยอมให้สภาวิชาชีพสังคมสงเคราะห์เก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคลตามประกาศนี้',
    request_types: ['ขอเข้าถึง/ขอสำเนาข้อมูล', 'ขอแก้ไขข้อมูล', 'ขอลบข้อมูล', 'ขอระงับการใช้ข้อมูล', 'คัดค้านการประมวลผล']
  };
  var H = {
    getBackendVersion: function () { return { version: 'demo' }; },
    getMyProfile: function (d) { return d.profile; },
    getMyChangeHistory: function (d) { return d.changes; },
    updateMember: function (d, p) { var patch = p.patch || {}; Object.keys(patch).forEach(function (k) { d.changes.unshift({ changed_at: new Date().toISOString(), field: k, old_value: d.profile[k] || '', new_value: patch[k], changed_by: 'somying.demo' }); d.profile[k] = patch[k]; }); return d.profile; },
    updateHonoraryProfile: function (d, p) { Object.assign(d.profile, p.patch || {}); return d.profile; },
    updateOrgProfile: function (d, p) { Object.assign(d.profile, p.patch || {}); return d.profile; },
    myApplications: function (d) { return d.applications; },
    submitApplication: function (d, p) { var a = { application_id: id('APP'), type: 'สมัครสมาชิก', applicant_type: (p.data && p.data.applicant_type) || p.applicant_type || 'สามัญ', submitted_at: new Date().toISOString(), status: 'รอตรวจสอบ', fee_amount: 1000 }; d.applications.unshift(a); return a; },
    submitTypeChange: function (d) { var a = { application_id: id('TC'), type: 'เปลี่ยนประเภทสมาชิก', applicant_type: 'สามัญ', submitted_at: new Date().toISOString(), status: 'รอตรวจสอบ', fee_amount: 500 }; d.applications.unshift(a); return a; },
    submitAdditionalNameChangeDocs: function () { return { ok: true }; },
    getPromptPayConfig: function () { return { promptPayId: '0994000123456' }; },
    submitPaymentSlip: function (d, p) { [d.applications, d.examApps].forEach(function (l) { l.forEach(function (a) { if (a.application_id === p.application_id) a.status = 'รอตรวจสอบการชำระเงิน'; }); }); return { ok: true }; },
    listExamRounds: function (d, p) { var t = String(p.exam_type || ''); var iv = /สัมภาษณ์|interview/i.test(t); return d.examRounds.filter(function (r) { return !t || (iv ? r.exam_type === 'สัมภาษณ์' : r.exam_type === 'ข้อเขียน'); }); },
    getExamApplicationEligibility: function (d) { return { eligible: true, reason: '', member: { position: 'นักสังคมสงเคราะห์', agency: 'โรงพยาบาลชุมชน', phone: '081-234-5678' }, examHistoryOptions: {}, examHistoryDateRequired: [], subjects: ['วิชาที่ 1 · ความรู้ทั่วไปทางสังคมสงเคราะห์', 'วิชาที่ 2 · การปฏิบัติงานสังคมสงเคราะห์'], fee_per_subject: 500 }; },
    myExamApplications: function (d) { return d.examApps; },
    submitExamApplication: function (d, p) { var a = { application_id: id('EX'), applicant_type: p.exam_type || 'ข้อเขียน', exam_type: p.exam_type || 'ข้อเขียน', submitted_at: new Date().toISOString(), status: 'รอชำระเงิน', fee_amount: 1000, round: d.examRounds[0], ref_data_json: '{}', documents_json: '[]' }; d.examApps.unshift(a); return a; },
    updateExamApplication: function () { return { ok: true }; },
    getExamCertificate: function () { return { url: '#' }; },
    publicExamResult: function () { return { found: true, name: 'สค.ร. สมหญิง รักงาน', results: [{ subject: 'วิชาที่ 1', score: 72, pass: true }, { subject: 'วิชาที่ 2', score: 68, pass: true }] }; },
    listMyBeneficiaries: function (d) { return d.beneficiaries; },
    addBeneficiary: function (d, p) { var b = Object.assign({ beneficiary_id: id('B') }, p); delete b.action; delete b.token; d.beneficiaries.push(b); return b; },
    updateBeneficiary: function (d, p) { d.beneficiaries.forEach(function (b) { if (b.beneficiary_id === p.beneficiary_id) Object.assign(b, p); }); return { ok: true }; },
    deleteBeneficiary: function (d, p) { d.beneficiaries = d.beneficiaries.filter(function (b) { return b.beneficiary_id !== p.beneficiary_id; }); return { ok: true }; },
    getWelfareTypes: function () { return { types: ['สวัสดิการกรณีเจ็บป่วย', 'สวัสดิการกรณีเสียชีวิต', 'สวัสดิการกรณีประสบภัยพิบัติ', 'สวัสดิการหรือบริการอื่นๆ ตามที่คณะอนุกรรมการสวัสดิการอนุมัติ'], amounts: { 'สวัสดิการกรณีเจ็บป่วย': 3000, 'สวัสดิการกรณีเสียชีวิต': 10000, 'สวัสดิการกรณีประสบภัยพิบัติ': 5000 } }; },
    myWelfareRequests: function (d) { return d.welfare; },
    submitWelfareRequest: function (d, p) { var w = { welfare_id: id('W'), welfare_type: p.welfare_type, requested_at: new Date().toISOString(), incident_date: p.incident_date, description: p.description, status: 'รอพิจารณา' }; d.welfare.unshift(w); return w; },
    myReceipts: function (d) { return d.receipts; },
    downloadMyReceipt: function () { return { receipt_url: '#' }; },
    getPdpaPolicy: function () { return POLICY; },
    getMyPdpaStatus: function (d) { return { accepted: d.pdpa.accepted, policy_version: d.pdpa.policy_version, last_status: d.pdpa.last_status }; },
    listMyPdpaHistory: function (d) { return { consents: d.pdpa.consents, requests: d.pdpa.requests }; },
    listPdpaConsents: function (d, p) { var rows = [{ username: 'somying.demo', member_id: '2871', status: 'ให้ความยินยอม', policy_version: '2.0', last_at: iso('2026-01-12') }, { username: 'suda.demo', member_id: '4412', status: 'ให้ความยินยอม', policy_version: '2.0', last_at: iso('2026-02-03') }, { username: 'wimonrat.demo', member_id: 'กศ.2565-007', status: 'เพิกถอนความยินยอม', policy_version: '1.0', last_at: iso('2025-11-20') }]; if (p && p.status && p.status !== 'ทั้งหมด') rows = rows.filter(function (r) { return r.status === p.status; }); return { policy_version: '2.0', total: 3, consented: 2, rows: rows }; },
    listPdpaRequests: function (d, p) { var reqs = [{ request_id: 'PD-2569-003', created_at: iso('2026-05-02'), username: 'somying.demo', request_type: 'ขอสำเนาข้อมูล', detail: 'ขอสำเนาข้อมูลส่วนบุคคล', status: 'ดำเนินการแล้ว', response_note: 'ส่งสำเนาทางอีเมลแล้ว' }, { request_id: 'PD-2569-004', created_at: iso('2026-11-28'), username: 'suda.demo', request_type: 'ขอแก้ไขข้อมูล', detail: 'ขอแก้ไขเบอร์โทรศัพท์', status: 'รอดำเนินการ' }]; if (p && p.status && p.status !== 'ทั้งหมด') reqs = reqs.filter(function (r) { return r.status === p.status; }); return reqs; },
    handlePdpaRequest: function () { return { ok: true }; },
    encryptExistingSensitiveData: function () { return { rows_encrypted: 0 }; },
    getEncryptionStatus: function (d) { return { status: { Members: { encrypted: 1204, plaintext: 0 }, MembersOrg: { encrypted: 38, plaintext: 0 }, Applications: { encrypted: 412, plaintext: 0 }, AuditLog: { encrypted: 2310, plaintext: 0 } } }; },
    acceptPdpaConsent: function (d) { d.pdpa.accepted = true; d.pdpa.last_status = 'ให้ความยินยอม'; d.pdpa.consents.unshift({ action: 'ให้ความยินยอม', version: '2.0', at: new Date().toISOString() }); return { ok: true }; },
    withdrawPdpaConsent: function (d) { d.pdpa.accepted = false; d.pdpa.last_status = 'เพิกถอนความยินยอม'; d.pdpa.consents.unshift({ action: 'เพิกถอนความยินยอม', version: '2.0', at: new Date().toISOString() }); return { ok: true }; },
    submitPdpaRequest: function (d, p) { var r = { request_id: id('PD'), request_type: p.request_type, detail: p.detail, status: 'รอดำเนินการ', created_at: new Date().toISOString() }; d.pdpa.requests.unshift(r); return r; },
    exportMyPersonalData: function (d) { return { json: JSON.stringify(d.profile, null, 2) }; },
    changeMyPassword: function () { return { ok: true }; },
    uploadDocument: function (d, p) { return { url: '#demo-file', name: p.fileName || 'demo.pdf' }; },
    getMyCard: function (d) { return { isOrg: false, isHonorary: false, profile: d.profile, card: { issued_at: iso('2023-01-01'), qr_token: 'demo' }, signatory: { name: 'นายกสภาวิชาชีพสังคมสงเคราะห์', position: 'นายกสภาวิชาชีพสังคมสงเคราะห์' }, renewalApplications: [], payments: d.receipts }; },
    generateOrgCertificatePdf: function () { return { url: '#' }; },
    getMyLicenseCard: function (d) { var p = d.profile; var hasLic = !!p.license_no; return { accessBlocked: false, reason: '', member: { member_type: p.member_type, prefix_th: p.prefix_th, first_name_th: p.first_name_th, last_name_th: p.last_name_th, prefix_en: p.prefix_en, first_name_en: p.first_name_en, last_name_en: p.last_name_en, national_id: p.national_id, photo_url: p.photo_url, use_professional_prefix: p.use_professional_prefix }, license: hasLic ? { license_no: p.license_no, issue_date: p.license_issue_date, expire_date: p.license_expire_date, status: p.license_status } : null, signatory: { name: 'นายกสภาวิชาชีพสังคมสงเคราะห์', position: 'นายกสภาวิชาชีพสังคมสงเคราะห์', signature_url: '' }, sanction: null, ceCat1: 44, ceMinCat1: 40, ceCat2: 12, ceMinCat2: 10, card: { qr_token: 'demo-' + p.license_no }, registrationApplications: [], renewalApplications: [], payments: d.receipts }; },
    getRegistrationEligibility: function () { return { eligible: false, reason: 'มีใบอนุญาตอยู่แล้ว ใช้ส่วนต่ออายุแทน' }; },
    getRenewalEligibility: function () { return { eligible: true, isAfterExpiry: false, daysUntilExpire: 118, ceQualified: true, ceCat1: 44, ceMinCat1: 40, ceCat2: 12, ceMinCat2: 10, examSubjects: ['วิชาที่ 1 · ความรู้ทั่วไปทางสังคมสงเคราะห์', 'วิชาที่ 2 · การปฏิบัติงานสังคมสงเคราะห์'], interviewDocLabel: 'ผลการสอบสัมภาษณ์', licenseRegistrationFee: 2000, examSubjectFee: 500 }; },
    submitLicenseRenewal: function () { return { application_id: id('RLC'), status: 'รอตรวจสอบ' }; },
    submitLicenseRegistration: function () { return { application_id: id('LIC'), status: 'รอตรวจสอบ' }; },
    generateLicensePdf: function () { return { url: '#' }; }
  };
  window.SWC_DEMO_API = function (action, payload) {
    var d = db(), fn = H[action];
    if (!fn) throw new Error('โหมดตัวอย่าง: ยังไม่รองรับคำสั่ง ' + action);
    var out = fn(d, payload || {}); save(d);
    return JSON.parse(JSON.stringify(out === undefined ? { ok: true } : out));
  };
  window.SWC_DEMO_RESET = function () { save(seed()); };
})();
