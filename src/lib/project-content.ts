import { m } from '$lib/paraglide/messages.js';
import type { ProjectSlug } from '$lib/projects';

export type EngineeringDecision = {
	title: string;
	body: string;
	proof: string;
};

export type ProjectContent = {
	title: string;
	discipline: string;
	summary: string;
	role?: string;
	problem?: string;
	decisions: readonly EngineeringDecision[];
	stack?: string;
	status?: string;
};

const content: Record<ProjectSlug, () => ProjectContent> = {
	'techswop-mobile-check': () => ({
		title: m.mobile_title(),
		discipline: m.mobile_discipline(),
		summary: m.mobile_summary(),
		role: m.mobile_role(),
		problem: m.mobile_problem(),
		decisions: [
			{
				title: m.mobile_decision_1_title(),
				body: m.mobile_decision_1_body(),
				proof: m.mobile_decision_1_proof()
			},
			{
				title: m.mobile_decision_2_title(),
				body: m.mobile_decision_2_body(),
				proof: m.mobile_decision_2_proof()
			},
			{
				title: m.mobile_decision_3_title(),
				body: m.mobile_decision_3_body(),
				proof: m.mobile_decision_3_proof()
			}
		],
		stack: m.mobile_stack()
	}),
	'vendor-portal': () => ({
		title: m.vendor_title(),
		discipline: m.vendor_discipline(),
		summary: m.vendor_summary(),
		role: m.vendor_role(),
		problem: m.vendor_problem(),
		decisions: [
			{
				title: m.vendor_decision_1_title(),
				body: m.vendor_decision_1_body(),
				proof: m.vendor_decision_1_proof()
			},
			{
				title: m.vendor_decision_2_title(),
				body: m.vendor_decision_2_body(),
				proof: m.vendor_decision_2_proof()
			},
			{
				title: m.vendor_decision_3_title(),
				body: m.vendor_decision_3_body(),
				proof: m.vendor_decision_3_proof()
			}
		],
		stack: m.vendor_stack()
	}),
	'qr-document-tracker': () => ({
		title: m.qr_title(),
		discipline: m.qr_discipline(),
		summary: m.qr_summary(),
		status: m.qr_status(),
		decisions: []
	}),
	'icare-repair-integration': () => ({
		title: m.icare_title(),
		discipline: m.icare_discipline(),
		summary: m.icare_summary(),
		decisions: []
	})
};

export function getProjectContent(slug: ProjectSlug): ProjectContent {
	return content[slug]();
}
