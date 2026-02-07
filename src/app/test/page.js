'use client';

// Basic MD Components
import MDBox from '@/components/MDBox';
import MDButton from '@/components/MDButton';
import MDInput from '@/components/MDInput';
import MDTypography from '@/components/MDTypography';
import MDProgress from '@/components/MDProgress';

export default function TestPage() {
  return (
    <MDBox p={4}>
      <MDTypography variant="h1" gutterBottom>
        ✅ Components Working!
      </MDTypography>

      <MDBox display="flex" gap={2} mb={3}>
        <MDButton variant="contained" color="primary">Primary</MDButton>
        <MDButton variant="contained" color="success">Success</MDButton>
      </MDBox>

      <MDInput label="Test Input" fullWidth />

      <MDBox mt={3}>
        <MDProgress value={75} color="info" />
      </MDBox>
    </MDBox>
  );
}
