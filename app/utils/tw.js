import { twJoin, extendTailwindMerge } from "tailwind-merge";

const customTextSizes = Array.from({ length: 27 }, (_, i) => `text-${i + 6}`);

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [...customTextSizes],
      "font-weight": ["font-extrablack"],
      "line-height": [...customTextSizes],
    },

    //   conflictingClassGroups: {
    //     "font-size": ["text-color"],
    //     "text-color": ["text-color"],
    //   },
  },
});

export { twJoin, twMerge };
