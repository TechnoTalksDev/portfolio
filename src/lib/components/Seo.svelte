<script lang="ts">
	import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, OG_IMAGE, jsonLd } from '$lib/seo';

	let {
		title = 'Chandan Chengalvala | Portfolio',
		description = DEFAULT_DESCRIPTION,
		path = '/'
	}: { title?: string; description?: string; path?: string } = $props();

	const url = $derived(SITE_URL + path);
	const ld = $derived(JSON.stringify(jsonLd(path, title, description)).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={OG_IMAGE} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Chandan Chengalvala portfolio" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={OG_IMAGE} />

	{@html `<script type="application/ld+json">${ld}</script>`}
</svelte:head>
