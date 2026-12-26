import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { i as require_react, t as require_jsx_runtime } from "./vendor-react-D5Zd01UL.js";
import { _ as useApp, _n as uploadPrivateKycDocument, cn as fetchPrivateKycDocumentObjectUrl, dn as isValidCnic, gn as subscribeToKycReviewsForUser, ln as formatCnicInput, mn as submitUserKycRequest, un as getKycStatusMeta } from "./index-CcWP2ids.js";
import { Ht as LoaderCircle, K as ShieldCheck, Rn as Clock, S as TriangleAlert, Vn as CircleX, Wn as CircleCheck, bn as FileCheck2, ct as RefreshCw, tr as Camera, y as Upload, yr as ArrowLeft } from "./vendor-icons-DBNWhXIh.js";
// src/screens/KycVerificationScreen.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EMPTY_SLOT = {
	uploaded: null,
	previewUrl: null,
	uploading: false,
	error: null
};
var KycVerificationScreen = () => {
	const { currentUser, userKyc, navigateBack, setCurrentScreen } = useApp();
	const effectiveStatus = userKyc?.status || currentUser.kycStatus || "not_verified";
	const statusMeta = getKycStatusMeta(effectiveStatus);
	const canSubmitForm = effectiveStatus === "not_verified" || effectiveStatus === "rejected" || effectiveStatus === "resubmission_required";
	const [fullLegalName, setFullLegalName] = (0, import_react.useState)(userKyc?.fullLegalName || currentUser.displayName || "");
	const [cnicNumber, setCnicNumber] = (0, import_react.useState)(userKyc?.cnicNumber || "");
	const [dateOfBirth, setDateOfBirth] = (0, import_react.useState)(userKyc?.dateOfBirth || currentUser.dob || "");
	const [city, setCity] = (0, import_react.useState)(userKyc?.city || "");
	const [phoneNumber, setPhoneNumber] = (0, import_react.useState)(userKyc?.phoneNumber || "");
	const [address, setAddress] = (0, import_react.useState)(userKyc?.address || "");
	const [frontSlot, setFrontSlot] = (0, import_react.useState)(EMPTY_SLOT);
	const [backSlot, setBackSlot] = (0, import_react.useState)(EMPTY_SLOT);
	const [selfieSlot, setSelfieSlot] = (0, import_react.useState)(EMPTY_SLOT);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [formSuccess, setFormSuccess] = (0, import_react.useState)(null);
	const [reviews, setReviews] = (0, import_react.useState)([]);
	const [submittedPreviews, setSubmittedPreviews] = (0, import_react.useState)({});
	const [previewsLoading, setPreviewsLoading] = (0, import_react.useState)(false);
	const [previewReloadNonce, setPreviewReloadNonce] = (0, import_react.useState)(0);
	const [zoomedDoc, setZoomedDoc] = (0, import_react.useState)(null);
	const frontInputRef = (0, import_react.useRef)(null);
	const backInputRef = (0, import_react.useRef)(null);
	const selfieInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!currentUser?.id) return;
		return subscribeToKycReviewsForUser(currentUser.id, setReviews);
	}, [currentUser?.id]);
	(0, import_react.useEffect)(() => {
		let active = true;
		const blobUrls = [];
		if (!userKyc || canSubmitForm) {
			setSubmittedPreviews({});
			setPreviewsLoading(false);
			return;
		}
		const loadOwnDocs = async () => {
			setPreviewsLoading(true);
			const next = {};
			const entries = [
				[
					"front",
					userKyc.frontDocKey,
					"cnic_front"
				],
				[
					"back",
					userKyc.backDocKey,
					"cnic_back"
				],
				[
					"selfie",
					userKyc.selfieDocKey,
					"selfie"
				]
			];
			await Promise.all(entries.map(async ([key, docKey, docType]) => {
				if (!docKey) return;
				try {
					const url = await fetchPrivateKycDocumentObjectUrl(docKey, {
						userId: userKyc.userId || currentUser.id,
						requestId: userKyc.requestId,
						docType
					});
					if (url.startsWith("blob:")) {
						if (!active) {
							URL.revokeObjectURL(url);
							return;
						}
						blobUrls.push(url);
					}
					if (active) next[key] = url;
				} catch {}
			}));
			if (active) {
				setSubmittedPreviews(next);
				setPreviewsLoading(false);
			}
		};
		loadOwnDocs();
		return () => {
			active = false;
			blobUrls.forEach((u) => {
				try {
					URL.revokeObjectURL(u);
				} catch {}
			});
		};
	}, [
		userKyc?.userId,
		userKyc?.requestId,
		userKyc?.frontDocKey,
		userKyc?.backDocKey,
		userKyc?.selfieDocKey,
		canSubmitForm,
		previewReloadNonce,
		currentUser.id
	]);
	const handleFileUpload = async (file, docType, setSlot) => {
		if (!file) return;
		setFormError(null);
		const localPreview = URL.createObjectURL(file);
		setSlot({
			uploaded: null,
			previewUrl: localPreview,
			uploading: true,
			error: null
		});
		try {
			setSlot({
				uploaded: await uploadPrivateKycDocument(file, docType),
				previewUrl: localPreview,
				uploading: false,
				error: null
			});
		} catch (err) {
			setSlot({
				uploaded: null,
				previewUrl: null,
				uploading: false,
				error: err?.message || "Upload failed. Please try again."
			});
		}
	};
	const handleSubmitKyc = async (e) => {
		e.preventDefault();
		setFormError(null);
		setFormSuccess(null);
		if (fullLegalName.trim().length < 3) {
			setFormError("Please enter your complete legal name as printed on your CNIC.");
			return;
		}
		if (!isValidCnic(cnicNumber)) {
			setFormError("Please enter a valid 13-digit CNIC number (XXXXX-XXXXXXX-X).");
			return;
		}
		if (!frontSlot.uploaded || !backSlot.uploaded || !selfieSlot.uploaded) {
			setFormError("Please upload CNIC Front, CNIC Back, and Selfie Verification photo before submitting.");
			return;
		}
		setSubmitting(true);
		try {
			await submitUserKycRequest({
				user: currentUser,
				fullLegalName: fullLegalName.trim(),
				cnicNumber,
				dateOfBirth,
				city,
				phoneNumber,
				address,
				frontDoc: frontSlot.uploaded,
				backDoc: backSlot.uploaded,
				selfieDoc: selfieSlot.uploaded
			});
			setFormSuccess("Your KYC verification has been submitted securely. Our verification team reviews requests within 24 hours.");
			setFrontSlot(EMPTY_SLOT);
			setBackSlot(EMPTY_SLOT);
			setSelfieSlot(EMPTY_SLOT);
		} catch (err) {
			setFormError(err?.message || "Could not submit KYC verification. Please try again.");
		} finally {
			setSubmitting(false);
		}
	};
	const renderUploadSlot = (title, hint, slot, inputRef, docType, setSlot, captureSelfie = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-semibold text-zinc-200",
					children: title
				}), slot.uploaded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-semibold text-emerald-400 flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), " Uploaded securely"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => inputRef.current?.click(),
				disabled: slot.uploading,
				className: `w-full rounded-xl border border-dashed transition-colors overflow-hidden cursor-pointer ${slot.uploaded ? "border-emerald-500/45 bg-emerald-500/5" : slot.error ? "border-rose-500/50 bg-rose-500/5" : "border-white/15 bg-white/[0.03] hover:bg-white/[0.05]"}`,
				children: slot.previewUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-36 w-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: slot.previewUrl,
						alt: title,
						className: "w-full h-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 bg-black/45 flex items-center justify-center",
						children: slot.uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-xs font-semibold text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), " Encrypting & uploading..."]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/70 text-xs font-semibold text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), " Replace Photo"]
						})
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-6 px-4 flex flex-col items-center justify-center text-center gap-1.5",
					children: [
						slot.uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-6 h-6 text-violet-400 animate-spin" }) : captureSelfie ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-6 h-6 text-violet-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-6 h-6 text-violet-400" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-semibold text-white",
							children: ["Tap to upload ", title]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-zinc-400",
							children: hint
						})
					]
				})
			}),
			slot.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-rose-400",
				children: slot.error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: inputRef,
				type: "file",
				accept: "image/*",
				capture: captureSelfie ? "user" : void 0,
				onChange: (e) => {
					handleFileUpload(e.target.files?.[0], docType, setSlot);
					e.target.value = "";
				},
				className: "hidden"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full min-h-0 flex flex-col bg-[#09070F] text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "shrink-0 sticky top-0 z-20 bg-[#09070F]/95 backdrop-blur-md border-b border-white/[0.07] px-3 h-14 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: navigateBack,
					"aria-label": "Go back",
					className: "w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/[0.07] cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-[17px] font-bold tracking-tight",
					children: "KYC Verification"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider border ${statusMeta.bgClass} ${statusMeta.borderClass} ${statusMeta.colorClass}`,
				children: statusMeta.label
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 overflow-y-auto overscroll-contain p-4 space-y-5 pb-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `p-4 rounded-2xl border ${statusMeta.bgClass} ${statusMeta.borderClass} space-y-2.5`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-black/25 flex items-center justify-center shrink-0",
								children: effectiveStatus === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-emerald-400" }) : effectiveStatus === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-amber-400" }) : effectiveStatus === "rejected" || effectiveStatus === "resubmission_required" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "w-5 h-5 text-zinc-300" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-sm font-bold ${statusMeta.colorClass}`,
									children: [
										effectiveStatus === "approved" && "Identity Verified — Official Badge Active",
										effectiveStatus === "pending" && "Verification Under Super Admin Review",
										effectiveStatus === "rejected" && "KYC Verification Rejected",
										effectiveStatus === "resubmission_required" && "Resubmission Required",
										effectiveStatus === "not_verified" && "Complete KYC Identity Verification"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-zinc-300 mt-1 leading-relaxed",
									children: [
										effectiveStatus === "approved" && "Your identity has been verified by Alpha Mate Super Admin. Your Official Verified Badge is active across the platform and withdrawals are unlocked.",
										effectiveStatus === "pending" && `Your documents were received securely and are awaiting manual review by Alpha Mate Super Admin. Target review time: up to 24 hours.`,
										effectiveStatus === "rejected" && "Your previous submission could not be approved. Review the reason below and submit updated documents.",
										effectiveStatus === "resubmission_required" && "Additional clarity is required on your submitted documents. Please review the note below and resubmit.",
										effectiveStatus === "not_verified" && "Verify your identity with your CNIC and selfie to earn the Official Alpha Mate Verified Badge and unlock wallet withdrawals."
									]
								})]
							})]
						}),
						(effectiveStatus === "rejected" || effectiveStatus === "resubmission_required") && (userKyc?.rejectionReason || currentUser.kycRejectionReason) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-black/30 border border-rose-500/30 text-xs text-rose-200 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-rose-300",
								children: "Review Reason: "
							}), userKyc?.rejectionReason || currentUser.kycRejectionReason] })]
						}),
						effectiveStatus === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 flex flex-wrap gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCurrentScreen("withdrawal"),
								className: "px-4 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer",
								children: "Go to Withdrawals"
							})
						})
					]
				}),
				!canSubmitForm && userKyc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#120D22] border border-white/[0.08] overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 border-b border-white/[0.06] flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold uppercase tracking-wider text-zinc-400",
								children: "Submitted Identity Record"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-mono text-zinc-500",
								children: userKyc.requestId
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "divide-y divide-white/[0.06] text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Full Legal Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-white text-right",
										children: userKyc.fullLegalName
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "CNIC Number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-white",
										children: userKyc.maskedCnic
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Submitted At"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-200",
										children: new Date(userKyc.submittedAt).toLocaleString()
									})]
								}),
								userKyc.reviewedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: "Reviewed At"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-200",
										children: new Date(userKyc.reviewedAt).toLocaleString()
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 border-t border-white/[0.06] space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-zinc-300",
									children: "Uploaded Documents"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPreviewReloadNonce((n) => n + 1),
									className: "text-[11px] font-medium text-violet-400 hover:text-violet-300 flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3 h-3 ${previewsLoading ? "animate-spin" : ""}` }), "Reload"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2.5",
								children: [
									["CNIC Front", submittedPreviews.front],
									["CNIC Back", submittedPreviews.back],
									["Selfie", submittedPreviews.selfie]
								].map(([label, src]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-[4/3] rounded-lg overflow-hidden bg-black/40 border border-white/10",
										children: src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setZoomedDoc({
												label,
												url: src
											}),
											className: "w-full h-full block cursor-zoom-in",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src,
												alt: label,
												className: "w-full h-full object-cover"
											})
										}) : previewsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-full flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 text-violet-400 animate-spin" })
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-full h-full flex items-center justify-center text-[10px] text-zinc-500 px-1 text-center",
											children: "Unavailable"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-zinc-400 text-center",
										children: label
									})]
								}, label))
							})]
						})
					]
				}),
				zoomedDoc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "fixed inset-0 z-[150] bg-black/90 flex flex-col items-center justify-center p-4",
					onClick: () => setZoomedDoc(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-md flex items-center justify-between mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold text-white",
							children: zoomedDoc.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setZoomedDoc(null),
							className: "px-3 py-1.5 rounded-lg bg-white/10 text-xs font-semibold text-white cursor-pointer",
							children: "Close"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: zoomedDoc.url,
						alt: zoomedDoc.label,
						onClick: (e) => e.stopPropagation(),
						className: "max-h-[80vh] max-w-full object-contain rounded-xl border border-white/15"
					})]
				}),
				canSubmitForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmitKyc,
					className: "rounded-2xl bg-[#120D22] border border-white/[0.08] p-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold text-white",
								children: effectiveStatus === "not_verified" ? "Submit KYC Documents" : "Resubmit KYC Documents"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-zinc-400",
								children: "All documents are stored privately and accessible only to you and authorized Super Admin reviewers."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-zinc-300",
										children: "Full Legal Name (as on CNIC) *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: fullLegalName,
										onChange: (e) => setFullLegalName(e.target.value),
										placeholder: "Enter full legal name",
										required: true,
										className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-zinc-300",
										children: "CNIC Number (XXXXX-XXXXXXX-X) *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										inputMode: "numeric",
										value: cnicNumber,
										onChange: (e) => setCnicNumber(formatCnicInput(e.target.value)),
										placeholder: "35202-1234567-1",
										maxLength: 15,
										required: true,
										className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-mono text-white focus:border-violet-400 focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "Date of Birth"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "date",
											value: dateOfBirth,
											onChange: (e) => setDateOfBirth(e.target.value),
											className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-zinc-400",
											children: "City"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: city,
											onChange: (e) => setCity(e.target.value),
											placeholder: "e.g., Lahore",
											className: "w-full h-11 px-3 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:border-violet-400 focus:outline-none"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-zinc-400",
										children: "Phone Number (Optional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "tel",
										value: phoneNumber,
										onChange: (e) => setPhoneNumber(e.target.value),
										placeholder: "03XX-XXXXXXX",
										className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-zinc-400",
										children: "Residential Address (Optional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: address,
										onChange: (e) => setAddress(e.target.value),
										placeholder: "House / Street / Area",
										className: "w-full h-11 px-3.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white focus:border-violet-400 focus:outline-none"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 space-y-4 border-t border-white/[0.06]",
							children: [
								renderUploadSlot("CNIC Front Photo *", "Clear photo showing all 4 corners of the front side", frontSlot, frontInputRef, "cnic_front", setFrontSlot),
								renderUploadSlot("CNIC Back Photo *", "Clear photo showing the back side and barcode", backSlot, backInputRef, "cnic_back", setBackSlot),
								renderUploadSlot("Selfie / Identity Verification Photo *", "Well-lit selfie holding your CNIC next to your face", selfieSlot, selfieInputRef, "selfie", setSelfieSlot, true)
							]
						}),
						formError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-rose-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formError })]
						}),
						formSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs text-emerald-200 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formSuccess })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || frontSlot.uploading || backSlot.uploading || selfieSlot.uploading,
							className: "w-full h-12 rounded-xl bg-gradient-to-r from-[#7928CA] to-[#EC4899] text-white text-sm font-bold shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55",
							children: [submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitting ? "Submitting Verification..." : effectiveStatus === "not_verified" ? "Submit KYC Verification" : "Resubmit KYC Verification" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-zinc-500 text-center",
							children: [
								"Target review time: up to ",
								24,
								" hours. Approval is performed strictly by Alpha Mate Super Admin."
							]
						})
					]
				}),
				reviews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#120D22] border border-white/[0.08] overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-3 border-b border-white/[0.06]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-semibold uppercase tracking-wider text-zinc-400",
							children: "Verification History"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-white/[0.06]",
						children: reviews.map((rev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 py-3 flex items-start justify-between gap-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-white capitalize",
									children: rev.action.replace(/_/g, " ")
								}), rev.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-zinc-400 mt-0.5 leading-snug",
									children: rev.reason
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-zinc-500 shrink-0",
								children: new Date(rev.createdAt).toLocaleDateString()
							})]
						}, rev.id))
					})]
				})
			]
		})]
	});
};
export { KycVerificationScreen };
