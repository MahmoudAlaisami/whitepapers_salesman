import { Button, Card, Row, Col, Statistic, Avatar, Rate, message } from "antd";
import {
  CheckCircleOutlined,
  SecurityScanOutlined,
  BarChartOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  SafetyCertificateOutlined,
  PhoneOutlined,
  MailOutlined,
  TwitterOutlined,
  LinkedinOutlined,
} from "@ant-design/icons";
import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import styles from "../styles/landing.module.css";

const Landing = () => {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const handleDemo = () => {
    messageApi.info("Demo is not available yet.");
  }

  const features = [
    {
      icon: <CheckCircleOutlined />,
      title: "Real-time Tracking",
      description: "Monitor all transactions and payments in real-time with instant notifications.",
    },
    {
      icon: <SecurityScanOutlined />,
      title: "Bank-level Security",
      description:
        "Your data is protected with enterprise-grade encryption and security protocols.",
    },
    {
      icon: <BarChartOutlined />,
      title: "Advanced Analytics",
      description: "Get detailed insights and reports to make informed financial decisions.",
    },
    {
      icon: <TeamOutlined />,
      title: "Team Collaboration",
      description: "Work together seamlessly with role-based access and permissions.",
    },
    {
      icon: <ClockCircleOutlined />,
      title: "Automated Reminders",
      description: "Never miss a payment with smart automated reminder systems.",
    },
    {
      icon: <SafetyCertificateOutlined />,
      title: "Compliance Ready",
      description: "Stay compliant with industry standards and regulatory requirements.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CFO, TechCorp",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      rating: 5,
      text: "Whitepapers transformed our debt management process. We've reduced admin time by 60% and improved cash flow significantly.",
    },
    {
      name: "Michael Chen",
      role: "Finance Director, Global Inc",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      rating: 5,
      text: "The analytics dashboard gives us insights we never had before. Our collection rates have improved by 40% since implementation.",
    },
    {
      name: "Emily Rodriguez",
      role: "Operations Manager, StartupXYZ",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      rating: 5,
      text: "User-friendly interface and excellent customer support. Our team was up and running in just one day.",
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$29",
      period: "/month",
      description: "Perfect for small businesses",
      features: ["Up to 100 transactions", "Basic reporting", "Email support", "Mobile app access"],
      popular: false,
    },
    {
      name: "Professional",
      price: "$79",
      period: "/month",
      description: "Ideal for growing companies",
      features: [
        "Up to 1000 transactions",
        "Advanced analytics",
        "Priority support",
        "API access",
        "Custom integrations",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$199",
      period: "/month",
      description: "For large organizations",
      features: [
        "Unlimited transactions",
        "Custom reporting",
        "Dedicated support",
        "White-label options",
        "Advanced security",
      ],
      popular: false,
    },
  ];

  return (
    <div className={styles.container}>
      {contextHolder}
      <NavBar />
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span>🚀 New Features Available</span>
          </div>
          <h1 className={styles.header}>
            Manage Credit and Debt
            <span className={styles.highlight}> Seamlessly</span>
          </h1>
          <p className={styles.description}>
            Empower your business with smarter debtor-creditor management. Track, organize, and
            simplify financial relationships—all in one place.
          </p>
          <div className={styles.quickFeatures}>
            <span className={styles.featureTag}>✅ Real-time tracking</span>
            <span className={styles.featureTag}>✅ Automated reminders</span>
            <span className={styles.featureTag}>✅ Secure transactions</span>
          </div>
          <div className={styles.ctaButtons}>
            <Button className={styles.primaryButton} size="large" onClick={() => navigate("/signup")}>
              Get Started Free
            </Button>
            <Button className={styles.secondaryButton} size="large" onClick={handleDemo}>
              Watch Demo
            </Button>
          </div>
        </div>
        <div className={styles.heroImageContainer}>
          <img src="./landing2.jpeg" alt="Dashboard Preview" className={styles.heroImage} />
          <div className={styles.floatingCard}>
            <div className={styles.cardContent}>
              <div className={styles.cardIcon}>📊</div>
              <div className={styles.cardText}>
                <div className={styles.cardTitle}>Revenue Up 40%</div>
                <div className={styles.cardSubtitle}>This month</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className={styles.statsSection}>
        <div className={styles.statsContainer}>
          <Row gutter={[32, 32]} justify="center">
            <Col xs={12} sm={8} md={6}>
              <Statistic
                title="Active Users"
                value={50000}
                suffix="+"
                className={styles.statistic}
              />
            </Col>
            <Col xs={12} sm={8} md={6}>
              <Statistic
                title="Transactions Processed"
                value={1000000}
                suffix="+"
                className={styles.statistic}
              />
            </Col>
            <Col xs={12} sm={8} md={6}>
              <Statistic
                title="Countries Served"
                value={45}
                suffix="+"
                className={styles.statistic}
              />
            </Col>
            <Col xs={12} sm={8} md={6}>
              <Statistic
                title="Customer Satisfaction"
                value={98}
                suffix="%"
                className={styles.statistic}
              />
            </Col>
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div className={styles.featuresSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Powerful Features for Modern Finance</h2>
            <p className={styles.sectionSubtitle}>
              Everything you need to manage your financial relationships efficiently
            </p>
          </div>
          <Row gutter={[32, 32]}>
            {features.map((feature, index) => (
              <Col xs={24} sm={12} md={8} key={index}>
                <Card className={styles.featureCard} hoverable>
                  <div className={styles.featureIcon}>{feature.icon}</div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className={styles.testimonialsSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>What Our Customers Say</h2>
            <p className={styles.sectionSubtitle}>
              Join thousands of satisfied customers worldwide
            </p>
          </div>
          <Row gutter={[24, 24]} justify="center">
            {testimonials.map((testimonial, index) => (
              <Col xs={24} md={8} key={index}>
                <Card className={styles.testimonialCard}>
                  <div className={styles.testimonialHeader}>
                    <Avatar size={48} src={testimonial.avatar} />
                    <div className={styles.testimonialInfo}>
                      <div className={styles.testimonialName}>{testimonial.name}</div>
                      <div className={styles.testimonialRole}>{testimonial.role}</div>
                    </div>
                  </div>
                  <Rate disabled defaultValue={testimonial.rating} className={styles.rating} />
                  <p className={styles.testimonialText}>"{testimonial.text}"</p>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* Pricing Section */}
      <div className={styles.pricingSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Simple, Transparent Pricing</h2>
            <p className={styles.sectionSubtitle}>Choose the plan that fits your business needs</p>
          </div>
          <Row gutter={[24, 24]} justify="center">
            {pricingPlans.map((plan, index) => (
              <Col xs={24} md={8} key={index}>
                <Card
                  className={`${styles.pricingCard} ${plan.popular ? styles.popularCard : ""}`}
                  hoverable
                >
                  {plan.popular && <div className={styles.popularBadge}>Most Popular</div>}
                  <div className={styles.pricingHeader}>
                    <h3 className={styles.pricingName}>{plan.name}</h3>
                    <div className={styles.pricingPrice}>
                      <span className={styles.price}>{plan.price}</span>
                      <span className={styles.period}>{plan.period}</span>
                    </div>
                    <p className={styles.pricingDescription}>{plan.description}</p>
                  </div>
                  <ul className={styles.pricingFeatures}>
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className={styles.pricingFeature}>
                        <CheckCircleOutlined className={styles.checkIcon} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={plan.popular ? styles.popularButton : styles.pricingButton}
                    size="large"
                    block
                  >
                    Get Started
                  </Button>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </div>

      {/* CTA Section */}
      <div className={styles.ctaSection}>
        <div className={styles.ctaContainer}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Transform Your Finance Management?</h2>
            <p className={styles.ctaDescription}>
              Join thousands of businesses already using Whitepapers to streamline their financial
              operations.
            </p>
            <div className={styles.ctaButtons}>
              <Button className={styles.ctaPrimaryButton} size="large" onClick={() => navigate("/signup")}>
                Start Free Trial
              </Button>
              <Button className={styles.ctaSecondaryButton} size="large" onClick={handleDemo}>
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.footerContainer}>
          <Row gutter={[32, 32]}>
            <Col xs={24} sm={12} md={6}>
              <div className={styles.footerSection}>
                <h4 className={styles.footerTitle}>Product</h4>
                <ul className={styles.footerLinks}>
                  <li>
                    <a href="#features">Features</a>
                  </li>
                  <li>
                    <a href="#pricing">Pricing</a>
                  </li>
                  <li>
                    <a href="#security">Security</a>
                  </li>
                  <li>
                    <a href="#integrations">Integrations</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div className={styles.footerSection}>
                <h4 className={styles.footerTitle}>Company</h4>
                <ul className={styles.footerLinks}>
                  <li>
                    <a href="#about">About Us</a>
                  </li>
                  <li>
                    <a href="#careers">Careers</a>
                  </li>
                  <li>
                    <a href="#blog">Blog</a>
                  </li>
                  <li>
                    <a href="#press">Press</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div className={styles.footerSection}>
                <h4 className={styles.footerTitle}>Support</h4>
                <ul className={styles.footerLinks}>
                  <li>
                    <a href="#help">Help Center</a>
                  </li>
                  <li>
                    <a href="#contact">Contact Us</a>
                  </li>
                  <li>
                    <a href="#status">Status</a>
                  </li>
                  <li>
                    <a href="#api">API Docs</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div className={styles.footerSection}>
                <h4 className={styles.footerTitle}>Connect</h4>
                <div className={styles.socialLinks}>
                  <a href="#" className={styles.socialLink}>
                    <TwitterOutlined />
                  </a>
                  <a href="#" className={styles.socialLink}>
                    <LinkedinOutlined />
                  </a>
                  <a href="#" className={styles.socialLink}>
                    <MailOutlined />
                  </a>
                </div>
                <div className={styles.contactInfo}>
                  <div className={styles.contactItem}>
                    <PhoneOutlined />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className={styles.contactItem}>
                    <MailOutlined />
                    <span>hello@whitepapers.com</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          <div className={styles.footerBottom}>
            <div className={styles.footerBottomContent}>
              <p className={styles.copyright}>© 2024 Whitepapers. All rights reserved.</p>
              <div className={styles.legalLinks}>
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#cookies">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
