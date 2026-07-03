# Portfolio Images Folder

This folder contains images for portfolio projects displayed on the website.

## How to Add Images

1. **Save your image** in this folder: `d:\trend z webiste\public\portfolio-images\`
2. **Name it** exactly as referenced in the Portfolio component
3. **Recommended format**: PNG or JPG
4. **Recommended size**: 1200x800px or similar aspect ratio

## Current Project Images

### HIVE Spaces
- **Filename**: `hive-spaces.png`
- **Status**: ⏳ Waiting for image
- **Instructions**: Add the HIVE Spaces website front page screenshot here
- **Website**: https://www.hivespaces.in/

## Adding More Projects

When adding new projects to the Portfolio component, follow this pattern:

```tsx
{
  id: 1,
  title: 'Project Name',
  image: '/portfolio-images/project-name.png',
  websiteUrl: 'https://www.example.com/', // Optional
  // ... other fields
}
```

If a project has a `websiteUrl`, the button will say "Visit Website" and link to it.
If no `websiteUrl`, the button will say "Discuss Similar Project" and open WhatsApp.
