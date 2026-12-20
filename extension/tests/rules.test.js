const assert = require('assert');
const R = require('../lib/rules.js');
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('PASS', name); };
const L = (text, accept) => R.parseLimits(text, accept);

t('KB range', () => { const l = L('Signature (10 KB - 20 KB, JPG)'); assert.deepStrictEqual([l.minKb, l.maxKb, l.kind], [10, 20, 'signature']); });
t('range with one unit', () => { const l = L('file size 20-50 kb'); assert.deepStrictEqual([l.minKb, l.maxKb], [20, 50]); });
t('between and', () => { const l = L('Size of file should be between 50 KB and 100 KB'); assert.deepStrictEqual([l.minKb, l.maxKb], [50, 100]); });
t('not more than is only a maximum', () => { const l = L('Allowed: PDF or JPG, not more than 100 KB. Minimum 10 KB'); assert.deepStrictEqual([l.minKb, l.maxKb], [10, 100]); const m = L('no more than 300 KB'); assert.deepStrictEqual([m.minKb, m.maxKb], [null, 300]); const k = L('more than 20 KB'); assert.deepStrictEqual([k.minKb, k.maxKb], [20, null]); });
t('max KB', () => assert.strictEqual(L('Upload photo, max 100 KB').maxKb, 100));
t('MB to KB', () => assert.strictEqual(L('Resume (PDF only, up to 2 MB)').maxKb, 2048));
t('not exceed', () => assert.strictEqual(L('should not exceed 500KB').maxKb, 500));
t('min only', () => { const l = L('at least 30 KB'); assert.deepStrictEqual([l.minKb, l.maxKb], [30, null]); });
t('pixels', () => { const l = L('Photo 200x230 pixels, 200 DPI'); assert.deepStrictEqual([l.w, l.h, l.dpi, l.kind], [200, 230, 200, 'photo']); });
t('px unit', () => { const l = L('140 × 60 px'); assert.deepStrictEqual([l.w, l.h], [140, 60]); });
t('cm is not px', () => { const l = L('4.5cm x 3.5 cm photo'); assert.deepStrictEqual([l.w, l.h], [null, null]); });
t('bare numbers need a pixel word', () => assert.strictEqual(L('Room 100 x 200 ft').w, null));
t('accept wins', () => assert.deepStrictEqual(L('JPG or PNG', '.pdf').types, ['pdf']));
t('accept mime', () => assert.deepStrictEqual(L('', 'image/jpeg,application/pdf').types, ['jpg', 'pdf']));
t('accept image/*', () => assert.deepStrictEqual(L('', 'image/*').types, ['jpg', 'png']));
t('types from text', () => assert.deepStrictEqual(L('JPG only').types, ['jpg']));
t('kinds', () => {
  assert.strictEqual(L('Upload Resume/CV').kind, 'resume');
  assert.strictEqual(L('Left thumb impression').kind, 'thumb');
  assert.strictEqual(L('Hand written declaration').kind, 'declaration');
  assert.strictEqual(L('10th marksheet').kind, 'marksheet');
  assert.strictEqual(L('Degree certificate').kind, 'certificate');
});
t('aadhaar field', () => { assert.ok(L('Upload Aadhaar card').aadhaar); assert.ok(L('Aadhar (front side)').aadhaar); assert.ok(!L('Upload photo').aadhaar); });

t('blocks aadhaar names', () => ['aadhaar.jpg', 'My_Aadhar_front.png', 'UIDAI-letter.pdf', 'adhaar card.jpg', 'e-Aadhaar.pdf'].forEach(x => assert.strictEqual(R.guard(x, 'name'), 'aadhaar', x)));
t('blocks 4-4-4 numbers', () => ['1234 5678 9012', '1234-5678-9012', '123456789012', 'id 2345 6789 0123 x'].forEach(x => assert.strictEqual(R.guard(x, 'text'), 'aadhaar', x)));
t('keeps longer numbers', () => ['12345678901234', 'order 1234567890'].forEach(x => assert.strictEqual(R.guard(x, 'text'), null, x)));
t('urls: only grouped numbers', () => {
  assert.strictEqual(R.guard('https://wa.me/919876543210', 'url'), null);
  assert.strictEqual(R.guard('https://linkedin.com/feed/update/urn:li:activity:712345678901', 'url'), null);
  assert.strictEqual(R.guard('https://x.com/a?n=1234%205678%209012', 'url'), 'aadhaar');
  assert.strictEqual(R.guard('https://drive.google.com/aadhaar-scan', 'url'), 'aadhaar');
});
t('blocks PAN', () => {
  assert.strictEqual(R.guard('pan.jpg', 'name'), 'pan');
  assert.strictEqual(R.guard('PAN card scan', 'text'), 'pan');
  assert.strictEqual(R.guard('ABCDE1234F', 'text'), 'pan');
  assert.strictEqual(R.guard('Pan-India expansion project', 'text'), null);
  assert.strictEqual(R.guard('Panorama app', 'name'), null);
});
t('blocks bank details', () => {
  ['bank statement.pdf', 'Cancelled cheque', 'passbook front.jpg', 'IFSC code', 'SBIN0001234'].forEach(x => assert.strictEqual(R.guard(x, 'text'), 'bank', x));
  assert.strictEqual(R.guard('https://youtu.be/abcd0efghij', 'url'), null);
});
t('allows normal items', () => ['resume_oncampus.pdf', 'B.Tech degree', 'https://github.com/me/project', 'Class 12 marksheet', 'signature.jpg'].forEach(x => assert.strictEqual(R.guard(x, x.startsWith('http') ? 'url' : 'name'), null, x)));
t('PDF text scan', () => {
  assert.strictEqual(R.guardText('Government of India ... Aadhaar ... 1234 5678 9012'), 'aadhaar');
  assert.strictEqual(R.guardText('INCOME TAX DEPARTMENT Permanent Account Number ABCDE1234F'), 'pan');
  assert.strictEqual(R.guardText('Bachelor of Technology awarded to ...'), null);
});
console.log(`${n} passed`);
