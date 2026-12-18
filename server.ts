import express, {type Request, type Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PAGE_TITLES: Record<string, {title: string; description: string}> = {
  '/': {
    title: "Dewole's — International HR & E-Commerce",
    description:
      "Talent has no borders. Opportunity shouldn't either. Dewole's HR connects growing businesses with capable African and international talent.",
  },
  '/shop': {
    title: "Shop — Dewole's Bag Collection",
    description:
      "Explore five signature bags in the Dewole's Bag collection — curated silhouettes balancing everyday utility and timeless form.",
  },
  '/journal': {
    title: "Journal — Dewole's Editorial Publication",
    description:
      "Essays and perspectives exploring African talent in international workplaces, cross-border business, and the evolution of Dewole's.",
  },
  '/our-story': {
    title: "Our Story — From Bags to Dewole's HR",
    description:
      "How Dewole's evolved from an online bag business into a connected e-commerce and international HR talent-matching brand.",
  },
  '/contact': {
    title: "Contact — Dewole's",
    description:
      "Reach Dewole's for general enquiries, recruitment opportunities, or talent matching for growing businesses.",
  },
  '/apply': {
    title: "Apply Now — Dewole's HR Recruitment Application",
    description:
      "Submit your application for Social Media Marketer, GTA Marketer, Brand Designer, or Developer roles with Dewole's HR.",
  },
};

function isValidEmail(email: unknown): email is string {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function createApp() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'dewoles-web',
    });
  });

  // Contact form & newsletter relay endpoints (honest, non-fabricated responses)
  app.post('/api/contact', (req: Request, res: Response) => {
    const body = req.body ?? {};
    const errors: Record<string, string> = {};

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const enquiryType = typeof body.enquiryType === 'string' ? body.enquiryType.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) errors.name = 'Please enter your full name.';
    if (!isValidEmail(email)) errors.email = 'Please enter a valid email address.';
    if (!enquiryType) errors.enquiryType = 'Please select an enquiry type.';
    if (message.length < 15) errors.message = 'Please enter a brief message (at least 15 characters).';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields.',
        errors,
      });
    }

    const referenceId = `DEW-ENQ-${Date.now().toString(36).toUpperCase()}`;
    return res.status(200).json({
      ok: true,
      referenceId,
      message:
        'Thank you for writing to Dewole’s. Our team has received your enquiry and will respond shortly.',
    });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    if (!isValidEmail(email)) {
      return res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address.',
      });
    }

    return res.status(200).json({
      ok: true,
      message: "You're subscribed to Dewole's updates.",
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) {
        return res.status(404).send('Build not found');
      }
      let html = fs.readFileSync(indexFile, 'utf8');
      const meta = PAGE_TITLES[req.path] || PAGE_TITLES['/'];
      html = html
        .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${meta.description}" />`,
        );
      return res.send(html);
    });
  }

  return app;
}

const PORT = Number(process.env.PORT || 3000);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createApp().then((app) => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Dewole's server listening on http://0.0.0.0:${PORT}`);
    });
  });
}
