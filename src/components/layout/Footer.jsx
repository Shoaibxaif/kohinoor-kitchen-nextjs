import Image from "next/image";
import Link from "next/link";

import Container from "@/components/common/Container";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/siteConfig";
import logo from "@/assets/images/logo.png";

import {
    Phone,
    Mail,
    MapPin,
} from "lucide-react";

const links = [
    {
        label: "Home",
        path: ROUTES.HOME,
    },
    {
        label: "Kitchens",
        path: ROUTES.MODULAR_KITCHEN,
    },
    {
        label: "Projects",
        path: ROUTES.PROJECTS,
    },
    {
        label: "About",
        path: ROUTES.ABOUT,
    },
    {
        label: "Contact",
        path: ROUTES.CONTACT,
    },
    {
        label: "Privacy Policy",
        path: ROUTES.PRIVACY,
    },
    {
        label: "Terms",
        path: ROUTES.TERMS,
    },
];

const services = [
    {
        label: "Modular Kitchens",
        path: ROUTES.MODULAR_KITCHEN,
    },
    {
        label: "Wardrobe",
        path: ROUTES.WARDROBES,
    },
    {
        label: "Bed",
        path: ROUTES.BEDS,
    },
    {
        label: "Sofa",
        path: ROUTES.SOFAS,
    },
    {
        label: "TV Panel",
        path: ROUTES.TV_PANELS,
    },
    {
        label: "Dining Furniture",
        path: ROUTES.DINING_FURNITURE,
    }
];

const socialLinks = [
    {
        label: "Instagram",
        url: SITE.social.instagram,
    },
    {
        label: "Facebook",
        url: SITE.social.facebook,
    },
    {
        label: "YouTube",
        url: SITE.social.youtube,
    },
];

function Footer() {
    return (<footer className="bg-cream border-t border-border"> <Container> <div className="py-24">

        <div className="grid gap-16 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">

            {/* Brand */}
            <div>
                <div className="relative h-20 w-[220px]">
                    <Image
                        src={logo}
                        alt="Kohinoor Modular Kitchen"
                        fill
                        className="object-contain"
                    />
                </div>

                <p
                    className="
      mt-6
      max-w-lg
      text-muted
      leading-8
    "
                >
                    Kohinoor Modular Kitchen is a trusted modular kitchen manufacturer in Delhi NCR with 18+ years of experience and 6000+ kitchens delivered. We design and build premium modular kitchens with smart storage, quality materials, and expert craftsmanship for modern homes.
                </p>
            </div>

            {/* Company */}
            <div>
                <h3
                    className="
              text-xs
              uppercase
              tracking-[0.18em]
              text-accent
              mb-6
            "
                >
                    Company
                </h3>

                <ul className="space-y-4">
                    {links.map((link) => (
                        <li key={link.path}>
                            <Link
                                href={link.path}
                                className="
                                text-[#3f3f3b]
                                transition-all
                                duration-300
                                hover:text-accent
                                hover:translate-x-1
                                inline-block
                                "
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Services */}

            <div>
                <h3
                    className="
      mb-6
      text-xs
      uppercase
      tracking-[0.18em]
      text-accent
    "
                >
                    Services
                </h3>

                <ul className="space-y-4">
                    {services.map((service) => (
                        <li key={service.label}>
                            <Link
                                href={service.path}
                                className="
                                text-[#3f3f3b]
                                transition-all
                                duration-300
                                hover:text-accent
                                hover:translate-x-1
                                inline-block
                                "
                            >
                                {service.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Contact */}
            <div>
                <h3
                    className="
              text-xs
              uppercase
              tracking-[0.18em]
              text-accent
              mb-6
            "
                >
                    Contact
                </h3>

                <div className="space-y-5 text-[#3f3f3b]">
                    <div className="flex items-start gap-3">
                        <Phone size={18} className="mt-1 text-accent" />
                        <span>{SITE.phone}</span>
                    </div>

                    <div className="flex items-start gap-3">
                        <Mail size={18} className="mt-1 text-accent" />
                        <span>{SITE.email}</span>
                    </div>

                    <div className="flex items-start gap-3">
                        <MapPin size={18} className="mt-1 flex-shrink-0 text-accent" />
                        <div>
                            {SITE.address.map((line, index) => (
                                <p key={line}>
                                    {line}
                                    {index < SITE.address.length - 1 ? ", " : ""}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h3
                    className="
              mb-4
              text-xs
              uppercase
              tracking-[0.18em]
              text-accent
            "
                >
                    Follow Us
                </h3>
                <div className="flex flex-col gap-3 text-[#3f3f3b]">
                    {socialLinks.map((social) => (
                        <a
                            key={social.label}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="transition-all duration-300 hover:text-accent"
                        >
                            {social.label}
                        </a>
                    ))}
                </div>
            </div>

        </div>

        <div
            className="
          mt-16
          pt-8
          border-t
          border-[#ddd7ce]
          flex
          flex-col
          md:flex-row
          justify-between
          gap-4
        "
        >
            <p className="text-[#7a7a73] text-sm">
                © {new Date().getFullYear()} Kohinoor Modular Kitchen. All rights reserved.
            </p>

            <p className="text-[#7a7a73] text-sm">
                Designed for Kohinoor Modular Kitchen.
            </p>
        </div>

    </div>
    </Container>
    </footer>

    );
}

export default Footer;
