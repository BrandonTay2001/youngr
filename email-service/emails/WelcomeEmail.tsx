import {
    Body,
    Button,
    Column,
    Container,
    Head,
    Heading,
    Hr,
    Html,
    Img,
    Link,
    Preview,
    Row,
    Section,
    Text,
    Font,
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
            <Head>
                <Font
                    fontFamily="Inter"
                    fallback="Helvetica, Arial, sans-serif"
                    fontStyle="normal"
                    fontWeight="400,500,600,700"
                    webUrl="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                />
            </Head>
            <Preview>Welcome to Youngr! Your journey starts now</Preview>
            <Body style={main}>
                <Container style={container}>
                    {/* Header */}
                    <Section style={header}>
                        <Img
                            src={`${baseUrl}/logo-white.png`}
                            width="120"
                            height="auto"
                            alt="Youngr"
                            style={{ margin: "0 auto" }}
                        />
                    </Section>

                    {/* Hero */}
                    <Section style={heroSection}>
                        <Text style={heroLabel}>WELCOME TO YOUNGR</Text>
                        <Heading style={heroHeading}>
                            You made the first step, {userName}!
                        </Heading>
                        <Text style={heroText}>
                            You have just begun your journey to feeling younger,
                            looking radiant, and living vibrantly.
                        </Text>
                    </Section>

                    {/* Age Stats */}
                    <Section style={statsWrapper}>
                        <Row>
                            <Column style={statCol}>
                                <Section style={statCard}>
                                    <Text style={statLabel}>YOUR AGE</Text>
                                    <Text style={statValue}>{currentAge}</Text>
                                </Section>
                            </Column>
                            <Column style={{ width: "16px" }}>&nbsp;</Column>
                            <Column style={statCol}>
                                <Section style={statCardHighlight}>
                                    <Text style={statLabelHighlight}>YOUR POTENTIAL</Text>
                                    <Text style={statValueHighlight}>{perceivedAge}</Text>
                                </Section>
                            </Column>
                        </Row>
                        <Section style={statBanner}>
                            <Text style={statBannerText}>
                                ✓ {yearsYounger} years younger
                            </Text>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* What to Expect */}
                    <Section style={contentSection}>
                        <Heading as="h2" style={sectionHeading}>
                            What to Expect
                        </Heading>
                        <Text style={sectionText}>
                            Every morning, you will receive a personalized email with:
                        </Text>

                        <Section style={benefitItem}>
                            <Row>
                                <Column style={emojiCol}>
                                    <Text style={emoji}>🥗</Text>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={benefitTitle}>Nutrition Tips</Text>
                                    <Text style={benefitDesc}>
                                        Anti-aging meals designed for your goals
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Section style={benefitItem}>
                            <Row>
                                <Column style={emojiCol}>
                                    <Text style={emoji}>🧘</Text>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={benefitTitle}>Daily Exercises</Text>
                                    <Text style={benefitDesc}>
                                        Gentle movements for flexibility and energy
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Section style={benefitItem}>
                            <Row>
                                <Column style={emojiCol}>
                                    <Text style={emoji}>✨</Text>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={benefitTitle}>Skincare Secrets</Text>
                                    <Text style={benefitDesc}>
                                        Expert tips for radiant, youthful skin
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Section style={benefitItem}>
                            <Row>
                                <Column style={emojiCol}>
                                    <Text style={emoji}>🧠</Text>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={benefitTitle}>Brain Games</Text>
                                    <Text style={benefitDesc}>
                                        Fun challenges to keep your mind sharp
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Section style={{ ...benefitItem, marginBottom: "0" }}>
                            <Row>
                                <Column style={emojiCol}>
                                    <Text style={emoji}>📖</Text>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={benefitTitle}>Daily Insights</Text>
                                    <Text style={benefitDesc}>
                                        Science-backed articles on graceful aging
                                    </Text>
                                </Column>
                            </Row>
                        </Section>
                    </Section>

                    <Hr style={divider} />

                    {/* Quick Start */}
                    <Section style={contentSection}>
                        <Heading as="h2" style={sectionHeading}>
                            Quick Start
                        </Heading>

                        <Section style={stepItem}>
                            <Row>
                                <Column style={stepNumCol}>
                                    <Section style={stepCircle}>
                                        <Text style={stepNumText}>1</Text>
                                    </Section>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={stepTitle}>Check your inbox each morning</Text>
                                    <Text style={stepDesc}>
                                        Your daily plan arrives at 12:30 AM GMT
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Section style={stepItem}>
                            <Row>
                                <Column style={stepNumCol}>
                                    <Section style={stepCircle}>
                                        <Text style={stepNumText}>2</Text>
                                    </Section>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={stepTitle}>Visit your dashboard</Text>
                                    <Text style={stepDesc}>
                                        Track progress and access your full plan
                                    </Text>
                                </Column>
                            </Row>
                        </Section>

                        <Section style={{ ...stepItem, marginBottom: "0" }}>
                            <Row>
                                <Column style={stepNumCol}>
                                    <Section style={stepCircle}>
                                        <Text style={stepNumText}>3</Text>
                                    </Section>
                                </Column>
                                <Column style={textCol}>
                                    <Text style={stepTitle}>Start small</Text>
                                    <Text style={stepDesc}>
                                        Pick just one tip to focus on today
                                    </Text>
                                </Column>
                            </Row>
                        </Section>
                    </Section>

                    {/* CTA */}
                    <Section style={ctaSection}>
                        <Heading style={ctaHeading}>
                            Visit Your Dashboard
                        </Heading>
                        <Text style={ctaText}>
                            Explore your personalized anti-aging plan
                        </Text>
                        <Button href={dashboardUrl} style={primaryButton}>
                            Go to Dashboard →
                        </Button>
                    </Section>

                    {/* Footer */}
                    <Section style={footer}>
                        <Text style={footerHelpText}>
                            Questions? Just reply to this email — we are here to help!
                        </Text>
                        <Text style={footerCopyright}>
                            © 2026 Youngr. Helping you age gracefully, one day at a time.
                        </Text>
                        <Text style={footerLinksText}>
                            <Link href={`${baseUrl}/preferences`} style={footerLink}>
                                Email preferences
                            </Link>
                            <span style={footerSpacer}> · </span>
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

// ============================================
// STYLES — Youngr Brand Palette
// ============================================
// Coral Primary:  #E8857A
// Coral Light:    #F5AFA7
// Coral Dark:     #D66B5F
// Peach:          #FFE4DE
// Cream:          #FFF8F5
// Forest Green:   #4A7C59
// Gold:           #D4A574

const main: React.CSSProperties = {
    backgroundColor: "#FFF8F5",
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    margin: "0",
    padding: "0",
};

const container: React.CSSProperties = {
    maxWidth: "560px",
    margin: "0 auto",
    backgroundColor: "#FFFFFF",
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid #F3E8E4",
};

// Header
const header: React.CSSProperties = {
    background: "linear-gradient(135deg, #E8857A 0%, #D66B5F 100%)",
    padding: "40px 40px 36px",
    textAlign: "center",
};

// Hero
const heroSection: React.CSSProperties = {
    padding: "36px 40px 32px",
    textAlign: "center",
    backgroundColor: "#FFF8F5",
};

const heroLabel: React.CSSProperties = {
    color: "#D4A574",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "2.5px",
    textTransform: "uppercase",
    margin: "0 0 16px",
};

const heroHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "26px",
    fontWeight: 700,
    lineHeight: "1.25",
    margin: "0 0 14px",
};

const heroText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0",
};

// Stats
const statsWrapper: React.CSSProperties = {
    padding: "0 40px 36px",
};

const statCol: React.CSSProperties = {
    width: "50%",
    verticalAlign: "top",
};

const statCard: React.CSSProperties = {
    backgroundColor: "#F9FAFB",
    borderRadius: "14px",
    padding: "22px 16px",
    textAlign: "center",
    border: "1px solid #E5E7EB",
    height: "100%",
};

const statCardHighlight: React.CSSProperties = {
    backgroundColor: "#FFF8F5",
    borderRadius: "14px",
    padding: "22px 16px",
    textAlign: "center",
    border: "2px solid #FFE4DE",
    height: "100%",
};

const statLabel: React.CSSProperties = {
    color: "#9CA3AF",
    fontSize: "10px",
    fontWeight: 600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0 0 6px",
};

const statLabelHighlight: React.CSSProperties = {
    color: "#D66B5F",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    margin: "0 0 6px",
};

const statValue: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "36px",
    fontWeight: 700,
    lineHeight: "1.1",
    margin: "0",
};

const statValueHighlight: React.CSSProperties = {
    color: "#E8857A",
    fontSize: "36px",
    fontWeight: 700,
    lineHeight: "1.1",
    margin: "0",
};

const statBanner: React.CSSProperties = {
    backgroundColor: "#ECFDF5",
    padding: "10px 16px",
    borderRadius: "10px",
    marginTop: "14px",
    textAlign: "center",
};

const statBannerText: React.CSSProperties = {
    color: "#4A7C59",
    fontSize: "13px",
    fontWeight: 500,
    lineHeight: "1.4",
    margin: "0",
};

// Divider
const divider: React.CSSProperties = {
    borderColor: "#FFE4DE",
    borderWidth: "1px",
    borderStyle: "solid",
    margin: "0 40px",
};

// Content sections
const contentSection: React.CSSProperties = {
    padding: "32px 40px",
};

const sectionHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "20px",
    fontWeight: 700,
    lineHeight: "1.3",
    margin: "0 0 8px",
};

const sectionText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 24px",
};

// Benefit items
const benefitItem: React.CSSProperties = {
    marginBottom: "16px",
};

const emojiCol: React.CSSProperties = {
    width: "44px",
    verticalAlign: "top",
    paddingTop: "2px",
};

const emoji: React.CSSProperties = {
    fontSize: "22px",
    margin: "0",
    lineHeight: "1",
};

const textCol: React.CSSProperties = {
    verticalAlign: "top",
};

const benefitTitle: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "15px",
    fontWeight: 600,
    margin: "0 0 2px",
    lineHeight: "1.3",
};

const benefitDesc: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "14px",
    lineHeight: "1.5",
    margin: "0",
};

// Step items
const stepItem: React.CSSProperties = {
    marginBottom: "20px",
};

const stepNumCol: React.CSSProperties = {
    width: "44px",
    verticalAlign: "top",
    paddingTop: "2px",
};

const stepCircle: React.CSSProperties = {
    backgroundColor: "#FFE4DE",
    borderRadius: "50%",
    width: "30px",
    height: "30px",
    textAlign: "center",
    lineHeight: "30px",
};

const stepNumText: React.CSSProperties = {
    color: "#D66B5F",
    fontSize: "13px",
    fontWeight: 700,
    margin: "0",
    lineHeight: "30px",
};

const stepTitle: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "15px",
    fontWeight: 600,
    margin: "0 0 2px",
    lineHeight: "1.3",
};

const stepDesc: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "14px",
    lineHeight: "1.5",
    margin: "0",
};

// CTA
const ctaSection: React.CSSProperties = {
    padding: "36px 40px 40px",
    textAlign: "center",
    backgroundColor: "#FFF8F5",
};

const ctaHeading: React.CSSProperties = {
    color: "#1F2937",
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: "1.25",
    margin: "0 0 10px",
};

const ctaText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "15px",
    lineHeight: "1.6",
    margin: "0 0 24px",
};

const primaryButton: React.CSSProperties = {
    backgroundColor: "#E8857A",
    borderRadius: "50px",
    color: "#FFFFFF",
    fontSize: "15px",
    fontWeight: 600,
    padding: "14px 36px",
    textDecoration: "none",
    textAlign: "center",
    display: "inline-block",
};

// Footer
const footer: React.CSSProperties = {
    padding: "28px 40px 32px",
    textAlign: "center",
    backgroundColor: "#F9FAFB",
    borderTop: "1px solid #E5E7EB",
};

const footerHelpText: React.CSSProperties = {
    color: "#6B7280",
    fontSize: "13px",
    lineHeight: "1.5",
    margin: "0 0 12px",
};

const footerCopyright: React.CSSProperties = {
    color: "#9CA3AF",
    fontSize: "11px",
    margin: "0 0 10px",
};

const footerLinksText: React.CSSProperties = {
    margin: "0",
};

const footerLink: React.CSSProperties = {
    color: "#9CA3AF",
    fontSize: "12px",
    textDecoration: "underline",
};

const footerSpacer: React.CSSProperties = {
    color: "#D1D5DB",
    fontSize: "12px",
};
