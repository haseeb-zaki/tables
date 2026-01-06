# SiteGround Deployment Guide

This Next.js app is configured for static export and can be deployed to SiteGround shared hosting.

## Build Process

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build Static Site**
   ```bash
   npm run build
   ```
   
   This will create an `/out` directory with all static files.

## Deployment Steps

1. **Upload Files**
   - Upload ALL contents of the `/out` directory to your SiteGround `/public_html` folder
   - Ensure `.htaccess` file is uploaded (it's in the `/out` directory)

2. **File Structure on SiteGround**
   ```
   public_html/
   ├── .htaccess
   ├── index.html
   ├── _next/
   │   ├── static/
   │   └── ...
   ├── table/
   │   ├── 2/
   │   ├── 3/
   │   └── ...
   └── ...
   ```

3. **Verify**
   - Visit your domain
   - Test navigation between pages
   - Test page refresh (should not show 404)
   - Test voice playback (requires user interaction first)

## Important Notes

- **Static Export**: This is a fully static site - no Node.js required
- **Pre-built Routes**: All table pages (2-20) are pre-generated at build time
- **Speech API**: Web Speech API requires user interaction (click) before it works
- **Browser Support**: Works best in Chrome/Edge. Safari has limited support.

## Troubleshooting

### 404 on Page Refresh
- Ensure `.htaccess` file is uploaded to `/public_html`
- Check that mod_rewrite is enabled on SiteGround

### Voice Not Working
- Speech API requires user interaction (click a button first)
- Check browser console for errors
- Try in Chrome/Edge for best support

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check Node.js version (requires Node 18+)
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## File Checklist

Before uploading, ensure these files are in `/out`:
- [ ] `.htaccess` (in root)
- [ ] `index.html` (homepage)
- [ ] `table/` directory with all numbered subdirectories
- [ ] `_next/static/` directory with assets


