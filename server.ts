import express from 'express';
import path from 'node:path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { dbStore } from './src/server/store.ts';
import {
  hashPassword,
  issueAdminToken,
  requireAdminAuth,
  verifyEnvPasscode,
  verifyPassword,
} from './src/server/auth.ts';
import type {
  EnquiryStatus,
  EventCategory,
  GalleryCategory,
  InstitutionName,
} from './src/shared/types.ts';

dotenv.config();

const ALLOWED_INSTITUTIONS: InstitutionName[] = [
  'S.R.I. College of Pharmacy',
  'S.R.I. College of Polytechnic',
  'S.R.I. - International Matric Higher Secondary School',
];

const ALLOWED_STATUSES: EnquiryStatus[] = ['New', 'Under Review', 'Contacted', 'Completed'];

const ALLOWED_EVENT_CATEGORIES: EventCategory[] = [
  'Pharmacy Events',
  'Polytechnic Events',
  'School Events',
  'Technical Workshops',
  'Seminars',
  'Cultural Programs',
  'Sports Activities',
  'Educational Competitions',
  'Community Activities',
];

const ALLOWED_GALLERY_CATEGORIES: GalleryCategory[] = [
  'Pharmacy College',
  'Polytechnic College',
  'International Matric School',
  'Laboratories',
  'Campus',
  'Classrooms',
  'Events',
  'Cultural Activities',
  'Sports',
];

function sanitizeText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidMobile(mobile: string): boolean {
  const digits = mobile.replace(/[\s+\-()]/g, '');
  return /^\d{10,15}$/.test(digits);
}

function isSafeImageUrl(url: string): boolean {
  if (!url) return false;
  if (
    url.startsWith('/src/assets/') ||
    url.startsWith('/assets/') ||
    url.startsWith('/images/')
  ) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // Public API routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/institutions', async (_req, res) => {
    try {
      const data = await dbStore.getPublicInstitutions();
      res.json(data);
    } catch {
      res.status(500).json({ error: 'Unable to load institution details.' });
    }
  });

  app.get('/api/events', async (_req, res) => {
    try {
      const data = await dbStore.getEvents();
      res.json(data);
    } catch {
      res.status(500).json({ error: 'Unable to load events.' });
    }
  });

  app.get('/api/gallery', async (_req, res) => {
    try {
      const data = await dbStore.getGallery();
      res.json(data);
    } catch {
      res.status(500).json({ error: 'Unable to load gallery images.' });
    }
  });

  app.post('/api/admissions', async (req, res) => {
    try {
      const body = req.body ?? {};
      const sourceForm = body.sourceForm === 'school' ? 'school' : 'common';
      const institution = sanitizeText(body.institution, 120) as InstitutionName;
      const courseOrClass = sanitizeText(body.courseOrClass, 120);
      const studentName = sanitizeText(body.studentName, 120);
      const parentName = sanitizeText(body.parentName, 120);
      const mobile = sanitizeText(body.mobile, 24);
      const email = sanitizeText(body.email, 160);
      const previousQualification = sanitizeText(body.previousQualification, 160);
      const message = sanitizeText(body.message, 1500);

      if (!ALLOWED_INSTITUTIONS.includes(institution)) {
        return res.status(400).json({ error: 'Please select a valid institution.' });
      }
      if (!studentName || studentName.length < 2) {
        return res.status(400).json({ error: 'Student name is required (at least 2 characters).' });
      }
      if (!parentName || parentName.length < 2) {
        return res.status(400).json({ error: 'Parent or guardian name is required.' });
      }
      if (!isValidMobile(mobile)) {
        return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
      }
      if (!isValidEmail(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!courseOrClass) {
        return res.status(400).json({ error: 'Please select or enter a course, department, or class.' });
      }

      const saved = await dbStore.createAdmissionEnquiry({
        sourceForm,
        institution,
        courseOrClass,
        studentName,
        parentName,
        mobile,
        email,
        previousQualification,
        message,
      });

      res.status(201).json({
        success: true,
        enquiryId: saved.id,
        institution: saved.institution,
        message: 'Admission enquiry submitted successfully. Our admissions office will contact you shortly.',
      });
    } catch {
      res.status(500).json({ error: 'Failed to submit admission enquiry. Please try again.' });
    }
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body ?? {};
      const name = sanitizeText(body.name, 120);
      const email = sanitizeText(body.email, 160);
      const phone = sanitizeText(body.phone, 24);
      const institutionInterest = sanitizeText(body.institutionInterest, 120) || 'General Campus Enquiry';
      const subject = sanitizeText(body.subject, 200);
      const message = sanitizeText(body.message, 1500);

      if (!name || name.length < 2) {
        return res.status(400).json({ error: 'Full name is required.' });
      }
      if (!isValidEmail(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (phone && !isValidMobile(phone)) {
        return res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
      }
      if (!message || message.length < 5) {
        return res.status(400).json({ error: 'Please enter your enquiry message.' });
      }

      const saved = await dbStore.createContactEnquiry({
        name,
        email,
        phone,
        institutionInterest,
        subject: subject || 'Campus Contact Enquiry',
        message,
      });

      res.status(201).json({
        success: true,
        enquiryId: saved.id,
        message: 'Thank you for contacting S.R.I. Educational Institutions. We will respond shortly.',
      });
    } catch {
      res.status(500).json({ error: 'Failed to submit contact enquiry. Please try again.' });
    }
  });

  // Admin auth status & one-time bootstrap
  app.get('/api/admin/auth-status', async (_req, res) => {
    try {
      const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
      const cfg = await dbStore.getAdminConfig();
      res.json({
        configured: Boolean(envPasscode || cfg.passwordHash),
        envConfigured: Boolean(envPasscode),
      });
    } catch {
      res.status(500).json({ error: 'Unable to check admin authentication status.' });
    }
  });

  app.post('/api/admin/bootstrap', async (req, res) => {
    try {
      const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
      if (envPasscode) {
        return res.status(403).json({
          error: 'Administrator passcode is already configured via server environment.',
        });
      }
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      if (password.length < 8) {
        return res.status(400).json({
          error: 'Please choose an administrator password of at least 8 characters.',
        });
      }
      const hashed = hashPassword(password);
      const claimed = await dbStore.setAdminPasswordHash(hashed);
      if (!claimed) {
        return res.status(409).json({
          error: 'Administrator password has already been claimed. Please sign in.',
        });
      }
      const token = issueAdminToken();
      res.status(201).json({ token });
    } catch {
      res.status(500).json({ error: 'Failed to initialize administrator account.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      if (!password) {
        return res.status(400).json({ error: 'Password is required.' });
      }
      const envPasscode = process.env.ADMIN_PASSCODE?.trim() || '';
      if (envPasscode) {
        if (!verifyEnvPasscode(password, envPasscode)) {
          return res.status(401).json({ error: 'Invalid administrator credentials.' });
        }
        return res.json({ token: issueAdminToken() });
      }

      const cfg = await dbStore.getAdminConfig();
      if (!cfg.passwordHash) {
        return res.status(400).json({ error: 'Administrator account is not set up yet.' });
      }
      if (!verifyPassword(password, cfg.passwordHash)) {
        return res.status(401).json({ error: 'Invalid administrator credentials.' });
      }
      return res.json({ token: issueAdminToken() });
    } catch {
      res.status(500).json({ error: 'Login failed. Please try again.' });
    }
  });

  // Protected Admin Routes
  app.get('/api/admin/enquiries', requireAdminAuth, async (req, res) => {
    try {
      const institutionFilter = sanitizeText(req.query.institution, 120);
      const statusFilter = sanitizeText(req.query.status, 40);
      let rows = await dbStore.getAdmissionEnquiries();
      if (institutionFilter && institutionFilter !== 'All') {
        rows = rows.filter((r) => r.institution === institutionFilter);
      }
      if (statusFilter && statusFilter !== 'All') {
        rows = rows.filter((r) => r.status === statusFilter);
      }
      res.json(rows);
    } catch {
      res.status(500).json({ error: 'Unable to fetch admission enquiries.' });
    }
  });

  app.patch('/api/admin/enquiries/:id', requireAdminAuth, async (req, res) => {
    try {
      const status = sanitizeText(req.body?.status, 40) as EnquiryStatus;
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ error: 'Invalid enquiry status.' });
      }
      const updated = await dbStore.updateAdmissionStatus(req.params.id, status);
      if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Unable to update enquiry status.' });
    }
  });

  app.delete('/api/admin/enquiries/:id', requireAdminAuth, async (req, res) => {
    try {
      const removed = await dbStore.deleteAdmissionEnquiry(req.params.id);
      if (!removed) return res.status(404).json({ error: 'Enquiry not found.' });
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Unable to delete enquiry.' });
    }
  });

  app.get('/api/admin/contacts', requireAdminAuth, async (_req, res) => {
    try {
      const rows = await dbStore.getContactEnquiries();
      res.json(rows);
    } catch {
      res.status(500).json({ error: 'Unable to fetch contact enquiries.' });
    }
  });

  app.patch('/api/admin/contacts/:id', requireAdminAuth, async (req, res) => {
    try {
      const status = sanitizeText(req.body?.status, 40) as EnquiryStatus;
      if (!ALLOWED_STATUSES.includes(status)) {
        return res.status(400).json({ error: 'Invalid contact status.' });
      }
      const updated = await dbStore.updateContactStatus(req.params.id, status);
      if (!updated) return res.status(404).json({ error: 'Contact enquiry not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Unable to update contact enquiry.' });
    }
  });

  app.post('/api/admin/events', requireAdminAuth, async (req, res) => {
    try {
      const body = req.body ?? {};
      const title = sanitizeText(body.title, 180);
      const category = sanitizeText(body.category, 80) as EventCategory;
      const institution = sanitizeText(body.institution, 120) || 'S.R.I. Educational Institutions';
      const eventDate = sanitizeText(body.eventDate, 30);
      const description = sanitizeText(body.description, 400);
      const fullDetails = sanitizeText(body.fullDetails, 2000) || description;
      const imageUrl =
        sanitizeText(body.imageUrl, 500) || '/src/assets/images/campus_library_auditorium_1796707599239.jpg';
      const isIllustrative = Boolean(body.isIllustrative ?? true);

      if (!title || !eventDate || !description) {
        return res.status(400).json({ error: 'Title, date, and description are required.' });
      }
      if (!ALLOWED_EVENT_CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'Invalid event category.' });
      }
      if (!isSafeImageUrl(imageUrl)) {
        return res.status(400).json({ error: 'Invalid image URL.' });
      }

      const created = await dbStore.createEvent({
        title,
        category,
        institution,
        eventDate,
        description,
        fullDetails,
        imageUrl,
        isIllustrative,
      });
      res.status(201).json(created);
    } catch {
      res.status(500).json({ error: 'Unable to create event.' });
    }
  });

  app.patch('/api/admin/events/:id', requireAdminAuth, async (req, res) => {
    try {
      const body = req.body ?? {};
      const updates: Record<string, unknown> = {};
      if (body.title !== undefined) updates.title = sanitizeText(body.title, 180);
      if (body.eventDate !== undefined) updates.eventDate = sanitizeText(body.eventDate, 30);
      if (body.description !== undefined) updates.description = sanitizeText(body.description, 400);
      if (body.fullDetails !== undefined) updates.fullDetails = sanitizeText(body.fullDetails, 2000);
      if (body.institution !== undefined) updates.institution = sanitizeText(body.institution, 120);
      if (body.category !== undefined) {
        const cat = sanitizeText(body.category, 80) as EventCategory;
        if (!ALLOWED_EVENT_CATEGORIES.includes(cat)) {
          return res.status(400).json({ error: 'Invalid event category.' });
        }
        updates.category = cat;
      }
      if (body.imageUrl !== undefined) {
        const img = sanitizeText(body.imageUrl, 500);
        if (!isSafeImageUrl(img)) {
          return res.status(400).json({ error: 'Invalid image URL.' });
        }
        updates.imageUrl = img;
      }
      const updated = await dbStore.updateEvent(req.params.id, updates);
      if (!updated) return res.status(404).json({ error: 'Event not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Unable to update event.' });
    }
  });

  app.delete('/api/admin/events/:id', requireAdminAuth, async (req, res) => {
    try {
      const deleted = await dbStore.deleteEvent(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Event not found.' });
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Unable to delete event.' });
    }
  });

  app.post('/api/admin/gallery', requireAdminAuth, async (req, res) => {
    try {
      const body = req.body ?? {};
      const title = sanitizeText(body.title, 160);
      const category = sanitizeText(body.category, 80) as GalleryCategory;
      const caption = sanitizeText(body.caption, 400);
      const imageUrl = sanitizeText(body.imageUrl, 500);
      const isIllustrative = Boolean(body.isIllustrative ?? false);

      if (!title || !imageUrl) {
        return res.status(400).json({ error: 'Title and image URL are required.' });
      }
      if (!ALLOWED_GALLERY_CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'Invalid gallery category.' });
      }
      if (!isSafeImageUrl(imageUrl)) {
        return res.status(400).json({ error: 'Invalid image URL.' });
      }

      const created = await dbStore.createGalleryImage({
        title,
        category,
        caption,
        imageUrl,
        isIllustrative,
      });
      res.status(201).json(created);
    } catch {
      res.status(500).json({ error: 'Unable to add gallery image.' });
    }
  });

  app.delete('/api/admin/gallery/:id', requireAdminAuth, async (req, res) => {
    try {
      const deleted = await dbStore.deleteGalleryImage(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Gallery item not found.' });
      res.json({ success: true });
    } catch {
      res.status(500).json({ error: 'Unable to delete gallery item.' });
    }
  });

  app.patch('/api/admin/institutions/:slug', requireAdminAuth, async (req, res) => {
    try {
      const slug = req.params.slug;
      if (slug !== 'pharmacy' && slug !== 'polytechnic' && slug !== 'school') {
        return res.status(400).json({ error: 'Invalid institution slug.' });
      }
      const body = req.body ?? {};
      const updates: Record<string, string> = {};
      if (typeof body.tagline === 'string') updates.tagline = sanitizeText(body.tagline, 200);
      if (typeof body.description === 'string') updates.description = sanitizeText(body.description, 1000);
      if (typeof body.affiliationOrBoardNote === 'string') {
        updates.affiliationOrBoardNote = sanitizeText(body.affiliationOrBoardNote, 600);
      }
      if (typeof body.programsSummary === 'string') {
        updates.programsSummary = sanitizeText(body.programsSummary, 300);
      }
      const updated = await dbStore.updateInstitution(slug, updates);
      if (!updated) return res.status(404).json({ error: 'Institution not found.' });
      res.json(updated);
    } catch {
      res.status(500).json({ error: 'Unable to update institution record.' });
    }
  });

  // Vite middleware (dev) or static dist serving (prod)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`S.R.I. Educational Institutions server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
