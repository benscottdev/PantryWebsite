import { Platform, StyleSheet, TextStyle, ViewStyle } from "react-native";

/** Pantry+ design tokens — single source of truth for visual styling. */

export const colors = {
	bottleGreen: "#184534",
	primaryGreen: "#1F5C43",

	limeSpark: "#6DD44E",
	limeTint: "#E7F7DC",

	background: "#ECEEE8",
	surface: "#FAFCF8",

	ink: "#1A1D18",
	muted: "#5E675D",

	fine: "#257B3C",
	useSoon: "#8F6316",
	urgent: "#BD402A",
	expired: "#686D64",

	border: "rgba(94, 103, 93, 0.18)",
	divider: "#DCE4D7",

	onDark: "#FFFFFF",
} as const;
export const colors2 = {
	bottleGreen: "#152B1E",
	primaryGreen: "#1A3828",
	limeSpark: "#7CC46A",
	limeTint: "#E8F5E4",
	background: "#F3F5F0",
	surface: "#FAFCF9",
	ink: "#161A15",
	muted: "#636B5C",
	fine: "#3D9160",
	useSoon: "#B07D2A",
	urgent: "#B54535",
	expired: "#888F82",
	border: "rgba(99, 107, 92, 0.13)",
	/** Solid hairline / inset border on white cards (not a fill color). */
	divider: "#DFE6DC",
	onDark: "#FFFFFF",
} as const;

export type ExpiryTone = "fine" | "useSoon" | "urgent" | "expired";

export function expiryColor(tone: ExpiryTone): string {
	switch (tone) {
		case "fine":
			return colors.fine;
		case "useSoon":
			return colors.useSoon;
		case "urgent":
			return colors.urgent;
		case "expired":
			return colors.expired;
	}
}

export function expiryToneFromDays(days: number | null): ExpiryTone {
	if (days === null) return "fine";
	if (days < 0) return "expired";
	if (days <= 2) return "urgent";
	if (days <= 7) return "useSoon";
	return "fine";
}

export function badgeStyle(tone: ExpiryTone): { backgroundColor: string; color: string } {
	const color = expiryColor(tone);
	return {
		backgroundColor: hexAlpha(color, 0.1),
		color,
	};
}

export function hexAlpha(hex: string, alpha: number): string {
	const normalized = hex.replace("#", "");
	const r = parseInt(normalized.slice(0, 2), 16);
	const g = parseInt(normalized.slice(2, 4), 16);
	const b = parseInt(normalized.slice(4, 6), 16);
	return `rgba(${r},${g},${b},${alpha})`;
}

export const spacing = {
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32,
	screenHorizontal: 16,
	screenTop: 16,
	cardPadding: 16,
	cardGap: 8,
	sectionGap: 24,
} as const;

export const radius = {
	sm: 8,
	md: 12,
	lg: 16,
	full: 999,
} as const;

export const shadow = {
	sm: {
		shadowColor: colors.ink,
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.06,
		shadowRadius: 4,
		elevation: 2,
	},
	md: {
		shadowColor: colors.ink,
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.09,
		shadowRadius: 10,
		elevation: 3,
	},
	lg: {
		shadowColor: colors.ink,
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.12,
		shadowRadius: 18,
		elevation: 6,
	},
} as const;

export const fontFamily = {
	regular: "Manrope_400Regular",
	medium: "Manrope_500Medium",
	semiBold: "Manrope_600SemiBold",
	bold: "Manrope_700Bold",
	extraBold: "Manrope_800ExtraBold",
} as const;

export const typography = {
	display: {
		fontFamily: fontFamily.extraBold,
		fontSize: 30,
		lineHeight: 36,
		color: colors.ink,
	} satisfies TextStyle,
	heading: {
		fontFamily: fontFamily.bold,
		fontSize: 22,
		lineHeight: 28,
		color: colors.ink,
	} satisfies TextStyle,
	subhead: {
		fontFamily: fontFamily.semiBold,
		fontSize: 18,
		lineHeight: 24,
		color: colors.ink,
	} satisfies TextStyle,
	body: {
		fontFamily: fontFamily.regular,
		fontSize: 16,
		lineHeight: 22,
		color: colors.ink,
	} satisfies TextStyle,
	caption: {
		fontFamily: fontFamily.medium,
		fontSize: 13,
		lineHeight: 18,
		color: colors.muted,
	} satisfies TextStyle,
	label: {
		fontFamily: fontFamily.medium,
		fontSize: 11,
		lineHeight: 14,
		letterSpacing: 1.2,
		textTransform: "uppercase",
		color: colors.muted,
	} satisfies TextStyle,
	button: {
		fontFamily: fontFamily.semiBold,
		fontSize: 16,
		lineHeight: 20,
		color: colors.ink,
	} satisfies TextStyle,
} as const;

export const icon = {
	strokeWidth: 1.75,
	defaultSize: 22,
	smallSize: 18,
	largeSize: 28,
} as const;

export const sizes = {
	buttonHeight: 48,
	inputHeight: 48,
	tabBarHeight: 80,
	headerIcon: 40,
} as const;

export const motion = {
	enterMs: 200,
	exitMs: 160,
} as const;

/** Item icon containers — rounded square, lime tint, primary green icon. */
export const itemIcon = {
	backgroundColor: colors.limeTint,
	iconColor: colors.primaryGreen,
	borderRadius: radius.md,
} as const;

export const components = {
	screen: {
		flex: 1,
		backgroundColor: colors.background,
	} satisfies ViewStyle,
	card: {
		backgroundColor: colors.surface,
		borderRadius: radius.lg,
		padding: spacing.cardPadding,
		...shadow.md,
	} satisfies ViewStyle,
	primaryButton: {
		height: sizes.buttonHeight,
		borderRadius: radius.md,
		backgroundColor: colors.limeSpark,
		alignItems: "center",
		justifyContent: "center",
	} satisfies ViewStyle,
	secondaryButton: {
		height: sizes.buttonHeight,
		borderRadius: radius.md,
		backgroundColor: colors.surface,
		borderWidth: 1,
		borderColor: colors.bottleGreen,
		alignItems: "center",
		justifyContent: "center",
	} satisfies ViewStyle,
	heroCard: {
		backgroundColor: colors.bottleGreen,
		borderRadius: radius.lg,
		padding: spacing.cardPadding,
		...shadow.md,
	} satisfies ViewStyle,
	input: {
		height: sizes.inputHeight,
		borderRadius: radius.md,
		backgroundColor: colors.background,
		paddingHorizontal: spacing.md,
	} satisfies ViewStyle,
	chip: {
		borderRadius: radius.sm,
		paddingHorizontal: spacing.sm,
		paddingVertical: spacing.xs,
	} satisfies ViewStyle,
	badge: {
		borderRadius: radius.full,
		paddingHorizontal: 10,
		paddingVertical: 4,
	} satisfies ViewStyle,
} as const;

/** Legacy `Colors` map — keeps existing imports working while pointing at tokens. */
export const Colors = {
	background: colors.background,
	surface: colors.background,
	card: colors.surface,
	green: colors.primaryGreen,
	bottleGreen: colors.bottleGreen,
	primaryGreen: colors.primaryGreen,
	acid: colors.limeSpark,
	limeSpark: colors.limeSpark,
	limeTint: colors.limeTint,
	dark: colors.ink,
	ink: colors.ink,
	grey: colors.muted,
	muted: colors.muted,
	greyLight: colors.divider,
	border: colors.border,
	danger: colors.urgent,
	urgent: colors.urgent,
	warning: colors.useSoon,
	useSoon: colors.useSoon,
	fine: colors.fine,
	expired: colors.expired,
	cream: colors.limeTint,
	onDark: colors.onDark,
	pantryBg: colors.limeTint,
	fridgeBg: colors.limeTint,
	freezerBg: colors.limeTint,
} as const;

export type ColorToken = keyof typeof Colors;

export const ZoneColors = {
	pantry: {
		bg: colors.limeTint,
		icon: colors.primaryGreen,
		border: hexAlpha(colors.primaryGreen, 0.12),
		text: colors.primaryGreen,
	},
	fridge: {
		bg: "#DDEEF9",
		icon: "#1A6EA8",
		border: "rgba(26, 110, 168, 0.14)",
		text: "#1A6EA8",
	},
	freezer: {
		bg: "#E2DFFA",
		icon: "#4C39B5",
		border: "rgba(76, 57, 181, 0.14)",
		text: "#4C39B5",
	},
} as const;

export type ZoneName = keyof typeof ZoneColors;

/** Legacy `FontFamily` map — names reference the old Bricolage Grotesque / DM Sans pairing, but every
 *  value now resolves to Manrope so the app has a single consistent typeface. Kept as-is (rather than
 *  renamed) since it's imported by name across most screens. */
export const FontFamily = {
	BricolageExtraBold: fontFamily.extraBold,
	BricolageBold: fontFamily.bold,
	BricolageSemiBold: fontFamily.semiBold,
	DMSansRegular: fontFamily.regular,
	DMSansMedium: fontFamily.medium,
	DMSansSemiBold: fontFamily.semiBold,
} as const;

export const Typography = StyleSheet.create({
	display: typography.display,
	h1: typography.heading,
	h2: { ...typography.heading, fontSize: 20, lineHeight: 26 },
	h3: typography.subhead,
	bodyL: typography.body,
	bodyM: { ...typography.body, fontSize: 15, lineHeight: 21 },
	bodyS: typography.caption,
	label: typography.label,
	mono: { ...typography.caption, letterSpacing: 0.4 },
	button: typography.button,
});

export const Spacing = {
	screenHorizontal: spacing.screenHorizontal,
	screenTop: spacing.screenTop,
	cardPadding: spacing.cardPadding,
	cardGap: spacing.cardGap,
	sectionGap: spacing.sectionGap,
	xs: spacing.xs,
	sm: spacing.sm,
	md: spacing.md,
	lg: spacing.lg,
	xl: spacing.xl,
} as const;

export const Radius = {
	card: radius.lg,
	button: radius.md,
	input: radius.md,
	chip: radius.sm,
	iconContainer: radius.md,
	headerIcon: radius.md,
	full: radius.full,
} as const;

export const Outline = {
	card: {
		borderWidth: 0 as const,
	},
	subtle: {
		borderWidth: 1 as const,
		borderColor: colors.border,
	},
} as const;

export const Sizes = {
	buttonHeight: sizes.buttonHeight,
	inputHeight: sizes.inputHeight,
	tabBarHeight: sizes.tabBarHeight,
	iconDefault: icon.defaultSize,
	iconSmall: icon.smallSize,
	iconLarge: icon.largeSize,
	iconStrokeWidth: icon.strokeWidth,
} as const;

export const Shadow = {
	card: shadow.md,
	sm: shadow.sm,
	md: shadow.md,
	lg: shadow.lg,
} as const;
