# Theme Usage Guide

## ✅ Theme Status: **READY TO USE**

Your theme is properly configured and compatible with Next.js 16!

## 🎨 How to Use Theme

### 1. **Basic Usage**

The theme is already integrated in your app. All MUI components will automatically use your custom theme.

```jsx
import { Button, TextField, Card } from '@mui/material';

export default function MyComponent() {
  return (
    <div>
      <Button variant="contained" color="primary">
        Click Me
      </Button>
      <TextField label="Name" />
      <Card>Card content</Card>
    </div>
  );
}
```

### 2. **Access Theme in Components**

```jsx
'use client';
import { useTheme } from '@mui/material/styles';

export default function MyComponent() {
  const theme = useTheme();

  return (
    <div style={{ color: theme.palette.primary.main }}>
      Custom styled content
    </div>
  );
}
```

### 3. **Custom Colors Available**

```jsx
// Use these colors anywhere
theme.palette.primary.main      // #e91e63 (pink)
theme.palette.secondary.main    // #7b809a (gray)
theme.palette.success.main      // #4CAF50 (green)
theme.palette.error.main        // #ec2028 (red)
theme.palette.warning.main      // #fb8c00 (orange)
theme.palette.info.main         // #1A73E8 (blue)

// Custom colors
theme.palette.mainColor.main    // #000 (black)
theme.palette.customcolor.main  // #1890FF (blue)
theme.palette.dmoGreenColor.main // #01A30F (green)
```

### 4. **Typography**

```jsx
import { Typography } from '@mui/material';

<Typography variant="h1">Heading 1</Typography>
<Typography variant="h2">Heading 2</Typography>
<Typography variant="body1">Body text</Typography>
<Typography variant="subtitle1">Subtitle</Typography>
<Typography variant="caption">Caption text</Typography>
```

### 5. **Gradients**

```jsx
const theme = useTheme();

<div style={{
  background: theme.palette.gradients.primary.main,
  // or
  background: 'linear-gradient(180deg, #3E3E71 0%, #010121 100%)'
}}>
  Gradient background
</div>
```

### 6. **Custom Styled Components**

```jsx
import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

const CustomBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  padding: theme.spacing(2),
  borderRadius: theme.borders.borderRadius.lg,
  boxShadow: theme.boxShadows.md,
}));
```

## 📦 Available Components (All Themed)

- **Buttons**: Button, IconButton
- **Inputs**: TextField, Input, Select, Autocomplete, Checkbox, Radio, Switch
- **Navigation**: Menu, MenuItem, Tabs, Tab, Breadcrumbs, Drawer
- **Surfaces**: Card, Paper, Dialog, Popover
- **Data Display**: Table, List, Avatar, Tooltip, Chip
- **Feedback**: Progress, Snackbar, Alert
- **Layout**: Container, Grid, Box, Divider
- **And many more...**

## 🎯 Theme Customization

All theme files are in: `/src/assets/theme/`

### Modify Colors:
Edit: `src/assets/theme/base/colors.js`

### Modify Typography:
Edit: `src/assets/theme/base/typography.js`

### Modify Component Styles:
Edit: `src/assets/theme/components/[component-name]/`

## ⚠️ Important Notes

1. **Client Components**: If using theme with `useTheme()`, add `'use client'` at top of file
2. **Server Components**: Can't use `useTheme()` hook, use inline styles or CSS instead
3. **Default Sizes**: All form components have `size="small"` by default
4. **Emotion**: Theme uses Emotion for CSS-in-JS

## 🚀 Example Page

```jsx
'use client';
import {
  Box,
  Button,
  TextField,
  Card,
  CardContent,
  Typography
} from '@mui/material';

export default function ExamplePage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h1" gutterBottom>
        Welcome to Your App
      </Typography>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="h3" gutterBottom>
            Login Form
          </Typography>

          <TextField
            fullWidth
            label="Email"
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            sx={{ mb: 2 }}
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
```

## ✅ Verification

Your theme is:
- ✅ Properly installed
- ✅ Next.js 16 compatible
- ✅ Build successful
- ✅ Ready to use

Start building your app! 🚀
