'use client';

import MDBox from '@/components/MDBox';
import MDButton from '@/components/MDButton';
import MDInput from '@/components/MDInput';
import MDTypography from '@/components/MDTypography';
import MDProgress from '@/components/MDProgress';
import { useState } from 'react';

export default function DemoPage() {
  const [inputValue, setInputValue] = useState('');
  const [progress, setProgress] = useState(50);

  return (
    <MDBox p={4} sx={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <MDTypography variant="h1" gutterBottom color="primary">
        🎨 Component Demo Page
      </MDTypography>

      <MDTypography variant="subtitle1" color="text" mb={4}>
        Test all your components here
      </MDTypography>

      {/* Buttons Section */}
      <MDBox mb={5}>
        <MDTypography variant="h3" mb={3}>
          1. Buttons
        </MDTypography>

        <MDBox display="flex" gap={2} flexWrap="wrap">
          <MDButton
            variant="contained"
            color="primary"
            onClick={() => alert('Primary clicked!')}
          >
            Primary
          </MDButton>

          <MDButton variant="contained" color="secondary">
            Secondary
          </MDButton>

          <MDButton variant="contained" color="success">
            Success
          </MDButton>

          <MDButton variant="contained" color="error">
            Error
          </MDButton>

          <MDButton variant="contained" color="warning">
            Warning
          </MDButton>

          <MDButton variant="contained" color="info">
            Info
          </MDButton>
        </MDBox>

        <MDBox display="flex" gap={2} mt={2} flexWrap="wrap">
          <MDButton variant="outlined" color="primary">
            Outlined
          </MDButton>

          <MDButton variant="text" color="primary">
            Text Button
          </MDButton>

          <MDButton variant="gradient" color="info">
            Gradient
          </MDButton>
        </MDBox>

        <MDBox mt={2}>
          <MDButton
            variant="contained"
            color="primary"
            size="small"
          >
            Small
          </MDButton>
          {' '}
          <MDButton
            variant="contained"
            color="primary"
            size="medium"
          >
            Medium
          </MDButton>
          {' '}
          <MDButton
            variant="contained"
            color="primary"
            size="large"
          >
            Large
          </MDButton>
        </MDBox>
      </MDBox>

      {/* Input Section */}
      <MDBox mb={5}>
        <MDTypography variant="h3" mb={3}>
          2. Input Fields
        </MDTypography>

        <MDBox display="flex" flexDirection="column" gap={3}>
          <MDInput
            label="Normal Input"
            placeholder="Type something..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            fullWidth
          />

          <MDInput
            label="Success State"
            placeholder="Valid input"
            success={true}
            fullWidth
          />

          <MDInput
            label="Error State"
            placeholder="Invalid input"
            error={true}
            fullWidth
          />

          <MDInput
            label="Disabled Input"
            placeholder="Can't type here"
            disabled={true}
            fullWidth
          />
        </MDBox>

        {inputValue && (
          <MDBox mt={2} p={2} bgcolor="info.light" borderRadius="lg">
            <MDTypography variant="body2">
              You typed: <strong>{inputValue}</strong>
            </MDTypography>
          </MDBox>
        )}
      </MDBox>

      {/* Progress Section */}
      <MDBox mb={5}>
        <MDTypography variant="h3" mb={3}>
          3. Progress Bars
        </MDTypography>

        <MDBox mb={3}>
          <MDTypography variant="body2" mb={1}>
            Progress: {progress}%
          </MDTypography>
          <MDProgress value={progress} color="info" variant="gradient" />
        </MDBox>

        <MDBox display="flex" gap={2}>
          <MDButton
            variant="contained"
            color="primary"
            size="small"
            onClick={() => setProgress(Math.min(100, progress + 10))}
          >
            Increase
          </MDButton>

          <MDButton
            variant="contained"
            color="secondary"
            size="small"
            onClick={() => setProgress(Math.max(0, progress - 10))}
          >
            Decrease
          </MDButton>

          <MDButton
            variant="outlined"
            color="dark"
            size="small"
            onClick={() => setProgress(50)}
          >
            Reset
          </MDButton>
        </MDBox>

        <MDBox mt={3}>
          <MDProgress value={25} color="success" variant="gradient" />
          <MDProgress value={50} color="warning" variant="gradient" sx={{ mt: 2 }} />
          <MDProgress value={75} color="error" variant="gradient" sx={{ mt: 2 }} />
          <MDProgress value={100} color="primary" variant="gradient" sx={{ mt: 2 }} />
        </MDBox>
      </MDBox>

      {/* Typography Section */}
      <MDBox mb={5}>
        <MDTypography variant="h3" mb={3}>
          4. Typography
        </MDTypography>

        <MDTypography variant="h1" gutterBottom>
          Heading 1
        </MDTypography>

        <MDTypography variant="h2" gutterBottom>
          Heading 2
        </MDTypography>

        <MDTypography variant="h3" gutterBottom>
          Heading 3
        </MDTypography>

        <MDTypography variant="subtitle1" gutterBottom>
          Subtitle 1
        </MDTypography>

        <MDTypography variant="body1" gutterBottom>
          Body 1 - This is regular body text
        </MDTypography>

        <MDTypography variant="body2" color="text" gutterBottom>
          Body 2 - This is smaller body text
        </MDTypography>

        <MDTypography variant="caption" color="text">
          Caption - This is caption text
        </MDTypography>
      </MDBox>

      {/* MDBox Section */}
      <MDBox mb={5}>
        <MDTypography variant="h3" mb={3}>
          5. MDBox (Containers)
        </MDTypography>

        <MDBox
          p={3}
          mb={2}
          bgcolor="primary.main"
          borderRadius="lg"
          color="white"
        >
          <MDTypography variant="h5" color="white">
            Primary Background Box
          </MDTypography>
        </MDBox>

        <MDBox
          p={3}
          mb={2}
          bgcolor="success.main"
          borderRadius="xl"
          color="white"
        >
          <MDTypography variant="h5" color="white">
            Success Background Box
          </MDTypography>
        </MDBox>

        <MDBox
          p={3}
          mb={2}
          bgcolor="info.light"
          borderRadius="md"
          sx={{ border: '2px solid', borderColor: 'info.main' }}
        >
          <MDTypography variant="h5" color="info">
            Info Box with Border
          </MDTypography>
        </MDBox>

        <MDBox
          display="flex"
          gap={2}
          justifyContent="space-between"
          flexWrap="wrap"
        >
          <MDBox
            p={2}
            bgcolor="error.light"
            borderRadius="lg"
            flex={1}
            minWidth={200}
          >
            <MDTypography variant="body2" color="error">
              Error Box
            </MDTypography>
          </MDBox>

          <MDBox
            p={2}
            bgcolor="warning.light"
            borderRadius="lg"
            flex={1}
            minWidth={200}
          >
            <MDTypography variant="body2" color="warning">
              Warning Box
            </MDTypography>
          </MDBox>

          <MDBox
            p={2}
            bgcolor="success.light"
            borderRadius="lg"
            flex={1}
            minWidth={200}
          >
            <MDTypography variant="body2" color="success">
              Success Box
            </MDTypography>
          </MDBox>
        </MDBox>
      </MDBox>

      {/* Summary */}
      <MDBox
        mt={6}
        p={4}
        bgcolor="primary.main"
        borderRadius="xl"
        color="white"
      >
        <MDTypography variant="h3" color="white" mb={2}>
          ✅ All Components Working!
        </MDTypography>

        <MDTypography variant="body1" color="white">
          You can now use these components in your app. Just import and use them!
        </MDTypography>
      </MDBox>
    </MDBox>
  );
}
