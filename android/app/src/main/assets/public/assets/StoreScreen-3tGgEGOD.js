import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp } from "./index-C0L1fkAd.js";
import { n as VipAvatarFrame, t as VIP_TIER_CONFIGS } from "./VipAvatarFrame-DKM_nGO9.js";
import { n as playStoreAudio } from "./storeAudio-3aSVjyw0.js";
import { Bt as Lock, Mn as Crown, O as Tag, P as Sparkles, Qn as Check, R as SlidersVertical, on as Gift, pt as Plus, r as X, tr as Car, u as Volume2, yr as ArrowLeft } from "./vendor-icons-m0EgaBgz.js";
// src/screens/StoreScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatStorePrice(coins) {
	if (coins >= 1e7) return `${Math.round(coins / 1e6)}M`;
	if (coins >= 1e3) return `${(coins / 1e3).toLocaleString()}K`;
	return coins.toLocaleString();
}
var VIP_FRAME_ITEMS = [
	...VIP_TIER_CONFIGS.map((tier) => ({
		id: `vip_frame_${tier.tier}`,
		name: tier.name,
		category: "vip_frames",
		priceCoins: tier.priceCoins >= 1e5 ? 3e6 : tier.priceCoins >= 4e4 ? 1e6 : 3e5,
		requiredLevel: tier.requiredLevel,
		durationDays: 30,
		icon: "👑",
		vipTier: tier.tier,
		description: tier.description,
		privilege: `VIP ${tier.tier} Prestige badge, animated breathing SVG halo & anti-kick protection.`,
		soundType: "fanfare"
	})),
	{
		id: "frame_fairy_blossom",
		name: "Fairy Blossom Wreath",
		category: "vip_frames",
		priceCoins: 3e5,
		durationDays: 30,
		icon: "🌸",
		description: "Pastel blossom flowers and ribbon bow with butterflies.",
		privilege: "+5% Live Stream charisma boost & spring flower petals in chat.",
		soundType: "chime"
	},
	{
		id: "frame_golden_splendor",
		name: "Royal Crown Splendor",
		category: "vip_frames",
		priceCoins: 3e5,
		durationDays: 30,
		icon: "👑",
		description: "Imperial 24K golden crown with deep purple silk arches.",
		privilege: "Royal gold profile highlight & entrance announcement.",
		soundType: "fanfare"
	},
	{
		id: "frame_cupid_carriage",
		name: "Cupid Rose Carriage",
		category: "vip_frames",
		priceCoins: 3e5,
		durationDays: 30,
		icon: "💖",
		description: "Enchanted princess carriage woven with pink roses.",
		privilege: "Special pink romantic chat bubble & heartbeat fanfare.",
		soundType: "chime"
	},
	{
		id: "frame_golden_lion",
		name: "Golden Lion Majesty",
		category: "vip_frames",
		priceCoins: 1e6,
		durationDays: 30,
		icon: "🦁",
		description: "Sculpted solar gold lion heads with blazing sun flares.",
		privilege: "Golden lion roar on stream entry & VIP priority seat queue.",
		soundType: "dragon"
	},
	{
		id: "frame_halloween_specter",
		name: "Spooky Halloween Ghost",
		category: "vip_frames",
		priceCoins: 1e6,
		durationDays: 30,
		icon: "🎃",
		description: "Smiling pumpkins, friendly ghosts and starry witch hat.",
		privilege: "Spooky purple floating ghosts on comment.",
		soundType: "chime"
	},
	{
		id: "frame_arabian_sheik",
		name: "Arabian Royal Keffiyeh",
		category: "vip_frames",
		priceCoins: 1e6,
		durationDays: 30,
		icon: "👳‍♂️",
		description: "Regal red & white patterned royal headdress with gold agal.",
		privilege: "Elite Arabian luxury badge & gold sandstorm fanfare.",
		soundType: "fanfare"
	},
	{
		id: "frame_neon_pink_heart",
		name: "Neon Pink Heart Ribbons",
		category: "vip_frames",
		priceCoins: 1e6,
		durationDays: 30,
		icon: "💗",
		description: "Electric neon glowing heart pulses with silk angel wings.",
		privilege: "Pulsing pink neon avatar glow on live seat.",
		soundType: "chime"
	},
	{
		id: "frame_dollar_dynasty",
		name: "Billionaire Dollar Dynasty",
		category: "vip_frames",
		priceCoins: 1e6,
		durationDays: 30,
		icon: "💰",
		description: "Solid gold bar lattice with glittering diamond dollar signs.",
		privilege: "Server-wide broadcast badge & double gifting multiplier.",
		soundType: "fanfare"
	}
];
var SPECIAL_ENTRY_ITEMS = [
	{
		id: "entry_flower_bike",
		name: "Flower Ribbon Bicycle",
		category: "special_entries",
		priceCoins: 3e6,
		durationDays: 30,
		icon: "🚲",
		description: "Romantic vintage bicycle with pink rose basket and floating love balloons.",
		privilege: "Pedals across live stream screen with floating heart petals.",
		soundType: "chime"
	},
	{
		id: "entry_ghost_motorcycle",
		name: "Ghost Rider Blue Motorcycle",
		category: "special_entries",
		priceCoins: 3e6,
		durationDays: 30,
		icon: "🏍️",
		description: "Neon blue plasma flames burst as demonic ghost rider revs across the broadcast!",
		privilege: "Roaring engine exhaust sound with electric blue tire tracks.",
		soundType: "engine"
	},
	{
		id: "entry_pink_crystal_car",
		name: "Pink Bow Crystal Hypercar",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🏎️",
		description: "Dazzling rose-crystal supercar adorned with giant pink ribbon and diamond glints.",
		privilege: "Supercar drift entrance with rose gold engine roar and pink smoke.",
		soundType: "engine"
	},
	{
		id: "entry_mecha_warrior",
		name: "Celestial Mecha Armor",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🤖",
		description: "Gundam-style gold & cyan mecha warrior descends with twin particle beam swords.",
		privilege: "Cybernetic laser grid and sonic boom entry announcement.",
		soundType: "fanfare"
	},
	{
		id: "entry_balloon_airship",
		name: "Cosmic Balloon Starship",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🚀",
		description: "Pastel purple spaceship propelled by glowing heart balloons and cosmic dust.",
		privilege: "Floats across screen dropping sparkling star dust on viewers.",
		soundType: "chime"
	},
	{
		id: "entry_fairy_carriage",
		name: "Royal Pegasus Fairy Carriage",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🦄",
		description: "Crystal carriage drawn by twin winged pegasi gliding on rainbow clouds.",
		privilege: "Royal trumpet fanfare and gold confetti fireworks.",
		soundType: "fanfare"
	},
	{
		id: "entry_ice_pegasus",
		name: "Frost Winged Pegasus",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🐎",
		description: "Mythic sapphire ice pegasus galloping through cosmic blue auroras.",
		privilege: "Freezes stream border in glowing ice crystals on entry.",
		soundType: "chime"
	},
	{
		id: "entry_frost_beast",
		name: "Frost White Tiger Beast",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🐅",
		description: "Ancient glacial armored white tiger pouncing with thunderous ice claws.",
		privilege: "Subwoofer bass roar and frosty screen shockwave.",
		soundType: "dragon"
	},
	{
		id: "entry_violet_hypercar",
		name: "Radiant Violet Hypercar",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🏎️",
		description: "Futuristic hypercar sculpted from violet diamond and cosmic energy.",
		privilege: "Twin-turbo revving sound and violet lightning speed burst.",
		soundType: "engine"
	},
	{
		id: "entry_emerald_hypercar",
		name: "Emerald Racing Hypercar",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🏎️",
		description: "High-downforce aerodynamic green racecar with golden alloy rims.",
		privilege: "F1 race engine screamer audio and green smoke trail.",
		soundType: "engine"
	},
	{
		id: "entry_royal_elephant",
		name: "Royal Armored War Elephant",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🐘",
		description: "Sacred white war elephant draped in solid gold armor and royal gems.",
		privilege: "Earth-shaking golden footsteps and regal royal trumpet.",
		soundType: "fanfare"
	},
	{
		id: "entry_golden_sun_lion",
		name: "Blazing Golden Sun Lion",
		category: "special_entries",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🦁",
		description: "Celestial solar lion with mane of raging 24K gold flames.",
		privilege: "Solar flare corona explosion and room-wide golden banner.",
		soundType: "dragon"
	},
	{
		id: "entry_phoenix_wargod",
		name: "Phoenix War God",
		category: "special_entries",
		priceCoins: 1e7,
		requiredLevel: 7,
		badge: "LV7",
		durationDays: 30,
		icon: "🦅",
		description: "Ascended sun deity clad in crimson & gold phoenix armor rising from eternal flames.",
		privilege: "Rebirth resurrection animation and server-wide broadcast marquee.",
		soundType: "dragon"
	},
	{
		id: "entry_dragon_stalker",
		name: "Dragon King Stalker",
		category: "special_entries",
		priceCoins: 1e7,
		requiredLevel: 7,
		badge: "LV7",
		durationDays: 30,
		icon: "🐉",
		description: "Centaur dragon knight wielding flaming spear surrounded by imperial dragons.",
		privilege: "Dragon roar shockwave and gold coin rain effect.",
		soundType: "dragon"
	}
];
var CUSTOM_GIFT_ITEMS = [
	{
		id: "gift_diamond_ring",
		name: "Imperial Diamond Ring",
		category: "custom_gifts",
		priceCoins: 5e5,
		durationDays: 0,
		icon: "💍",
		description: "Flawless 10-carat solitaire diamond with glittering multi-facet sparkle trails.",
		privilege: "+2,500 Streamer XP & romantic diamond ring shower animation.",
		soundType: "chime"
	},
	{
		id: "gift_fairy_castle",
		name: "Fairy Tale Love Castle",
		category: "custom_gifts",
		priceCoins: 2e6,
		durationDays: 0,
		icon: "🏰",
		description: "Enchanted princess castle rising from clouds with exploding fireworks.",
		privilege: "Full-screen 3D castle takeover & 1-minute marquee banner.",
		soundType: "fanfare"
	},
	{
		id: "gift_alpha_yacht",
		name: "Alpha Gold Super Yacht",
		category: "custom_gifts",
		priceCoins: 5e6,
		durationDays: 0,
		icon: "🛥️",
		description: "Multi-deck gold luxury yacht sailing across stream with champagne popping.",
		privilege: "Global server banner & +25,000 Host Diamonds.",
		soundType: "fanfare"
	},
	{
		id: "gift_cosmic_shuttle",
		name: "Cosmic Warp Starship",
		category: "custom_gifts",
		priceCoins: 8e6,
		durationDays: 0,
		icon: "🚀",
		description: "Intergalactic star cruiser entering hyperspace with neon lightspeed streaks.",
		privilege: "Warp portal animation and server-wide notification alert.",
		soundType: "engine"
	},
	{
		id: "gift_emperor_crown",
		name: "Alpha Emperor Crown",
		category: "custom_gifts",
		priceCoins: 1e7,
		durationDays: 0,
		icon: "👑",
		description: "The supreme imperial crown of Alpha Mate adorned with 100 rubies and emeralds.",
		privilege: "Host coronation fanfare, gold confetti & 2X gift multiplier.",
		soundType: "fanfare"
	},
	{
		id: "gift_golden_heli",
		name: "Golden Attack Helicopter",
		category: "custom_gifts",
		priceCoins: 35e5,
		durationDays: 0,
		icon: "🚁",
		description: "Gold gunship helicopter hovering overhead dropping gift crates.",
		privilege: "Rotor blade sound effect & lucky coin drop for viewers.",
		soundType: "engine"
	},
	{
		id: "gift_galaxy_heart",
		name: "Galaxy Nebula Heart",
		category: "custom_gifts",
		priceCoins: 6e6,
		durationDays: 0,
		icon: "🪐",
		description: "Spinning celestial galaxy shaped into glowing heart of stars.",
		privilege: "Cosmic purple aura & +30,000 Giver Leaderboard points.",
		soundType: "chime"
	},
	{
		id: "gift_flame_dragon",
		name: "Golden Flame Dragon Roar",
		category: "custom_gifts",
		priceCoins: 12e6,
		durationDays: 0,
		icon: "🐉",
		description: "Gigantic oriental golden dragon spiraling upwards breathing lucky gold coins.",
		privilege: "Maximum tier room explosion & instant Level 50 Legend fanfare.",
		soundType: "dragon"
	},
	{
		id: "gift_rose_meteor",
		name: "Romantic Rose Meteor",
		category: "custom_gifts",
		priceCoins: 3e5,
		durationDays: 0,
		icon: "🌹",
		description: "Meteor shower of 999 crimson roses falling gracefully across stream.",
		privilege: "Cascading rose petals & sweet acoustic harp melody.",
		soundType: "chime"
	}
];
var CUSTOMIZED_GIFT_ITEMS = [
	{
		id: "customized_nameplate_banner",
		name: "Custom Nameplate Banner",
		category: "customized_gifts",
		priceCoins: 1e6,
		durationDays: 0,
		icon: "📜",
		customizable: true,
		description: "Golden parchment banner engraved with your custom message and recipient name.",
		privilege: "Displays your custom text across live room for 30 seconds.",
		soundType: "fanfare"
	},
	{
		id: "customized_photo_frame",
		name: "Personalized Photo Gift",
		category: "customized_gifts",
		priceCoins: 25e5,
		durationDays: 0,
		icon: "🖼️",
		customizable: true,
		description: "Floating 3D baroque gold frame displaying recipient photo with sparkle border.",
		privilege: "Streamer portrait showcased center screen with congratulatory audio.",
		soundType: "chime"
	},
	{
		id: "customized_voice_fanfare",
		name: "Custom Voice Audio Fanfare",
		category: "customized_gifts",
		priceCoins: 5e6,
		durationDays: 0,
		icon: "🎙️",
		customizable: true,
		description: "Plays your personalized voice shout-out directly in the live room!",
		privilege: "Direct microphone broadcast override with VIP echo effect.",
		soundType: "fanfare"
	},
	{
		id: "customized_fireworks_text",
		name: "Custom Fireworks Text",
		category: "customized_gifts",
		priceCoins: 8e6,
		durationDays: 0,
		icon: "🎆",
		customizable: true,
		description: "Massive fireworks burst into night sky spelling out your custom wording!",
		privilege: "Server-wide announcement & night sky fireworks display.",
		soundType: "fanfare"
	},
	{
		id: "customized_hall_of_fame_trophy",
		name: "Bespoke Hall of Fame Trophy",
		category: "customized_gifts",
		priceCoins: 1e7,
		durationDays: 0,
		icon: "🏆",
		customizable: true,
		description: "Solid gold winged trophy engraved with both sender & host usernames.",
		privilege: "Permanent record added to the room Hall of Fame showcase.",
		soundType: "fanfare"
	},
	{
		id: "customized_engraved_ring",
		name: "Engraved Diamond Ring",
		category: "customized_gifts",
		priceCoins: 15e6,
		durationDays: 0,
		icon: "💎",
		customizable: true,
		description: "Platinum diamond ring laser-engraved with your mutual anniversary date or initials.",
		privilege: "Mutual VIP Couple Badge attached to both profiles.",
		soundType: "chime"
	}
];
var TAG_ITEMS = [
	{
		id: "tag_alpha_king",
		name: "Alpha King",
		category: "tags",
		priceCoins: 3e6,
		durationDays: 30,
		icon: "👑",
		badge: "LEGEND",
		description: "The golden crown title tag displayed alongside your name in chat and profile.",
		privilege: "Golden glowing nameplate & royal entrance audio fanfare.",
		soundType: "fanfare"
	},
	{
		id: "tag_top_giver",
		name: "Top Giver",
		category: "tags",
		priceCoins: 2e6,
		durationDays: 30,
		icon: "💎",
		badge: "POPULAR",
		description: "Sparkling diamond badge signifying top session supporter status.",
		privilege: "Diamond glow border in live comments & priority gift drawer.",
		soundType: "chime"
	},
	{
		id: "tag_super_star",
		name: "Super Star",
		category: "tags",
		priceCoins: 15e5,
		durationDays: 30,
		icon: "🌟",
		description: "Pulsing neon star badge for glamorous streamers and celebrities.",
		privilege: "Neon star particles accompany every message you send.",
		soundType: "chime"
	},
	{
		id: "tag_guardian_angel",
		name: "Guardian Angel",
		category: "tags",
		priceCoins: 1e6,
		durationDays: 30,
		icon: "🛡️",
		description: "Golden winged shield badge worn by trusted room protectors.",
		privilege: "Shield badge next to username in chat & party seats.",
		soundType: "fanfare"
	},
	{
		id: "tag_trendsetter",
		name: "Trendsetter",
		category: "tags",
		priceCoins: 8e5,
		durationDays: 30,
		icon: "🔥",
		description: "Blazing flame badge indicating viral social status.",
		privilege: "Animated flame icon beside your live screen avatar.",
		soundType: "dragon"
	},
	{
		id: "tag_heartthrob",
		name: "Heartthrob",
		category: "tags",
		priceCoins: 12e5,
		durationDays: 30,
		icon: "💖",
		description: "Sweet glowing pink heart badge loved by popular room hosts.",
		privilege: "Pink name highlight in room viewer list.",
		soundType: "chime"
	},
	{
		id: "tag_lightning_god",
		name: "Lightning God",
		category: "tags",
		priceCoins: 25e5,
		durationDays: 30,
		icon: "⚡",
		description: "Electric blue thunderbolt badge of raw power and speed.",
		privilege: "Electric lightning spark animation on profile header.",
		soundType: "engine"
	},
	{
		id: "tag_dragon_master",
		name: "Dragon Master",
		category: "tags",
		priceCoins: 5e6,
		durationDays: 30,
		icon: "🐉",
		description: "Imperial dragon crest awarded to legendary commanders.",
		privilege: "Dragon roar fanfare on stream entry.",
		soundType: "dragon"
	},
	{
		id: "tag_billionaire",
		name: "Billionaire Club",
		category: "tags",
		priceCoins: 1e7,
		durationDays: 30,
		icon: "🎩",
		badge: "ROYAL",
		description: "Exclusive black & gold luxury top hat title badge for elite patrons.",
		privilege: "Golden yacht chat badge & personal account priority.",
		soundType: "fanfare"
	}
];
var ALL_STORE_ITEMS = [
	...VIP_FRAME_ITEMS,
	...SPECIAL_ENTRY_ITEMS,
	...CUSTOM_GIFT_ITEMS,
	...CUSTOMIZED_GIFT_ITEMS,
	...TAG_ITEMS
];
function chunkArray(arr, size = 3) {
	const chunks = [];
	for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
	return chunks;
}
var StoreScreen = () => {
	const { currentUser, coins, updateUserProfile, setCurrentScreen } = useApp();
	const [activeTab, setActiveTab] = (0, import_react.useState)("vip_frames");
	const [selectedItemForModal, setSelectedItemForModal] = (0, import_react.useState)(null);
	const [showBackpackModal, setShowBackpackModal] = (0, import_react.useState)(false);
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const [ownedItemIds, setOwnedItemIds] = (0, import_react.useState)([
		"vip_frame_1",
		"entry_flower_bike",
		"tag_heartthrob"
	]);
	const [equippedFrameId, setEquippedFrameId] = (0, import_react.useState)(currentUser.vipTier > 0 ? `vip_frame_${currentUser.vipTier}` : "vip_frame_1");
	const [equippedEntryId, setEquippedEntryId] = (0, import_react.useState)(currentUser.entranceAnimation || "entry_flower_bike");
	const [equippedTagId, setEquippedTagId] = (0, import_react.useState)("tag_alpha_king");
	const triggerToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 3e3);
	};
	const isItemOwned = (item) => {
		if (item.category === "vip_frames" && item.vipTier !== void 0) return currentUser.vipTier >= item.vipTier || ownedItemIds.includes(item.id);
		return ownedItemIds.includes(item.id);
	};
	const isItemEquipped = (item) => {
		if (item.category === "vip_frames") return equippedFrameId === item.id || item.vipTier !== void 0 && currentUser.vipTier === item.vipTier;
		if (item.category === "special_entries") return equippedEntryId === item.id;
		if (item.category === "tags") return equippedTagId === item.id;
		return false;
	};
	const handleBuyOrEquip = (item) => {
		const owned = isItemOwned(item);
		if (isItemEquipped(item)) {
			triggerToast(`${item.name} is already equipped! ✨`);
			playStoreAudio("equip");
			return;
		}
		if (owned) {
			if (item.category === "vip_frames") {
				setEquippedFrameId(item.id);
				if (item.vipTier !== void 0) updateUserProfile({
					vipTier: item.vipTier,
					vipFrame: item.id
				});
			} else if (item.category === "special_entries") {
				setEquippedEntryId(item.id);
				updateUserProfile({ entranceAnimation: item.id });
			} else if (item.category === "tags") setEquippedTagId(item.id);
			playStoreAudio(item.soundType || "equip");
			triggerToast(`Equipped ${item.name}! 🌟`);
			setSelectedItemForModal(null);
			return;
		}
		if (item.requiredLevel && currentUser.level < item.requiredLevel) {
			triggerToast(`Requires Level ${item.requiredLevel}! Current: Lv.${currentUser.level}`);
			return;
		}
		if (coins < item.priceCoins) {
			triggerToast(`Not enough coins! You need ${formatStorePrice(item.priceCoins)} 💰`);
			return;
		}
		const newCoins = coins - item.priceCoins;
		setOwnedItemIds((prev) => [...prev, item.id]);
		if (item.category === "vip_frames") {
			setEquippedFrameId(item.id);
			updateUserProfile({
				coins: newCoins,
				vipTier: item.vipTier !== void 0 ? item.vipTier : currentUser.vipTier,
				vipFrame: item.id
			});
		} else if (item.category === "special_entries") {
			setEquippedEntryId(item.id);
			updateUserProfile({
				coins: newCoins,
				entranceAnimation: item.id
			});
		} else if (item.category === "tags") {
			setEquippedTagId(item.id);
			updateUserProfile({ coins: newCoins });
		} else updateUserProfile({ coins: newCoins });
		playStoreAudio("coin");
		setTimeout(() => {
			playStoreAudio(item.soundType || "fanfare");
		}, 200);
		triggerToast(`Congratulations! Purchased & Equipped ${item.name}! 🎉`);
		setSelectedItemForModal(null);
	};
	const currentCatalogItems = {
		vip_frames: VIP_FRAME_ITEMS,
		special_entries: SPECIAL_ENTRY_ITEMS,
		custom_gifts: CUSTOM_GIFT_ITEMS,
		customized_gifts: CUSTOMIZED_GIFT_ITEMS,
		tags: TAG_ITEMS
	}[activeTab];
	const itemRows = chunkArray(currentCatalogItems, 3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full pb-20 bg-[#160B05] text-white overflow-y-auto overscroll-contain select-none",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-14 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#3B1905]/95 border-2 border-amber-400 text-amber-100 text-xs font-black shadow-2xl backdrop-blur-xl flex items-center gap-2 animate-bounce",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-40 w-full bg-[#201007] border-b border-black/40 shadow-xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-3 pt-2.5 pb-1.5 flex items-center justify-between",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setCurrentScreen("home"),
								className: "w-10 h-10 rounded-full bg-gradient-to-b from-[#8C5523] via-[#5C3214] to-[#3E210D] border-2 border-[#D97706]/70 shadow-lg flex items-center justify-center text-amber-100 hover:brightness-125 active:scale-90 transition-all cursor-pointer",
								title: "Back to Home",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5 text-amber-200" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setCurrentScreen("wallet"),
								className: "flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#3E210D] to-[#2B1507] border border-amber-400/50 text-amber-300 text-xs font-black shadow-md hover:brightness-110 cursor-pointer active:scale-95 transition-all",
								title: "Recharge Coins",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm",
										children: "🪙"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: coins.toLocaleString() }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-3.5 h-3.5 rounded-full bg-amber-400 text-black flex items-center justify-center font-black text-[10px] ml-0.5",
										children: "+"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setShowBackpackModal(true),
								className: "w-10 h-10 rounded-full bg-gradient-to-b from-[#8C5523] via-[#5C3214] to-[#3E210D] border-2 border-[#D97706]/70 shadow-lg flex items-center justify-center text-amber-200 hover:brightness-125 active:scale-90 transition-all cursor-pointer relative",
								title: "My Bag / Inventory",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl",
									children: "🎒"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 text-black text-[9px] font-black flex items-center justify-center border border-white",
									children: ownedItemIds.length
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative flex justify-center -mt-1 px-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative px-8 py-2 rounded-2xl bg-gradient-to-b from-[#7A3E15] via-[#592B0D] to-[#3B1905] border-2 border-[#D97706] shadow-[0_6px_14px_rgba(0,0,0,0.85)] flex items-center justify-center min-w-[210px] sm:min-w-[260px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -left-3 text-lg select-none",
									children: "🌿"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -right-3 text-lg select-none scale-x-[-1]",
									children: "🌿"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1.5 left-2 w-2 h-2 rounded-full bg-amber-300 border border-[#78350F] shadow-inner" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1.5 right-2 w-2 h-2 rounded-full bg-amber-300 border border-[#78350F] shadow-inner" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1.5 left-2 w-2 h-2 rounded-full bg-amber-300 border border-[#78350F] shadow-inner" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-1.5 right-2 w-2 h-2 rounded-full bg-amber-300 border border-[#78350F] shadow-inner" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl sm:text-3xl font-black tracking-widest text-[#FFFBEB] uppercase",
									style: { textShadow: "0 2px 0 #D97706, 0 3px 0 #92400E, 0 4px 1px #451A03, 0 0 10px rgba(251,191,36,0.5)" },
									children: "STORE"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full -mt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex w-full overflow-hidden",
							children: [
								0,
								1,
								2,
								3,
								4,
								5,
								6,
								7,
								8,
								9,
								10,
								11,
								12,
								13,
								14,
								15
							].map((idx) => {
								const isOrange = idx % 2 === 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `flex-1 h-5 sm:h-6 rounded-b-xl shadow-md ${isOrange ? "bg-gradient-to-b from-[#EA580C] via-[#C2410C] to-[#9A3412]" : "bg-gradient-to-b from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]"}`,
									style: { filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.6))" }
								}, idx);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-3 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none -mt-0.5" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-2 py-1.5 bg-[#251208]/95 border-b border-[#D97706]/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none pb-0.5 justify-start sm:justify-center",
							children: [
								{
									id: "vip_frames",
									label: "VIP Frames",
									enLabel: "Portrait Frame",
									icon: Crown
								},
								{
									id: "special_entries",
									label: "Special Entries",
									enLabel: "Entrance Effect",
									icon: Car
								},
								{
									id: "custom_gifts",
									label: "Custom Gifts",
									enLabel: "Custom Gifts",
									icon: Gift
								},
								{
									id: "customized_gifts",
									label: "Customized Gifts",
									enLabel: "Customized",
									icon: SlidersVertical
								},
								{
									id: "tags",
									label: "Tags & Badges",
									enLabel: "Tags & Badges",
									icon: Tag
								}
							].map((tab) => {
								const isActive = activeTab === tab.id;
								const Icon = tab.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setActiveTab(tab.id);
										playStoreAudio("equip");
									},
									className: `flex flex-col items-center px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all cursor-pointer shrink-0 ${isActive ? "text-[#FDE047] scale-105 border-b-2 border-[#FDE047] shadow-[0_4px_12px_rgba(250,204,21,0.25)]" : "text-amber-200/60 hover:text-amber-100 hover:bg-white/5"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-3.5 h-3.5 ${isActive ? "text-[#FDE047]" : "text-amber-300/60"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[12px] sm:text-xs font-black",
											children: tab.label
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-semibold opacity-75",
										children: tab.enLabel
									})]
								}, tab.id);
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative px-2 sm:px-4 py-3 min-h-[70vh]",
				style: {
					backgroundColor: "#1E0E06",
					backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 1px, transparent 1px, transparent 60px)"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: itemRows.map((row, rowIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-3 gap-2 sm:gap-3.5 z-10 relative",
							children: row.map((item) => {
								const isOwned = isItemOwned(item);
								const isEquipped = isItemEquipped(item);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedItemForModal(item),
									className: "group relative flex flex-col items-center justify-between rounded-2xl bg-black/45 backdrop-blur-xs p-2 sm:p-2.5 border border-[#D97706]/20 hover:border-amber-400/70 shadow-inner min-h-[155px] sm:min-h-[175px] transition-all active:scale-95 cursor-pointer",
									children: [
										item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-1 right-1 px-1.5 py-0.2 rounded-md bg-gradient-to-r from-amber-600 to-orange-500 text-white font-black text-[9px] shadow-sm z-20",
											children: item.badge
										}),
										!item.badge && item.requiredLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute top-1 right-1 px-1.5 py-0.2 rounded-md bg-[#2A1408] border border-amber-500/40 text-amber-300 font-bold text-[8.5px] z-20 flex items-center gap-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-2 h-2" }),
												" Lv.",
												item.requiredLevel
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full flex-1 flex items-center justify-center py-1",
											children: item.category === "vip_frames" && item.vipTier !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "transform scale-90 sm:scale-100",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
													avatarUrl: currentUser.avatar,
													vipTier: item.vipTier,
													size: "md",
													showCrownBadge: false
												})
											}) : item.category === "vip_frames" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-13 h-13 sm:w-15 sm:h-15 rounded-full p-1 bg-gradient-to-tr from-amber-500/30 via-pink-500/30 to-purple-500/30 border border-amber-400/50 flex items-center justify-center text-2xl animate-vip-breathe",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.icon })
											}) : item.category === "special_entries" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative flex flex-col items-center justify-center group-hover:scale-110 transition-transform",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-3xl sm:text-4xl filter drop-shadow-[0_4px_8px_rgba(251,191,36,0.4)]",
													children: item.icon
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-10 h-1.5 bg-black/40 rounded-full blur-xs mt-1" })]
											}) : item.category === "custom_gifts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-col items-center justify-center group-hover:scale-110 transition-transform",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-3xl sm:text-4xl drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]",
													children: item.icon
												})
											}) : item.category === "customized_gifts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-col items-center justify-center group-hover:scale-110 transition-transform",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-3xl sm:text-4xl drop-shadow-[0_0_12px_rgba(236,72,153,0.6)]",
													children: item.icon
												})
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-center justify-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl mb-1",
													children: item.icon
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-300 text-black font-black text-[9px] shadow-sm",
													children: item.name
												})]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] sm:text-[11px] font-black text-amber-100 text-center truncate max-w-full my-1",
											children: item.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full flex justify-center -mb-3 z-30",
											children: isEquipped ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "px-2.5 py-0.8 rounded-full bg-emerald-500 border border-emerald-300 text-black font-black text-[9.5px] sm:text-[10.5px] shadow-md flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 stroke-[3]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EQUIPPED" })]
											}) : isOwned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "px-3 py-0.8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-[9.5px] sm:text-[10.5px] shadow-md hover:brightness-110",
												children: "EQUIP"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "px-2.5 py-0.8 rounded-full bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400 text-black font-black text-[9.5px] sm:text-[10.5px] shadow-md flex items-center gap-1 hover:brightness-110",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs",
													children: "🪙"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatStorePrice(item.priceCoins) })]
											})
										})
									]
								}, item.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full mt-1.5 mb-5 pointer-events-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-1 bg-gradient-to-r from-[#D97706]/20 via-[#F59E0B]/75 to-[#D97706]/20" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-3 sm:h-3.5 bg-gradient-to-b from-[#6B3714] via-[#4A240A] to-[#2D1505] border-t border-[#D97706]/60 border-b border-black/90 shadow-[0_8px_16px_rgba(0,0,0,0.95)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-3 bg-gradient-to-b from-black/80 to-transparent" })
							]
						})]
					}, rowIdx))
				})
			}),
			selectedItemForModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-[#2D1507] via-[#1E0D04] to-[#140802] border-2 border-[#D97706] shadow-2xl overflow-hidden p-5 text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSelectedItemForModal(null),
							className: "absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center mb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30",
								children: selectedItemForModal.category.replace("_", " ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-black text-white mt-1",
								children: selectedItemForModal.name
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative my-3 p-4 rounded-2xl bg-black/50 border border-amber-500/20 flex flex-col items-center justify-center min-h-[130px]",
							children: [selectedItemForModal.category === "vip_frames" && selectedItemForModal.vipTier !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VipAvatarFrame, {
								avatarUrl: currentUser.avatar,
								vipTier: selectedItemForModal.vipTier,
								size: "xl",
								showCrownBadge: true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col items-center animate-bounce",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-5xl drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]",
									children: selectedItemForModal.icon
								})
							}), selectedItemForModal.soundType && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => playStoreAudio(selectedItemForModal.soundType || "fanfare"),
								className: "mt-3 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold flex items-center gap-1 hover:bg-amber-500/30 cursor-pointer active:scale-95 transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Test Sound Effect" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 text-xs text-zinc-300 mb-4 bg-white/5 p-3 rounded-xl border border-white/5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "leading-snug text-amber-100/90",
									children: selectedItemForModal.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1 border-t border-white/10 flex items-start gap-1.5 text-[11px] text-amber-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedItemForModal.privilege })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[10px] text-zinc-400 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Validity: ", selectedItemForModal.durationDays ? `${selectedItemForModal.durationDays} Days` : "Permanent"] }), selectedItemForModal.requiredLevel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-amber-400 font-bold",
										children: ["Unlocks at Level ", selectedItemForModal.requiredLevel]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pt-2 border-t border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-zinc-400",
									children: "Price"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-base font-black text-amber-300 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🪙" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatStorePrice(selectedItemForModal.priceCoins) })]
								})]
							}), isItemEquipped(selectedItemForModal) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								disabled: true,
								className: "px-5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-black text-xs flex items-center gap-1 cursor-default",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EQUIPPED" })]
							}) : isItemOwned(selectedItemForModal) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleBuyOrEquip(selectedItemForModal),
								className: "px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-black text-xs shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer",
								children: "EQUIP FREE"
							}) : coins < selectedItemForModal.priceCoins ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setSelectedItemForModal(null);
									setCurrentScreen("wallet");
								},
								className: "px-4 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-500 text-white font-black text-xs shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recharge Coins" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleBuyOrEquip(selectedItemForModal),
								className: "px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 text-black font-black text-xs shadow-lg shadow-amber-500/30 hover:brightness-110 active:scale-95 transition-all cursor-pointer",
								children: "BUY NOW"
							})]
						})
					]
				})
			}),
			showBackpackModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-md rounded-3xl bg-gradient-to-b from-[#2D1507] via-[#1E0D04] to-[#120702] border-2 border-[#D97706] shadow-2xl overflow-hidden p-4 sm:p-5 text-white flex flex-col max-h-[85vh]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-amber-500/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-2xl",
								children: "🎒"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-black text-white",
								children: "My Backpack"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-zinc-400",
								children: "Owned VIP Frames, Entries, Gifts & Tags"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowBackpackModal(false),
							className: "w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto py-3 space-y-2",
						children: ownedItemIds.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center py-8 text-zinc-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs",
								children: "Your bag is empty!"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] mt-1",
								children: "Explore the Store shelves above to purchase exclusive items."
							})]
						}) : ALL_STORE_ITEMS.filter((item) => isItemOwned(item)).map((item) => {
							const isEquipped = isItemEquipped(item);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-2.5 rounded-2xl bg-black/40 border border-amber-500/20 hover:border-amber-400/40 transition-all",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-xl shrink-0",
										children: item.icon
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-black text-white",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] text-amber-300 capitalize",
										children: item.category.replace("_", " ")
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => handleBuyOrEquip(item),
									className: `px-3 py-1 rounded-xl text-[10px] font-black cursor-pointer transition-all ${isEquipped ? "bg-emerald-500/25 border border-emerald-400 text-emerald-300" : "bg-gradient-to-r from-amber-500 to-amber-300 text-black hover:brightness-110"}`,
									children: isEquipped ? "EQUIPPED" : "EQUIP"
								})]
							}, item.id);
						})
					})]
				})
			})
		]
	});
};
export { StoreScreen };
