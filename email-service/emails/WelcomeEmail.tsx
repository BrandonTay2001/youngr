import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Section,
    Text,
} from "@react-email/components";
import * as React from "react";

interface WelcomeEmailProps {
    userName?: string;
    perceivedAge?: number;
    currentAge?: number;
    dashboardUrl?: string;
}

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://youngr.com";

export const WelcomeEmail = ({
    userName = "Beautiful",
    perceivedAge = 45,
    currentAge = 52,
    dashboardUrl = `${baseUrl}/dashboard`,
}: WelcomeEmailProps) => {
    const yearsYounger = currentAge - perceivedAge;

    return (
        <Html>
            <Head />
            <Preview>Welcome to Youngr! Your journey to feeling younger starts now 🌸</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Img
                            src={`${baseUrl}/logo.png`}
                            width="140"
                            height="46"
                            alt="Youngr"
                            style={logo}
                        />
                    </Section>

                    {/* Hero */}
                    <Section style={heroSection}>
                        <Heading style={heroHeading}>
                            Welcome to Youngr, {userName}! 🎉
                        </Heading>
                        <Text style={heroSubtext}>
                            You&apos;ve just taken the first step toward feeling younger, looking radiant, and living vibrantly.
                        </Text>
                    </Section>

                    {/* Age Stats */}
                    <Section style={statsSection}>
                        <Section style={statCard}>
                            <Text style={statLabel}>Your Current Age</Text>
                            <Text style={statValue}>{currentAge}</Text>
                        </Section>
                        <Section style={statCardHighlight}>
                            <Text style={statLabelHighlight}>Your Potential</Text>
                            <Text style={statValueHighlight}>{perceivedAge}</Text>
                            <Text style={statSublabel}>Look & feel {yearsYounger} years younger!</Text>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* What to Expect */}
                    <Section style={section}>
                        <Heading as="h2" style={sectionHeading}>
                            What to Expect 📬
                        </Heading>
                        <Text style={paragraph}>
                            Every morning at 12:30 AM GMT, you&apos;ll receive a personalized email with:
                        </Text>

                        <Section style={benefitItem}>
                            <Text style={benefitIcon}>🥗</Text>
                            <Text style={benefitText}>
                                <strong>Nutrition tips</strong> — Anti-aging meals designed for your goals
                            </Text>
                        </Section>

                        <Section style={benefitItem}>
                            <Text style={benefitIcon}>🧘</Text>
                            <Text style={benefitText}>
                                <strong>Daily exercises</strong> — Gentle movements for flexibility and energy
                            </Text>
                        </Section>

                        <Section style={benefitItem}>
                            <Text style={benefitIcon}>✨</Text>
                            <Text style={benefitText}>
                                <strong>Skincare secrets</strong> — Expert tips for radiant, youthful skin
                            </Text>
                        </Section>

                        <Section style={benefitItem}>
                            <Text style={benefitIcon}>🧠</Text>
                            <Text style={benefitText}>
                                <strong>Brain games</strong> — Fun challenges to keep your mind sharp
                            </Text>
                        </Section>

                        <Section style={benefitItem}>
                            <Text style={benefitIcon}>📖</Text>
                            <Text style={benefitText}>
                                <strong>Daily insights</strong> — Science-backed articles on graceful aging
                            </Text>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* Quick Start */}
                    <Section style={section}>
                        <Heading as="h2" style={sectionHeading}>
                            Quick Start Tips 🚀
                        </Heading>

                        <Section style={tipItem}>
                            <Text style={tipNumber}>1</Text>
                            <Text style={tipContent}>
                                <strong>Check your inbox each morning</strong> — Your daily plan arrives at 12:30 AM GMT
                            </Text>
                        </Section>

                        <Section style={tipItem}>
                            <Text style={tipNumber}>2</Text>
                            <Text style={tipContent}>
                                <strong>Visit your dashboard</strong> — Track progress and access your full plan
                            </Text>
                        </Section>

                        <Section style={tipItem}>
                            <Text style={tipNumber}>3</Text>
                            <Text style={tipContent}>
                                <strong>Start small</strong> — Pick just one tip to focus on today
                            </Text>
                        </Section>
                    </Section>

                    {/* CTA */}
                    <Section style={ctaSection}>
                        <Button href={dashboardUrl} style={primaryButton}>
                            Visit Your Dashboard
                        </Button>
                        <Text style={ctaSubtext}>
                            Explore your personalized anti-aging plan
                        </Text>
                    </Section>

                    {/* Footer */}
                    <Section style={footer}>
                        <Text style={footerText}>
                            Questions? Just reply to this email — we&apos;re here to help!
                        </Text>
                        <Text style={footerCopyright}>
                            © 2026 Youngr. Helping you age gracefully, one day at a time.
                        </Text>
                        <Text style={footerLinks}>
                            <Link href={`${baseUrl}/preferences`} style={footerLink}>
                                Email preferences
                            </Link>
                            {" • "}
                            <Link href={`${baseUrl}/unsubscribe`} style={footerLink}>
                                Unsubscribe
                            </Link>
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default WelcomeEmail;

// Styles
const main = {
    backgroundColor: "#FFF8F5",
    fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};

const container = {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden" as const,
    boxShadow: "0 4px 24px rgba(232, 133, 122, 0.1)",
};

const header = {
    backgroundColor: "#E8857A",
    backgroundImage: "linear-gradient(135deg, #E8857A 0%, #D66B5F 100%)",
    padding: "40px 40px 32px",
    textAlign: "center" as const,
};

const logo = {
    margin: "0 auto",
};

const heroSection = {
    padding: "32px 40px 24px",
    textAlign: "center" as const,
};

const heroHeading = {
    color: "#1a1a1a",
    fontSize: "32px",
    fontWeight: "700",
    lineHeight: "1.2",
    margin: "0 0 12px",
};

const heroSubtext = {
    color: "#666666",
    fontSize: "16px",
    lineHeight: "1.6",
    margin: "0",
};

const statsSection = {
    padding: "0 40px 32px",
    display: "flex",
    justifyContent: "center",
    gap: "16px",
};

const statCard = {
    backgroundColor: "#f5f5f5",
    borderRadius: "16px",
    padding: "20px 24px",
    textAlign: "center" as const,
    display: "inline-block",
    margin: "0 8px",
};

const statCardHighlight = {
    backgroundColor: "#FFE4DE",
    borderRadius: "16px",
    padding: "20px 24px",
    textAlign: "center" as const,
    display: "inline-block",
    margin: "0 8px",
};

const statLabel = {
    color: "#888888",
    fontSize: "12px",
    fontWeight: "500",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    margin: "0 0 4px",
};

const statLabelHighlight = {
    color: "#D66B5F",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
    margin: "0 0 4px",
};

const statValue = {
    color: "#1a1a1a",
    fontSize: "36px",
    fontWeight: "700",
    margin: "0",
};

const statValueHighlight = {
    color: "#D66B5F",
    fontSize: "36px",
    fontWeight: "700",
    margin: "0",
};

const statSublabel = {
    color: "#4A7C59",
    fontSize: "11px",
    fontWeight: "500",
    margin: "4px 0 0",
};

const divider = {
    borderColor: "#FFE4DE",
    borderWidth: "1px",
    margin: "0 40px",
};

const section = {
    padding: "28px 40px",
};

const sectionHeading = {
    color: "#1a1a1a",
    fontSize: "22px",
    fontWeight: "600",
    margin: "0 0 16px",
};

const paragraph = {
    color: "#4a4a4a",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 20px",
};

const benefitItem = {
    marginBottom: "16px",
};

const benefitIcon = {
    display: "inline-block",
    fontSize: "20px",
    width: "32px",
    verticalAlign: "top" as const,
    margin: "0",
};

const benefitText = {
    display: "inline-block",
    color: "#4a4a4a",
    fontSize: "14px",
    lineHeight: "1.5",
    width: "calc(100% - 40px)",
    verticalAlign: "top" as const,
    margin: "0",
};

const tipItem = {
    marginBottom: "16px",
};

const tipNumber = {
    display: "inline-block",
    backgroundColor: "#E8857A",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    width: "28px",
    height: "28px",
    lineHeight: "28px",
    textAlign: "center" as const,
    borderRadius: "50%",
    verticalAlign: "top" as const,
    margin: "0 12px 0 0",
};

const tipContent = {
    display: "inline-block",
    color: "#4a4a4a",
    fontSize: "14px",
    lineHeight: "1.5",
    width: "calc(100% - 48px)",
    verticalAlign: "top" as const,
    margin: "2px 0 0",
};

const ctaSection = {
    padding: "32px 40px 40px",
    textAlign: "center" as const,
    backgroundColor: "#FFF8F5",
};

const primaryButton = {
    backgroundColor: "#E8857A",
    backgroundImage: "linear-gradient(135deg, #E8857A 0%, #D66B5F 100%)",
    borderRadius: "30px",
    color: "#ffffff",
    display: "inline-block",
    fontSize: "17px",
    fontWeight: "600",
    padding: "16px 40px",
    textDecoration: "none",
    boxShadow: "0 4px 20px rgba(232, 133, 122, 0.35)",
};

const ctaSubtext = {
    color: "#888888",
    fontSize: "13px",
    margin: "14px 0 0",
};

const footer = {
    padding: "24px 40px 32px",
    textAlign: "center" as const,
    borderTop: "1px solid #f0f0f0",
};

const footerText = {
    color: "#666666",
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "0 0 16px",
};

const footerCopyright = {
    color: "#aaaaaa",
    fontSize: "11px",
    margin: "0 0 8px",
};

const footerLinks = {
    margin: "0",
};

const footerLink = {
    color: "#888888",
    fontSize: "11px",
    textDecoration: "underline",
};
