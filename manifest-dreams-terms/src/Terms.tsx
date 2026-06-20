import React from "react";

const Terms: React.FC = () => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Terms & Conditions</h1>
        <p style={styles.lastUpdated}>Last Updated: June 2026</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>1. Introduction</h2>
        <p style={styles.paragraph}>
          Welcome to <strong>Manifest Dreams</strong> ("Company", "we", "our", "us"). These Terms
          and Conditions govern your access to and use of our services. By
          accessing or using our platform, you agree to be bound by these Terms.
          If you do not agree, you must discontinue use of our services.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>2. Use of Service</h2>
        <p style={styles.paragraph}>
          You agree to use the Manifest Dreams platform only for lawful purposes
          and in compliance with all applicable laws and regulations. You shall
          not use the platform for any fraudulent, abusive, or unauthorized
          activity.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>3. User Responsibilities</h2>
        <p style={styles.paragraph}>
          You are solely responsible for maintaining the confidentiality of your
          account credentials and for all activities that occur under your
          account. You agree to notify us immediately of any unauthorized use of
          your account.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>4. Intellectual Property</h2>
        <p style={styles.paragraph}>
          All content, branding, designs, logos, and materials provided through
          the platform are the exclusive property of Manifest Dreams and are
          protected under applicable intellectual property laws. Unauthorized use
          or reproduction is strictly prohibited.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>5. Termination</h2>
        <p style={styles.paragraph}>
          We reserve the right to suspend or terminate your access to the
          platform at our sole discretion, without prior notice, in case of any
          violation of these Terms and Conditions.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>6. Changes to Terms</h2>
        <p style={styles.paragraph}>
          We reserve the right to modify or update these Terms and Conditions at any time.
          Continued use of the platform after such changes constitutes acceptance
          of the updated Terms.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>7. Limitation of Liability</h2>
        <p style={styles.paragraph}>
          To the maximum extent permitted by law, Manifest Dreams shall not be
          liable for any indirect, incidental, special, or consequential damages arising
          out of or in connection with your use of the platform.
        </p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>8. Contact</h2>
        <p style={styles.paragraph}>
          If you have any questions about these Terms and Conditions, please contact us at{" "}
          <a href="mailto:support@manifestdreams.com" style={styles.link}>
            support@manifestdreams.com
          </a>
        </p>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "60px 32px",
    color: "var(--text)",
    lineHeight: "145%",
    letterSpacing: "0.18px",
  },
  header: {
    marginBottom: "48px",
    textAlign: "center",
    paddingBottom: "32px",
    borderBottom: "1px solid var(--border)",
  },
  lastUpdated: {
    color: "var(--text)",
    fontSize: "14px",
    marginTop: "8px",
  },
  section: {
    marginBottom: "40px",
  },
  sectionTitle: {
    color: "var(--text-h)",
    fontSize: "20px",
    fontWeight: 500,
    marginBottom: "12px",
    letterSpacing: "-0.2px",
  },
  paragraph: {
    color: "var(--text)",
    fontSize: "16px",
    lineHeight: "145%",
    margin: "0",
  },
  link: {
    color: "var(--accent)",
    textDecoration: "none",
    fontWeight: 500,
    transition: "opacity 0.3s ease",
    borderBottom: "1px solid var(--accent)",
  },
};

export default Terms;