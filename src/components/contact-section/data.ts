import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ContactInfo } from "./types";

export const contactData: ContactInfo[] = [
	{
		icon: Phone,
		label: "Call Us",
		value: ["+91 9634633483", "0135 7961519"],
		href: "tel:+919634633483",
		gradient: "from-barbie-bg to-barbie-accent",
	},
	{
		icon: Mail,
		label: "Email Us",
		value: "barbieedollsalon@gmail.com",
		href: "mailto:barbieedollsalon@gmail.com",
		gradient: "from-barbie-accent to-barbie-text",
	},
	{
		icon: MapPin,
		label: "Visit Us",
		value:
			"Vikram Tower, Upper Nathanpur, Ring Road, Dehradun, Uttarakhand - 248001",
		href: "https://maps.google.com/?q=Vikram+Tower+upper+NATHANPUR+ring+road+Dehradun",
		gradient: "from-accent-gold to-barbie-bg",
	},
	{
		icon: Clock,
		label: "Opening Hours",
		value: ["Mon-Sun: 10:00 AM - 08:00 PM", "Tuesday: Closed"],
		gradient: "from-barbie-text to-barbie-soft",
	},
];
