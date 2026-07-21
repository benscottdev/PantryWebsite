// Shelf-life figures below are grounded in CSIRO's published "Refrigerated
// storage of perishable foods" guide (csiro.au/en/research/production/food/
// Refrigerating-foods), which gives expected home-fridge shelf life for:
// poultry 3 days · milk 5-7 days · cheese (hard) 1-3 months ·
// soft/semi-hard cheese 2-3 weeks · cottage/ricotta/cream cheese 10 days.
// CSIRO doesn't publish fresh-produce or bakery figures, so those (spinach,
// mushrooms, tomatoes, bananas, sourdough) use standard Australian food-safety
// guidance (Sustainability Victoria / FSANZ consumer storage advice) instead.
//
// Category keys map to icon + colour swatches defined in style.scss
// (--zone-*-bg / --zone-*-icon), mirroring the storage-zone system used
// throughout the Pantry+ app.

// Same thresholds as expiryToneFromDays() in public/pantry_ios_theme.ts,
// so every "days left" figure on the site maps to the same urgency colour
// the app itself would show.
function toneFromDays(days) {
	if (days <= 2) return "urgent";
	if (days <= 7) return "soon";
	return "fine";
}

function formatShelfLife(days) {
	if (days >= 30) {
		const months = Math.round(days / 30);
		return `${months} month${months > 1 ? "s" : ""}`;
	}
	if (days >= 14 && days % 7 === 0) {
		const weeks = days / 7;
		return `${weeks} wk${weeks > 1 ? "s" : ""}`;
	}
	return `${days} day${days > 1 ? "s" : ""}`;
}

const tickerBase = [
	{ name: "Baby spinach", price: "$3.50", days: 5, category: "produce" }, // leafy greens, 5-7 days (Sustainability Victoria)
	{ name: "Sourdough loaf", price: "$7.00", days: 4, category: "bakery" }, // crusty bread, room temp
	{ name: "Greek yoghurt", price: "$6.80", days: 10, category: "dairy" }, // CSIRO: cultured dairy ~10 days
	{ name: "Chicken thighs", price: "$8.20", days: 3, category: "meat" }, // CSIRO: poultry, 3 days
	{ name: "Tomatoes ×6", price: "$4.90", days: 5, category: "produce" }, // ripe, bench-stored
	{ name: "Cheddar block", price: "$9.50", days: 60, category: "dairy" }, // CSIRO: hard cheese, 1-3 months
	{ name: "Mushrooms 200g", price: "$3.80", days: 2, category: "produce" }, // loose mushrooms, 2-3 days
	{ name: "Milk 2L", price: "$3.10", days: 6, category: "dairy" }, // CSIRO: milk, 5-7 days
	{ name: "Haloumi", price: "$7.50", days: 21, category: "dairy" }, // CSIRO: soft/semi cheese, 2-3 weeks
	{ name: "Bananas ×5", price: "$2.90", days: 4, category: "produce" }, // room temp, before over-ripening
];

export const tickerItems = tickerBase.map((item) => ({
	...item,
	tag: formatShelfLife(item.days),
}));

// `icon` overrides the category's default glyph where lucide has a closer
// match (see components/CategoryIcon.jsx). Garlic has no real equivalent in
// the icon set, so it keeps the generic produce leaf.
const receiptBase = [
	{ name: "Chicken breast", location: "Fridge", price: 9.5, days: 3, category: "meat", icon: "drumstick" },
	{ name: "Garlic", location: "Pantry", price: 1.2, days: 30, category: "produce" },
	{ name: "Butter", location: "Fridge", price: 5.0, days: 30, category: "dairy", icon: "milk" },
	{ name: "Parsley", location: "Fridge", price: 2.5, days: 7, category: "produce", icon: "leafyGreen" },
	{ name: "Panko breadcrumbs", location: "Pantry", price: 3.2, days: 180, category: "pantry", icon: "croissant" },
	{ name: "Eggs", location: "Fridge", price: 5.5, days: 21, category: "dairy", icon: "egg" },
	{ name: "Plain flour", location: "Pantry", price: 2.0, days: 365, category: "pantry", icon: "wheat" },
];

export const receiptItems = receiptBase.map((item) => ({
	...item,
	tag: `${item.days}d`,
	variant: toneFromDays(item.days),
}));

// Mirrors the app's "Review items" flow: this batch is a slice of a bigger
// scanned receipt, so the totals/item-count intentionally cover more items
// than are rendered below.
export const receiptMeta = {
	store: "Generic Supermarket",
	date: "18th January",
	total: 74.7,
	totalItems: 18,
};

export const notifications = [
	{
		time: "7:30am",
		slot: "MORNING",
		plan: "ALL PLANS",
		planColor: "#1f5c43",
		msg: "3 things expire this week. $37.47 potentially going to waste.",
		note: "Plan the day before it runs away from you.",
	},

	{
		time: "5:30pm",
		slot: "EVENING",
		plan: "PRO",
		planColor: "#8f6316",
		msg: "Your Lean Beef Mince goes bad tomorrow. Why not make Spaghetti Bolognese and save it from the bin.",
		note: "The one everyone gets. Free tier included.",
	},
];
