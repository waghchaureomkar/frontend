# XSS Protection Guide

## ✅ What's Implemented

1. **DOMPurify Integration** - Industry-standard XSS sanitization
2. **Sanitize Utilities** - Helper functions for different use cases
3. **SnackBar Protection** - Auto-sanitize error messages
4. **useSafeInput Hook** - Automatic input sanitization
5. **Safe Rendering Helpers** - For dangerouslySetInnerHTML

---

## 🛡️ Protection Levels

### Level 1: SnackBar Messages (Auto-Protected)
✅ **Already done!** All SnackBar messages are automatically sanitized.

```javascript
// Safe - XSS attack blocked
dispatch(showSnackbar({
  type: 'error',
  message: '<script>alert("XSS")</script>User not found',
}));
// Output: "User not found" (script tag removed)
```

---

## 🚀 How to Use

### 1. Sanitize Plain Text (Recommended for Most Cases)

```javascript
import { sanitizeText } from '@/utils/sanitize';

// User input from form
const userInput = '<script>alert("XSS")</script>Hello';
const safe = sanitizeText(userInput);
// Output: "Hello" (all HTML stripped)

// Display safe text
<MDTypography>{sanitizeText(userComment)}</MDTypography>
```

### 2. Sanitize HTML (When You Need Formatting)

```javascript
import { sanitizeHtml } from '@/utils/sanitize';

// Rich text content with allowed tags
const userHtml = '<b>Bold text</b><script>alert("XSS")</script>';
const safe = sanitizeHtml(userHtml);
// Output: "<b>Bold text</b>" (script removed, bold kept)

// Display safe HTML
<div dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }} />
```

### 3. Sanitize URLs

```javascript
import { sanitizeUrl } from '@/utils/sanitize';

// Dangerous URL
const url = 'javascript:alert("XSS")';
const safe = sanitizeUrl(url);
// Output: "" (dangerous protocol removed)

// Safe usage
<a href={sanitizeUrl(userProvidedUrl)}>Click here</a>
```

### 4. Sanitize Form Inputs with Hook

```javascript
import useSafeInput from '@/hooks/useSafeInput';

function MyForm() {
  const name = useSafeInput('', {
    sanitizeOnChange: true,
    maxLength: 50,
  });

  return (
    <MDInput
      label="Name"
      value={name.value}
      onChange={name.handleChange}
      fullWidth
    />
  );
}
```

---

## 📝 Common Use Cases

### Use Case 1: Display User Comments

```javascript
'use client';

import { sanitizeText } from '@/utils/sanitize';
import MDTypography from '@/components/MDTypography';
import MDBox from '@/components/MDBox';

function CommentList({ comments }) {
  return (
    <MDBox>
      {comments.map((comment) => (
        <MDBox key={comment.id} p={2} mb={2} bgcolor="grey.100">
          <MDTypography variant="body2">
            {sanitizeText(comment.text)}
          </MDTypography>
          <MDTypography variant="caption" color="text">
            By: {sanitizeText(comment.author)}
          </MDTypography>
        </MDBox>
      ))}
    </MDBox>
  );
}
```

### Use Case 2: Rich Text Editor Output

```javascript
import { createSafeMarkup } from '@/utils/sanitize';
import MDBox from '@/components/MDBox';

function ArticleContent({ htmlContent }) {
  return (
    <MDBox
      dangerouslySetInnerHTML={createSafeMarkup(htmlContent)}
    />
  );
}
```

### Use Case 3: Form with Multiple Inputs

```javascript
'use client';

import { useState } from 'react';
import useSafeInput from '@/hooks/useSafeInput';
import MDInput from '@/components/MDInput';
import MDButton from '@/components/MDButton';
import MDBox from '@/components/MDBox';

function UserProfileForm() {
  const name = useSafeInput('');
  const email = useSafeInput('');
  const bio = useSafeInput('', {
    allowHtml: true, // Allow basic formatting
    maxLength: 500,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Safe values are automatically sanitized
    const formData = {
      name: name.safeValue,
      email: email.safeValue,
      bio: bio.safeValue,
    };

    console.log('Safe form data:', formData);
    // Submit to API...
  };

  return (
    <MDBox component="form" onSubmit={handleSubmit}>
      <MDInput
        label="Name"
        value={name.value}
        onChange={name.handleChange}
        fullWidth
      />

      <MDInput
        label="Email"
        type="email"
        value={email.value}
        onChange={email.handleChange}
        fullWidth
      />

      <MDInput
        label="Bio"
        multiline
        rows={4}
        value={bio.value}
        onChange={bio.handleChange}
        fullWidth
      />

      <MDButton type="submit" variant="contained" color="primary">
        Save Profile
      </MDButton>
    </MDBox>
  );
}
```

### Use Case 4: API Response Sanitization

```javascript
import { sanitizeObject } from '@/utils/sanitize';
import { get } from '@/utils/axiosInstance';

async function fetchUserProfile(userId) {
  const response = await get(`/api/users/${userId}`);

  // Sanitize specific fields that contain user input
  const safeData = sanitizeObject(response.data, [
    'name',
    'bio',
    'comment',
    'description'
  ]);

  return safeData;
}
```

### Use Case 5: Search Results

```javascript
'use client';

import { useState, useEffect } from 'react';
import { sanitizeText } from '@/utils/sanitize';
import useSafeInput from '@/hooks/useSafeInput';
import MDInput from '@/components/MDInput';
import MDBox from '@/components/MDBox';
import MDTypography from '@/components/MDTypography';

function SearchComponent() {
  const search = useSafeInput('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (search.safeValue) {
      // API call with sanitized search term
      fetchResults(search.safeValue).then(setResults);
    }
  }, [search.safeValue]);

  return (
    <MDBox>
      <MDInput
        label="Search"
        value={search.value}
        onChange={search.handleChange}
        fullWidth
      />

      {results.map((result) => (
        <MDBox key={result.id} p={2}>
          <MDTypography variant="h6">
            {sanitizeText(result.title)}
          </MDTypography>
          <MDTypography variant="body2">
            {sanitizeText(result.description)}
          </MDTypography>
        </MDBox>
      ))}
    </MDBox>
  );
}
```

---

## ⚠️ When to Sanitize

### Always Sanitize:
- ✅ User input from forms
- ✅ Data from URL parameters
- ✅ API responses containing user-generated content
- ✅ Messages displayed in SnackBar/Toast
- ✅ Comments, reviews, descriptions
- ✅ Search queries
- ✅ File names from uploads

### Don't Need to Sanitize:
- ❌ Hardcoded strings in your code
- ❌ Data from trusted internal APIs (if 100% controlled by you)
- ❌ Content from CMS that already sanitizes
- ❌ Static content files

---

## 🎯 Quick Reference

| Function | Use Case | Example |
|----------|----------|---------|
| `sanitizeText()` | Plain text, no HTML | User comments, names |
| `sanitizeHtml()` | Rich text with formatting | Blog posts, descriptions |
| `sanitizeUrl()` | Links from users | External URLs |
| `sanitizeObject()` | API responses | Bulk sanitization |
| `createSafeMarkup()` | dangerouslySetInnerHTML | Rich content display |
| `useSafeInput()` | Form inputs | Real-time sanitization |

---

## 🔒 XSS Attack Examples (Now Blocked)

### Attack 1: Script Injection
```javascript
// ❌ Attack attempt
const malicious = '<script>alert("Hacked!")</script>Hello';

// ✅ Protected
const safe = sanitizeText(malicious);
// Result: "Hello"
```

### Attack 2: Event Handler Injection
```javascript
// ❌ Attack attempt
const malicious = '<img src="x" onerror="alert(\'XSS\')">';

// ✅ Protected
const safe = sanitizeHtml(malicious);
// Result: "" (img tag removed)
```

### Attack 3: JavaScript Protocol
```javascript
// ❌ Attack attempt
const malicious = 'javascript:alert("XSS")';

// ✅ Protected
const safe = sanitizeUrl(malicious);
// Result: ""
```

### Attack 4: Data URI
```javascript
// ❌ Attack attempt
const malicious = 'data:text/html,<script>alert("XSS")</script>';

// ✅ Protected
const safe = sanitizeUrl(malicious);
// Result: ""
```

---

## 🧪 Testing XSS Protection

### Test 1: SnackBar Message
```javascript
import { useDispatch } from 'react-redux';
import { showSnackbar } from '@/store/slice/snackbar';

function TestXSS() {
  const dispatch = useDispatch();

  const testXSS = () => {
    dispatch(showSnackbar({
      type: 'error',
      message: '<script>alert("XSS")</script>This is a test',
    }));
  };

  return <button onClick={testXSS}>Test XSS Protection</button>;
}
// ✅ Result: Only "This is a test" shows in SnackBar
```

### Test 2: Form Input
```javascript
function TestInput() {
  const name = useSafeInput('');

  return (
    <div>
      <input
        value={name.value}
        onChange={name.handleChange}
      />
      <p>Raw: {name.value}</p>
      <p>Safe: {name.safeValue}</p>
    </div>
  );
}
// ✅ Try typing: <script>alert('XSS')</script>
// Safe value will have script tags removed
```

---

## 📊 Benefits

✅ **Automatic Protection** - SnackBar already protected
✅ **Easy to Use** - Simple utility functions
✅ **Flexible** - Different sanitization levels
✅ **React Hooks** - useSafeInput for forms
✅ **Industry Standard** - DOMPurify (trusted by GitHub, Facebook, etc.)
✅ **Zero Config** - Works out of the box
✅ **Type Safe** - Handles null/undefined gracefully

---

## 🚨 Important Rules

1. **Always sanitize user input** before displaying
2. **Sanitize at display time**, not storage time
3. **Use sanitizeText() by default** - safest option
4. **Only use sanitizeHtml()** when you need formatting
5. **Never trust API data** - always sanitize
6. **Test with real XSS payloads** - see examples above

---

## 📚 Additional Resources

- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [DOMPurify Documentation](https://github.com/cure53/DOMPurify)
- [XSS Attack Examples](https://owasp.org/www-community/attacks/xss/)

---

## ✅ Summary

**What's Protected:**
- ✅ SnackBar messages (automatic)
- ✅ Form inputs (use useSafeInput hook)
- ✅ User-generated content (use sanitizeText)
- ✅ Rich text (use sanitizeHtml)
- ✅ URLs (use sanitizeUrl)

**How to Protect New Components:**
1. Import sanitize functions
2. Wrap user content with sanitizeText()
3. For forms, use useSafeInput hook
4. Test with XSS payloads

**Your app is now protected against XSS attacks!** 🛡️
