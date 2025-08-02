# Redirect Management Guide

This guide explains how to add, modify, and remove redirects on pawel.codes.

## How Redirects Work

The site uses Jekyll's redirect functionality combined with a data-driven approach:

1. Redirect definitions are stored in `_data/redirects.yml`
2. Jekyll generates redirect pages in the `_redirects` folder
3. Each redirect creates a page at the specified path that redirects to the target URL

## Adding a New Redirect

### Method 1: Using the Data File (Recommended)

1. Edit `_data/redirects.yml`
2. Add a new entry under `redirects:`:
   ```yaml
   - name: myredirect
     url: https://example.com/target
     description: Description of what this redirect does
   ```

3. Create a corresponding file in `_redirects/myredirect.md`:
   ```markdown
   ---
   permalink: /myredirect
   redirect_to: https://example.com/target
   ---
   ```

### Method 2: Direct File Creation

Create a new file in `_redirects/` with the redirect front matter:

```markdown
---
permalink: /path-you-want
redirect_to: https://destination-url.com
---
```

## Current Redirects

| Path | Destination | Purpose |
|------|-------------|---------|
| /decommission | https://raw.githubusercontent.com/makenai/machine-decommission-tools/main/scripts/decommission.sh | Machine decommission script |

## Testing Redirects

After pushing changes, test redirects using curl:

```bash
# Test redirect headers
curl -I https://pawel.codes/decommission

# Test actual redirect
curl -L https://pawel.codes/decommission | head -n 5
```

## Best Practices

1. **Use lowercase paths**: `/myredirect` not `/MyRedirect`
2. **No trailing slashes**: `/myredirect` not `/myredirect/`
3. **Document all redirects**: Update this file when adding new ones
4. **Test before announcing**: Verify redirects work before sharing URLs
5. **Use descriptive names**: `/decommission` is better than `/d`

## Troubleshooting

### Redirect not working?

1. Check that Jekyll has rebuilt (may take 1-2 minutes on GitHub Pages)
2. Verify the permalink path matches exactly
3. Ensure the CNAME file exists and contains `pawel.codes`
4. Check for typos in the redirect_to URL

### 404 errors?

- The permalink might be conflicting with an actual page
- The markdown file might have syntax errors
- GitHub Pages might be experiencing delays

## Advanced Usage

### Redirect with JavaScript fallback

For critical redirects, you can create a custom HTML file:

```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="refresh" content="0; url=https://destination.com">
    <script>window.location.replace("https://destination.com");</script>
</head>
<body>
    <p>Redirecting...</p>
    <p>Click <a href="https://destination.com">here</a> if not redirected.</p>
</body>
</html>
```

### Tracking Redirects

To track redirect usage, consider using a URL shortener service that provides analytics, or implement JavaScript tracking before the redirect occurs.