export interface SeoMeta {
    title: string;
    description: string;
    canonical: string;
}

export interface ProfileRecord {
    id: number;
    brand_name: string;
    owner_name: string;
    handle: string;
    avatar_path: string | null;
    location: string;
    role_id: string;
    role_en: string;
    headline_id: string;
    headline_en: string;
    summary_id: string;
    summary_en: string;
    bio_id: string;
    bio_en: string;
    backend_focus_id: string;
    backend_focus_en: string;
    fullstack_interest_id: string;
    fullstack_interest_en: string;
    thinking_style_id: string;
    thinking_style_en: string;
    currently_learning: string[];
    career_goal_id: string;
    career_goal_en: string;
    workstation_profile: Record<string, unknown>;
}

export interface SkillItemRecord {
    id: number;
    skill_category_id: number;
    name: string;
    icon: string;
    description_id: string;
    description_en: string;
    proficiency_label_id: string | null;
    proficiency_label_en: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface SkillCategoryRecord {
    id: number;
    slug: string;
    name_id: string;
    name_en: string;
    sort_order: number;
    is_active: boolean;
    skills: SkillItemRecord[];
}

export interface ProjectImageRecord {
    id: number;
    project_id: number;
    image_path: string;
    caption_id: string | null;
    caption_en: string | null;
    sort_order: number;
}

export interface ProjectRecord {
    id: number;
    slug: string;
    title_id: string;
    title_en: string;
    category: string;
    status_id: string;
    status_en: string;
    short_description_id: string;
    short_description_en: string;
    full_description_id: string;
    full_description_en: string;
    problem_statement_id: string;
    problem_statement_en: string;
    objectives_id: string[];
    objectives_en: string[];
    features_id: string[];
    features_en: string[];
    architecture_overview_id: string;
    architecture_overview_en: string;
    database_overview_id: string | null;
    database_overview_en: string | null;
    challenges_id: string | null;
    challenges_en: string | null;
    solutions_id: string | null;
    solutions_en: string | null;
    tech_stack: string[];
    cover_image: string | null;
    repository_url: string | null;
    live_demo_url: string | null;
    year: string;
    is_featured: boolean;
    is_published: boolean;
    sort_order: number;
    images?: ProjectImageRecord[];
}

export interface CertificateRecord {
    id: number;
    title_id: string;
    title_en: string;
    issuer: string;
    issued_at: string | null;
    credential_id: string | null;
    credential_url: string | null;
    image_path: string | null;
    category: string;
    description_id: string | null;
    description_en: string | null;
    sort_order: number;
    is_published: boolean;
}

export interface ExperienceRecord {
    id: number;
    position_id: string;
    position_en: string;
    organization: string;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    description_id: string;
    description_en: string;
    responsibilities_id: string[];
    responsibilities_en: string[];
    technologies: string[];
    sort_order: number;
    is_published: boolean;
}
