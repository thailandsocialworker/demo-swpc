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
    publicExamResult: function () { return { subjects: ['วิชาที่ 1', 'วิชาที่ 2'], results: [{ name: 'สค.ร. สมหญิง รักงาน', round_label: 'ข้อเขียน รอบ 2/2569', exam_date: iso('2026-10-18'), seat_no: 'A-014', scores: { 'วิชาที่ 1': 72, 'วิชาที่ 2': 68 }, subject_results: { 'วิชาที่ 1': 'ผ่าน', 'วิชาที่ 2': 'ผ่าน' }, result: 'ผ่าน' }] }; },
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
    getMyCard: function (d) { var mt=(function(){try{return localStorage.getItem('swc_demo_mtype')||'';}catch(e){return '';}})(); var isOrg=mt==='วิสามัญ'; var org={org_name_th:'มูลนิธิพัฒนาเด็กและครอบครัว',org_name_en:'Child and Family Development Foundation',reg_no:'3458',approved_date:'2026-01-08',end_date:'2027-12-31'}; return { isOrg: isOrg, isHonorary: false, profile: isOrg?org:d.profile, card: { issued_at: iso('2023-01-01'), qr_token: 'demo' }, signatory: { name: 'นายกสภาวิชาชีพสังคมสงเคราะห์', position: 'นายกสภาวิชาชีพสังคมสงเคราะห์' }, renewalApplications: [], payments: d.receipts }; },
    generateOrgCertificatePdf: function () { return { url: '#' }; }
  };
  window.SWC_DEMO_API = function (action, payload) {
    var d = db(), fn = H[action] || ADM_(action);
    if (!fn) throw new Error('โหมดตัวอย่าง: ยังไม่รองรับคำสั่ง ' + action);
    var out = fn(d, payload || {}); save(d);
    return JSON.parse(JSON.stringify(out === undefined ? { ok: true } : out));
  };
  var ADM_SEED = function () {
    return {
      payments: [
        { payment_id: 'PM-2569-0901', ref_type: 'ต่ออายุสมาชิก', ref_id: 'MRN-2569-0042', amount: 1000, channel: 'พร้อมเพย์ (QR PromptPay)', gateway_ref: 'GW-88121', receipt_no: 'RC-2569-000901', status: 'ชำระแล้ว', paid_at: iso('2026-11-02'), receipt_url: '#' },
        { payment_id: 'PM-2569-0902', ref_type: 'สมัครสอบข้อเขียน', ref_id: 'EX-2569-0310', amount: 1000, channel: 'Mobile Banking', gateway_ref: 'GW-88140', receipt_no: 'RC-2569-000902', status: 'ชำระแล้ว', paid_at: iso('2026-11-10'), receipt_url: '#' },
        { payment_id: 'PM-2569-0903', ref_type: 'ต่ออายุสมาชิก', ref_id: 'MRN-2569-0077', amount: 1000, channel: 'โอนเงินผ่านธนาคาร', gateway_ref: '', receipt_no: '', status: 'รอตรวจสอบ', paid_at: null, receipt_url: '' }
      ],
      renewals: [{ payment_id: 'PM-2569-0903', ref_id: 'MRN-2569-0077', member_id: '2901', amount: 1000, slip_url: '#slip' }],
      refunds: [{ refund_id: 'RF-2569-0004', payment_id: 'PM-2569-0902', reason: 'ชำระเงินซ้ำซ้อน', refund_amount: 1000, requested_at: iso('2026-11-20'), status: 'รอตรวจสอบ' }],
      audit: [{ created_at: iso('2026-12-01'), ref_type: 'สมาชิก', ref_id: '2871', action: 'แก้ไขข้อมูล', actor_user_id: 'wanna.demo', old_value_json: '{"phone":"089-111-2222"}', new_value_json: '{"phone":"081-234-5678"}' }],
      recon: [
        { payment_id: 'PM-2569-0901', amount: 1000, channel: 'พร้อมเพย์ (QR PromptPay)', gateway_ref: 'GW-88121', reconciled: true },
        { payment_id: 'PM-2569-0902', amount: 1000, channel: 'Mobile Banking', gateway_ref: 'GW-88140', reconciled: false }
      ],
      reconLog: [{ recon_date: '2026-12-01', source: 'CSV (ผู้ให้บริการ)', matched_count: 12, unmatched_count: 1, performed_by: 'wanna.demo', performed_at: iso('2026-12-02') }],
      notifs: [{ sent_at: iso('2026-12-01'), type: 'expiring', email_to: 'somying.demo@example.com', subject: 'แจ้งเตือนใกล้หมดอายุสมาชิกภาพ', status: 'ส่งแล้ว' }],
      sanctions: [{ sanction_id: 'SN-001', action_type: 'พักใช้', member_name: 'นายตัวอย่าง ใจดี', license_no: 'LC2568-0102', ethics_case_no: 'จธ.12/2569', ethics_meeting_no: '8/2569', decision_date: iso('2026-09-20'), effective_date: iso('2026-10-01'), suspend_until: iso('2027-03-31'), status: 'มีผลบังคับใช้', evidence_count: 1, reason: 'ฝ่าฝืนข้อบังคับจรรยาบรรณ', remarks: '', created_by: 'wanna.demo', created_at: iso('2026-09-25'), evidence: [{ name: 'มติ.pdf', url: '#', doc_type: 'มติ/หนังสือคณะกรรมการจรรยาบรรณ', uploaded_by: 'wanna.demo', uploaded_at: iso('2026-09-25') }], lift_evidence: [] }],
      honorary: [{ honorary_id: 'H-001', honorary_no: 'HN-001', prefix_th: 'ศ.ดร.', first_name_th: 'ระพีพรรณ', last_name_th: 'คำหอม', first_name_en: 'Rapeepan', last_name_en: 'Khamhom', qualification_type: 'ผู้ทรงคุณวุฒิ', expertise: 'สังคมสงเคราะห์ศาสตร์', position: 'อาจารย์', organization: 'มหาวิทยาลัยตัวอย่าง', phone: '', email: '', appointed_date: iso('2024-01-01'), term_end: '', status: 'ดำรงสถานะ', note: '', photo_url: '', account_username: '', account_status: '' }],
      officers: [
        { officer_id: 'O-1', position_type: 'นายก', position_label: 'นายกสภาฯ', name_th: 'ผศ.โสภา อ่อนโอภาส', name_en: '', signature_url: '', term_start: iso('2025-01-01'), term_end: '', note: 'ชุดปัจจุบัน' },
        { officer_id: 'O-2', position_type: 'เลขาธิการ', position_label: 'เลขาธิการฯ', name_th: 'นางณัฐวดี ณ มโนรม', name_en: '', signature_url: '', term_start: iso('2025-01-01'), term_end: '', note: '' }
      ]
    };
  };
  function AD_(d) { return d.adm || (d.adm = ADM_SEED()); }
  var ADMH = {
    listPayments: function (d) { return AD_(d).payments; },
    listMembershipRenewalPayments: function (d) { return AD_(d).renewals; },
    verifyMembershipRenewalPayment: function (d, p) {
      var A = AD_(d);
      A.renewals = A.renewals.filter(function (r) { return r.payment_id !== p.payment_id; });
      A.payments.forEach(function (x) { if (x.payment_id === p.payment_id) { x.status = p.decision === 'approve' ? 'ชำระแล้ว' : 'ปฏิเสธ'; if (p.decision === 'approve') { x.paid_at = new Date().toISOString(); x.receipt_no = 'RC-2569-' + String(Math.floor(Math.random() * 9000) + 1000); } } });
      return { ok: true };
    },
    generateReceipt: function () { return { receipt_url: '#' }; },
    submitRefundRequest: function (d, p) {
      var A = AD_(d), pay = A.payments.filter(function (x) { return x.payment_id === p.payment_id; })[0] || {};
      var r = { refund_id: 'RF-2569-' + String(Math.floor(Math.random() * 9000) + 1000), payment_id: p.payment_id, reason: p.reason, refund_amount: pay.amount || 0, requested_at: new Date().toISOString(), status: 'รอตรวจสอบ' };
      A.refunds.unshift(r); return { refund_id: r.refund_id };
    },
    listRefunds: function (d, p) { var R = AD_(d).refunds; return p && p.status ? R.filter(function (r) { return r.status === p.status; }) : R; },
    reviewRefund: function (d, p) {
      AD_(d).refunds.forEach(function (r) { if (r.refund_id === p.refund_id) { r.status = p.decision === 'approve' ? 'อนุมัติ' : 'ปฏิเสธ'; if (p.refund_amount) r.refund_amount = Number(p.refund_amount); r.note = p.note || p.reason || ''; } });
      return { ok: true };
    },
    markRefundCompleted: function (d, p) {
      var A = AD_(d);
      A.refunds.forEach(function (r) { if (r.refund_id === p.refund_id) { r.status = 'คืนเงินแล้ว'; A.payments.forEach(function (x) { if (x.payment_id === r.payment_id) x.status = 'คืนเงินแล้ว'; }); } });
      return { ok: true };
    },
    listAuditLogRefTypes: function () { return ['สมาชิก', 'ใบอนุญาต', 'การชำระเงิน', 'คำขอ']; },
    listAuditLog: function (d) { return AD_(d).audit; },
    getReconciliationData: function (d) { return AD_(d).recon; },
    markPaymentReconciled: function (d, p) { AD_(d).recon.forEach(function (r) { if (r.payment_id === p.payment_id) r.reconciled = !!p.reconciled; }); return { ok: true }; },
    importGatewayStatementCsv: function (d, p) {
      var A = AD_(d), matched = 0, refs = (p.rows || []).map(function (x) { return x.gateway_ref; });
      A.recon.forEach(function (r) { if (refs.indexOf(r.gateway_ref) !== -1) { r.reconciled = true; matched++; } });
      A.reconLog.unshift({ recon_date: p.date, source: 'CSV (ผู้ให้บริการ)', matched_count: matched, unmatched_count: (p.rows || []).length - matched, performed_by: 'wanna.demo', performed_at: new Date().toISOString() });
      return { matched: matched, unmatchedFromGateway: [], unreconciledInSystem: A.recon.filter(function (r) { return !r.reconciled; }).length };
    },
    listReconciliationLog: function (d) { return AD_(d).reconLog; },
    listNotifications: function (d) { return AD_(d).notifs; },
    runExpiryCheckNow: function () { return { notifications_sent: 0 }; },
    listLicenseSanctions: function (d) { return AD_(d).sanctions; },
    getLicenseSanction: function (d, p) {
      var s = AD_(d).sanctions.filter(function (x) { return x.sanction_id === p.sanction_id; })[0];
      return { sanction: s, can_edit: true, history: [] };
    },
    listHonoraryMembers: function (d) { return { items: AD_(d).honorary, qualification_types: ['ผู้ทรงคุณวุฒิ', 'ผู้มีผลงานเชิงประจักษ์ด้านสังคมสงเคราะห์ศาสตร์'] }; },
    addHonoraryMember: function (d, p) { var A = AD_(d), h = Object.assign({}, p, { honorary_id: 'H-' + (A.honorary.length + 1), honorary_no: 'HN-' + String(A.honorary.length + 1).padStart(3, '0'), status: p.status || 'ดำรงสถานะ' }); A.honorary.push(h); return h; },
    updateHonoraryMember: function (d, p) { AD_(d).honorary.forEach(function (h) { if (h.honorary_id === p.honorary_id) Object.assign(h, p); }); return { ok: true }; },
    deleteHonoraryMember: function (d, p) { var A = AD_(d); A.honorary = A.honorary.filter(function (h) { return h.honorary_id !== p.honorary_id; }); return { ok: true }; },
    listCouncilOfficers: function (d) { return AD_(d).officers; },
    addCouncilOfficer: function (d, p) { var A = AD_(d), o = Object.assign({}, p, { officer_id: 'O-' + (A.officers.length + 1), position_label: { 'นายก': 'นายกสภาฯ', 'เลขาธิการ': 'เลขาธิการฯ', 'เหรัญญิก': 'เหรัญญิกฯ' }[p.position_type] || p.position_type }); A.officers.push(o); return o; },
    updateCouncilOfficer: function (d, p) { AD_(d).officers.forEach(function (o) { if (o.officer_id === p.officer_id) Object.assign(o, p); }); return { ok: true }; },
    deleteCouncilOfficer: function (d, p) { var A = AD_(d); A.officers = A.officers.filter(function (o) { return o.officer_id !== p.officer_id; }); return { ok: true }; }
  };
  var IV_CRIT = [{ key: 'c1', label: 'ความรู้และความเข้าใจวิชาชีพ', max: 25 }, { key: 'c2', label: 'ทักษะการสื่อสารและการสัมภาษณ์', max: 25 }, { key: 'c3', label: 'จริยธรรมและทัศนคติ', max: 25 }, { key: 'c4', label: 'ความเหมาะสมกับการปฏิบัติงาน', max: 25 }];
  function IV_(d) {
    var A = AD_(d);
    if (!A.iv) A.iv = { closed: false, time_text: '09.30 - 14.30 น.', pass_score: 60, applied_at: null,
      groups: [{ group_id: 'G1', group_no: 1, inv1_name: 'ผศ.ดร.สมศรี เมตตาธรรม', inv2_name: 'นายกิตติ ใจดี', time_range: '09:30 - 11:00 น.', password: '1234' }],
      cands: [
        { application_id: 'EX-2569-0501', candidate_no: 'IV-001', name: 'นางสาวกนกพร มั่นคง', group_id: 'G1', time_slot: '09:30', absent: false, inv1: null, inv2: null, remarks: {}, app: '' },
        { application_id: 'EX-2569-0502', candidate_no: 'IV-002', name: 'นายธนพล ศรีสุข', group_id: 'G1', time_slot: '10:00', absent: false, inv1: null, inv2: null, remarks: {}, app: '' },
        { application_id: 'EX-2569-0503', candidate_no: 'IV-003', name: 'นางสาวปิยนุช ดีงาม', group_id: '', time_slot: '', absent: false, inv1: null, inv2: null, remarks: {}, app: '' }
      ] };
    return A.iv;
  }
  function IV_total(s) { if (!s) return null; var t = 0; IV_CRIT.forEach(function (c) { t += Number(s[c.key] || 0); }); return t; }
  function IV_view(c, pass) {
    var n1 = IV_total(c.inv1), n2 = IV_total(c.inv2);
    var avg = (n1 !== null && n2 !== null && !c.absent) ? (n1 + n2) / 2 : null;
    var status = c.absent ? 'ไม่เข้าสอบ' : (avg === null ? 'รอคะแนน' : (avg >= pass ? 'ผ่าน' : 'ไม่ผ่าน'));
    return { application_id: c.application_id, candidate_no: c.candidate_no, name: c.name, time_slot: c.time_slot, absent: c.absent, app_status: c.app || '',
      inv1: c.inv1 ? Object.assign({}, c.inv1, { total: n1 }) : null, inv2: c.inv2 ? Object.assign({}, c.inv2, { total: n2 }) : null,
      s1: n1, s2: n2, average: avg, status: status, remarks: c.remarks || {} };
  }
  function IV_findCand(iv, id) { return iv.cands.filter(function (c) { return c.application_id === id; })[0]; }
  Object.assign(ADMH, {
    getInterviewSession: function (d, p) {
      var iv = IV_(d);
      var round = (d.examRounds || []).filter(function (r) { return r.round_id === p.round_id; })[0] || { round_id: p.round_id, round_label: 'สอบสัมภาษณ์', exam_date: null };
      var views = iv.cands.map(function (c) { return IV_view(c, iv.pass_score); });
      var groups = iv.groups.map(function (g) {
        return { group_id: g.group_id, group_no: g.group_no, inv1_name: g.inv1_name, inv2_name: g.inv2_name, time_range: g.time_range, has_password: !!g.password,
          candidates: views.filter(function (v, i) { return iv.cands[i].group_id === g.group_id; }) };
      });
      var unassigned = iv.cands.filter(function (c) { return !c.group_id; }).map(function (c) { return { application_id: c.application_id, candidate_no: c.candidate_no, name: c.name, app_status: c.app || 'รอผลสอบ' }; });
      return { round: round, session: { scoring_closed: iv.closed, time_text: iv.time_text, pass_score: iv.pass_score, results_applied_at: iv.applied_at },
        stats: { total: iv.cands.length, assigned: iv.cands.length - unassigned.length, unassigned: unassigned.length,
          scored_both: views.filter(function (v) { return v.inv1 && v.inv2; }).length, passed: views.filter(function (v) { return v.status === 'ผ่าน'; }).length,
          failed: views.filter(function (v) { return v.status === 'ไม่ผ่าน'; }).length, absent: views.filter(function (v) { return v.absent; }).length,
          applied: iv.cands.filter(function (c) { return c.app; }).length },
        criteria: IV_CRIT, groups: groups, unassigned: unassigned };
    },
    saveInterviewSession: function (d, p) { var iv = IV_(d); iv.time_text = p.time_text || ''; iv.pass_score = Number(p.pass_score) || 60; return { ok: true }; },
    setInterviewScoringClosed: function (d, p) { IV_(d).closed = !!p.closed; return { ok: true }; },
    saveInterviewGroup: function (d, p) {
      var iv = IV_(d), g = p.group_id ? iv.groups.filter(function (x) { return x.group_id === p.group_id; })[0] : null;
      if (!g) { g = { group_id: 'G' + (iv.groups.length + 1), group_no: iv.groups.length + 1, password: '' }; iv.groups.push(g); }
      g.inv1_name = p.inv1_name || ''; g.inv2_name = p.inv2_name || ''; g.time_range = p.time_range || '';
      if (p.clear_password) g.password = ''; else if (p.password) g.password = p.password;
      return { ok: true };
    },
    deleteInterviewGroup: function (d, p) {
      var iv = IV_(d), g = iv.groups.filter(function (x) { return x.group_id === p.group_id; })[0];
      if (!g) throw new Error('ไม่พบกลุ่มสอบ');
      var members = iv.cands.filter(function (c) { return c.group_id === g.group_id; });
      var scored = members.some(function (c) { return c.inv1 || c.inv2; });
      if (scored && !p.force) throw new Error('ยืนยันการลบ: กลุ่มนี้มีคะแนนกรรมการแล้ว');
      members.forEach(function (c) { c.group_id = ''; c.time_slot = ''; });
      iv.groups = iv.groups.filter(function (x) { return x !== g; });
      return { ok: true };
    },
    assignInterviewCandidates: function (d, p) {
      var iv = IV_(d), items = p.items || [];
      var risky = items.filter(function (it) { var c = IV_findCand(iv, it.application_id); return c && c.group_id !== it.group_id && (c.inv1 || c.inv2); });
      if (risky.length && !p.force) throw new Error('ยืนยันเพื่อล้างคะแนน: ผู้เข้าสอบ ' + risky.length + ' คนมีคะแนนแล้ว ถ้าย้ายกลุ่มคะแนนจะถูกล้าง');
      items.forEach(function (it) { var c = IV_findCand(iv, it.application_id); if (!c) return;
        if (c.group_id !== it.group_id) { c.inv1 = null; c.inv2 = null; }
        c.group_id = it.group_id; c.time_slot = it.time_slot || ''; });
      return { ok: true };
    },
    autoAssignInterviewCandidates: function (d, p) {
      var iv = IV_(d);
      if (p.reset) iv.cands.forEach(function (c) { if (!c.inv1 && !c.inv2) { c.group_id = ''; c.time_slot = ''; } });
      var pool = iv.cands.filter(function (c) { return !c.group_id; }).sort(function (a, b) { return String(a.candidate_no).localeCompare(String(b.candidate_no)); });
      var gs = iv.groups; if (!gs.length || !pool.length) return { assigned: 0 };
      var per = Math.ceil(pool.length / gs.length), mins = Number(p.minutes) || 30;
      var sp = String(p.start_time || '09:30').split(':'), start = Number(sp[0]) * 60 + Number(sp[1] || 0);
      pool.forEach(function (c, i) {
        var gi = Math.min(Math.floor(i / per), gs.length - 1), slot = i - gi * per, t = start + slot * mins;
        c.group_id = gs[gi].group_id; c.time_slot = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
      });
      return { assigned: pool.length };
    },
    adminSetInterviewAbsent: function (d, p) { var c = IV_findCand(IV_(d), p.application_id); if (c) c.absent = !!p.absent; return { ok: true }; },
    adminSaveInterviewScore: function (d, p) {
      var c = IV_findCand(IV_(d), p.application_id); if (!c) throw new Error('ไม่พบผู้เข้าสอบ');
      var key = p.slot === 'inv1' ? 'inv1' : 'inv2';
      if (!p.scores) { c[key] = null; }
      else {
        var s = { by_admin: true };
        IV_CRIT.forEach(function (cr) { var v = Number(p.scores[cr.key]); if (isNaN(v) || v < 0 || v > cr.max) throw new Error('คะแนนต้องอยู่ระหว่าง 0-' + cr.max); s[cr.key] = v; });
        c[key] = s;
      }
      c.remarks = c.remarks || {}; c.remarks[key] = p.remark || '';
      return { ok: true };
    },
    applyInterviewResults: function (d, p) {
      var iv = IV_(d), results = [], ok = 0, err = 0, now = new Date().toISOString();
      iv.cands.forEach(function (c) {
        var n1 = IV_total(c.inv1), n2 = IV_total(c.inv2);
        var row = { candidate_no: c.candidate_no, name: c.name, s1: n1, s2: n2, average: null, result: '', ok: false, message: '' };
        if (c.absent) row.message = 'ไม่เข้าสอบ';
        else if (n1 === null || n2 === null) row.message = 'คะแนนยังไม่ครบ 2 ท่าน';
        else if (c.app && !p.overwrite) row.message = 'บันทึกผลไปแล้ว (ต้องเลือกทับผลเดิม)';
        else { row.average = (n1 + n2) / 2; row.result = row.average >= iv.pass_score ? 'ผ่าน' : 'ไม่ผ่าน'; row.ok = true; row.message = 'พร้อมบันทึก'; }
        if (row.ok) ok++; else if (!c.absent) err++;
        if (row.ok && !p.dry_run) { c.app = row.result === 'ผ่าน' ? 'สอบผ่าน' : 'สอบไม่ผ่าน'; }
        results.push(row);
      });
      if (!p.dry_run && ok) iv.applied_at = now;
      return { total: iv.cands.length, ok_count: ok, error_count: err, pass_score: iv.pass_score, results: results };
    }
  });
  IV_CRIT = [
    { key: 'c1', label: 'ความรู้และความเข้าใจวิชาชีพ', max: 20, hint: 'ความรู้ทฤษฎีและหลักการสังคมสงเคราะห์ การนำไปใช้' },
    { key: 'c2', label: 'ทักษะการสื่อสารและการสัมภาษณ์', max: 20, hint: 'การตั้งคำถาม การฟัง และการสื่อสารที่ชัดเจน' },
    { key: 'c3', label: 'การวิเคราะห์และการแก้ปัญหา', max: 20, hint: 'การวิเคราะห์สถานการณ์และการเสนอแนวทางแก้ไข' },
    { key: 'c4', label: 'จริยธรรมและทัศนคติวิชาชีพ', max: 20, hint: 'การยึดมั่นในจรรยาบรรณและการเคารพสิทธิผู้รับบริการ' },
    { key: 'c5', label: 'ความเหมาะสมกับการปฏิบัติงาน', max: 20, hint: 'ความพร้อมและความเหมาะสมต่อการปฏิบัติหน้าที่' }
  ];
  function IV_slotOf(iv) { var L = iv.login || { group_id: (iv.groups[0] || {}).group_id, slot: 'inv1' }; var g = iv.groups.filter(function (x) { return x.group_id === L.group_id; })[0] || iv.groups[0]; return { g: g, slot: L.slot }; }
  Object.assign(ADMH, {
    interviewerSessions: function (d) {
      var iv = IV_(d), ex = (d.examRounds || []).filter(function (r) { return r.round_id === 'R-I-3-2569'; })[0] || {};
      return [{ round_id: 'R-I-3-2569', round_label: '3/2569', exam_date: ex.exam_date || null,
        groups: iv.groups.map(function (g) { return { group_id: g.group_id, group_no: g.group_no, inv1_name: g.inv1_name, inv2_name: g.inv2_name, has_password: !!g.password }; }) }];
    },
    interviewerLogin: function (d, p) {
      var iv = IV_(d), g = iv.groups.filter(function (x) { return x.group_id === p.group_id; })[0];
      if (!g) throw new Error('ไม่พบกลุ่มสอบ');
      if (g.password && p.password !== g.password) throw new Error('รหัสผ่านไม่ถูกต้อง');
      iv.login = { group_id: g.group_id, slot: p.slot === 'inv2' ? 'inv2' : 'inv1' };
      return { token: 'iv-demo-token', ok: true };
    },
    interviewerGetData: function (d) {
      var iv = IV_(d), L = IV_slotOf(iv), g = L.g, slot = L.slot, other = slot === 'inv1' ? 'inv2' : 'inv1';
      var ex = (d.examRounds || []).filter(function (r) { return r.round_id === 'R-I-3-2569'; })[0] || {};
      return { name: slot === 'inv1' ? g.inv1_name : g.inv2_name, group_no: g.group_no, round_label: '3/2569', exam_date: ex.exam_date || null,
        time_text: iv.time_text, scoring_closed: iv.closed, slot: slot, partner_name: other === 'inv1' ? g.inv1_name : g.inv2_name,
        pass_score: iv.pass_score, criteria: IV_CRIT,
        candidates: iv.cands.filter(function (c) { return c.group_id === g.group_id; }).map(function (c) {
          return { application_id: c.application_id, candidate_no: c.candidate_no, name: c.name, time_slot: c.time_slot, absent: !!c.absent,
            my_score: c[slot] ? Object.assign({}, c[slot], { total: IV_total(c[slot]) }) : null, my_remark: (c.remarks || {})[slot] || '' };
        }) };
    },
    interviewerSaveScore: function (d, p) {
      var iv = IV_(d); if (iv.closed) throw new Error('ปิดรับคะแนนแล้ว');
      var L = IV_slotOf(iv), c = IV_findCand(iv, p.application_id);
      if (!c || c.group_id !== L.g.group_id) throw new Error('ไม่พบผู้เข้าสอบในกลุ่มของท่าน');
      var s = {};
      IV_CRIT.forEach(function (cr) { var v = Number(p.scores && p.scores[cr.key]); if (!Number.isInteger(v) || v < 0 || v > cr.max) throw new Error('คะแนนไม่ถูกต้อง: ' + cr.label); s[cr.key] = v; });
      c[L.slot] = s; c.remarks = c.remarks || {}; c.remarks[L.slot] = p.remark || '';
      return { ok: true };
    },
    interviewerSetAbsent: function (d, p) {
      var iv = IV_(d); if (iv.closed) throw new Error('ปิดรับคะแนนแล้ว');
      var c = IV_findCand(iv, p.application_id); if (!c) throw new Error('ไม่พบผู้เข้าสอบ');
      c.absent = !!p.absent; return { ok: true };
    }
  });
  function ADM_(a) {
    if (ADMH[a]) return ADMH[a];
    if (/^list/.test(a)) return function () { return []; };
    return function () { return { ok: true }; };
  }
  window.SWC_DEMO_RESET = function () { save(seed()); };
})();

// ===== DEMO EMBED (Member Platform mockup) =====
(function(){try{var q=new URLSearchParams(location.search);var r=q.get('demoRole');var page=location.pathname.split('/').pop();
if(!r) r=/^admin-/.test(page)?'admin_super':'member';
if(!localStorage.getItem('swc_token')||localStorage.getItem('swc_role')!==r){localStorage.setItem('swc_token','demo-token');localStorage.setItem('swc_role',r);localStorage.setItem('swc_username',r==='member'?'somying.demo':'wanna.demo');localStorage.setItem('swc_acct','person');}
try{sessionStorage.setItem('swc_pdpa_ok','1');}catch(e){}
try{localStorage.setItem('swc_demo_mtype',q.get('mtype')||'สามัญ');}catch(e){}
if(q.get('embed')==='1'||window.self!==window.top){var st=document.createElement('style');st.textContent='.main>header,main>header{display:none!important}.main,main{padding-top:24px!important}.sidebar,.mobile-nav-toggle,.sidebar-backdrop{display:none!important}.app-shell{display:block!important;grid-template-columns:1fr!important}.main{margin-left:0!important;max-width:none!important}.main>header{position:static!important}';document.head.appendChild(st);
}
}catch(e){}})();
// ตั้งค่า URL ของ Apps Script Web App ที่ deploy แล้ว (ลงท้ายด้วย /exec)
const API_BASE_URL = (function(){try{return localStorage.getItem('swc_legacy_api')||'';}catch(e){return '';}})() || 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';

const Auth = {
  getToken() { return localStorage.getItem('swc_token'); },
  getRole() { return localStorage.getItem('swc_role'); },
  getUsername() { return localStorage.getItem('swc_username'); },
  getAcctType() { return localStorage.getItem('swc_acct') || ''; }, // 'org' = บัญชีองค์กร | 'person' = บัญชีบุคคล
  setSession({ token, role, username, account_type }) {
    localStorage.setItem('swc_acct', account_type || '');
    localStorage.setItem('swc_token', token);
    localStorage.setItem('swc_role', role);
    localStorage.setItem('swc_username', username);
  },
  clear() {
    localStorage.removeItem('swc_token');
    localStorage.removeItem('swc_role');
    localStorage.removeItem('swc_username');
    localStorage.removeItem('swc_acct');
    try { sessionStorage.removeItem('swc_pdpa_ok'); } catch (e) {}
  },
  isLoggedIn() { return !!this.getToken(); },
  requireLogin(redirectTo = '/index.html') {
    if (!this.isLoggedIn()) window.location.href = redirectTo;
  },
  requireRole(roles, redirectTo = '/index.html') {
    this.requireLogin(redirectTo);
    if (!roles.includes(this.getRole())) {
      alert('บัญชีนี้ไม่มีสิทธิ์เข้าถึงหน้านี้');
      window.location.href = redirectTo;
    }
  }
};

/**
 * เรียก API ฝั่ง Apps Script
 * ใช้ Content-Type: text/plain เพื่อเลี่ยง CORS preflight (ข้อจำกัดของ Apps Script Web App)
 */
async function apiCall(action, payload = {}) {
  if (API_BASE_URL.indexOf('YOUR_DEPLOYMENT_ID')>=0) { await new Promise(r=>setTimeout(r,120)); return window.SWC_DEMO_API(action, payload); }
  const body = Object.assign({ action, token: Auth.getToken() }, payload);
  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body)
  });
  const rawText = await res.text();
  let json;
  try {
    json = JSON.parse(rawText);
  } catch (parseErr) {
    // เซิร์ฟเวอร์ตอบกลับมาไม่ใช่ JSON (มักเป็นหน้า HTML ของ Google เช่น หน้าขออนุญาต/ข้อผิดพลาดของ Apps Script)
    // ทำให้ผู้ใช้เห็นข้อความที่เข้าใจง่ายกว่า error แปลก ๆ จากการ parse โดยตรง
    console.error('apiCall: การตอบกลับไม่ใช่ JSON', rawText.slice(0, 300));
    throw new Error('เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ (ได้รับข้อมูลรูปแบบไม่ถูกต้อง) — Apps Script อาจยังไม่ได้ Deploy เวอร์ชันล่าสุด หรือมีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง');
  }
  if (!json.ok) {
    if (String(json.error).includes('token หมดอายุ')) {
      Auth.clear();
      window.location.href = '/index.html';
    }
    throw new Error(json.error || 'เกิดข้อผิดพลาดไม่ทราบสาเหตุ');
  }
  return json.data;
}

/** อ่านไฟล์จาก <input type="file"> แล้วแปลงเป็น base64 (ไม่รวม prefix data:...;base64,) */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** อัปโหลดไฟล์เอกสารแนบไปยัง Drive ผ่าน backend แล้วคืน {name, doc_type, url} */
async function uploadDocument(file, docType) {
  const base64 = await fileToBase64(file);
  return apiCall('uploadDocument', { base64, filename: file.name, mimeType: file.type, doc_type: docType });
}

/**
 * ซ่อนเมนู "สมัครสมาชิก" / "เปลี่ยนประเภทสมาชิก" ในแถบเมนูฝั่งสมาชิกให้เหมาะกับสถานะบัญชี:
 * - เป็นสมาชิกแล้ว (มีโปรไฟล์ผูกอยู่): ซ่อน "สมัครสมาชิก" (ไม่ต้องสมัครซ้ำ) และซ่อน "เปลี่ยนประเภทสมาชิก" ถ้าเป็นสามัญ/วิสามัญอยู่แล้ว
 * - ยังไม่เป็นสมาชิก (ยังไม่มีโปรไฟล์ผูก): ซ่อน "เปลี่ยนประเภทสมาชิก" (ยังไม่มีอะไรให้เปลี่ยน) คง "สมัครสมาชิก" ไว้
 * เรียกจากทุกหน้าในกลุ่ม Member Portal (member-dashboard.html, member-apply.html, member-type-change.html)
 */
async function applyMemberNavVisibility() {
  const navApply = document.getElementById('navApply');
  const navTypeChange = document.getElementById('navTypeChange');
  const navLicense = document.getElementById('navLicense');
  const navCard = document.getElementById('navCard');
  const navExamApply = document.getElementById('navExamApply');
  try {
    const profile = await apiCall('getMyProfile');
    // สมาชิกบุคคลที่จะสมัครวิสามัญ (องค์กร) ต้องสร้างบัญชีองค์กรแยก — คงเมนูไว้แต่เปลี่ยนชื่อให้ตรงกับหน้าที่
    if (navApply) {
      if (profile.profile_kind === 'individual') navApply.textContent = 'สมัครสมาชิกวิสามัญ (องค์กร)';
      else navApply.style.display = 'none';
    }
    const isOrg = profile.profile_kind === 'organization';
    if (navTypeChange && (isOrg || profile.member_type === 'สามัญ')) navTypeChange.style.display = 'none';
    // สมาชิกสมทบไม่มีสิทธิ์ยื่นขอใบอนุญาต (ผู้ขอขึ้นทะเบียนต้องเป็นสมาชิกสามัญ) — ซ่อนเมนูใบอนุญาต
    if (navLicense && profile.member_type === 'สมทบ') navLicense.style.display = 'none';
    if (profile.profile_kind === 'honorary') hideHonoraryNav_();
    if (isOrg) {
      // สมาชิกวิสามัญไม่มีใบอนุญาต/บัตรสมาชิกแบบบุคคล — ใช้ใบรับรององค์กรแทน (member-certificate.html)
      if (navLicense) navLicense.style.display = 'none';
      if (navCard) navCard.style.display = 'none';
      // การสมัครสอบข้อเขียน/สัมภาษณ์มีไว้สำหรับสมาชิกสามัญ/สมทบ (บุคคล) เท่านั้น ไม่ใช่สมาชิกวิสามัญ (องค์กร)
      if (navExamApply) navExamApply.style.display = 'none';
    }
    return profile;
  } catch (err) {
    if (navTypeChange) navTypeChange.style.display = 'none';
    if (navLicense) navLicense.style.display = 'none';
    if (navCard) navCard.style.display = 'none';
    if (navExamApply) navExamApply.style.display = 'none';
    return null;
  }
}

// ---------- ระบบแจ้งเตือน/ยืนยันแบบสวยงาม (แทน alert/confirm/prompt ของเบราว์เซอร์) ----------

let toastContainer = null;
function ensureToastContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

/** แสดงข้อความแจ้งเตือนแบบ toast มุมขวาบน หายไปเองใน 4 วินาที — ใช้แทน alert() */
function showToast(message, type) {
  const container = ensureToastContainer();
  const el = document.createElement('div');
  el.className = 'toast-item toast-' + (type || 'info');
  el.innerHTML = '<span class="toast-icon">' + (type === 'error' ? '✕' : type === 'success' ? '✓' : 'ℹ') + '</span><span class="toast-text"></span>';
  el.querySelector('.toast-text').textContent = message;
  container.appendChild(el);
  requestAnimationFrame(() => el.classList.add('toast-show'));
  setTimeout(() => {
    el.classList.remove('toast-show');
    setTimeout(() => el.remove(), 300);
  }, 4000);
}

function ensureModalRoot() {
  let root = document.getElementById('appModalRoot');
  if (!root) {
    root = document.createElement('div');
    root.id = 'appModalRoot';
    document.body.appendChild(root);
  }
  return root;
}

/** กล่องยืนยัน (ตกลง/ยกเลิก) แบบสวยงาม — คืนค่า Promise<boolean> ใช้แทน confirm() ต้องเรียกด้วย await */
function showConfirm(message, okLabel, cancelLabel) {
  return new Promise(resolve => {
    const root = ensureModalRoot();
    root.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-box">
          <p class="modal-message"></p>
          <div class="modal-actions">
            <button class="btn secondary modal-cancel">${cancelLabel || 'ยกเลิก'}</button>
            <button class="btn modal-ok">${okLabel || 'ตกลง'}</button>
          </div>
        </div>
      </div>`;
    root.querySelector('.modal-message').textContent = message;
    const close = result => { root.innerHTML = ''; resolve(result); };
    root.querySelector('.modal-ok').onclick = () => close(true);
    root.querySelector('.modal-cancel').onclick = () => close(false);
    root.querySelector('.modal-overlay').onclick = e => { if (e.target.classList.contains('modal-overlay')) close(false); };
  });
}

/** กล่องกรอกข้อความ (ตกลง/ยกเลิก) แบบสวยงาม — คืนค่า Promise<string|null> ใช้แทน prompt() ต้องเรียกด้วย await */
function showPrompt(message, defaultValue) {
  return new Promise(resolve => {
    const root = ensureModalRoot();
    root.innerHTML = `
      <div class="modal-overlay">
        <div class="modal-box">
          <p class="modal-message"></p>
          <input type="text" class="modal-input">
          <div class="modal-actions">
            <button class="btn secondary modal-cancel">ยกเลิก</button>
            <button class="btn modal-ok">ตกลง</button>
          </div>
        </div>
      </div>`;
    root.querySelector('.modal-message').textContent = message;
    const input = root.querySelector('.modal-input');
    input.value = defaultValue || '';
    input.focus();
    const close = result => { root.innerHTML = ''; resolve(result); };
    root.querySelector('.modal-ok').onclick = () => close(input.value);
    root.querySelector('.modal-cancel').onclick = () => close(null);
    input.onkeydown = e => { if (e.key === 'Enter') close(input.value); if (e.key === 'Escape') close(null); };
    root.querySelector('.modal-overlay').onclick = e => { if (e.target.classList.contains('modal-overlay')) close(null); };
  });
}

// ---------- ที่อยู่แบบ Dropdown อัตโนมัติ (จังหวัด/อำเภอ/ตำบล/รหัสไปรษณีย์) ----------
// ข้อมูล 77 จังหวัด + อำเภอ + ตำบลครบ (จาก kongvut/thai-province-data) — เก็บเป็นไฟล์ static ของเราเอง (thai_address.json)
// แทนที่จะดึงจาก GitHub CDN ของ repo ต้นทางโดยตรงเหมือนเดิม เพราะ path ไฟล์ของ repo ต้นทางเปลี่ยนไปแล้วทำให้ URL เดิมใช้ไม่ได้ (404)
// และการเก็บไฟล์ไว้เองก็กันปัญหานี้เกิดซ้ำในอนาคตได้ด้วย (ไม่ขึ้นกับโครงสร้างไฟล์ของ repo ภายนอกอีกต่อไป)

const THAI_ADDRESS_DATA_URL = 'thai_address.json';
let thaiAddressDataCache = null;

async function loadThaiAddressData() {
  if (thaiAddressDataCache) return thaiAddressDataCache;
  const resp = await fetch(THAI_ADDRESS_DATA_URL);
  if (!resp.ok) throw new Error('โหลดไฟล์ข้อมูลที่อยู่ไม่สำเร็จ (HTTP ' + resp.status + ') — ตรวจสอบว่าอัปโหลดไฟล์ thai_address.json ขึ้น GitHub แล้วหรือยัง');
  thaiAddressDataCache = await resp.json();
  return thaiAddressDataCache;
}

function thaiAddrFillDistricts(data, districtSel, provinceName, keepDistrict) {
  const province = data.find(p => p.name_th === provinceName);
  const districts = province ? province.amphure : [];
  districtSel.innerHTML = '<option value="">— เลือกเขต/อำเภอ —</option>' +
    districts.map(d => `<option value="${d.name_th}">${d.name_th}</option>`).join('');
  if (keepDistrict && districts.some(d => d.name_th === keepDistrict)) districtSel.value = keepDistrict;
}

function thaiAddrFillSubdistricts(data, subdistrictSel, zipInput, provinceName, districtName, keepSubdistrict) {
  const province = data.find(p => p.name_th === provinceName);
  const district = province ? province.amphure.find(d => d.name_th === districtName) : null;
  const subs = district ? district.tambon : [];
  subdistrictSel.innerHTML = '<option value="">— เลือกแขวง/ตำบล —</option>' +
    subs.map(s => `<option value="${s.name_th}" data-zip="${s.zip_code || ''}">${s.name_th}</option>`).join('');
  if (keepSubdistrict && subs.some(s => s.name_th === keepSubdistrict)) {
    subdistrictSel.value = keepSubdistrict;
    if (zipInput) {
      const match = subs.find(s => s.name_th === keepSubdistrict);
      if (match) zipInput.value = match.zip_code || '';
    }
  }
}

/** ตั้งค่าจังหวัด/อำเภอ/ตำบล/รหัสไปรษณีย์ ให้ dropdown ชุดหนึ่งโดยตรง (ใช้ตอนโหลดข้อมูลเดิมมาแก้ไข หรือคัดลอกจากที่อยู่อื่น) */
async function setThaiAddressCascade(prefix, values) {
  const data = await loadThaiAddressData();
  const provinceSel = document.getElementById(prefix + '_province');
  const districtSel = document.getElementById(prefix + '_district');
  const subdistrictSel = document.getElementById(prefix + '_subdistrict');
  const zipInput = document.getElementById(prefix + '_zipcode');
  if (!provinceSel || !districtSel || !subdistrictSel) return;
  provinceSel.value = values.province || '';
  thaiAddrFillDistricts(data, districtSel, values.province, values.district);
  thaiAddrFillSubdistricts(data, subdistrictSel, zipInput, values.province, values.district, values.subdistrict);
  if (zipInput && values.zipcode && !subdistrictSel.value) zipInput.value = values.zipcode;
}

/** ตั้งค่าเริ่มต้น + ผูก event ให้ dropdown ที่อยู่ชุดหนึ่ง (province/district/subdistrict/zipcode) ทำงานแบบ cascade อัตโนมัติ
 * prefix: ต้องมี element id = `${prefix}_province`, `${prefix}_district`, `${prefix}_subdistrict`, `${prefix}_zipcode`
 * initial: { province, district, subdistrict, zipcode } (ใส่หรือไม่ใส่ก็ได้ ถ้าเป็นฟอร์มใหม่ไม่ต้องใส่)
 */
async function initThaiAddressCascade(prefix, initial) {
  let data;
  try {
    data = await loadThaiAddressData();
  } catch (e) {
    console.error('โหลดฐานข้อมูลที่อยู่ไม่สำเร็จ', e);
    const provinceSelFail = document.getElementById(prefix + '_province');
    if (provinceSelFail) provinceSelFail.innerHTML = '<option value="">โหลดรายชื่อจังหวัดไม่สำเร็จ ลองรีเฟรชหน้านี้ใหม่</option>';
    if (typeof showToast === 'function') showToast('โหลดรายชื่อจังหวัด/อำเภอ/ตำบลไม่สำเร็จ: ' + e.message, 'error');
    return;
  }
  const provinceSel = document.getElementById(prefix + '_province');
  const districtSel = document.getElementById(prefix + '_district');
  const subdistrictSel = document.getElementById(prefix + '_subdistrict');
  const zipInput = document.getElementById(prefix + '_zipcode');
  if (!provinceSel || !districtSel || !subdistrictSel) return;

  provinceSel.innerHTML = '<option value="">— เลือกจังหวัด —</option>' +
    data.map(p => `<option value="${p.name_th}">${p.name_th}</option>`).join('');
  districtSel.innerHTML = '<option value="">— เลือกจังหวัดก่อน —</option>';
  subdistrictSel.innerHTML = '<option value="">— เลือกเขต/อำเภอก่อน —</option>';

  provinceSel.onchange = () => {
    thaiAddrFillDistricts(data, districtSel, provinceSel.value);
    subdistrictSel.innerHTML = '<option value="">— เลือกเขต/อำเภอก่อน —</option>';
    if (zipInput) zipInput.value = '';
  };
  districtSel.onchange = () => {
    thaiAddrFillSubdistricts(data, subdistrictSel, zipInput, provinceSel.value, districtSel.value);
    if (zipInput) zipInput.value = '';
  };
  subdistrictSel.onchange = () => {
    const opt = subdistrictSel.selectedOptions[0];
    if (zipInput) zipInput.value = opt ? (opt.dataset.zip || '') : '';
  };

  if (initial && initial.province) {
    provinceSel.value = initial.province;
    thaiAddrFillDistricts(data, districtSel, initial.province, initial.district);
    thaiAddrFillSubdistricts(data, subdistrictSel, zipInput, initial.province, initial.district, initial.subdistrict);
  }
}
const AFFILIATION_DATA = {"กระทรวงกลาโหม": ["สำนักงานรัฐมนตรีกระทรวงกลาโหม", "สำนักงานปลัดกระทรวงกลาโหม", "สำนักงานเลขานุการสำนักงานปลัดกระทรวงกลาโหม", "สำนักนโยบายและแผนกลาโหม", "กรมเสมียนตรา", "สำนักงบประมาณกลาโหม", "กรมพระธรรมนูญ", "ศูนย์การอุตสาหกรรมป้องกันประเทศและพลังงานทหาร", "กรมการเงินกลาโหม"], "กระทรวงการคลัง": ["สำนักงานรัฐมนตรีกระทรวงการคลัง", "สำนักงานปลัดกระทรวงการคลัง", "กรมธนารักษ์", "กรมบัญชีกลาง", "กรมศุลกากร", "กรมสรรพสามิต", "กรมสรรพากร", "สำนักงานคณะกรรมการนโยบายรัฐวิสาหกิจ", "สำนักงานบริหารหนี้สาธารณะ"], "กระทรวงการต่างประเทศ": ["สำนักงานรัฐมนตรีกระทรวงการต่างประเทศ", "สำนักงานปลัดกระทรวงการต่างประเทศ", "กรมพิธีการทูต", "กรมยุโรป", "กรมเศรษฐกิจระหว่างประเทศ", "กรมสนธิสัญญาและกฎหมาย", "กรมสารนิเทศ", "กรมองค์การระหว่างประเทศ", "กรมเอเชียตะวันออก"], "กระทรวงการท่องเที่ยวและกีฬา": ["สำนักงานรัฐมนตรีกระทรวงการท่องเที่ยวและกีฬา", "สำนักงานปลัดกระทรวงการท่องเที่ยวและกีฬา", "กรมการท่องเที่ยว", "กรมพลศึกษา", "การท่องเที่ยวแห่งประเทศไทย (ททท.)", "การกีฬาแห่งประเทศไทย (กกท.)", "องค์การบริหารการพัฒนาพื้นที่พิเศษเพื่อการท่องเที่ยวอย่างยั่งยืน (อพท. / องค์การมหาชน)"], "กระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์": ["สำนักงานรัฐมนตรีกระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์", "กรมกิจการเด็กและเยาวชน", "กรมกิจการผู้สูงอายุ", "กรมกิจการสตรีและสถาบันครอบครัว", "กรมพัฒนาสังคมและสวัสดิการ", "กรมส่งเสริมและพัฒนาคุณภาพชีวิตคนพิการ", "สำนักงานปลัดกระทรวงการพัฒนาสังคมและความมั่นคงของมนุษย์", "การเคหะแห่งชาติ", "สถาบันพัฒนาองค์กรชุมชน (องค์การมหาชน)"], "กระทรวงเกษตรและสหกรณ์": ["สำนักงานรัฐมนตรีกระทรวงเกษตรและสหกรณ์", "สำนักงานปลัดกระทรวงเกษตรและสหกรณ์", "กรมส่งเสริมการเกษตร", "กรมส่งเสริมสหกรณ์", "กรมการข้าว", "กรมประมง", "กรมปศุสัตว์", "กรมหม่อนไหม", "กรมชลประทาน"], "กระทรวงคมนาคม": ["สำนักงานรัฐมนตรีกระทรวงคมนาคม", "สำนักงานปลัดกระทรวงคมนาคม", "กรมการขนส่งทางบก", "กรมท่าอากาศยาน (กรมการบินพลเรือน)", "กรมเจ้าท่า", "กรมทางหลวง", "กรมทางหลวงชนบท", "สำนักงานนโยบายและแผนการขนส่งและจราจร", "สำนักงานการบินพลเรือนแห่งประเทศไทย"], "กระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม": ["สำนักงานรัฐมนตรีกระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม", "สำนักงานปลัดกระทรวงทรัพยากรธรรมชาติและสิ่งแวดล้อม", "สำนักงานนโยบายและแผนทรัพยากรธรรมชาติและสิ่งแวดล้อม", "กรมควบคุมมลพิษ", "กรมส่งเสริมคุณภาพสิ่งแวดล้อม", "กรมป่าไม้", "กรมอุทยานแห่งชาติ สัตว์ป่า และพันธุ์พืช", "กรมทรัพยากรธรณี", "กรมทรัพยากรน้ำ"], "กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม": ["สำนักงานรัฐมนตรีกระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม", "สำนักงานปลัดกระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม", "กรมอุตุนิยมวิทยา", "สำนักงานสถิติแห่งชาติ", "สำนักงานคณะกรรมการดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งชาติ", "สำนักงานส่งเสริมเศรษฐกิจดิจิทัล"], "กระทรวงพลังงาน": ["สำนักงานรัฐมนตรีกระทรวงพลังงาน", "สำนักงานปลัดกระทรวงพลังงาน", "กรมเชื้อเพลิงธรรมชาติ", "กรมธุรกิจพลังงาน", "สำนักงานนโยบายและแผนพลังงาน (สนพ.)"], "กระทรวงพาณิชย์": ["สำนักงานรัฐมนตรีกระทรวงพาณิชย์", "สำนักงานปลัดกระทรวงพาณิชย์", "กรมการค้าต่างประเทศ กระทรวงพาณิชย์", "กรมการค้าภายใน", "กรมพัฒนาธุรกิจการค้า", "กรมเจรจาการค้าระหว่างประเทศ", "กรมส่งเสริมการค้าระหว่างประเทศ กระทรวงพาณิชย์", "กรมทรัพย์สินทางปัญญา", "สำนักงานนโยบายยุทธศาสตร์การค้า"], "กระทรวงมหาดไทย": ["สำนักงานรัฐมนตรีกระทรวงมหาดไทย", "สำนักงานปลัดกระทรวงมหาดไทย", "กรมการปกครอง", "กรมการพัฒนาชุมชน", "กรมป้องกันและบรรเทาสาธารณภัย กระทรวงมหาดไทย", "กรมที่ดิน", "กรมโยธาธิการและผังเมือง", "กรมส่งเสริมการปกครองท้องถิ่น", "สำนักงานเขต"], "กระทรวงยุติธรรม": ["สำนักงานรัฐมนตรีกระทรวงยุติธรรม", "สำนักงานปลัดกระทรวงยุติธรรม", "กรมคุ้มครองสิทธิและเสรีภาพ", "กรมบังคับคดี", "กรมคุมประพฤติ", "กรมพินิจและคุ้มครองเด็กและเยาวชน", "กรมราชทัณฑ์", "กรมสอบสวนคดีพิเศษ", "สำนักงานกิจการยุติธรรม"], "กระทรวงแรงงาน": ["สำนักงานรัฐมนตรีกระทรวงแรงงาน", "สำนักงานปลัดกระทรวงแรงงาน", "กรมพัฒนาฝีมือแรงงาน", "กรมการจัดหางาน", "กรมสวัสดิการและคุ้มครองแรงงาน", "สำนักงานประกันสังคม"], "กระทรวงวัฒนธรรม": ["สำนักงานรัฐมนตรีกระทรวงวัฒนธรรม", "สำนักงานปลัดกระทรวงวัฒนธรรม", "กรมการศาสนา", "กรมศิลปากร", "กรมส่งเสริมวัฒนธรรม", "สำนักงานศิลปวัฒนธรรมร่วมสมัย", "สถาบันบัณฑิตพัฒนศิลป์"], "กระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม": ["สำนักงานรัฐมนตรีกระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม", "สำนักงานปลัดกระทรวงการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรม", "สำนักงานคณะกรรมการการอุดมศึกษา", "กรมวิทยาศาสตร์บริการ", "สำนักงานปรมาณูเพื่อสันติ", "สถาบันมาตรวิทยาแห่งชาติ", "สำนักงานพัฒนาวิทยาศาสตร์และเทคโนโลยีแห่งชาติ", "สำนักงานสภานโยบายการอุดมศึกษา วิทยาศาสตร์ วิจัยและนวัตกรรมแห่งชาติ", "สำนักงานคณะกรรมการส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม"], "กระทรวงศึกษาธิการ": ["สำนักงานรัฐมนตรีกระทรวงศึกษาธิการ", "สำนักงานปลัดกระทรวงศึกษาธิการ", "สำนักงานเลขาธิการสภาการศึกษา", "สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน", "สำนักงานคณะกรรมการการอาชีวศึกษา", "นิติบุคคลในกำกับของกระทรวงศึกษาธิการ", "สำนักงานคณะกรรมการส่งเสริมสวัสดิการและสวัสดิภาพครูและบุคลากรทางการศึกษา", "สถาบันส่งเสริมการสอนวิทยาศาสตร์และเทคโนโลยี", "สำนักงานลูกเสือแห่งชาติ"], "กระทรวงสาธารณสุข": ["สำนักงานปลัดกระทรวงสาธารณสุข", "กรมการแพทย์", "กรมการแพทย์แผนไทยและการแพทย์ทางเลือก", "กรมสุขภาพจิต", "กรมควบคุมโรค", "กรมอนามัย", "กรมสนับสนุนบริการสุขภาพ", "กรมวิทยาศาสตร์การแพทย์", "สำนักงานคณะกรรมการอาหารและยา"], "กระทรวงอุตสาหกรรม": ["สำนักงานรัฐมนตรีกระทรวงอุตสาหกรรม", "สำนักงานปลัดกระทรวงอุตสาหกรรม", "สำนักงานเศรษฐกิจอุตสาหกรรม", "กรมอุตสาหกรรมพื้นฐานและการเหมืองแร่", "กรมโรงงานอุตสาหกรรม", "สำนักงานคณะกรรมการอ้อยและน้ำตาลทราย", "กรมส่งเสริมอุตสาหกรรม", "สำนักงานมาตรฐานผลิตภัณฑ์อุตสาหกรรม", "สำนักงานส่งเสริมวิสาหกิจขนาดกลางและขนาดย่อม"], "กรุงเทพมหานคร": ["สำนักงานเลขานุการสภากรุงเทพมหานคร", "สำนักงานคณะกรรมการข้าราชการกรุงเทพมหานคร", "สำนักงานกฎหมายและคดี", "สำนักปลัดกรุงเทพมหานคร", "สำนักป้องกันและบรรเทาสาธารณภัย", "สำนักการคลัง", "สำนักการโยธา", "สำนักการจราจรและขนส่ง", "สำนักผังเมือง", "สำนักกการระบายน้ำ", "สำนักเทศกิจ", "สำนักพัฒนาสังคม", "สำนักวัฒนธรรม กีฬา และการท่องเที่ยว", "สำนักการศึกษา", "สำนักการแพทย์", "สำนักอนามัย", "สำนักงานงบประมาณ", "สำนักสิ่งแวดล้อม", "สำนักยุทธศาสตร์และประเมินผล", "สถาบันพัฒาข้าราชการกรุงเทพมหานคร"], "สภากาชาดไทย": [], "องค์กรไม่แสวงหาผลกำไร (NGO)": ["องค์กรไม่แสวงหาผลกำไร (NGO)"], "เกษียณ /อิสระ": ["เกษียณ/อิสระ"], "สำนักงานตำรวจแห่งชาติ": [], "สำนักงานนายกรัฐมนตรี": [], "องค์การระหว่างประเทศ": ["องค์การระหว่างประเทศ"], "อื่นๆ": ["ระบุ"]};

/** ตั้งค่า dropdown สังกัด (กระทรวง) + กรม แบบ cascade จากไฟล์ข้อมูลจริงที่สภาฯ ให้มา
 * ต้องมี element id = `${prefix}_affiliation` (สังกัด) และ `${prefix}_agency` (กรม)
 */
/** ตั้งค่า dropdown "สังกัด" (กระทรวง) + ช่องกรอก "หน่วยงาน" (กรม) พร้อมคำแนะนำอัตโนมัติจากไฟล์ข้อมูลจริงที่สภาฯ ให้มา
 * สังกัด = dropdown (ให้ข้อมูลสม่ำเสมอ ใช้ทำรายงานได้แม่นยำ) มีตัวเลือก "ไม่สังกัดหน่วยงานราชการ/เอกชน" สำหรับผู้ที่ไม่ได้ทำงานราชการ
 * หน่วยงาน = ยังเป็นช่องพิมพ์เองอิสระเหมือนเดิม (ไม่บังคับเลือกจากรายการ เพราะสมาชิกจำนวนมากทำงานหน่วยงานเอกชน/มูลนิธิที่ไม่อยู่ในรายชื่อราชการ)
 * แต่ถ้าเลือกสังกัดเป็นกระทรวงจริง จะขึ้นคำแนะนำรายชื่อกรมในสังกัดนั้นให้เลือกอัตโนมัติผ่าน <datalist> (ยังพิมพ์เองทับได้เสมอ)
 * ต้องมี element id = `${prefix}_affiliation` (select) และ `${prefix}_agency` (input พร้อม list="${prefix}_agency_list")
 */
/** ตั้งค่า dropdown "สังกัด" (กระทรวง) + dropdown "หน่วยงาน" (กรม) แบบ cascade จริง พร้อมตัวเลือก "อื่นๆ (ระบุ)" ที่ระดับกรม
 * (เดิมใช้ <datalist> เป็นคำแนะนำ แต่ผู้ใช้บางคนสับสนว่า "เลือกไม่ได้" เพราะดูเหมือนช่องพิมพ์ธรรมดา จึงเปลี่ยนเป็น dropdown จริงที่คลิกเลือกได้ชัดเจน)
 * สังกัด "ไม่สังกัดหน่วยงานราชการ/เอกชน" จะไม่มีตัวเลือกกรมให้ ข้ามไปที่ช่องระบุเองอัตโนมัติ (เพราะไม่มีกรมให้เลือกอยู่แล้ว)
 * ต้องมี element id = `${prefix}_affiliation` (select) และ `${prefix}_agency` (select) + `${prefix}_agency_other` (input ระบุเอง)
 */
/** ตั้งค่า dropdown จังหวัดเดี่ยวๆ (ไม่มีอำเภอ/ตำบล) — ใช้กับฟิลด์ที่ต้องการแค่ชื่อจังหวัด เช่น "จังหวัดที่ปฏิบัติงาน" */
async function initProvinceOnlyDropdown(id, currentValue) {
  const sel = document.getElementById(id);
  if (!sel) return;
  let data;
  try {
    data = await loadThaiAddressData();
  } catch (e) {
    console.error('โหลดรายชื่อจังหวัดไม่สำเร็จ', e);
    sel.innerHTML = '<option value="">โหลดรายชื่อจังหวัดไม่สำเร็จ ลองรีเฟรชหน้านี้ใหม่</option>';
    return;
  }
  sel.innerHTML = '<option value="">— เลือกจังหวัด —</option>' +
    data.map(p => `<option value="${p.name_th}" ${currentValue === p.name_th ? 'selected' : ''}>${p.name_th}</option>`).join('');
}

function initAffiliationCascade(prefix, initial) {
  const affSel = document.getElementById(prefix + '_affiliation');
  const agySel = document.getElementById(prefix + '_agency');
  if (!affSel || !agySel) return;
  const ministries = Object.keys(AFFILIATION_DATA);
  const NOT_GOV = 'ไม่สังกัดหน่วยงานราชการ/เอกชน';
  affSel.innerHTML = '<option value="">— เลือกสังกัด —</option>' +
    ministries.map(m => `<option value="${m}">${m}</option>`).join('') +
    `<option value="${NOT_GOV}">ไม่สังกัดหน่วยงานราชการ (เอกชน/มูลนิธิ/อื่นๆ)</option>`;

  function fillAgency(ministry, keepAgency) {
    const depts = AFFILIATION_DATA[ministry] || [];
    const isOther = !!keepAgency && depts.indexOf(keepAgency) === -1;
    agySel.setAttribute('onchange', "toggleOtherInput('" + prefix + "_agency')");
    agySel.innerHTML = (depts.length ? '<option value="">— เลือกกรม/หน่วยงาน —</option>' : '<option value="">— ไม่มีรายชื่อ กรุณาระบุเอง —</option>') +
      depts.map(d => `<option value="${d}" ${keepAgency === d ? 'selected' : ''}>${d}</option>`).join('') +
      `<option value="${OTHER_OPTION_LABEL}" ${isOther || !depts.length ? 'selected' : ''}>${OTHER_OPTION_LABEL}</option>`;
    const otherInput = document.getElementById(prefix + '_agency_other');
    if (otherInput) {
      const showOther = isOther || !depts.length;
      otherInput.style.display = showOther ? 'block' : 'none';
      if (showOther && keepAgency) otherInput.value = keepAgency;
    }
  }

  affSel.onchange = () => fillAgency(affSel.value, '');

  if (initial && initial.affiliation) {
    affSel.value = ministries.indexOf(initial.affiliation) !== -1 ? initial.affiliation : NOT_GOV;
    fillAgency(affSel.value, initial.agency || '');
  } else {
    fillAgency('', '');
  }
}

// ---------- ระบบลายเซ็น/ประทับตราดิจิทัล (Digital Signature Pad) ----------

/** สร้างกระดานลายเซ็นดิจิทัลบน <canvas> — วาดด้วยเมาส์/นิ้วได้ รองรับทั้งเดสก์ท็อปและมือถือ
 * canvasId: id ของ <canvas> ที่เตรียมไว้ในหน้า (ควรตั้ง width/height เป็นพิกเซลจริงไว้ล่วงหน้า)
 * คืนค่า object ที่มี: isEmpty(), clear(), toFile(filename) — ใช้ toFile() แล้วส่งเข้า uploadDocument() ได้เลย (ระบบเดียวกับอัปโหลดเอกสารทั่วไป)
 */
function createSignaturePad(canvasId) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let hasSignature = false;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: (clientX - rect.left) * (canvas.width / rect.width), y: (clientY - rect.top) * (canvas.height / rect.height) };
  }
  function start(e) {
    drawing = true; hasSignature = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    e.preventDefault();
  }
  function move(e) {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.strokeStyle = '#1a1a2e';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    e.preventDefault();
  }
  function end() { drawing = false; }

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);

  function clear() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasSignature = false;
  }
  clear();

  return {
    isEmpty: () => !hasSignature,
    clear: clear,
    toFile: (filename) => new Promise(resolve => {
      canvas.toBlob(blob => resolve(new File([blob], filename || 'signature.png', { type: 'image/png' })), 'image/png');
    })
  };
}

// ---------- ตรวจสอบว่า Deploy เวอร์ชันล่าสุดของ backend แล้วหรือยัง ----------
// ต้องตรงกับ BACKEND_VERSION ใน Code.gs — อัปเดตทุกครั้งที่ส่งมอบไฟล์ Code.gs ชุดใหม่
// ป้องกันปัญหา "อัปโหลดไฟล์เว็บแล้วแต่ลืม Deploy Apps Script ใหม่" ซึ่งทำให้ฟีเจอร์ใหม่ไม่ทำงานโดยไม่รู้ตัว
const EXPECTED_BACKEND_VERSION = '2026-11-15-pdpa-v21';

async function checkBackendVersionAndWarn() {
  try {
    const res = await apiCall('getBackendVersion');
    if (res.version !== EXPECTED_BACKEND_VERSION) {
      showBackendVersionWarning('ระบบหลังบ้าน (Apps Script) ยังไม่ได้ Deploy เป็นเวอร์ชันล่าสุด — ฟีเจอร์บางอย่างอาจยังไม่ทำงานตามที่คาดไว้ กรุณาวางไฟล์ Code.gs ชุดล่าสุดทับแล้วกด Deploy > Manage deployments > แก้ไข > Version: New version > Deploy');
    }
  } catch (err) {
    // action getBackendVersion ไม่รู้จักเลย = backend เก่ามากๆ (deploy มาก่อนที่จะมีฟีเจอร์ตรวจสอบเวอร์ชันนี้)
    showBackendVersionWarning('ไม่สามารถตรวจสอบเวอร์ชันระบบหลังบ้านได้ — ระบบหลังบ้าน (Apps Script) อาจยังเป็นเวอร์ชันเก่ามาก กรุณาวางไฟล์ Code.gs ชุดล่าสุดทับแล้วกด Deploy ใหม่');
  }
}

function showBackendVersionWarning(message) {
  const banner = document.createElement('div');
  banner.className = 'backend-version-warning';
  banner.innerHTML = '<b>⚠ แจ้งเตือนผู้ดูแลระบบ:</b> ' + message;
  document.body.insertBefore(banner, document.body.firstChild);
}

/** เปลี่ยนรหัสผ่านของตนเอง — ใช้ modal ถาม-ตอบแทน prompt ของเบราว์เซอร์ ใช้ร่วมกันได้ทั้งสมาชิกและเจ้าหน้าที่ */
async function changeMyPasswordFlow() {
  const current = await showPrompt('รหัสผ่านปัจจุบัน:');
  if (!current) return;
  const next = await showPrompt('รหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร มีทั้งตัวอักษรและตัวเลข):');
  if (!next) return;
  try {
    await apiCall('changeMyPassword', { current_password: current, new_password: next });
    showToast('เปลี่ยนรหัสผ่านสำเร็จ', 'success');
  } catch (err) {
    showToast('เปลี่ยนรหัสผ่านไม่สำเร็จ: ' + err.message, 'error');
  }
}

/** encode ค่าข้อความก่อนแสดงผลเป็น HTML — ป้องกัน XSS เวลาแสดงข้อมูลที่มาจากฐานข้อมูล (เช่น ชื่อสมาชิก) บนหน้าเว็บสาธารณะที่ไม่ต้อง login
 * (OWASP Top 10 — A03 Injection / Cross-Site Scripting) ใช้กับข้อความที่ไม่ควรตีความเป็น HTML tag
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** แปลงลิงก์ไฟล์ Google Drive (แบบ "view" ที่ file.getUrl() คืนมา) ให้เป็นลิงก์รูปภาพที่ฝังแสดงผลตรงได้ (<img src>)
 * ลิงก์ Drive ปกติ (drive.google.com/file/d/XXX/view) เป็นหน้าตัวดูไฟล์ ไม่ใช่ไฟล์รูปดิบ ใส่ใน <img src> ตรงๆ จะไม่ขึ้นรูป
 * ต้องแปลงเป็นรูปแบบ lh3.googleusercontent.com ก่อนเสมอเวลาจะแสดงเป็นรูปภาพ (ไฟล์ต้องแชร์แบบ "ทุกคนที่มีลิงก์" ไว้แล้ว)
 */
function toEmbeddableImageUrl(url) {
  if (!url) return '';
  const m = url.match(/[-\w]{25,}/);
  if (!m) return url;
  return 'https://lh3.googleusercontent.com/d/' + m[0];
}

/** รูปภาพจาก Google Drive (รูปถ่าย/โลโก้/ลายเซ็น) ที่เพิ่งอัปโหลด+แชร์ใหม่ บางครั้ง Drive ยังประมวลผล thumbnail
 * ผ่าน lh3.googleusercontent.com ไม่เสร็จทันที ทำให้ <img> โหลดไม่ขึ้น (ดูเหมือน "บันทึกแล้วแต่รูปไม่เปลี่ยน" ทั้งที่บันทึกสำเร็จแล้วจริง)
 * ดักจับ error ของ <img> ที่ชี้ไป Drive ทุกจุดในระบบแบบรวมศูนย์ที่นี่ที่เดียว (ไม่ต้องแก้ทุกหน้า) แล้วลอง URL รูปแบบสำรอง
 * และลองใหม่อีกครั้งหลังหน่วงเวลาสั้นๆ ก่อนปล่อยให้แสดงเป็นรูปหายไปตามปกติถ้ายังไม่สำเร็จ
 */
document.addEventListener('error', function (ev) {
  const img = ev.target;
  if (!img || img.tagName !== 'IMG') return;
  const src = img.src || '';
  if (src.indexOf('lh3.googleusercontent.com') === -1 && src.indexOf('drive.google.com') === -1) return;
  const idMatch = src.match(/[-\w]{25,}/);
  if (!idMatch) return;
  const fileId = idMatch[0];
  const stage = parseInt(img.dataset.driveRetry || '0', 10);
  if (stage === 0) {
    img.dataset.driveRetry = '1';
    img.src = 'https://drive.google.com/uc?export=view&id=' + fileId;
  } else if (stage === 1) {
    img.dataset.driveRetry = '2';
    setTimeout(function () {
      img.src = 'https://lh3.googleusercontent.com/d/' + fileId;
    }, 4000);
  }
  // stage >= 2: ลองครบทุกรูปแบบและรออีกรอบแล้วยังไม่สำเร็จ — ปล่อยให้แสดงเป็นรูปหายไปตามปกติ ไม่วนลูปซ้ำ
}, true);

/** ตรวจสอบค่า boolean ที่มาจากฐานข้อมูล (ตรงกับ isTrue_ ฝั่ง backend) — Google Sheets อาจแปลง "true"/"false" ที่เก็บไว้
 * ให้กลายเป็นชนิด Boolean จริงโดยอัตโนมัติ ทำให้เทียบด้วย === 'true' ตรงๆ พลาดได้ ฟังก์ชันนี้รองรับทั้งสองรูปแบบ
 */
function isTrueVal(val) {
  return val === true || val === 'true' || val === 'TRUE' || val === 1;
}

// ---------- QR พร้อมเพย์ (PromptPay) — สร้างตามมาตรฐาน EMVCo/Thai QR Payment จริง ไม่ต้องพึ่ง Payment Gateway ภายนอก ----------
// (ยังไม่ใช่การเชื่อมต่อ Payment Gateway อัตโนมัติเต็มรูปแบบ — สมาชิกสแกนจ่ายเองผ่านแอปธนาคาร แล้วยังต้องแนบสลิปให้เจ้าหน้าที่ตรวจสอบเหมือนช่องทางอื่น)

function _pp_tlv(id, value) {
  return id + String(value.length).padStart(2, '0') + value;
}

function _pp_crc16(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/** สร้าง payload ข้อความสำหรับ QR พร้อมเพย์ ตามมาตรฐาน EMVCo — promptPayId เป็นเบอร์มือถือ (10 หลัก ขึ้นต้น 0) หรือเลขประจำตัว/นิติบุคคล (13 หลัก) */
function buildPromptPayPayload(promptPayId, amount) {
  const digits = String(promptPayId || '').replace(/[^0-9]/g, '');
  let proxyType, proxyValue;
  if (digits.length === 10 && digits.startsWith('0')) {
    proxyType = '01';
    proxyValue = '66' + digits.substring(1);
  } else if (digits.length === 13) {
    proxyType = '02';
    proxyValue = digits;
  } else {
    throw new Error('รูปแบบ PromptPay ID ไม่ถูกต้อง (ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลขประจำตัว/นิติบุคคล 13 หลัก)');
  }
  const merchantInfo = _pp_tlv('00', 'A000000677010111') + _pp_tlv(proxyType, proxyValue);
  let payload = _pp_tlv('00', '01') +
    _pp_tlv('01', amount ? '12' : '11') +
    _pp_tlv('29', merchantInfo) +
    _pp_tlv('52', '0000') +
    _pp_tlv('53', '764') +
    (amount ? _pp_tlv('54', Number(amount).toFixed(2)) : '') +
    _pp_tlv('58', 'TH');
  payload += '6304';
  return payload + _pp_crc16(payload);
}

/** วาด QR พร้อมเพย์ลงในไอดี container ที่ระบุ (ต้องโหลด qrcodejs ไว้ในหน้าแล้ว) คืนค่า true ถ้าวาดสำเร็จ */
function renderPromptPayQr(containerId, promptPayId, amount) {
  const el = document.getElementById(containerId);
  if (!el) return false;
  el.innerHTML = '';
  try {
    const payload = buildPromptPayPayload(promptPayId, amount);
    new QRCode(el, { text: payload, width: 180, height: 180 });
    return true;
  } catch (err) {
    el.innerHTML = '<p style="color:var(--warn); font-size:13px">' + err.message + '</p>';
    return false;
  }
}

// ---------- Dropdown ตัวเลือกสำเร็จรูป + "อื่นๆ (ระบุ)" — ใช้กับเชื้อชาติ/สัญชาติ/ศาสนา/ตำแหน่ง/ระดับการศึกษา ----------

const OTHER_OPTION_LABEL = 'อื่นๆ (ระบุ)';
const ETHNICITY_OPTIONS = ['ไทย', 'จีน', 'ลาว', 'เขมร', 'มอญ', 'กะเหรี่ยง', 'ม้ง'];
const NATIONALITY_OPTIONS = ['ไทย', 'พม่า', 'ลาว', 'กัมพูชา', 'เวียดนาม', 'จีน'];
const RELIGION_OPTIONS = ['พุทธ', 'อิสลาม', 'คริสต์', 'ฮินดู', 'ซิกข์', 'ไม่ระบุ'];
const POSITION_OPTIONS = [
  'นักสังคมสงเคราะห์', 'นักสังคมสงเคราะห์ปฏิบัติการ', 'นักสังคมสงเคราะห์ชำนาญการ',
  'นักสังคมสงเคราะห์ชำนาญการพิเศษ', 'นักสังคมสงเคราะห์เชี่ยวชาญ', 'นักสังคมสงเคราะห์ผู้ทรงคุณวุฒิ',
  'ผู้ช่วยนักสังคมสงเคราะห์'
];
const EDU_LEVEL_OPTIONS = ['ต่ำกว่าปริญญาตรี', 'ปริญญาตรี', 'ประกาศนียบัตรบัณฑิต', 'ปริญญาโท', 'ปริญญาเอก'];
const EDU_DEGREE_OPTIONS = [
  'สังคมสงเคราะห์ศาสตรบัณฑิต (สส.บ.)', 'ศิลปศาสตรบัณฑิต สาขาสังคมสงเคราะห์ศาสตร์',
  'สังคมสงเคราะห์ศาสตรมหาบัณฑิต (สส.ม.)', 'ศิลปศาสตรมหาบัณฑิต สาขาสังคมสงเคราะห์ศาสตร์',
  'สังคมสงเคราะห์ศาสตรดุษฎีบัณฑิต (สส.ด.)',
  'รัฐศาสตรบัณฑิต', 'ครุศาสตรบัณฑิต', 'ศึกษาศาสตรบัณฑิต', 'ศิลปศาสตรบัณฑิต', 'วิทยาศาสตรบัณฑิต'
];
const EDU_INSTITUTE_OPTIONS = [
  'มหาวิทยาลัยธรรมศาสตร์', 'มหาวิทยาลัยมหิดล', 'มหาวิทยาลัยหัวเฉียวเฉลิมพระเกียรติ',
  'มหาวิทยาลัยศรีนครินทรวิโรฒ', 'มหาวิทยาลัยบูรพา', 'มหาวิทยาลัยสงขลานครินทร์',
  'มหาวิทยาลัยเชียงใหม่', 'มหาวิทยาลัยขอนแก่น', 'มหาวิทยาลัยรามคำแหง',
  'มหาวิทยาลัยธุรกิจบัณฑิตย์', 'มหาวิทยาลัยนเรศวร', 'มหาวิทยาลัยแม่ฟ้าหลวง',
  'มหาวิทยาลัยเกษตรศาสตร์', 'จุฬาลงกรณ์มหาวิทยาลัย'
];

/** สร้าง HTML ของ dropdown ตัวเลือกสำเร็จรูป + ช่องระบุเอง (แสดงเมื่อเลือก "อื่นๆ (ระบุ)") — ใช้ id เดียวคู่กับ id+"_other" */
function dropdownWithOtherHtml(id, options, currentValue) {
  const isOther = !!currentValue && options.indexOf(currentValue) === -1;
  return `<select id="${id}" onchange="toggleOtherInput('${id}')">
      <option value="">— เลือก —</option>
      ${options.map(o => `<option value="${o}" ${currentValue === o ? 'selected' : ''}>${o}</option>`).join('')}
      <option value="${OTHER_OPTION_LABEL}" ${isOther ? 'selected' : ''}>${OTHER_OPTION_LABEL}</option>
    </select>
    <input type="text" id="${id}_other" placeholder="ระบุ..." style="margin-top:6px; ${isOther ? '' : 'display:none'}" value="${isOther ? escapeHtml(currentValue) : ''}">`;
}

/** เหมือน dropdownWithOtherHtml แต่ใช้ class แทน id (สำหรับแถวที่ทำซ้ำได้ เช่น รายการวุฒิการศึกษา) ต้องส่ง onchange handler เอง */
function dropdownWithOtherHtmlClass(cls, options, currentValue, onchangeExpr) {
  const isOther = !!currentValue && options.indexOf(currentValue) === -1;
  return `<select class="${cls}" onchange="${onchangeExpr}">
      <option value="">— เลือก —</option>
      ${options.map(o => `<option value="${o}" ${currentValue === o ? 'selected' : ''}>${o}</option>`).join('')}
      <option value="${OTHER_OPTION_LABEL}" ${isOther ? 'selected' : ''}>${OTHER_OPTION_LABEL}</option>
    </select>
    <input type="text" class="${cls}-other" placeholder="ระบุ..." style="margin-top:6px; ${isOther ? '' : 'display:none'}" value="${isOther ? escapeHtml(currentValue) : ''}">`;
}

function toggleOtherInput(id) {
  const select = document.getElementById(id);
  const other = document.getElementById(id + '_other');
  if (select && other) other.style.display = select.value === OTHER_OPTION_LABEL ? 'block' : 'none';
}

/** อ่านค่าจริงจาก dropdown+ช่องระบุเอง (คืนค่าช่องระบุเองถ้าเลือก "อื่นๆ") */
function getDropdownWithOtherValue(id) {
  const select = document.getElementById(id);
  if (!select) return '';
  if (select.value === OTHER_OPTION_LABEL) {
    const other = document.getElementById(id + '_other');
    return other ? other.value : '';
  }
  return select.value;
}

/** สร้างรายการปี พ.ศ. ย้อนหลังจากปีปัจจุบัน ใช้กับ dropdown ปีที่สำเร็จการศึกษา */
function buildYearOptionsBE(yearsBack) {
  const currentBE = new Date().getFullYear() + 543;
  const years = [];
  for (let y = currentBE; y >= currentBE - (yearsBack || 60); y--) years.push(y);
  return years;
}

/** ปรับการแสดงเมนูด้านข้างให้ตรงกับประเภทสมาชิก (บุคคล/องค์กร) — ใช้ร่วมกันทุกหน้าฝั่งสมาชิก เรียกหลังโหลดโปรไฟล์สำเร็จเสมอ
 * ถ้าไม่มีเมนูรายการไหนอยู่ในหน้านั้น (เช่นบาง id ไม่ได้ใส่ไว้) จะข้ามไปเงียบๆ ไม่ error
 */
/** สมาชิกกิตติมศักดิ์: ไม่มีใบอนุญาต/สอบ/ค่าบำรุง/สวัสดิการ — เหลือเมนูหน้าหลัก ข้อมูลของฉัน บัตรสมาชิก เปลี่ยนรหัสผ่าน */
function hideHonoraryNav_() {
  ['navApply', 'navNameChange', 'navTypeChange', 'navLicense', 'navExamApply', 'navCertificate'].forEach(id => {
    const e = document.getElementById(id); if (e) e.style.display = 'none';
  });
  document.querySelectorAll('.sidebar nav a[href="member-welfare.html"], .sidebar nav a[href="member-receipts.html"]').forEach(e => { e.style.display = 'none'; });
}

function updateNavVisibility(profile) {
  const navApply = document.getElementById('navApply');
  const navTypeChange = document.getElementById('navTypeChange');
  const navNameChange = document.getElementById('navNameChange');
  const navLicense = document.getElementById('navLicense');
  const navCard = document.getElementById('navCard');
  const navCertificate = document.getElementById('navCertificate');
  if (navApply) navApply.style.display = 'none'; // มีโปรไฟล์แล้ว = เป็นสมาชิกแล้ว ไม่ต้องสมัครซ้ำ
  const isOrg = profile.profile_kind === 'organization';
  if (navTypeChange && (isOrg || profile.member_type === 'สามัญ')) navTypeChange.style.display = 'none';
  if (navLicense && profile.member_type === 'สมทบ') navLicense.style.display = 'none';
  if (profile.profile_kind === 'honorary') hideHonoraryNav_();
  if (isOrg) {
    if (navNameChange) navNameChange.style.display = 'none'; // ขอเปลี่ยนชื่อ-นามสกุล ใช้กับสมาชิกบุคคลเท่านั้น องค์กรแก้ชื่อหน่วยงานคนละหน้า
    if (navLicense) navLicense.style.display = 'none';
    if (navCard) navCard.style.display = 'none';
    if (navCertificate) navCertificate.style.display = '';
  }
}

/** เมนูมือถือ (hamburger + drawer) — ใช้ร่วมกันทุกหน้าที่มี .sidebar
 * ทำงานอัตโนมัติ ไม่ต้องแก้ไฟล์ HTML แต่ละหน้า แค่โหลด api.js ก็ใช้ได้ทันที
 */
function initMobileNav() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;
  const toggle = document.createElement('button');
  toggle.className = 'mobile-nav-toggle';
  toggle.innerHTML = '☰';
  toggle.setAttribute('aria-label', 'เปิดเมนู');
  toggle.type = 'button';
  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-nav-backdrop';
  document.body.appendChild(backdrop);
  document.body.appendChild(toggle);
  function closeNav() {
    sidebar.classList.remove('mobile-open');
    backdrop.classList.remove('active');
    toggle.innerHTML = '☰';
  }
  function toggleNav() {
    const isOpen = sidebar.classList.toggle('mobile-open');
    backdrop.classList.toggle('active', isOpen);
    toggle.innerHTML = isOpen ? '✕' : '☰';
  }
  toggle.addEventListener('click', toggleNav);
  backdrop.addEventListener('click', closeNav);
  sidebar.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMobileNav);
} else {
  initMobileNav();
}


// ---------- ใบรับรองผลสอบ (พิมพ์) — ใช้ร่วมกันหน้าสมาชิก (member-exam-apply.html) และหน้าค้นหาสาธารณะ (exam-result.html) ----------
/** c: { kind:'เขียน'|'สัมภาษณ์', name, national_id?, round_label, exam_result:{exam_date, seat_no, scores, subject_results, result, basis, score}, signatory?, subjects? } */
function openExamCertificate(c) {
  const er = c.exam_result || {};
  const fmt = iso => iso ? new Date(iso).toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '-';
  const isWritten = (c.kind || 'เขียน') === 'เขียน';
  const subjLabel = { 0: 'ผลสอบทฤษฎี (หลักคิด ทฤษฎีทางสังคมสงเคราะห์)', 1: 'ผลสอบปฏิบัติ (การปฏิบัติงานสังคมสงเคราะห์)' };
  const SUBJ = ['หลักคิด ทฤษฎีทางสังคมสงเคราะห์', 'การปฏิบัติงานสังคมสงเคราะห์'];
  let rows = '';
  if (isWritten && er.scores) {
    Object.keys(er.scores).forEach(k => {
      const i = SUBJ.indexOf(k);
      rows += `<tr><td>${escapeHtml(subjLabel[i] || k)}</td><td class="n">${escapeHtml(String(er.scores[k]))}</td><td>${escapeHtml((er.subject_results || {})[k] || '')}</td></tr>`;
    });
  } else if (er.score !== undefined && er.score !== null && er.score !== '' && !isNaN(er.score)) {
    rows += `<tr><td>คะแนนสัมภาษณ์</td><td class="n">${escapeHtml(String(er.score))}</td><td></td></tr>`;
  }
  const logo = new URL('logo.png', location.href).href;
  const sig = c.signatory ? `
    <div class="sig">
      ${c.signatory.signature_url ? `<img src="${toEmbeddableImageUrl(c.signatory.signature_url)}" style="max-height:60px">` : '<div style="height:50px"></div>'}
      <div>(${escapeHtml(c.signatory.name_th || '')})</div>
      <div>${escapeHtml(c.signatory.position_label || '')}</div>
    </div>` : '';
  const html = `<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ใบรับรองผลสอบ</title>
  <style>
    @page { size: A4; margin: 12mm }
    body { margin:0; font-family:'Noto Sans Thai','TH Sarabun New',Tahoma,sans-serif; color:#1b2a2e }
    .frame { border:3px double #b8860b; outline:1px solid #1d5589; outline-offset:-10px; padding:34px 44px; min-height:240mm; box-sizing:border-box; text-align:center; position:relative }
    .frame:before, .frame:after { content:'❖'; position:absolute; color:#b8860b; font-size:26px }
    .frame:before { top:8px; left:12px } .frame:after { top:8px; right:12px }
    h1 { font-size:22px; margin:10px 0 2px; color:#122c4d } h2 { font-size:16px; margin:0 0 22px; font-weight:400; color:#555 }
    .line { margin:10px 0; font-size:16px }
    table { margin:18px auto; border-collapse:collapse; width:84% } td, th { border:1px solid #9aa7b5; padding:8px 12px; font-size:15px; text-align:left }
    th { background:#e9f0f7 } td.n { text-align:center; width:90px }
    .result { font-size:20px; font-weight:700; margin:16px 0; color:${er.result === 'ผ่าน' ? '#2f6b4f' : '#a83228'} }
    .basis { font-size:13px; color:#555 }
    .sig { margin:46px 0 0 auto; width:260px; font-size:14px; text-align:center }
    .foot { position:absolute; bottom:18px; left:0; right:0; font-size:11px; color:#777 }
    .btn { margin:14px; padding:8px 22px; font-size:15px } @media print { .noprint { display:none } }
  </style></head><body>
  <div class="noprint" style="text-align:center"><button class="btn" onclick="window.print()">พิมพ์ใบรับรอง</button></div>
  <div class="frame">
    <img src="${logo}" width="88" alt="">
    <h1>สภาวิชาชีพสังคมสงเคราะห์</h1>
    <h2>Social Work Professions Council</h2>
    <h1 style="font-size:20px">ใบรับรองผลการสอบ${isWritten ? 'ข้อเขียน' : 'สัมภาษณ์'}</h1>
    <div class="line">วันที่สอบ <b>${fmt(er.exam_date)}</b>${c.round_label ? ' · รอบสอบ ' + escapeHtml(c.round_label) : ''}</div>
    <div class="line">ชื่อ-นามสกุล <b>${escapeHtml(c.name || '')}</b></div>
    ${c.national_id ? `<div class="line">เลขที่บัตรประจำตัวประชาชน <b>${escapeHtml(c.national_id)}</b></div>` : ''}
    <div class="line">${isWritten ? 'เลขที่นั่งสอบ / รหัสประจำตัวสอบ' : 'รหัสประจำตัวสอบ'} <b>${escapeHtml(er.seat_no || '-')}</b></div>
    ${rows ? `<table><tr><th>รายการ</th><th style="text-align:center">คะแนน</th><th>ผล</th></tr>${rows}</table>` : ''}
    <div class="result">ผลการสอบ: ${escapeHtml(er.result || '-')}</div>
    ${er.basis ? `<div class="basis">${escapeHtml(er.basis)}</div>` : ''}
    ${sig}
    <div class="foot">ออกโดยแพลตฟอร์มบริการสมาชิกแบบเบ็ดเสร็จ สภาวิชาชีพสังคมสงเคราะห์ · พิมพ์เมื่อ ${fmt(new Date().toISOString())}</div>
  </div></body></html>`;
  const w = window.open('', '_blank');
  if (!w) { showToast('เบราว์เซอร์บล็อกหน้าต่างใหม่ กรุณาอนุญาต pop-up แล้วลองอีกครั้ง', 'error'); return; }
  w.document.open(); w.document.write(html); w.document.close();
}


/**
 * PDPA gate: สมาชิก (role=member) ที่ยังไม่ได้ให้ความยินยอมฉบับปัจจุบัน ถูกพาไปหน้า pdpa-consent.html ก่อนใช้งานหน้าอื่น
 * (ผลตรวจเก็บใน sessionStorage ต่อเวอร์ชัน เพื่อไม่เรียก API ซ้ำทุกหน้า — การบังคับจริงอยู่ที่ backend: requirePdpaConsent_)
 */
(function pdpaGate() {
  try {
    if (!Auth.isLoggedIn() || Auth.getRole() !== 'member') return;
    const page = location.pathname.split('/').pop();
    if (/^(index|pdpa-consent|pdpa-policy|auth-callback)(\.html)?$/.test(page) || page === '') return;
    if (sessionStorage.getItem('swc_pdpa_ok') === '1') return;
    apiCall('getMyPdpaStatus').then(st => {
      if (st.accepted) { sessionStorage.setItem('swc_pdpa_ok', '1'); return; }
      location.href = 'pdpa-consent.html?next=' + encodeURIComponent(page);
    }).catch(() => {});
  } catch (e) {}
})();
