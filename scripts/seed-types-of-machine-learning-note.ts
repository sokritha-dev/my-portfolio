import { createReadStream } from "fs";
import { resolve } from "path";

import "../sanity/env-loader.node";

import { getCliClient } from "sanity/cli";

import {
  typesOfMachineLearningBodyWithoutImages,
  typesOfMachineLearningNoteMeta,
} from "../lib/notes-seed-types-of-machine-learning";

const client = getCliClient();
const slug = typesOfMachineLearningNoteMeta.slug;

const threeTypesImagePath = resolve(
  process.cwd(),
  "public/notes/ml-three-types.jpg"
);

async function uploadImage(filePath: string, filename: string) {
  return client.assets.upload("image", createReadStream(filePath), {
    filename,
    contentType: "image/jpeg",
  });
}

async function seedTypesOfMachineLearningNote() {
  console.log("Uploading three-types diagram…");
  const threeTypesAsset = await uploadImage(
    threeTypesImagePath,
    "ml-three-types.jpg"
  );

  const threeTypesImageBlock = {
    _type: "noteImage" as const,
    alt: "Three small panels. Supervised: red and blue dots with labels and a line splitting them. Unsupervised: unlabeled dots grouped into three colored clusters. Reinforcement: a game with plus one for a good move and minus one for a bad move. All data is made up.",
    caption:
      "The three main types, side by side. Made-up data for illustration only.",
    image: {
      _type: "image" as const,
      asset: {
        _type: "reference" as const,
        _ref: threeTypesAsset._id,
      },
    },
  };

  const bodySource = [...typesOfMachineLearningBodyWithoutImages];

  const afterTypesIntro = bodySource.findIndex(
    (block) =>
      block._type === "noteParagraph" &&
      block.text.includes("what kind of feedback the machine gets while it learns")
  );
  if (afterTypesIntro < 0) {
    throw new Error("Could not find types intro paragraph for image insert.");
  }
  bodySource.splice(afterTypesIntro + 1, 0, threeTypesImageBlock as never);

  const body = bodySource.map((block, index) => {
    const withKey = {
      ...block,
      _key: `${slug}-body-${index}`,
    };

    if (block._type === "noteTable") {
      return {
        ...withKey,
        rows: block.rows.map((row, rowIndex) => ({
          _type: "noteTableRow",
          _key: `${slug}-body-${index}-row-${rowIndex}`,
          cells: row.cells,
        })),
      };
    }

    return withKey;
  });

  await client.createOrReplace({
    _id: `note-${slug}`,
    _type: "note",
    title: typesOfMachineLearningNoteMeta.title,
    slug: {
      _type: "slug",
      current: slug,
    },
    publishedAt: typesOfMachineLearningNoteMeta.publishedAt,
    tags: typesOfMachineLearningNoteMeta.tags,
    takeaways: typesOfMachineLearningNoteMeta.takeaways,
    body,
  });

  console.log(`Seeded note: /notes/${slug}`);
  console.log(`publishedAt: ${typesOfMachineLearningNoteMeta.publishedAt}`);
}

seedTypesOfMachineLearningNote().catch((error) => {
  console.error(error);
  process.exit(1);
});
