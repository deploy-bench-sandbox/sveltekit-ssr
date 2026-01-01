<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Request</h1>
<p data-request-id={data.id}>{data.id}</p>
