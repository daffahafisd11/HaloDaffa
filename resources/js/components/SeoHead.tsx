import { Head } from '@inertiajs/react';
import { SeoMeta } from '@/types/portfolio';

export function SeoHead({ seo }: { seo: SeoMeta }) {
    const ogImage =
        typeof window !== 'undefined'
            ? `${window.location.origin}/images/projects/halodaffa-preview.svg`
            : '/images/projects/halodaffa-preview.svg';

    return (
        <Head title={seo.title}>
            <meta name="description" content={seo.description} />
            <meta name="author" content="Daffa Hafisd Prabowo" />
            <link rel="canonical" href={seo.canonical} />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="HaloDaffa" />
            <meta property="og:title" content={seo.title} />
            <meta property="og:description" content={seo.description} />
            <meta property="og:url" content={seo.canonical} />
            <meta property="og:image" content={ogImage} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={seo.title} />
            <meta name="twitter:description" content={seo.description} />
            <meta name="twitter:image" content={ogImage} />
        </Head>
    );
}
