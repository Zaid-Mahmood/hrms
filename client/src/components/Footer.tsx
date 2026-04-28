import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Container, Typography, IconButton, Divider } from "@mui/material";
import InstagramIcon from "../../public/assets/footer-img/insta.png";
import LinkedInIcon from "../../public/assets/footer-img/linkedin.png";
import FacebookIcon from "../../public/assets/footer-img/fb.png";
import XIcon from "../../public/assets/footer-img/x.png";
import webconnectImg from "../../public/assets/footer-img/webconnect.png";
const footerLinks = {
    Product: ["Features", "Pricing", "Security"],
    Company: ["About Us", "Careers", "Contact", "Customers"],
    Resources: ["Help Center", "Blog", "Docs", "API"],
    Legal: ["Privacy", "Terms", "Cookies", "GDPR"],
};

const socialIcons = [
    { icon: InstagramIcon, label: "Instagram", href: "#" },
    { icon: LinkedInIcon, label: "LinkedIn", href: "#" },
    { icon: FacebookIcon, label: "Facebook", href: "#" },
    { icon: XIcon, label: "X", href: "#" },
];

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), var(--text-blue-secondary)",
                color: "#e2e8f0",
                pt: { xs: 6, md: 8 },
                pb: 4,
            }}
        >
            <Container maxWidth="lg">
                <Box className="flex flex-col md:flex-row gap-10 md:gap-50 justify-between ">
                    <Box className="max-w-xs shrink-0">
                        <Image
                            src={webconnectImg}
                            alt={"webconnect-img"}
                            width={322}
                            height={44}
                            style={{ objectFit: "contain", marginBottom: "12px" }}
                            priority

                        />
                        <Typography
                            variant="body2"
                            sx={{
                                color: "var(--text-primary)",
                                lineHeight: 1.7,
                                fontSize: "16px",
                                mb: 3,
                            }}
                        >
                            We help HR teams replace scattered tools with one secure,
                            intelligent platform built for the way modern teams actually work.
                        </Typography>

                        <Box className="flex gap-1">
                            {socialIcons.map(({ icon, label, href }) => (
                                <IconButton
                                    key={label}
                                    aria-label={label}
                                    href={href}
                                    size="small"
                                    sx={{
                                        width: 34,
                                        height: 34,
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                            borderColor: "rgba(99,102,241,0.6)",
                                            backgroundColor: "rgba(99,102,241,0.15)",
                                            transform: "translateY(-2px)",
                                        },
                                    }}
                                >
                                    <Image
                                        src={icon}
                                        alt={label}
                                        width={32}
                                        height={32}
                                        style={{ objectFit: "contain" }}
                                        priority

                                    />
                                </IconButton>
                            ))}
                        </Box>
                    </Box>

                    <Box className="flex gap-8 md:gap-[64px]">
                        {Object.entries(footerLinks).map(([category, links]) => (
                            <Box key={category}>
                                <Typography
                                    // variant="overline"
                                    sx={{
                                        color: "var(--background-primary)",
                                        fontWeight: 500,
                                        fontSize: "24px",
                                        letterSpacing: "0.08em",
                                        display: "block",
                                        mb: 1.5,
                                    }}
                                >
                                    {category}
                                </Typography>
                                <Box className="flex flex-col gap-2">
                                    {links.map((link) => (
                                        <Link key={link} href="#" style={{ textDecoration: "none" }}>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: "var(--text-primary)",
                                                    fontSize: "16px",
                                                    transition: "color 0.15s ease",
                                                    fontWeight: 400,
                                                    cursor: "pointer",
                                                }}
                                            >
                                                {link}
                                            </Typography>
                                        </Link>
                                    ))}
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>

                <Divider sx={{ mt: 6, mb: 3, borderColor: "var(--text-primary)" }} />

                <Box className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <Typography
                        variant="body2"
                        sx={{
                            color: "var(--text-primary)",
                            fontSize: "0.78rem",
                        }}
                    >
                        © 2025 Workconnect.ai. All rights reserved.
                    </Typography>

                    <Box className="flex items-center gap-1">
                        {["Privacy", "Terms", "Cookies"].map((item, i) => (
                            <React.Fragment key={item}>
                                {i !== 0 && (
                                    <Typography
                                        component="span"
                                        sx={{ color: "var(--text-primary)", fontSize: "0.78rem", mx: 0.5 }}
                                    >
                                        •
                                    </Typography>
                                )}
                                <Link href="#" style={{ textDecoration: "none" }}>
                                    <Typography
                                        component="span"
                                        sx={{
                                            color: "var(--text-primary)",
                                            fontSize: "0.78rem",
                                            transition: "color 0.15s ease",
                                            "&:hover": { color: "#e2e8f0" },
                                            cursor: "pointer",
                                        }}
                                    >
                                        {item}
                                    </Typography>
                                </Link>
                            </React.Fragment>
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}