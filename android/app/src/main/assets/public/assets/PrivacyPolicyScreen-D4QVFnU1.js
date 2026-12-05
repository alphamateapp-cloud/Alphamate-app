import "./rolldown-runtime-DQp2zzRu.js";
import { Et as Mail, V as ShieldCheck, nn as FileText, or as require_react, qt as Globe, tr as ArrowLeft } from "./vendor-icons-r8jka7Vp.js";
import { n as useApp } from "./AppContext-BwprPxnh.js";
import { j as AlphaMateLogo } from "./index-D-6A3Yep.js";
import { r as require_jsx_runtime } from "./vendor-motion-Doj-B-Cr.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var EFFECTIVE_DATE = "November 14, 2026";
var PrivacyPolicyScreen = () => {
	const { navigateBack, setCurrentScreen, customLogoUrl } = useApp();
	const sections = [
		{
			id: "introduction",
			number: 1,
			title: "Introduction",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Welcome to ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Alpha Mate" }),
					" (“Alpha Mate,” “we,” “our,” or “us”), accessible on the web at",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#D8B4FE] font-medium",
						children: "https://alphamate.app"
					}),
					" and through the Alpha Mate Android application (",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "text-purple-200",
						children: "com.alphamate.live"
					}),
					")."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alpha Mate is a live-streaming, multi-seat voice party room, short video (“Moments” / Reels), and real-time social messaging platform. This Privacy Policy explains how we collect, use, store, transmit, and protect information based strictly on the actual systems implemented in the Alpha Mate application." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "By creating an account, signing in, or using Alpha Mate, you acknowledge the practices described in this Privacy Policy." })
			] })
		},
		{
			id: "information-we-collect",
			number: 2,
			title: "Information We Collect",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Depending on how you use Alpha Mate, we collect and process the following categories of information:" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "list-disc pl-5 space-y-1.5 text-zinc-300",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Account & Authentication Information:" }), " Email address, authentication provider details, and Firebase unique user identifier (UID)."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Profile Information:" }), " Display name, username, unique Alpha Mate ID, profile avatar URL, bio, date of birth (collected during email sign-up), VIP tier, level/XP progress, social counts, and optional agency/host affiliation tags."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "User-Generated Content:" }), " Short videos (Moments/Reels), titles, descriptions, tags, comments, direct/group chat messages, chat media attachments (images, audio, video, documents), stories, and party room cover images."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Live Streaming & Party Room Data:" }), " Room titles, categories, announcements, seat assignments, real-time audio/video WebRTC streams and signaling metadata, active viewer lists, live chat messages, heart/reaction events, and moderation states (mute, kick, block)."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Coins, Diamonds & Transaction Records:" }), " In-app Coin and Diamond balances, gift sending/receiving records, VIP purchases, Diamond-to-Coin swap logs, and withdrawal request submissions."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Device & Technical Information:" }), " Push notification tokens (FCM), platform identifier, last active timestamp, browser/device local storage preferences, and system permissions you grant on your device (such as camera, microphone, media storage, and notifications)."] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-zinc-400",
					children: [
						"Alpha Mate does ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "not" }),
						" request or collect GPS/precise device location, device address book contacts, or third-party advertising identifiers (such as AdMob)."
					]
				})
			] })
		},
		{
			id: "account-registration",
			number: 3,
			title: "Account Registration and Authentication",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Alpha Mate uses ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Firebase Authentication" }),
					" (provided by Google) to register users and manage verified sessions via:"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "list-disc pl-5 space-y-1.5 text-zinc-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Google (Gmail) Sign-In:" }), " Uses Firebase Google OAuth authentication. Google supplies your verified email address, display name, and profile photo URL, along with a Firebase UID."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Email & Password Sign-Up:" }), " Collects your full name/display name, unique username, email address, date of birth (verified to confirm you are at least 18 years old), selected avatar, and password. Firebase sends a verification email before your account can enter protected app features, and handles password reset emails."] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Passwords are processed directly by Firebase Authentication and are stripped before any profile record is saved to our Cloud Firestore database. Apple Sign-In is currently labeled “Coming Soon” and is not active." })
			] })
		},
		{
			id: "user-profile-information",
			number: 4,
			title: "User Profile Information",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Your profile record is stored in Google ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cloud Firestore" }),
				" under the",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					className: "text-purple-200",
					children: "users"
				}),
				" collection. Fields stored may include your unique ID (e.g.,",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					className: "text-purple-200",
					children: "AM_XXXXXX"
				}),
				"), username, display name, email address, avatar URL, bio, date of birth (when provided during email sign-up), verification status, level, XP, VIP tier, active profile frame or honor title, follower/following/like counts, Coin and Diamond balances, push notification metadata, and optional host/coin-agency membership details."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Public profile details (such as your display name, username, unique ID, avatar, bio, level, and VIP badge) are visible to other Alpha Mate users when you interact, host rooms, post Reels, or appear in leaderboards." })] })
		},
		{
			id: "user-generated-content",
			number: 5,
			title: "User-Generated Content",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "When you upload or send content on Alpha Mate, it is processed as follows:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc pl-5 space-y-1.5 text-zinc-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Moments / Reels Videos:" }),
						" Video files uploaded to Reels are stored in",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cloudflare R2" }),
						" (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "media.alphamate.app"
						}),
						") via our Cloudflare Workers media API. Reel metadata (title, description, tags, music title, view/like counts, and creator details) and Reel comments are stored in Cloud Firestore (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "reels"
						}),
						" ",
						"and ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "comments"
						}),
						"). Deleting a Reel removes both its video object from Cloudflare R2 and its Firestore document."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Chat Messages & Media:" }),
						" Direct and group conversations, text messages, chat requests, and group invitations are stored in Cloud Firestore (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "chats"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "chatRequests"
						}),
						", ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "groupInvites"
						}),
						"). Files shared in chat (images, video, audio, or PDF/text files up to 50 MB) are uploaded to",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Firebase Storage" }),
						" (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "chatMedia/..."
						}),
						")."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Room Cover Images & Stories:" }),
						" Party room cover images (images up to 5 MB) are stored in Firebase Storage (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "partyRoomCovers/..."
						}),
						"). Personal stories created in the client may also be cached locally in your browser/device storage."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Blocked Users:" }),
						" When you block another user, that block record is saved in your",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "users/{uid}/blockedUsers"
						}),
						" Firestore subcollection."
					] })
				]
			})] })
		},
		{
			id: "live-streaming-party",
			number: 6,
			title: "Live Streaming and Party Room Information",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "To power real-time Solo Live video broadcasts, PK battles, and 4-seat or 8-seat Voice Party Rooms, Alpha Mate processes:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc pl-5 space-y-1.5 text-zinc-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Room & Presence State:" }),
						" Room titles, categories, announcements, host profile, seat occupancy, microphone mute/speaking indicators, viewer lists, room chat messages, heart reactions, and online presence records stored in Cloud Firestore and synchronized in real time via our WebSocket service (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "https://api.alphamate.app/ws"
						}),
						")."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Real-Time Audio & Video Transmission:" }),
						" Microphone audio and camera video captured from your device are transmitted through WebRTC using ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cloudflare Realtime SFU & TURN/STUN" }),
						" ",
						"(",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "rtc.live.cloudflare.com"
						}),
						") and authenticated session APIs on our backend server (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "https://api.alphamate.app"
						}),
						"). Audio and video streams are relayed live so participants can see and hear each other in real time; our backend server does not store or archive live voice/video recordings by default."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Automated Stream Cleanup:" }),
						" A scheduled Firebase Cloud Function (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "cleanupStaleLiveStreams"
						}),
						") runs periodically to deactivate timed-out live streams and remove expired ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "liveStreams"
						}),
						" session documents."
					] })
				]
			})] })
		},
		{
			id: "coins-diamonds-transactions",
			number: 7,
			title: "Coins, Diamonds and Transaction Information",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alpha Mate tracks virtual Coins, Diamonds, held Diamonds (pending review), VIP tier upgrades, virtual gift transfers, Diamond-to-Coin conversions, and withdrawal request records." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "When you submit a Diamond withdrawal request in the Wallet screen, the application records the requested USD amount, estimated PKR reference value, chosen payout method (JazzCash, EasyPaisa, Bank, or USDT), account title / beneficiary name, account number / IBAN / wallet address, and optional bank name or branch city." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-zinc-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Current Implementation Notice:" }), " Wallet recharges and withdrawal submissions in this version of the application are recorded in-app (client state and local storage / Firestore profile balances) for platform accounting and administrative review. Alpha Mate does not currently connect to a live external card-processing or payment-gateway API on its backend server, and does not collect or store raw credit card numbers or banking PINs."]
				})
			] })
		},
		{
			id: "device-technical-info",
			number: 8,
			title: "Device and Technical Information",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We collect or access the following device and technical data strictly to operate core app features:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc pl-5 space-y-1.5 text-zinc-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Push Notifications (FCM):" }),
						" On Android and supported browsers, Firebase Cloud Messaging generates a device token (",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "pushNotificationToken"
						}),
						") along with your platform name and last active timestamp, stored on your user document to deliver live stream, party, reward, and chat alerts."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Device Permissions (Android):" }),
						" The Android app declares",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "CAMERA"
						}),
						", ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "RECORD_AUDIO"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "MODIFY_AUDIO_SETTINGS"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "POST_NOTIFICATIONS"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "INTERNET"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "ACCESS_NETWORK_STATE"
						}),
						", media/storage read permissions for selecting images, videos, or audio files, ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "VIBRATE"
						}),
						", and",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "WAKE_LOCK"
						}),
						". Camera and microphone are only accessed when you start or join a broadcast or voice seat."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Local App & Browser Storage:" }),
						" We use ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "localStorage"
						}),
						" ",
						"and ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "text-purple-200",
							children: "sessionStorage"
						}),
						" to maintain active session continuity, preferences, daily check-in status, custom logo assets, and push notification token caching."
					] })
				]
			})] })
		},
		{
			id: "how-we-use-information",
			number: 9,
			title: "How We Use Information",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc pl-5 space-y-1.5 text-zinc-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Create, authenticate, and maintain verified user accounts and keep signed-in sessions active." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Display your profile, level, VIP status, followers, and social badges across the app." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Deliver real-time Solo Live broadcasts, PK battles, 4-seat/8-seat Party Voice Rooms, Reels, and Chat." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Process in-app virtual gift transfers, Coins, Diamonds, rewards, and withdrawal request workflows." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Send push notifications for live broadcasts, messages, invitations, and account activity." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Moderate rooms, investigate misuse, prevent fraud or unauthorized transactions, and enforce our Terms." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Respond to user support, account deletion, and account recovery inquiries." })
				]
			})
		},
		{
			id: "data-storage-security",
			number: 10,
			title: "Data Storage and Security",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Application data is stored and transmitted using Google ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Firebase" }),
					" (Authentication, Cloud Firestore, Firebase Storage), ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cloudflare R2" }),
					" (Reels videos),",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cloudflare Realtime" }),
					" (WebRTC media transport), and our backend API/WebSocket server hosted on ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Railway" }),
					" (",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
						className: "text-purple-200",
						children: "api.alphamate.app"
					}),
					")."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Communications with our backend API, Firebase, and Cloudflare services use encrypted HTTPS/WSS transport, and protected live SFU/media endpoints verify Firebase ID tokens via Google Identity Toolkit. Read-only administrative monitoring endpoints on the backend are restricted to authorized administrator emails." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "While we apply Firestore security rules, Storage access rules, and token verification controls, no method of electronic transmission or cloud storage is completely immune from security risk." })
			] })
		},
		{
			id: "third-party-services",
			number: 11,
			title: "Third-Party Services",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alpha Mate integrates only the following third-party infrastructure providers to run the application:" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "list-disc pl-5 space-y-1.5 text-zinc-300",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Google Firebase & Google Identity Services:" }), " Authentication, Google Sign-In, Cloud Firestore database, Firebase Storage, Cloud Functions, and Firebase Cloud Messaging (FCM)."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cloudflare:" }), " Cloudflare R2 object storage, Cloudflare Workers media API, and Cloudflare Realtime SFU & TURN/STUN servers for live audio/video streams."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Railway:" }),
							" Cloud hosting for our Express API and WebSocket real-time signaling server (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "text-purple-200",
								children: "api.alphamate.app"
							}),
							")."
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Alpha Mate does ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "not" }),
					" currently integrate third-party advertising SDKs or third-party cross-app tracking/analytics SDKs."
				] })
			] })
		},
		{
			id: "data-sharing-disclosure",
			number: 12,
			title: "Data Sharing and Disclosure",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We do not sell your personal information to advertisers or data brokers. Information is shared only:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "list-disc pl-5 space-y-1.5 text-zinc-300",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "With Other Alpha Mate Users:" }), " Your public profile, live broadcasts, party seat presence, public Reels, comments, and room chat messages are visible to users participating in those spaces."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "With Infrastructure Providers:" }), " Strictly with Google Firebase, Cloudflare, and Railway to operate authentication, storage, real-time messaging, and live audio/video transport."] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "For Legal Compliance & Safety:" }), " When required to comply with applicable law, valid legal process, or to investigate fraud, abuse, safety risks, or violations of our Terms & Conditions."] })
				]
			})] })
		},
		{
			id: "account-deletion",
			number: 13,
			title: "Account Deletion",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"You may manage account deactivation or permanent deletion directly inside the app under",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Delete or Deactivate Account" }),
					", or through our official web deletion page at",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setCurrentScreen("delete_account"),
						className: "text-[#D8B4FE] underline font-semibold cursor-pointer",
						children: "https://alphamate.app/delete-account"
					}),
					", or by contacting",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "mailto:support@alphamate.app",
						className: "text-[#D8B4FE] underline font-semibold",
						children: "support@alphamate.app"
					}),
					"."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "list-disc pl-5 space-y-1.5 text-zinc-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Temporary Deactivation (No Time Limit):" }), " If you choose temporary deactivation, your account access is paused and you are signed out, while your profile, Coins, Diamonds, VIP tier, and history remain safely preserved and are never permanently deleted."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Permanent Deletion (Email OTP + 15-Day Official Queue):" }),
						" Permanent deletion requires verifying a 6-digit one-time password (OTP) sent to your registered email address. Once verified, your request enters our official ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "15-day pending deletion queue" }),
						", and upon completion after 15 days without recovery, your Firebase Authentication credentials, profile data, and presence records are permanently removed."
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-zinc-400",
					children: "Infrastructure-level backups, server logs, or records required for fraud prevention or legal compliance remain subject to the underlying cloud provider's standard retention cycles and applicable law."
				})
			] })
		},
		{
			id: "account-recovery",
			number: 14,
			title: "Account Recovery",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Temporarily Deactivated Accounts:" }),
				" There is ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "no time limit" }),
				" to recover a temporarily deactivated account. Simply sign back in with your Google or Email credentials at any time to reactivate your account immediately with all balances intact."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pending Permanent Deletion Accounts (15-Day Window):" }),
				" If you verified permanent deletion via OTP, you have ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "15 days" }),
				" from the request date to recover your account by signing back into Alpha Mate (or contacting",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "mailto:support@alphamate.app",
					className: "text-[#D8B4FE] underline font-semibold",
					children: "support@alphamate.app"
				}),
				") and selecting ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cancel Deletion & Recover Account" }),
				". After the 15-day period expires and permanent deletion is executed, your account, Coins, Diamonds, VIP status, and content cannot be restored."
			] })] })
		},
		{
			id: "childrens-privacy",
			number: 15,
			title: "Children's Privacy",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"Alpha Mate is strictly intended for individuals aged ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "18 years and older" }),
				". Email sign-up requires confirming a date of birth showing you are at least 18 years old."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"We do not knowingly permit anyone under 18 years of age to register, stream, participate in party rooms, or use Alpha Mate. If we discover or receive credible notice that an account is operated by someone under 18, we will promptly suspend or remove that account. To report an underage account, contact",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "mailto:support@alphamate.app",
					className: "text-[#D8B4FE] underline font-semibold",
					children: "support@alphamate.app"
				}),
				"."
			] })] })
		},
		{
			id: "changes-to-policy",
			number: 16,
			title: "Changes to This Privacy Policy",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"We may update this Privacy Policy periodically to reflect operational, technical, or legal changes. Any updated version will be published inside the Alpha Mate application and at",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[#D8B4FE]",
					children: "https://alphamate.app/privacy"
				}),
				" with an updated Effective Date at the top of this page. Continued use of Alpha Mate after an updated policy is published constitutes acknowledgment of the revised Privacy Policy."
			] })
		},
		{
			id: "contact-information",
			number: 17,
			title: "Contact Information",
			content: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If you have questions about this Privacy Policy, data practices, account deletion, or 15-day account recovery, please contact us:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3.5 rounded-2xl bg-[#110A21] border border-[#A855F7]/25 space-y-1.5 text-xs sm:text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-white font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-4 h-4 text-[#EC4899] shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Support & Privacy Email: " }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:support@alphamate.app",
									className: "text-[#D8B4FE] underline",
									children: "support@alphamate.app"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-zinc-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "w-4 h-4 text-[#A855F7] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official Website: https://alphamate.app/privacy" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-zinc-400 pt-1",
							children: [
								"Application: Alpha Mate (Android Package: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "text-zinc-300",
									children: "com.alphamate.live"
								}),
								")"
							]
						})
					]
				})]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full flex-1 bg-[#09070F] text-zinc-200 overflow-y-auto overscroll-contain select-text",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-30 w-full bg-[#09070F]/90 backdrop-blur-md border-b border-[#A855F7]/20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: navigateBack,
						className: "min-w-[44px] min-h-[44px] -ml-2 px-2 rounded-full flex items-center justify-center gap-1.5 text-zinc-300 hover:text-white hover:bg-white/5 transition cursor-pointer",
						"aria-label": "Go back",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold hidden sm:inline",
							children: "Back"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlphaMateLogo, {
							size: "sm",
							showText: false,
							customLogoUrl
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm sm:text-base font-bold text-white truncate",
							children: "Privacy Policy"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCurrentScreen("terms_conditions"),
						className: "min-h-[44px] px-3 rounded-xl bg-[#1A1033] hover:bg-[#251649] border border-[#A855F7]/30 text-[11px] sm:text-xs font-bold text-[#D8B4FE] flex items-center gap-1.5 shrink-0 cursor-pointer transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Terms" })]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-16 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "rounded-3xl bg-gradient-to-br from-[#170E2E] via-[#130B24] to-[#0E071B] border border-[#A855F7]/30 p-5 sm:p-7 shadow-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7928CA] to-[#EC4899] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#7928CA]/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-6 h-6" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-widest text-[#C084FC]",
									children: "Alpha Mate Legal Documentation"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xl sm:text-2xl font-black text-white tracking-tight",
									children: "Alpha Mate Privacy Policy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs sm:text-sm text-zinc-400",
									children: [
										"Effective Date: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-zinc-200 font-semibold",
											children: EFFECTIVE_DATE
										}),
										" • URL:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#D8B4FE]",
											children: "https://alphamate.app/privacy"
										})
									]
								})
							]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Privacy Policy Sections",
					className: "rounded-2xl bg-[#120B22] border border-white/10 p-4 sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3",
						children: [
							"Contents (",
							sections.length,
							" Sections)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5",
						children: sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `#privacy-${s.id}`,
							className: "text-xs text-zinc-300 hover:text-[#D8B4FE] py-1.5 px-2 rounded-lg hover:bg-white/[0.03] transition truncate",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[#A855F7] font-bold mr-1.5",
								children: [s.number, "."]
							}), s.title]
						}, s.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: `privacy-${section.id}`,
						className: "scroll-mt-16 rounded-2xl bg-[#120B22]/90 border border-white/10 p-4 sm:p-6 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-base sm:text-lg font-bold text-white flex items-baseline gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[#EC4899] font-black",
								children: [section.number, "."]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: section.title })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs sm:text-sm text-zinc-300 leading-relaxed space-y-2.5",
							children: section.content
						})]
					}, section.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 text-xs text-zinc-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Alpha Mate. All rights reserved."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setCurrentScreen("terms_conditions"),
							className: "min-h-[44px] px-2 text-[#D8B4FE] hover:text-white font-semibold underline underline-offset-4 cursor-pointer",
							children: "Read Terms & Conditions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:support@alphamate.app",
							className: "min-h-[44px] flex items-center px-2 text-zinc-300 hover:text-white underline underline-offset-4",
							children: "support@alphamate.app"
						})]
					})]
				})
			]
		})]
	});
};
export { PrivacyPolicyScreen };
