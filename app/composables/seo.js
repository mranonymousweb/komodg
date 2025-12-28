export const useSeo = (metaRef, faqsRef) => {
  const site = useSiteConfig();

  const mainEntity = computed(
    () =>
      faqsRef.value?.map?.((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.response,
        },
      })) || [],
  );

  useSeoMeta({
    title: () => metaRef.value?.meta_title,
    description: () => metaRef.value?.meta_desc || site?.name,
    keywords: () =>
      metaRef.value?.meta_keywords?.join?.(", ") ||
      metaRef.value?.meta_keywords,
  });

  useHead(() => ({
    title: metaRef.value?.meta_title,
    meta: [
      {
        name: "description",
        content: metaRef.value?.meta_desc || site?.name,
        tagPriority: 15,
      },
    ],
  }));

  useSchemaOrg(() =>
    mainEntity.value?.length
      ? [
          defineWebPage({
            "@type": "FAQPage",
            mainEntity,
          }),
        ]
      : [],
  );
};
