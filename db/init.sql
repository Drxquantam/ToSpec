-- Runs automatically on first Postgres container start
-- (mounted into /docker-entrypoint-initdb.d/ by docker-compose.yml)

CREATE TABLE IF NOT EXISTS presets (
    id          TEXT PRIMARY KEY,
    category    TEXT NOT NULL,
    label       TEXT NOT NULL,
    width_px    INTEGER NOT NULL CHECK (width_px > 0),
    height_px   INTEGER NOT NULL CHECK (height_px > 0),
    dpi         INTEGER NOT NULL CHECK (dpi > 0),
    cm_width    NUMERIC(6,2) NOT NULL,
    cm_height   NUMERIC(6,2) NOT NULL,
    min_kb      INTEGER NOT NULL CHECK (min_kb > 0),
    max_kb      INTEGER NOT NULL CHECK (max_kb >= min_kb),
    note        TEXT,
    source      TEXT
);

-- Seed data mirrors docs/presets.json, which records the official source and
-- verification date for each preset. Edit that file first, then this one.
INSERT INTO presets (id, category, label, width_px, height_px, dpi, cm_width, cm_height, min_kb, max_kb, note, source) VALUES
('ibps_photo', 'IBPS / Bank', 'Photo', 200, 230, 200, 2.54, 2.92, 20, 50,
    '200 × 230 pixels (preferred), 20–50 KB, JPG. ',
    'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf#page=55'),
('ibps_sign', 'IBPS / Bank', 'Signature', 140, 60, 200, 1.78, 0.76, 10, 20,
    '140 × 60 pixels (preferred), 10–20 KB, JPG. ',
    'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf#page=56'),
('ibps_thumb', 'IBPS / Bank', 'Left thumb impression', 240, 240, 200, 3.05, 3.05, 20, 50,
    '240 × 240 pixels at 200 DPI (3 × 3 cm), 20–50 KB, JPG. Some coaching sites say 20–100 KB. The official notification says 20–50 KB.',
    'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf#page=56'),
('ibps_decl', 'IBPS / Bank', 'Handwritten declaration', 800, 400, 200, 10.16, 5.08, 50, 100,
    '800 × 400 pixels at 200 DPI (10 × 5 cm), 50–100 KB, JPG. If you cannot write, IBPS allows a typed declaration with your left thumb impression below it.',
    'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf#page=56'),
('rrb_sign', 'RRB', 'Signature', 413, 236, 300, 3.5, 2.0, 30, 49,
    '30–49 KB, JPG. Limits can differ between RRB notices, so check your own CEN. ToSpec makes 413 × 236 pixels, which is a 35 × 20 mm box at 300 DPI.',
    'https://www.rrbcdg.gov.in/uploads/2025/02-TECH/022025-FAQs.pdf'),
('upsc_photo', 'UPSC', 'Photo', 350, 450, 300, 2.96, 3.81, 20, 200,
    '20–200 KB, JPG. No pixel size is given. 350 × 450 pixels is our choice, because UPSC sets no pixel size. We will check again when the CSE 2027 notice is out (13 Jan 2027).',
    'https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf#page=2'),
('upsc_sign', 'UPSC', 'Triple signature', 450, 400, 300, 3.81, 3.39, 20, 100,
    'Three signatures in one image, one below the other. We will check again when the CSE 2027 notice is out (13 Jan 2027).',
    'https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf#page=5'),
('ssc_sign_6x2', 'SSC', 'Signature, 6 × 2 cm', 709, 236, 300, 6.0, 2.0, 10, 20,
    'About 6.0 × 2.0 cm (paragraph 9.6), 10–20 KB, JPG. SSC gives no official pixel size. The same notice says about 6.0 × 2.0 cm in paragraph 9.6 and about 4.0 × 2.0 cm in Annexure IV. We use 300 DPI to turn cm into pixels.',
    'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf#page=18'),
('ssc_sign', 'SSC', 'Signature, 4 × 2 cm', 472, 236, 300, 4.0, 2.0, 10, 20,
    'About 4.0 × 2.0 cm (Annexure IV), 10–20 KB, JPG. SSC gives no official pixel size. The same notice says about 6.0 × 2.0 cm in paragraph 9.6 and about 4.0 × 2.0 cm in Annexure IV. We use 300 DPI to turn cm into pixels.',
    'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf#page=71'),
('ssc_photo', 'SSC', 'Photo (older forms only)', 413, 531, 300, 3.5, 4.5, 20, 50,
    'Only for older SSC forms or other portals. Current SSC forms take a live photo. For live photos: good light, plain background, camera at eye level, no cap, mask or spectacles.',
    'https://ssc.gov.in/')
ON CONFLICT (id) DO NOTHING;
